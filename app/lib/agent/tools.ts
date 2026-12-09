import { backend, type Session } from "./backend";
import * as calc from "../solar/calc";
import { CITIES, DEPOT, approxPoint, cityOf, mapsDirections, optimiseRoute } from "../solar/routing";
import { PROSPECT_TYPES, gmapsLink, type TypeId } from "../solar/prospects";
import { searchProspects } from "../solar/prospect-search";

/** Compact price list the browser sends with each request (prices live in the admin's localStorage). */
export type PricingSnapshot = {
  lines: {
    type: string;
    label: string;
    gst: number;
    rows: { model: string; rating: string; spec: string; kind: string; cost?: number; client?: number; dist: number }[];
  }[];
};

export type PendingAction = { id: string; tool: string; args: Record<string, unknown>; title: string; preview: string[] };
type Ctx = { session: Session; pricing?: PricingSnapshot; pending: PendingAction[] };

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const leadView = (l: Record<string, unknown>) => ({
  id: l._id, leadNo: l.leadNo, name: l.name, phone: l.phone, city: l.city, stage: l.stage, segment: l.segment,
  systemType: l.systemType, requiredKW: l.requiredKW, monthlyBill: l.monthlyBill, expectedValue: l.expectedValue,
  nextFollowUpAt: l.nextFollowUpAt, assignedTo: (l.assignedTo as { name?: string } | null)?.name, notes: l.notes, updatedAt: l.updatedAt,
});

/* ------------------------------------------------------------------ */
/* Tool schemas (OpenAI / Groq function-calling format)                */
/* ------------------------------------------------------------------ */
// Optional scalar params also accept null: models often send null for "not given", and Groq rejects that otherwise.
const nullable = (properties: Record<string, unknown>, required: string[]) =>
  Object.fromEntries(Object.entries(properties).map(([k, v]) => {
    const t = (v as { type?: unknown }).type;
    return [k, !required.includes(k) && typeof t === "string" && ["string", "number", "boolean"].includes(t) ? { ...(v as object), type: [t, "null"] } : v];
  }));
const fn = (name: string, description: string, properties: Record<string, unknown> = {}, required: string[] = []) => ({
  type: "function" as const,
  function: { name, description, parameters: { type: "object", properties: nullable(properties, required), required } },
});
const S = (description: string, extra: Record<string, unknown> = {}) => ({ type: "string", description, ...extra });
const N = (description: string) => ({ type: "number", description });

const ITEM = {
  type: "object",
  properties: {
    description: S("Item name, e.g. 'Deye 5 kW Hybrid Inverter SUN-5K-SG04LP1'"),
    qty: N("Quantity"),
    rate: N("Unit rate excluding GST, INR"),
    gstRate: N("GST as a fraction: 0.05 or 0.18"),
    unit: S("Unit, e.g. Nos, kW, Set"),
    hsn: S("HSN/SAC code, optional"),
  },
  required: ["description", "qty", "rate", "gstRate"],
};

export const TOOL_DEFS = [
  fn("today_plan", "Today's work: overdue follow-ups, follow-ups due today and untouched new leads, with phone numbers. Use for 'aaj kisko call karun', daily plan, reminders."),
  fn("search_leads", "Search CRM leads by name, phone, city or lead number, optionally by stage.", {
    query: S("Search text (optional)"),
    stage: S("Stage filter", { enum: ["new", "contacted", "survey_scheduled", "survey_done", "quoted", "negotiation", "won", "lost"] }),
  }),
  fn("get_lead", "Full details of one lead with its activity history (calls, notes, visits).", { lead_id: S("Lead id") }, ["lead_id"]),
  fn("list_sales_docs", "List quotations, proforma invoices, tax invoices, credit notes or delivery challans.", {
    type: S("Document type", { enum: ["quotation", "proforma", "invoice", "credit_note", "delivery_challan"] }),
    status: S("Comma-separated statuses, e.g. 'sent,issued,partially_paid'"),
    query: S("Search by document number or customer name/phone"),
  }),
  fn("get_sales_doc", "One sales document with items, totals, payments and status.", { doc_id: S("Document id") }, ["doc_id"]),
  fn("get_dashboard", "CRM summary: leads by stage with value, follow-ups due/overdue, won this month, per-rep performance."),
  fn("get_erp_summary", "ERP summary: projects by stage (count, kW), receivable, overdue, collected this month, stock value, low stock, open POs."),
  fn("get_analytics", "Growth analytics: KPIs vs previous period, monthly trend, funnel, lost reasons, payment aging, insights.", { months: N("Period in months: 1, 3, 6, 12 or 24") }),
  fn("list_products", "ERP product catalogue with purchase price, sale price, GST and stock on hand.", { query: S("Filter by name / model / brand (optional)") }),
  fn("price_lookup", "Look up our price list (cost = what we pay, client = what we sell at, with GST) for inverters, batteries, water heaters etc. Use for 'mera price kitna', 'client ko kitna'.", {
    query: S("Model or description, e.g. '5 kW hybrid', 'SUN-8K', 'LV 5 kW', '200 LPD'"),
  }, ["query"]),
  fn("combo_check", "Checks the Deye 10-year combo warranty: battery kWh must be ≥ inverter kW.", { inverter_kw: N("Total inverter kW"), battery_kwh: N("Total battery kWh") }, ["inverter_kw", "battery_kwh"]),
  fn("calc_deal", "Deal maths for pricing and negotiation: list price, floor (walk-away) price, margins, and a verdict on a client's offer.", {
    cost: N("Our total cost excluding GST, INR"),
    gst_rate: N("GST fraction, e.g. 0.05 or 0.18"),
    target_margin_pct: N("Desired margin % on selling price (default 15)"),
    min_margin_pct: N("Minimum acceptable margin % (default 7)"),
    client_offer: N("Client's offered price excluding GST (optional)"),
    client_offer_incl_gst: N("Client's offered price including GST (optional)"),
  }, ["cost", "gst_rate"]),
  fn("solar_sizing", "Rough rooftop solar sizing and savings from a monthly bill or units, with indicative PM Surya Ghar subsidy for residential.", {
    monthly_bill: N("Monthly electricity bill, INR"),
    monthly_units: N("Monthly units (kWh)"),
    tariff: N("Tariff ₹/unit (default 7)"),
    segment: S("residential | commercial | industrial"),
  }),
  fn("web_research", "Live web research with sources: current market prices (min/max/avg), competitor rates, solar news, government schemes/subsidies, policy, technology and market research. Always use for anything outside our own data.", {
    query: S("What to research, specific, e.g. 'Deye 5kW hybrid inverter price India November 2026'"),
    kind: S("price | news | research", { enum: ["price", "news", "research"] }),
  }, ["query", "kind"]),
  fn("make_plan", "FIRST step for any multi-step goal (e.g. 'pura kaam karo', quote + SLD + message). Lay out the numbered steps you will take; then execute them one by one with tools. Call again with updated steps if the plan changes.", {
    goal: S("The goal in one line"),
    steps: { type: "array", items: { type: "string" }, description: "Ordered steps, each a short action" },
  }, ["goal", "steps"]),
  fn("recall", "Read the owner's saved preferences/rules (default margin, payment terms, phrasing). Check before pricing or drafting for a client."),
  fn("list_reminders", "Reminders: overdue, today, upcoming, or for one lead.", { due: S("overdue | today | upcoming | until_today | all"), lead_id: S("Lead id (optional)") }),
  fn("list_notes", "Search saved notes (optionally for one lead).", { query: S("Search text"), lead_id: S("Lead id") }),
  fn("doc_checklist", "Paperwork status for a lead (survey, bill, ID, PM Surya Ghar, DISCOM net-meter, advance, SLD, commissioning, subsidy...) and what is missing next.", { lead_id: S("Lead id") }, ["lead_id"]),
  fn("payment_followup", "Unpaid / partially paid invoices with balance, for drafting polite payment reminders."),
  // engineering & site tools
  fn("string_sizing", "PV string design: modules per string & strings vs inverter voltage/MPPT limits with temperature correction. Defaults: Vikram 600 Wp, Deye 1-phase hybrid (500 V).", {
    modules: N("Number of modules"), inverter_max_dc_v: N("Inverter max DC voltage (default 500)"), mppt_min_v: N("MPPT min V"), mppt_max_v: N("MPPT max V"), mppts: N("Number of MPPTs"),
  }, ["modules"]),
  fn("cable_sizing", "Cable cross-section from current, one-way length and voltage-drop limit (copper).", {
    current: N("Current in A"), length_m: N("One-way length in metres"), system: S("dc | ac1 | ac3"), voltage: N("System voltage"), max_drop_pct: N("Allowed drop % (DC 2, AC 3)"),
  }, ["current", "length_m", "system"]),
  fn("protection_sizing", "DC fuse, DC SPD, AC MCB, AC SPD, RCCB, earthing & LA for a plant size.", { kw: N("Inverter kW"), phase: N("1 or 3") }, ["kw"]),
  fn("roof_to_kw", "Usable roof area → modules and max kW.", { area_sqft: N("Roof area sq.ft"), area_sqm: N("Roof area m²"), utilisation: N("Usable fraction, default 0.7") }),
  fn("tilt_orientation", "Optimal tilt/azimuth for Ranchi and estimated loss for a given orientation and shade.", { tilt_deg: N("Tilt degrees"), azimuth_deg: N("Azimuth, 180 = south"), shade_pct: N("Shade %") }),
  fn("load_calc", "Appliance load → daily kWh, peak kW, inverter kW, battery kWh for backup hours.", {
    appliances: { type: "array", items: { type: "object", properties: { name: S("Appliance"), watt: N("Watt"), qty: N("Qty"), hours: N("Hours per day") }, required: ["name", "watt"] } },
    backup_hours: N("Backup hours needed"),
  }, ["appliances"]),
  fn("build_bom", "Full bill of materials for a solar plant (panels, Deye inverter, battery, structure, DCDB, ACDB, cables, earthing, LA, net meter, labour) with prices from our price list where available. Use before creating a quotation.", {
    kw: N("Inverter / system kW"), system_type: S("ongrid | hybrid | offgrid"), phase: N("1 or 3"), battery_kwh: N("Battery kWh (hybrid/offgrid)"),
  }, ["kw", "system_type"]),
  fn("proposal_numbers", "Client proposal numbers: generation, savings, payback, 25-year savings & ROI, CO₂, EMI.", {
    kw: N("System kW"), system_cost: N("Total price to client incl. GST"), tariff: N("₹/unit, default 7"), subsidy: N("Subsidy ₹"), loan_pct: N("Loan % of net cost"), rate_pct: N("Loan interest %"), tenure_years: N("Loan years"),
  }, ["kw", "system_cost"]),
  fn("gst_calc", "GST maths: inclusive/exclusive, CGST/SGST or IGST.", { amount: N("Amount"), rate: N("GST fraction 0.05/0.18"), inclusive: { type: "boolean" }, inter_state: { type: "boolean" } }, ["amount", "rate"]),
  fn("install_checklist", "Step-by-step installation, commissioning and handover checklist.", { system_type: S("ongrid | hybrid | offgrid") }),
  fn("commissioning_report", "Printable commissioning report draft for a plant.", { customer: S("Customer"), kw: N("kW"), system_type: S("type"), modules: N("Modules"), strings: S("e.g. 2 × 5"), inverter: S("Inverter model"), battery: S("Battery model") }, ["customer", "kw"]),
  // market research (live web, with sources)
  fn("market_price", "Live market price research: min / max / average with sources.", { item: S("Product/service, e.g. '5 kW on-grid rooftop system Ranchi'") }, ["item"]),
  fn("competitor_scan", "Solar EPC competitors and their offers in a city/region, with sources.", { area: S("City/region, default Ranchi, Jharkhand") }),
  fn("subsidy_policy", "Current subsidy / net-metering / DISCOM / JREDA rules, with sources.", { topic: S("e.g. 'PM Surya Ghar subsidy Jharkhand 2026'") }, ["topic"]),
  fn("news_digest", "This week's must-know solar news for the business, with sources.", { focus: S("Optional focus, e.g. 'module prices', 'Jharkhand'") }),
  fn("tender_watch", "Open solar tenders (JREDA / government / PSU) relevant to the business, with sources.", { area: S("Region, default Jharkhand") }),
  // business reports & ops
  fn("business_report", "Numbers for today / this week / this month vs the previous period: leads, calls, quotations, wins, collections, expenses, GST, funnel, lead sources, pipeline.", { period: S("today | week | month") }, ["period"]),
  fn("ai_alerts", "Rule-based business alerts right now: overdue follow-ups, idle leads, leads without next step, overdue payables, stuck follow-ups, best source."),
  fn("receivables_aging", "Unpaid invoice balances grouped by age (0-30, 31-60, 61-90, 90+ days) with customers to chase."),
  fn("project_profit", "Per-project revenue vs booked cost, profit and margin %."),
  fn("route_plan", "Best driving order for site visits from the Ranchi office (exact for ≤8 stops), with km, time, fuel and a Google Maps link.", { stops: { type: "array", items: { type: "string" }, description: "Town/area names, e.g. ['Bokaro','Ramgarh']" }, return_to_office: { type: "boolean" } }, ["stops"]),
  fn("find_prospects", "Find businesses (factories, warehouses, hospitals, hotels, schools, malls, petrol pumps, halls, apartments, water works) near a place from OpenStreetMap, scored with estimated kW.", {
    place: S("City / area / pincode"), radius_km: N("1–15, default 5"), types: { type: "array", items: { type: "string", enum: ["factory", "warehouse", "hospital", "hotel", "school", "mall", "fuel", "hall", "apartments", "pump"] } },
  }, ["place"]),
  fn("bill_analysis", "Electricity bill → effective tariff, suggested kW (capped by sanctioned load), savings, bill after solar.", { monthly_units: N("Units/month"), monthly_bill: N("Bill ₹"), sanctioned_kw: N("Sanctioned load kW"), fixed_charge: N("Fixed charge ₹") }),
  fn("layout_spacing", "Row pitch / gap so tilted rows don't shade each other (winter 9 AM–3 PM), and how many modules fit on a roof.", { roof_length_m: N("Roof E–W length m"), roof_width_m: N("Roof N–S depth m"), tilt_deg: N("Tilt"), flush: { type: "boolean" } }),
  fn("battery_bank", "Battery bank for backup/off-grid: required kWh, series × parallel, PV for recharge, Deye model suggestion.", { daily_kwh: N("Backup energy per day kWh"), autonomy_days: N("Days of autonomy"), chemistry: S("lifepo4 | lead_acid"), peak_kw: N("Peak load kW") }, ["daily_kwh"]),
  // ---- write tools: queued for confirmation ----
  fn("add_expense", "Book an expense or vendor payable (needs confirmation). Category is auto-detected if omitted.", {
    description: S("What it was for"), amount: N("Amount excluding GST"), gst: N("GST amount"), vendor: S("Vendor"), category: S("Panels | Inverter | Battery | Structure | BOS | Installation | Transport | Other project cost | Rent | Salaries | Fuel & travel | Marketing | Office & utilities | Software & tools | Taxes & fees"), status: S("paid | payable"), due_date: S("ISO date if payable"),
  }, ["description", "amount"]),
  fn("add_prospect_as_lead", "Save a found prospect and create a CRM lead from it (needs confirmation).", { name: S("Business name"), phone: S("Phone"), type: S("factory | warehouse | …"), address: S("Address"), city: S("City"), lat: N("Latitude"), lng: N("Longitude"), est_kw: N("Estimated kW"), osm_id: S("OSM id from find_prospects") }, ["name", "phone"]),
  fn("add_note", "Save a note, optionally on a lead (needs confirmation).", { body: S("Note text"), title: S("Title"), lead_id: S("Lead id") }, ["body"]),
  fn("add_reminder", "Create a reminder at a date-time, optionally for a lead (needs confirmation).", { title: S("What to do"), due_at: S("ISO date-time"), lead_id: S("Lead id"), notes: S("Details"), priority: S("low | normal | high") }, ["title", "due_at"]),
  fn("set_disposition", "Record a call outcome on a lead; auto-creates the right reminder (needs confirmation).", {
    lead_id: S("Lead id"), disposition: S("interested | call_not_picked | call_tomorrow | call_again | busy | in_future | need_quotation | quotation_sent | irrelevant"), note: S("Note"), remind_at: S("ISO date-time (required for in_future)"),
  }, ["lead_id", "disposition"]),
  fn("set_labels", "Set labels / important flag on a lead (needs confirmation).", { lead_id: S("Lead id"), labels: { type: "array", items: { type: "string" } }, important: { type: "boolean" } }, ["lead_id"]),
  fn("update_paperwork", "Mark a paperwork item done/undone on a lead (needs confirmation).", { lead_id: S("Lead id"), key: S("site_survey | electricity_bill | id_proof | property_document | pm_surya_ghar_application | discom_netmeter_application | quotation_accepted | advance_received | sld_drawing | installation_done | commissioning_report | netmeter_installed | subsidy_claimed | warranty_handover"), done: { type: "boolean" }, note: S("Note") }, ["lead_id", "key", "done"]),
  fn("generate_sld", "Create an SLD (single line diagram) drawing with BOM, cable, earthing & protection schedules (needs confirmation). Opens in the SLD designer.", {
    kw: N("Inverter kW"), system_type: S("ongrid | hybrid | offgrid"), client_name: S("Client name"), client_address: S("Site address"), lead_id: S("Lead id"), battery_kwh: N("Battery kWh"), phase: N("1 or 3"),
  }, ["kw", "system_type", "client_name"]),
  fn("remember_fact", "Save an owner preference/rule for future answers (needs confirmation).", { fact: S("The fact, e.g. 'Default margin 15% on residential'"), topic: S("pricing | messaging | payments | general") }, ["fact"]),
  fn("create_lead", "Create a new CRM lead (needs confirmation).", {
    name: S("Customer name"), phone: S("Phone number"), city: S("City"), segment: S("residential | commercial | industrial | resco"),
    systemType: S("ongrid | hybrid | offgrid"), requiredKW: N("Required kW"), monthlyBill: N("Monthly bill INR"),
    source: S("website | calculator | call | referral | walk-in | franchise | other"), notes: S("Notes"), nextFollowUpAt: S("ISO date-time of next follow-up"),
  }, ["name", "phone"]),
  fn("log_activity", "Log a call / WhatsApp / visit / note on a lead, optionally with the next follow-up (needs confirmation).", {
    lead_id: S("Lead id"), type: S("call | whatsapp | email | visit | survey | note"), outcome: S("Short outcome"), notes: S("Notes"), nextFollowUpAt: S("ISO date-time"),
  }, ["lead_id", "type"]),
  fn("set_followup", "Set or change a lead's next follow-up date (needs confirmation).", { lead_id: S("Lead id"), at: S("ISO date-time") }, ["lead_id", "at"]),
  fn("move_stage", "Move a lead to another pipeline stage (needs confirmation).", { lead_id: S("Lead id"), stage: S("new | contacted | survey_scheduled | survey_done | quoted | negotiation | won | lost"), lostReason: S("Reason if lost") }, ["lead_id", "stage"]),
  fn("create_sales_doc", "Create a quotation, proforma or tax invoice (needs confirmation). Rates exclude GST.", {
    type: S("quotation | proforma | invoice"),
    customer_name: S("Customer name"), customer_phone: S("Customer phone"), customer_address: S("Billing address"), customer_state: S("State, e.g. Jharkhand"), customer_gstin: S("GSTIN if B2B"),
    items: { type: "array", items: ITEM },
    discountPct: N("Overall discount %"), notes: S("Notes shown on the document"), lead_id: S("Linked lead id (optional)"), validDays: N("Validity in days for quotations (default 7)"),
  }, ["type", "customer_name", "items"]),
  fn("convert_doc", "Convert a document, e.g. quotation → proforma or invoice (needs confirmation).", { doc_id: S("Document id"), to: S("proforma | invoice | delivery_challan | credit_note") }, ["doc_id", "to"]),
  fn("record_payment", "Record a payment received against an invoice (needs confirmation).", {
    doc_id: S("Invoice id"), amount: N("Amount INR"), mode: S("cash | upi | bank | cheque | loan"), reference: S("UTR / cheque no."), notes: S("Notes"),
  }, ["doc_id", "amount"]),
];

export const WRITE_TOOLS = new Set(["create_lead", "log_activity", "set_followup", "move_stage", "create_sales_doc", "convert_doc", "record_payment", "add_note", "add_reminder", "set_disposition", "set_labels", "update_paperwork", "generate_sld", "remember_fact", "add_expense", "add_prospect_as_lead"]);

/* ------------------------------------------------------------------ */
/* Pure helpers                                                        */
/* ------------------------------------------------------------------ */
export function calcDeal(a: { cost: number; gst_rate: number; target_margin_pct?: number; min_margin_pct?: number; client_offer?: number; client_offer_incl_gst?: number }) {
  const g = a.gst_rate ?? 0.05;
  const target = (a.target_margin_pct ?? 15) / 100;
  const floorM = (a.min_margin_pct ?? 7) / 100;
  const list = a.cost / (1 - target);
  const floor = a.cost / (1 - floorM);
  const offer = a.client_offer ?? (a.client_offer_incl_gst ? a.client_offer_incl_gst / (1 + g) : undefined);
  const r = (n: number) => Math.round(n);
  const out: Record<string, unknown> = {
    cost_ex_gst: r(a.cost),
    list_price_ex_gst: r(list), list_price_incl_gst: r(list * (1 + g)), list_margin_pct: +(target * 100).toFixed(1),
    floor_price_ex_gst: r(floor), floor_price_incl_gst: r(floor * (1 + g)), floor_margin_pct: +(floorM * 100).toFixed(1),
    negotiation_ladder_ex_gst: [r(list), r(list - (list - floor) * 0.4), r(list - (list - floor) * 0.75), r(floor)],
  };
  if (offer) {
    const m = (offer - a.cost) / offer;
    out.offer_ex_gst = r(offer);
    out.offer_incl_gst = r(offer * (1 + g));
    out.offer_margin_pct = +(m * 100).toFixed(1);
    out.offer_profit = r(offer - a.cost);
    out.verdict = offer >= list ? "ACCEPT — at or above list" : offer >= floor ? "NEGOTIABLE — above floor, counter between offer and list" : offer >= a.cost ? "BELOW FLOOR — counter at floor or add value instead of discount" : "LOSS — reject";
  }
  return out;
}

export function solarSizing(a: { monthly_bill?: number; monthly_units?: number; tariff?: number; segment?: string }) {
  const tariff = a.tariff ?? 7;
  const units = a.monthly_units ?? (a.monthly_bill ? a.monthly_bill / tariff : 0);
  if (!units) return { error: "Need monthly_bill or monthly_units" };
  const genPerKwDay = 4.2; // Jharkhand average
  const kw = Math.max(1, Math.ceil((units / (genPerKwDay * 30)) * 2) / 2);
  const annualUnits = Math.round(kw * genPerKwDay * 365);
  const res: Record<string, unknown> = {
    recommended_kw: kw, monthly_units: Math.round(units), annual_generation_units: annualUnits,
    annual_savings_inr: Math.round(annualUnits * tariff), roof_area_sqft: Math.round(kw * 80), panels_590wp: Math.ceil((kw * 1000) / 590),
    note: "Estimate: 4.2 units/kW/day; confirm with site survey (shadow, roof, sanction load).",
  };
  if (!a.segment || a.segment === "residential") {
    const s = kw <= 2 ? kw * 30000 : kw < 3 ? 60000 + (kw - 2) * 18000 : 78000;
    res.pm_surya_ghar_subsidy_indicative = Math.round(Math.min(78000, s));
    res.subsidy_note = "Central subsidy (PM Surya Ghar) for residential on-grid: ₹30k/kW up to 2 kW, ₹18k for the 3rd kW, max ₹78k. Verify current rules with web_research.";
  }
  return res;
}

export function comboCheck(inverterKw: number, batteryKwh: number) {
  const ok = batteryKwh >= inverterKw && inverterKw > 0;
  return { eligible: ok, inverter_kw: inverterKw, battery_kwh: batteryKwh, needed_kwh: inverterKw, message: ok ? "10-year warranty on both inverter and battery" : `Add at least ${+(inverterKw - batteryKwh).toFixed(2)} kWh more battery to qualify` };
}

function priceLookup(pricing: PricingSnapshot | undefined, query: string) {
  if (!pricing?.lines?.length) return { error: "Price list not available in this request." };
  // Fuzzy: stems (battery ~ batteries), score by words matched, keep the best-scoring rows.
  const stem = (w: string) => (w.length > 5 ? w.slice(0, w.length - 2) : w);
  const words = query.toLowerCase().replace(/(\d)\s*kw/g, "$1 kw").split(/[\s,+/]+/).filter((w) => w && !["ka", "ki", "ke", "aur", "and", "price", "rate", "mera", "client"].includes(w));
  const scored = pricing.lines.flatMap((l) =>
    l.rows.map((r) => {
      const hay = `${l.label} ${r.rating} ${r.model} ${r.spec} ${r.kind}`.toLowerCase().replace(/(\d)\s*kw/g, "$1 kw");
      const score = words.filter((w) =>
        /^\d+(\.\d+)?$/.test(w)
          ? new RegExp(`(^|[^\\d.])${w.replace(".", "\\.")}(?![\\d.])`).test(hay) // "5" must not match "15" or "5.12"
          : /\d/.test(w)
            ? hay.includes(w) // model codes like sun-8k: exact
            : hay.includes(stem(w)),
      ).length;
      return { l, r, score };
    }),
  );
  const best = Math.max(0, ...scored.map((x) => x.score));
  const need = Math.max(1, Math.ceil(words.length * 0.6));
  const hits = scored
    .filter((x) => x.score === best && best >= need)
    .map(({ l, r }) => ({ l, r }))
      .map(({ l, r }) => {
        const cost = r.cost ?? r.dist;
        return {
          line: l.label, model: r.model, rating: r.rating, spec: r.spec, gst_pct: Math.round(l.gst * 100),
          our_cost_ex_gst: cost || null, our_cost_incl_gst: cost ? Math.round(cost * (1 + l.gst)) : null,
          client_price_ex_gst: r.client ?? null, client_price_incl_gst: r.client ? Math.round(r.client * (1 + l.gst)) : null,
          margin: r.client && cost ? `${inr(r.client - cost)} (${(((r.client - cost) / r.client) * 100).toFixed(1)}%)` : null,
          priced: Boolean(cost),
        };
      });
  return hits.length ? { matches: hits.slice(0, 6), total: hits.length, ...(hits.length > 6 ? { note: "More matches — ask with a more specific model." } : {}) } : { matches: [], note: `No model matches "${query}". Lines: ${pricing.lines.map((l) => l.label).join("; ")}` };
}

// Web research is the most expensive call: cache successful results (news 3 h, others 6 h).
const webCache = new Map<string, { at: number; out: { findings: string; sources: { url: string }[] } }>();
export async function webResearch(query: string, kind: string) {
  const ck = `${kind}|${query.toLowerCase().trim()}`;
  const hit = webCache.get(ck);
  if (hit && Date.now() - hit.at < (kind === "news" ? 3 : 6) * 3600e3) return { ...hit.out, cached: true };
  const out = await webResearchLive(query, kind);
  if ("findings" in out && out.findings) {
    webCache.set(ck, { at: Date.now(), out: out as { findings: string; sources: { url: string }[] } });
    if (webCache.size > 200) webCache.delete(webCache.keys().next().value!);
  }
  return out;
}

async function webResearchLive(query: string, kind: string) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return { error: "Web research is not configured (GROQ_API_KEY missing)." };
  const instruction =
    kind === "price"
      ? "Find current Indian market prices. Return: a short table of sellers/sources with price and date, then MIN, MAX and AVERAGE in INR, and note whether prices include GST. Only use figures you actually found."
      : kind === "news"
        ? "Find the most important recent solar-industry news for an Indian (Jharkhand) solar EPC business: policy, subsidy, tariffs, module/inverter prices, net-metering, DISCOM rules. 5-8 items, each with date, one-line impact and source link. Newest first."
        : "Research this for an Indian solar EPC business. Give key findings, numbers with sources, and practical implications.";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60000); // browser search typically takes 20–40 s
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.GROQ_SEARCH_MODEL || "openai/gpt-oss-120b",
        temperature: 0.2,
        max_tokens: 1800,
        reasoning_effort: "low",
        tools: [{ type: "browser_search" }],
        messages: [
          { role: "system", content: `${instruction} Always include source URLs. Today is ${new Date().toISOString().slice(0, 10)}.` },
          { role: "user", content: query },
        ],
      }),
    });
    const NO_FACTS = " Do NOT state any facts, figures or news from memory — tell the user live research is unavailable and to retry.";
    if (res.status === 429) return { error: `Web research is rate-limited right now.${NO_FACTS}` };
    if (!res.ok) return { error: `Web research failed (${res.status}).${NO_FACTS}` };
    const data = await res.json();
    const msg = data.choices?.[0]?.message ?? {};
    const findings = String(msg.content ?? "").replace(/【[^】]*】/g, "");
    // Groq browser_search returns its sources in executed_tools[].search_results, not inline in the text.
    const toolUrls = ((msg.executed_tools ?? []) as { search_results?: { results?: { url?: string }[] } }[]).flatMap((t) => t.search_results?.results?.map((x) => x.url ?? "") ?? []);
    const urls = [...new Set([...(findings.match(/https?:\/\/[^\s)\]>"'*]+/g) ?? []), ...toolUrls].filter((u) => /^https?:\/\//.test(u)))].slice(0, 8);
    if (!findings.trim() || !urls.length) return { error: "Web research returned no sourced results. Do NOT state any facts, figures or news — tell the user research is unavailable right now." };
    return { findings, sources: urls.map((url) => ({ url })) };
  } catch {
    return { error: "Web research timed out. Do NOT state any facts, figures or news from memory — tell the user to retry." };
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* Write-action previews and executors                                 */
/* ------------------------------------------------------------------ */
function docTotals(items: { qty: number; rate: number; gstRate: number }[], discountPct = 0) {
  const sub = items.reduce((a, i) => a + i.qty * i.rate, 0) * (1 - discountPct / 100);
  const gst = items.reduce((a, i) => a + i.qty * i.rate * (1 - discountPct / 100) * i.gstRate, 0);
  return { sub, gst, total: sub + gst };
}

function previewOf(tool: string, a: Record<string, unknown>): { title: string; preview: string[] } {
  switch (tool) {
    case "create_lead":
      return { title: "Create lead", preview: [`${a.name} · ${a.phone}`, [a.city, a.segment, a.requiredKW && `${a.requiredKW} kW`, a.systemType].filter(Boolean).join(" · ")].filter(Boolean) as string[] };
    case "log_activity":
      return { title: `Log ${a.type}`, preview: [String(a.outcome ?? a.notes ?? ""), a.nextFollowUpAt ? `Next follow-up: ${new Date(String(a.nextFollowUpAt)).toLocaleString("en-IN")}` : ""].filter(Boolean) };
    case "set_followup":
      return { title: "Set follow-up", preview: [new Date(String(a.at)).toLocaleString("en-IN")] };
    case "move_stage":
      return { title: "Move stage", preview: [`→ ${a.stage}${a.lostReason ? ` (${a.lostReason})` : ""}`] };
    case "create_sales_doc": {
      const items = (a.items as { description: string; qty: number; rate: number; gstRate: number }[]) ?? [];
      const t = docTotals(items, Number(a.discountPct ?? 0));
      return {
        title: `Create ${a.type}`,
        preview: [
          `${a.customer_name}${a.customer_phone ? ` · ${a.customer_phone}` : ""}`,
          ...items.map((i) => `${i.qty} × ${i.description} @ ${inr(i.rate)} + ${Math.round(i.gstRate * 100)}% GST`),
          `${a.discountPct ? `Discount ${a.discountPct}% · ` : ""}Taxable ${inr(t.sub)} · GST ${inr(t.gst)} · Total ${inr(t.total)}`,
        ],
      };
    }
    case "convert_doc":
      return { title: `Convert to ${a.to}`, preview: [`Document ${a.doc_id}`] };
    case "record_payment":
      return { title: "Record payment", preview: [`${inr(Number(a.amount))} via ${a.mode ?? "bank"}${a.reference ? ` · ${a.reference}` : ""}`] };
    case "add_note":
      return { title: "Add note", preview: [String(a.title ?? ""), String(a.body ?? "").slice(0, 160)].filter(Boolean) };
    case "add_reminder":
      return { title: "Add reminder", preview: [String(a.title), new Date(String(a.due_at)).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })] };
    case "set_disposition":
      return { title: "Record call outcome", preview: [String(a.disposition).replace(/_/g, " "), a.remind_at ? `Remind: ${new Date(String(a.remind_at)).toLocaleString("en-IN")}` : "Reminder set automatically", String(a.note ?? "")].filter(Boolean) };
    case "set_labels":
      return { title: "Update labels", preview: [((a.labels as string[]) ?? []).join(", ") || "—", a.important !== undefined ? `Important: ${a.important ? "yes" : "no"}` : ""].filter(Boolean) };
    case "update_paperwork":
      return { title: "Update paperwork", preview: [`${calc.PAPERWORK_LABELS[String(a.key)] ?? a.key}: ${a.done ? "done ✓" : "pending"}`] };
    case "generate_sld":
      return { title: "Create SLD drawing", preview: [`${a.kw} kW ${a.system_type} — ${a.client_name}`, String(a.client_address ?? "")].filter(Boolean) };
    case "remember_fact":
      return { title: "Remember", preview: [String(a.fact)] };
    case "add_expense":
      return { title: a.status === "payable" ? "Add vendor payable" : "Add expense", preview: [`${a.description}${a.vendor ? ` · ${a.vendor}` : ""}`, `${inr(Number(a.amount))}${a.gst ? ` + GST ${inr(Number(a.gst))}` : ""}${a.category ? ` · ${a.category}` : ""}`] };
    case "add_prospect_as_lead":
      return { title: "Add prospect as lead", preview: [`${a.name} · ${a.phone}`, [a.city, a.est_kw && `~${a.est_kw} kW`].filter(Boolean).join(" · ")].filter(Boolean) as string[] };
    default:
      return { title: tool, preview: [] };
  }
}

export async function executeWrite(session: Session, tool: string, a: Record<string, unknown>) {
  const clean = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "" && v !== null));
  switch (tool) {
    case "create_lead": {
      const { lead } = await backend<{ lead: { _id: string; leadNo?: string } }>(session, "/leads", {
        body: clean({ name: a.name, phone: a.phone, city: a.city, segment: a.segment, systemType: a.systemType, requiredKW: a.requiredKW, monthlyBill: a.monthlyBill, source: a.source ?? "call", notes: a.notes, nextFollowUpAt: a.nextFollowUpAt }),
      });
      return { message: `Lead created${lead?.leadNo ? ` (${lead.leadNo})` : ""}`, href: lead?._id ? `/admin/crm/leads/${lead._id}` : undefined };
    }
    case "log_activity":
      await backend(session, `/leads/${a.lead_id}/activities`, { body: clean({ type: a.type, outcome: a.outcome, notes: a.notes, nextFollowUpAt: a.nextFollowUpAt, completedAt: new Date().toISOString() }) });
      return { message: "Activity logged", href: `/admin/crm/leads/${a.lead_id}` };
    case "set_followup":
      await backend(session, `/leads/${a.lead_id}`, { method: "PATCH", body: { nextFollowUpAt: a.at } });
      return { message: "Follow-up set", href: `/admin/crm/leads/${a.lead_id}` };
    case "move_stage":
      await backend(session, `/leads/${a.lead_id}/stage`, { method: "PATCH", body: clean({ stage: a.stage, lostReason: a.lostReason }) });
      return { message: `Moved to ${a.stage}`, href: `/admin/crm/leads/${a.lead_id}` };
    case "create_sales_doc": {
      const items = (a.items as { description: string; qty: number; rate: number; gstRate: number; unit?: string; hsn?: string }[]).map((i) => clean({ description: i.description, qty: i.qty, rate: i.rate, gstRate: i.gstRate, unit: i.unit ?? "Nos", hsn: i.hsn }));
      const validTill = a.type === "quotation" ? new Date(Date.now() + Number(a.validDays ?? 7) * 864e5).toISOString() : undefined;
      const body = clean({
        type: a.type, items, discountPct: a.discountPct ?? 0, notes: a.notes, lead: a.lead_id, validTill,
        customer: clean({ name: a.customer_name, phone: a.customer_phone, billingAddress: a.customer_address, state: a.customer_state ?? "Jharkhand", gstin: a.customer_gstin }),
      });
      const data = await backend<{ doc?: { _id: string; docNo?: string } }>(session, "/sales-docs", { body });
      const doc = data.doc;
      const seg = { quotation: "quotations", proforma: "proforma", invoice: "invoices" }[String(a.type)] ?? "quotations";
      return { message: `${a.type} created${doc?.docNo ? ` — ${doc.docNo}` : ""}`, href: doc?._id ? `/admin/erp/sales/${seg}/${doc._id}` : undefined };
    }
    case "convert_doc": {
      const data = await backend<{ doc?: { _id: string; docNo?: string } }>(session, `/sales-docs/${a.doc_id}/convert`, { body: { to: a.to } });
      return { message: `Converted to ${a.to}${data.doc?.docNo ? ` — ${data.doc.docNo}` : ""}` };
    }
    case "record_payment":
      await backend(session, `/sales-docs/${a.doc_id}/payments`, { body: clean({ amount: a.amount, mode: a.mode ?? "bank", reference: a.reference, notes: a.notes }) });
      return { message: `Payment of ${inr(Number(a.amount))} recorded` };
    case "add_note": {
      await backend(session, "/notes", { body: clean({ body: a.body, title: a.title, lead: a.lead_id }) });
      return { message: "Note saved", href: a.lead_id ? `/admin/crm/leads/${a.lead_id}` : undefined };
    }
    case "add_reminder": {
      await backend(session, "/reminders", { body: clean({ title: a.title, dueAt: a.due_at, lead: a.lead_id, notes: a.notes, priority: a.priority }) });
      return { message: `Reminder set for ${new Date(String(a.due_at)).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`, href: "/admin/today" };
    }
    case "set_disposition": {
      const d = await backend<{ reminder?: { dueAt: string } }>(session, `/leads/${a.lead_id}/disposition`, { method: "PATCH", body: clean({ disposition: a.disposition, note: a.note, remindAt: a.remind_at }) });
      return { message: `Saved${d.reminder ? ` — reminder ${new Date(d.reminder.dueAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}` : ""}`, href: `/admin/crm/leads/${a.lead_id}` };
    }
    case "set_labels":
      await backend(session, `/leads/${a.lead_id}`, { method: "PATCH", body: clean({ labels: a.labels, important: a.important }) });
      return { message: "Labels updated", href: `/admin/crm/leads/${a.lead_id}` };
    case "update_paperwork":
      await backend(session, `/leads/${a.lead_id}/paperwork`, { method: "PATCH", body: clean({ key: a.key, done: a.done, note: a.note }) });
      return { message: "Paperwork updated", href: `/admin/crm/leads/${a.lead_id}` };
    case "generate_sld": {
      const kw = Number(a.kw);
      const systemType = (String(a.system_type) as "ongrid" | "hybrid" | "offgrid") ?? "hybrid";
      const bom = calc.buildBom({ kw, systemType, phase: a.phase as 1 | 3 | undefined, batteryKwh: a.battery_kwh as number | undefined });
      const data = { template: "auto", kw, systemType, phase: bom.phase, batteryKwh: a.battery_kwh, client: { name: a.client_name, address: a.client_address }, generatedAt: new Date().toISOString() };
      const { drawing } = await backend<{ drawing: { _id: string; drawingNo: string } }>(session, "/drawings", { body: clean({ title: `${kw}kW ${systemType === "ongrid" ? "On-Grid" : systemType === "hybrid" ? "Hybrid" : "Off-Grid"} Solar Power Plant SLD & Wiring Diagram`, lead: a.lead_id, data }) });
      return { message: `SLD ${drawing.drawingNo} created`, href: `/admin/tools/sld?id=${drawing._id}` };
    }
    case "remember_fact":
      await backend(session, "/agent-memory", { body: clean({ fact: a.fact, topic: a.topic }) });
      return { message: "Remembered" };
    case "add_expense":
      await backend(session, "/expenses", { body: clean({ description: a.description, amount: a.amount, gst: a.gst, vendor: a.vendor, category: a.category, status: a.status ?? "paid", dueDate: a.due_date }) });
      return { message: "Expense booked", href: "/admin/accounts" };
    case "add_prospect_as_lead": {
      const { prospect } = await backend<{ prospect: { _id: string } }>(session, "/prospects", { body: clean({ osmId: a.osm_id, name: a.name, phone: a.phone, type: a.type, address: a.address, city: a.city, lat: a.lat, lng: a.lng, estKw: a.est_kw }) });
      const { lead } = await backend<{ lead: { _id: string; leadNo?: string } }>(session, `/prospects/${prospect._id}/convert`, { body: { phone: a.phone } });
      return { message: `Lead created${lead.leadNo ? ` — ${lead.leadNo}` : ""}`, href: `/admin/crm/leads/${lead._id}` };
    }
    default:
      throw new Error(`Unknown action ${tool}`);
  }
}

/* ------------------------------------------------------------------ */
/* Dispatcher used inside the agent loop                               */
/* ------------------------------------------------------------------ */
export async function runTool(ctx: Ctx, name: string, a: Record<string, unknown>): Promise<unknown> {
  const s = ctx.session;
  if (WRITE_TOOLS.has(name)) {
    const id = `act_${Date.now().toString(36)}_${ctx.pending.length}`;
    const { title, preview } = previewOf(name, a);
    ctx.pending.push({ id, tool: name, args: a, title, preview });
    return { status: "QUEUED_FOR_CONFIRMATION", action_id: id, note: "Not done yet. Tell the user to review and press Confirm." };
  }
  switch (name) {
    case "today_plan": {
      const [overdue, today, fresh] = await Promise.all([
        backend<{ leads: Record<string, unknown>[] }>(s, "/leads?due=overdue&limit=25"),
        backend<{ leads: Record<string, unknown>[] }>(s, "/leads?due=today&limit=25"),
        backend<{ leads: Record<string, unknown>[] }>(s, "/leads?stage=new&limit=15"),
      ]);
      const rem = await backend<{ reminders: Record<string, unknown>[] }>(s, "/reminders?due=until_today").catch(() => ({ reminders: [] }));
      return {
        reminders: rem.reminders.slice(0, 25).map((r) => ({ id: r._id, title: r.title, dueAt: r.dueAt, priority: r.priority, lead: r.lead && { id: (r.lead as { _id: string })._id, name: (r.lead as { name: string }).name, phone: (r.lead as { phone: string }).phone } })),
        overdue: overdue.leads.map(leadView), due_today: today.leads.map(leadView), new_untouched: fresh.leads.map(leadView),
      };
    }
    case "search_leads": {
      const q = new URLSearchParams({ limit: "15" });
      if (a.query) q.set("search", String(a.query));
      if (a.stage) q.set("stage", String(a.stage));
      const { leads, total } = await backend<{ leads: Record<string, unknown>[]; total: number }>(s, `/leads?${q}`);
      return { total, leads: leads.map(leadView) };
    }
    case "get_lead": {
      const [lead, acts] = await Promise.all([
        backend<{ lead: Record<string, unknown> }>(s, `/leads/${a.lead_id}`),
        backend<{ activities?: Record<string, unknown>[] }>(s, `/leads/${a.lead_id}/activities`).catch(() => ({ activities: [] })),
      ]);
      return { lead: lead.lead ?? lead, activities: (acts.activities ?? []).slice(0, 15).map((x) => ({ type: x.type, outcome: x.outcome, notes: x.notes, at: x.completedAt ?? x.createdAt })) };
    }
    case "list_sales_docs": {
      const q = new URLSearchParams();
      for (const k of ["type", "status"]) if (a[k]) q.set(k, String(a[k]));
      if (a.query) q.set("q", String(a.query));
      const { docs } = await backend<{ docs: Record<string, unknown>[] }>(s, `/sales-docs?${q}`);
      return {
        count: docs.length,
        docs: docs.slice(0, 25).map((d) => ({ id: d._id, type: d.type, docNo: d.docNo, date: d.date, customer: (d.customer as { name?: string; phone?: string })?.name, phone: (d.customer as { phone?: string })?.phone, total: d.total, paid: d.amountPaid, status: d.status })),
      };
    }
    case "get_sales_doc":
      return backend(s, `/sales-docs/${a.doc_id}`);
    case "get_dashboard":
      return backend(s, "/dashboard/summary");
    case "get_erp_summary":
      return backend(s, "/erp/summary");
    case "get_analytics": {
      const d = await backend<Record<string, unknown>>(s, `/analytics?months=${Number(a.months ?? 3)}`);
      const { kpis, trend, funnel, lostReasons, aging, insights, quotes, pipeline } = d as Record<string, unknown>;
      return { kpis, trend, funnel, lostReasons, aging, insights, quotes, pipeline };
    }
    case "list_products": {
      const { products } = await backend<{ products: Record<string, unknown>[] }>(s, "/products");
      const words = String(a.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
      return products
        .filter((p) => words.every((w) => `${p.name} ${p.modelNo ?? ""} ${p.brand ?? ""} ${p.category}`.toLowerCase().includes(w)))
        .slice(0, 30)
        .map((p) => ({ id: p._id, sku: p.sku, name: p.name, brand: p.brand, modelNo: p.modelNo, category: p.category, purchasePrice: p.purchasePrice, salePrice: p.salePrice, gstRate: p.gstRate, onHand: p.onHand }));
    }
    case "price_lookup":
      return priceLookup(ctx.pricing, String(a.query ?? ""));
    case "combo_check":
      return comboCheck(Number(a.inverter_kw), Number(a.battery_kwh));
    case "calc_deal":
      return calcDeal(a as Parameters<typeof calcDeal>[0]);
    case "solar_sizing":
      return solarSizing(a as Parameters<typeof solarSizing>[0]);
    case "web_research":
      return webResearch(String(a.query ?? ""), String(a.kind ?? "research"));
    case "market_price":
      return webResearch(`${a.item} price India ${new Date().getFullYear()} (dealers, e-commerce, EPC quotes)`, "price");
    case "competitor_scan":
      return webResearch(`Top rooftop solar EPC installers in ${a.area ?? "Ranchi, Jharkhand"}: pricing per kW, brands, offers, reviews`, "research");
    case "subsidy_policy":
      return webResearch(String(a.topic), "research");
    case "news_digest":
      return webResearch(`India solar industry news this week${a.focus ? ` ${a.focus}` : ""}`, "news");
    case "tender_watch":
      return webResearch(`Open solar tenders ${a.area ?? "Jharkhand"} JREDA rooftop / government ${new Date().getFullYear()}`, "research");
    case "business_report": {
      const now = new Date();
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);
      if (a.period === "week") start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
      if (a.period === "month") start.setDate(1);
      const len = now.getTime() - start.getTime();
      const prevFrom = a.period === "month" ? new Date(start.getFullYear(), start.getMonth() - 1, 1) : new Date(start.getTime() - (a.period === "week" ? 7 : 1) * 864e5);
      const prevTo = new Date(prevFrom.getTime() + len);
      const q = (f: Date, t: Date) => backend<Record<string, unknown>>(s, `/reports/summary?from=${f.toISOString()}&to=${t.toISOString()}`);
      const [cur, prev] = await Promise.all([q(start, now), q(prevFrom, prevTo)]);
      return { period: a.period, current: cur, previous_same_length: { leads: prev.leads, won: prev.won, collections: prev.collections, quotes: prev.quotes, activity: prev.activity, expenses: prev.expenses } };
    }
    case "ai_alerts": {
      const end = new Date();
      const from = new Date(end.getTime() - 7 * 864e5);
      const [sum, rem] = await Promise.all([
        backend<{ pipeline: { stale: number; no_followup: number; byStage: { stage: string; count: number }[] }; payables: { overdue: number; total: number }; bySource: { source: string; leads: number; won: number }[] }>(s, `/reports/summary?from=${from.toISOString()}&to=${end.toISOString()}`),
        backend<{ reminders: Record<string, unknown>[] }>(s, "/reminders?due=overdue").catch(() => ({ reminders: [] })),
      ]);
      const alerts: string[] = [];
      if (rem.reminders.length) alerts.push(`RED: ${rem.reminders.length} overdue follow-ups (${rem.reminders.slice(0, 4).map((r) => (r.lead as { name?: string })?.name ?? r.title).join(", ")})`);
      if (sum.pipeline.stale) alerts.push(`AMBER: ${sum.pipeline.stale} open leads idle 7+ days`);
      if (sum.pipeline.no_followup) alerts.push(`AMBER: ${sum.pipeline.no_followup} open leads have no next follow-up`);
      if (sum.payables.overdue) alerts.push(`RED: ${sum.payables.overdue} vendor payables overdue (open total ${inr(sum.payables.total)})`);
      const fu = sum.pipeline.byStage.find((x) => x.stage === "followup")?.count ?? 0;
      if (fu >= 5) alerts.push(`AMBER: ${fu} deals stuck in Follow-up`);
      const best = [...sum.bySource].filter((x) => x.leads >= 3).sort((x, y) => y.won / y.leads - x.won / x.leads)[0];
      if (best?.won) alerts.push(`GREEN: best source this week ${best.source} (${best.won}/${best.leads} won)`);
      return { alerts: alerts.length ? alerts : ["No alerts right now."] };
    }
    case "receivables_aging": {
      const { docs } = await backend<{ docs: Record<string, unknown>[] }>(s, "/sales-docs?type=invoice&status=issued,partially_paid");
      const now = Date.now();
      const open = docs.map((d) => ({ docNo: d.docNo, customer: (d.customer as { name?: string })?.name, phone: (d.customer as { phone?: string })?.phone, balance: Number(d.total ?? 0) - Number(d.amountPaid ?? 0) - Number(d.amountCredited ?? 0), age_days: Math.floor((now - new Date(String(d.date)).getTime()) / 864e5) })).filter((d) => d.balance > 0.5);
      const bucket = (lo: number, hi: number) => open.filter((d) => d.age_days >= lo && d.age_days <= hi).reduce((t, d) => t + d.balance, 0);
      return { total: open.reduce((t, d) => t + d.balance, 0), buckets: { "0-30": bucket(0, 30), "31-60": bucket(31, 60), "61-90": bucket(61, 90), "90+": bucket(91, 1e9) }, oldest_first: open.sort((x, y) => y.age_days - x.age_days).slice(0, 15) };
    }
    case "project_profit":
      return backend(s, "/reports/project-profit");
    case "route_plan": {
      const names = ((a.stops as string[]) ?? []).filter(Boolean);
      const unknown = names.filter((n) => !cityOf(n));
      const stops = names.filter((n) => cityOf(n)).map((n, i) => ({ id: String(i), name: n, pt: approxPoint(`${i}-${n}`, n)! }));
      if (!stops.length) return { error: `Unknown places: ${names.join(", ")}. Known: ${Object.keys(CITIES).join(", ")}` };
      const r = optimiseRoute(CITIES[DEPOT], stops, a.return_to_office !== false);
      return { order: r.order.map((x) => x.name), km: r.km, hours: r.hours, fuel_litres: r.fuelLitres, saved_km_vs_listed: r.asListedKm - r.km, exact: r.exact, maps: mapsDirections(CITIES[DEPOT], r.order), unknown_places: unknown };
    }
    case "find_prospects": {
      const types = ((a.types as string[]) ?? []).filter((t): t is TypeId => PROSPECT_TYPES.some((p) => p.id === t));
      const r = await searchProspects(String(a.place), Math.min(15, Math.max(1, Number(a.radius_km) || 5)), types.length ? types : ["factory", "warehouse", "hospital", "hotel", "school", "mall"]);
      return { place: r.place.label, found: r.prospects.length, top: r.prospects.slice(0, 12).map((p) => ({ osm_id: p.id, name: p.name, type: p.type, tier: p.tier, score: p.score, est_kw: p.estKw, roof_m2: p.roofM2, phone: p.mobile ?? p.phone, address: p.addr, lat: p.lat, lng: p.lon, maps: gmapsLink(p) })), note: "OpenStreetMap data (may be incomplete); kW is a rough roof-based estimate." };
    }
    case "bill_analysis":
      return calc.billAnalysis({ monthlyUnits: a.monthly_units as number | undefined, monthlyBill: a.monthly_bill as number | undefined, sanctionedKw: a.sanctioned_kw as number | undefined, fixedCharge: a.fixed_charge as number | undefined });
    case "layout_spacing":
      return { rows: calc.rowSpacing({ tiltDeg: a.tilt_deg as number | undefined }), ...(a.roof_length_m && a.roof_width_m ? { roof: calc.roofLayout({ roofLengthM: Number(a.roof_length_m), roofWidthM: Number(a.roof_width_m), tiltDeg: a.tilt_deg as number | undefined, flush: Boolean(a.flush) }) } : {}) };
    case "battery_bank":
      return calc.batteryBank({ dailyKwh: Number(a.daily_kwh), autonomyDays: a.autonomy_days as number | undefined, chemistry: a.chemistry as "lifepo4" | "lead_acid" | undefined, peakKw: a.peak_kw as number | undefined });
    case "make_plan":
      return { ok: true, note: "Plan shown to the owner. Now execute the steps in order with tools; batch all write actions, they will be approved together." };
    case "recall":
      return backend(s, "/agent-memory").catch(() => ({ memories: [] }));
    case "list_reminders": {
      const q = new URLSearchParams();
      if (a.due && a.due !== "all") q.set("due", String(a.due));
      if (a.lead_id) q.set("lead", String(a.lead_id));
      const { reminders } = await backend<{ reminders: Record<string, unknown>[] }>(s, `/reminders?${q}`);
      return reminders.slice(0, 40).map((r) => ({ id: r._id, title: r.title, dueAt: r.dueAt, priority: r.priority, lead: r.lead && { id: (r.lead as { _id: string })._id, name: (r.lead as { name: string }).name, phone: (r.lead as { phone: string }).phone } }));
    }
    case "list_notes": {
      const q = new URLSearchParams();
      if (a.query) q.set("q", String(a.query));
      if (a.lead_id) q.set("lead", String(a.lead_id));
      const { notes } = await backend<{ notes: Record<string, unknown>[] }>(s, `/notes?${q}`);
      return notes.slice(0, 30).map((n) => ({ id: n._id, title: n.title, body: String(n.body).slice(0, 400), at: n.updatedAt, lead: (n.lead as { name?: string } | null)?.name }));
    }
    case "doc_checklist": {
      const { lead } = await backend<{ lead: { name: string; paperwork?: { key: string; done: boolean; doneAt?: string }[] } }>(s, `/leads/${a.lead_id}`);
      const list = Object.keys(calc.PAPERWORK_LABELS).map((k) => ({ key: k, label: calc.PAPERWORK_LABELS[k], done: lead.paperwork?.find((p) => p.key === k)?.done ?? false }));
      return { lead: lead.name, done: list.filter((x) => x.done).length, total: list.length, next_missing: list.filter((x) => !x.done).slice(0, 4).map((x) => x.label), items: list };
    }
    case "payment_followup": {
      const { docs } = await backend<{ docs: Record<string, unknown>[] }>(s, "/sales-docs?type=invoice&status=issued,partially_paid");
      return docs.slice(0, 30).map((d) => ({ id: d._id, docNo: d.docNo, date: d.date, customer: (d.customer as { name?: string })?.name, phone: (d.customer as { phone?: string })?.phone, total: d.total, paid: d.amountPaid, balance: Number(d.total ?? 0) - Number(d.amountPaid ?? 0) - Number(d.amountCredited ?? 0) }));
    }
    case "string_sizing":
      return calc.stringSizing({ modules: Number(a.modules), inverter: { ...(a.inverter_max_dc_v ? { maxDcV: Number(a.inverter_max_dc_v) } : {}), ...(a.mppt_min_v ? { mpptMin: Number(a.mppt_min_v) } : {}), ...(a.mppt_max_v ? { mpptMax: Number(a.mppt_max_v) } : {}), ...(a.mppts ? { mppts: Number(a.mppts) } : {}) } });
    case "cable_sizing":
      return calc.cableSizing({ current: Number(a.current), lengthM: Number(a.length_m), system: (a.system as "dc" | "ac1" | "ac3") ?? "dc", voltage: a.voltage as number | undefined, maxDropPct: a.max_drop_pct as number | undefined });
    case "protection_sizing":
      return calc.protectionSizing({ kw: Number(a.kw), phase: a.phase as 1 | 3 | undefined });
    case "roof_to_kw":
      return calc.roofToKw({ areaSqft: a.area_sqft as number | undefined, areaSqm: a.area_sqm as number | undefined, utilisation: a.utilisation as number | undefined });
    case "tilt_orientation":
      return calc.tiltOrientation({ tiltDeg: a.tilt_deg as number | undefined, azimuthDeg: a.azimuth_deg as number | undefined, shadePct: a.shade_pct as number | undefined });
    case "load_calc":
      return calc.loadCalc({ appliances: (a.appliances as { name: string; watt: number; qty?: number; hours?: number }[]) ?? [], backupHours: a.backup_hours as number | undefined });
    case "build_bom": {
      const prices = (ctx.pricing?.lines ?? []).flatMap((l) => l.rows.map((r) => ({ ...r, line: l.label, gst: l.gst })));
      return calc.buildBom({ kw: Number(a.kw), systemType: (a.system_type as "ongrid" | "hybrid" | "offgrid") ?? "ongrid", phase: a.phase as 1 | 3 | undefined, batteryKwh: a.battery_kwh as number | undefined, prices });
    }
    case "proposal_numbers":
      return calc.proposalNumbers({ kw: Number(a.kw), systemCost: Number(a.system_cost), tariff: a.tariff as number | undefined, subsidy: a.subsidy as number | undefined, loanPct: a.loan_pct as number | undefined, ratePct: a.rate_pct as number | undefined, tenureYears: a.tenure_years as number | undefined });
    case "gst_calc":
      return calc.gstCalc({ amount: Number(a.amount), rate: Number(a.rate), inclusive: Boolean(a.inclusive), interState: Boolean(a.inter_state) });
    case "install_checklist":
      return calc.installChecklist((a.system_type as "ongrid" | "hybrid" | "offgrid") ?? "ongrid");
    case "commissioning_report":
      return { report: calc.commissioningReportTemplate({ customer: String(a.customer), kw: Number(a.kw), systemType: String(a.system_type ?? "hybrid"), modules: Number(a.modules ?? 0), strings: String(a.strings ?? ""), inverter: String(a.inverter ?? ""), battery: a.battery as string | undefined }) };
    default:
      return { error: `Unknown tool ${name}` };
  }
}

export const STEP_LABEL: Record<string, string> = {
  today_plan: "Checking today's follow-ups", search_leads: "Searching leads", get_lead: "Reading lead history", list_sales_docs: "Looking up documents",
  get_sales_doc: "Reading document", get_dashboard: "Reading CRM dashboard", get_erp_summary: "Reading ERP summary", get_analytics: "Analysing growth data",
  list_products: "Checking product catalogue", price_lookup: "Checking your price list", combo_check: "Checking combo warranty", calc_deal: "Working out deal maths",
  solar_sizing: "Sizing the system", web_research: "Researching the web", create_lead: "Preparing new lead", log_activity: "Preparing activity log",
  set_followup: "Preparing follow-up", make_plan: "Planning the steps", recall: "Recalling your preferences", list_reminders: "Checking reminders", list_notes: "Searching notes",
  doc_checklist: "Checking paperwork", payment_followup: "Checking unpaid invoices", string_sizing: "Designing strings", cable_sizing: "Sizing cables", protection_sizing: "Sizing protection",
  roof_to_kw: "Calculating roof capacity", tilt_orientation: "Checking tilt & orientation", load_calc: "Calculating load", build_bom: "Building the BOM", proposal_numbers: "Working out savings & payback",
  gst_calc: "Calculating GST", install_checklist: "Preparing install checklist", commissioning_report: "Drafting commissioning report", market_price: "Researching market prices",
  competitor_scan: "Scanning competitors", subsidy_policy: "Checking subsidy & policy", news_digest: "Collecting solar news", tender_watch: "Looking for tenders",
  add_note: "Preparing note", add_reminder: "Preparing reminder", set_disposition: "Preparing call outcome", set_labels: "Preparing labels", update_paperwork: "Preparing paperwork update",
  generate_sld: "Preparing SLD drawing", remember_fact: "Preparing to remember", business_report: "Building the report", ai_alerts: "Checking alerts",
  receivables_aging: "Checking receivables", project_profit: "Working out project profit", route_plan: "Planning the route", find_prospects: "Finding prospects",
  bill_analysis: "Analysing the bill", layout_spacing: "Working out row spacing", battery_bank: "Sizing the battery bank", add_expense: "Preparing expense entry", add_prospect_as_lead: "Preparing new lead", move_stage: "Preparing stage change", create_sales_doc: "Drafting document", convert_doc: "Preparing conversion", record_payment: "Preparing payment entry",
};

/* ------------------------------------------------------------------ */
/* Tool routing: send only relevant groups to keep each call small     */
/* ------------------------------------------------------------------ */
const GROUPS: Record<string, { re: RegExp; tools: string[] }> = {
  crm: { re: /lead|call|follow|client|customer|kisko|kise|baat|message|whatsapp|remind|note|label|status|today|aaj|pipeline|stage|contact/i, tools: ["search_leads", "get_lead", "log_activity", "set_followup", "move_stage", "create_lead", "set_disposition", "set_labels", "add_note", "add_reminder", "list_reminders", "list_notes", "get_dashboard"] },
  docs: { re: /quot|invoice|bill|proforma|challan|payment|paisa|due|pending|receiv|gst|document|paper/i, tools: ["list_sales_docs", "get_sales_doc", "create_sales_doc", "convert_doc", "record_payment", "payment_followup", "gst_calc", "doc_checklist", "update_paperwork", "get_erp_summary"] },
  engineering: { re: /sld|string|cable|wire|fuse|mcb|spd|earth|protect|install|commission|roof|tilt|shade|load|appliance|design|drawing|site|survey|kw|panel|module/i, tools: ["string_sizing", "cable_sizing", "protection_sizing", "roof_to_kw", "tilt_orientation", "load_calc", "install_checklist", "commissioning_report", "generate_sld", "solar_sizing", "update_paperwork"] },
  sales: { re: /price|rate|cost|quote|deal|margin|discount|negoti|offer|bom|proposal|payback|emi|subsidy|saving|combo|warranty|battery|inverter|hybrid|on-?grid/i, tools: ["price_lookup", "calc_deal", "combo_check", "build_bom", "proposal_numbers", "solar_sizing", "list_products", "create_sales_doc"] },
  market: { re: /market|news|research|competitor|tender|policy|subsidy|trend|scheme|jreda|discom|web|internet|latest/i, tools: ["market_price", "competitor_scan", "subsidy_policy", "news_digest", "tender_watch", "web_research"] },
  growth: { re: /analytic|growth|report|performance|revenue|month|week|hafte|mahine|kitna hua|summary|dashboard|stock|inventory|project|alert|business/i, tools: ["get_analytics", "get_dashboard", "get_erp_summary", "list_products", "business_report", "ai_alerts", "project_profit"] },
  money: { re: /expense|kharcha|payable|vendor|receivab|aging|collect|profit|account|gst|bill/i, tools: ["add_expense", "receivables_aging", "project_profit", "payment_followup", "gst_calc", "bill_analysis"] },
  field: { re: /route|visit|site|install|travel|prospect|factory|hospital|school|hotel|warehouse|nearby|find|dhundh|battery|backup|off-?grid|spacing|row|layout/i, tools: ["route_plan", "find_prospects", "add_prospect_as_lead", "layout_spacing", "battery_bank", "install_checklist", "roof_to_kw", "load_calc"] },
};
const CORE = ["make_plan", "recall", "remember_fact", "today_plan", "price_lookup", "calc_deal"];

export function selectTools(text: string) {
  const names = new Set(CORE);
  let matched = 0;
  for (const g of Object.values(GROUPS)) if (g.re.test(text)) (matched++, g.tools.forEach((t) => names.add(t)));
  if (!matched) ["crm", "sales", "docs"].forEach((k) => GROUPS[k].tools.forEach((t) => names.add(t)));
  return TOOL_DEFS.filter((d) => names.has(d.function.name));
}
