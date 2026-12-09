// FAQs from the live solarastral.com FAQ page (answers lightly edited for length).
export const FAQ_CATEGORIES = ["General", "Installation", "Subsidy", "Finance", "Warranty", "Maintenance"] as const;
export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export const FAQS: { cat: FaqCategory; q: string; a: string }[] = [
  { cat: "General", q: "What does Astral Solar and Engineering actually do?", a: "We are a full EPC solar company — we design, procure, install and maintain solar systems, from the first site survey through long-term after-sales support." },
  { cat: "General", q: "Which areas do you currently serve?", a: "Our head office is in Ranchi, with branches in Jamshedpur, Dhanbad and Bokaro. We work across Jharkhand and take selected projects beyond it — contact us to confirm coverage for your location." },
  { cat: "General", q: "How is Astral different from other solar installers?", a: "We treat every installation as engineered infrastructure: in-house design, Tier-1 components, certified installation crews and ongoing support after commissioning." },
  { cat: "General", q: "Do you handle both residential and commercial projects?", a: "Yes. We serve residential, commercial and industrial clients, with specialists who understand each segment's load patterns and approvals." },
  { cat: "General", q: "How do I get started with a project?", a: "Request a free site survey from the Get Quote page or by phone. An engineer visits your site and shares a sized proposal within a few days." },
  { cat: "Installation", q: "How long does a typical installation take?", a: "Residential systems are usually commissioned within 5–7 days of material delivery. Commercial and industrial projects are phased, and we share the timeline during design." },
  { cat: "Installation", q: "What happens during the free site survey?", a: "Our engineer checks roof or land suitability and shading, reviews your electricity bills, and notes any wiring or panel upgrades needed." },
  { cat: "Installation", q: "Do I need to be present during installation?", a: "It helps to have someone on site on the first day for access and a walkthrough, but it isn't required. We share updates at every milestone." },
  { cat: "Installation", q: "What's the step-by-step process from enquiry to commissioning?", a: "Enquiry → site survey → design and proposal → payment → procurement → installation → inspection → net-metering application → commissioning and handover." },
  { cat: "Installation", q: "Can I upgrade my system later (e.g. add battery storage)?", a: "In most cases, yes. Tell us about future expansion during the survey so we can size the wiring and inverter accordingly." },
  { cat: "Finance", q: "How much does a solar system cost?", a: "Cost depends on system size, roof type, brand and grid configuration. We give you an itemised quote after the site survey — use the Solar Calculator for a quick estimate." },
  { cat: "Finance", q: "What financing or EMI options are available?", a: "We work with partner lenders offering solar loans and EMI plans, and help you check eligibility based on system size and tenure." },
  { cat: "Finance", q: "Is there a cost difference between on-grid, off-grid and hybrid systems?", a: "Yes. On-grid systems cost the least because they have no batteries. Off-grid and hybrid systems cost more upfront but provide backup during power cuts." },
  { cat: "Subsidy", q: "Do you help with subsidy and net-metering paperwork?", a: "Yes. We handle the documentation and liaise with the electricity board for PM Surya Ghar subsidy and net-metering approvals." },
  { cat: "Subsidy", q: "How does net-metering affect my electricity bill?", a: "Surplus solar power you export is credited against the power you draw at night or on cloudy days, so your bill reflects only your net usage." },
  { cat: "Subsidy", q: "How long does net-metering approval take?", a: "It varies by electricity board, but approvals usually come within a few weeks. We track the application and follow up for you." },
  { cat: "Subsidy", q: "What if my system generates more power than I use?", a: "Surplus units are exported and credited under net-metering — carried forward or settled against future bills as per the local board's policy." },
  { cat: "Warranty", q: "What warranty comes with the system?", a: "Panels carry manufacturer performance warranties of up to 25 years, with separate inverter and workmanship warranties. Full terms are included with your proposal." },
  { cat: "Warranty", q: "Which brands of panels and inverters do you install?", a: "We work with certified manufacturers including Adani, Tata, Waaree, Vikram Solar, Growatt and Deye, and recommend brands based on your budget and system type." },
  { cat: "Warranty", q: "What certifications do your products carry?", a: "All components we install meet the relevant BIS and MNRE standards, and our engineers follow national safety guidelines." },
  { cat: "Maintenance", q: "Do you offer maintenance after installation?", a: "Yes. Our AMC plans cover cleaning, inspection and performance monitoring to keep your system at rated output." },
  { cat: "Maintenance", q: "What does the AMC plan include?", a: "Scheduled panel cleaning, electrical and structural inspections, inverter health checks, performance reports and priority response for any issue." },
  { cat: "Maintenance", q: "How do I raise a support ticket?", a: "Existing customers can raise a request through the Support page, by phone or on WhatsApp." },
  { cat: "Maintenance", q: "Is 24/7 support available for existing customers?", a: "Yes — urgent issues go through our 24/7 support line, while routine service is scheduled by our Technical Support & AMC team." },
];
