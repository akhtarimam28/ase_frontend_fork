import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 67,
  title: "कोटेशन कैलकुलेशन",
  phase: "4",
  duration: "60 मिनट",

  objectives: [
    "Phase 4 के सारे calculations को एक पूरी quotation में जोड़ना — bill से payback तक।",
    "एक professional quotation के ज़रूरी sections जानना — customer details, system design, BOM, pricing, subsidy, savings, terms।",
    "Quotation के numbers का sanity check करना (DUR — लेसन 50)।",
    "Scope of work, inclusions/exclusions, warranty और payment terms साफ़ लिखना।",
    "Customer को quotation walk-through देना — call या meeting में, transparent तरीके से।",
  ],

  whyMatters: [
    "Quotation customer के हाथ में आपकी company का 'पहला लिखित वादा' है — यही compare होती है, यही forward होती है, यही बाद में dispute में देखी जाती है।",
    "Phase 4 के 17 लेसन (50-66) इसी एक document में आकर मिलते हैं।",
    "Clear, itemized, honest quotation = कम सवाल, कम disputes, ज़्यादा trust, और तेज़ decision।",
    "Actual quotation format और prices company के software/टीम से बनते हैं — आपका काम है हर number का logic समझना और customer को समझा पाना।",
  ],

  simple: [
    "Quotation को सोचो **doctor के prescription और bill** दोनों की तरह।",
    "Prescription: आपकी 'बीमारी' (bill, ज़रूरत) देखकर क्या 'दवा' (system) — कितनी (size), कौन सी (brands)।",
    "Bill: हर दवा की कीमत, tax, कुल।",
    "और साथ में: कितने दिन में ठीक होंगे (payback), क्या परहेज़ (maintenance), और कब दोबारा दिखाना है (warranty/AMC)।",
    "अच्छी quotation पढ़कर customer को कोई सवाल पूछने की ज़रूरत कम से कम पड़े।",
  ],

  professional: [
    {
      point: "Section 1 — Customer और Site Details",
      detail:
        "नाम, पता, contact, consumer number, tariff category, sanctioned load, phase (लेसन 53), roof type और usable area (लेसन 58), shading notes (लेसन 60), quotation number, तारीख़ और validity।",
    },
    {
      point: "Section 2 — Requirement और System Design",
      detail:
        "Average monthly/annual consumption (लेसन 52-53), system type (On-grid/Hybrid/Off-grid) और क्यों, system size kWp (लेसन 55), panels की संख्या और wattage, inverter size और DC/AC ratio (लेसन 56), battery size (Hybrid/Off-grid — लेसन 57), structure type (लेसन 47)।",
    },
    {
      point: "Section 3 — Bill of Materials (BOM)",
      detail:
        "हर item: description, brand/make, model/spec, quantity — panels (DCR/ALMM status अगर subsidy — लेसन 32, 65), inverter, battery, structure (material/galvanization), DC/AC cables (type, sq mm), MC4, DCDB/ACDB (components), earthing (pits), LA, SPD, monitoring। (लेसन 42-48)",
    },
    {
      point: "Section 4 — Pricing",
      detail:
        "Itemized या grouped pricing (company policy), installation/commissioning, net metering/liaison (DISCOM fees शामिल या अलग — साफ़), transport, taxes (GST — accounts/टीम के अनुसार), total gross cost, expected subsidy (अगर eligible — conditional भाषा, लेसन 65), net cost। (लेसन 66)",
    },
    {
      point: "Section 5 — Performance और Financials",
      detail:
        "Expected annual generation (range/assumptions — लेसन 59), coverage %, estimated before vs after bill (लेसन 64), annual savings, payback (with/without subsidy — लेसन 63, 65), assumptions का साफ़ list (PSH, PR, tariff, degradation)। 'Estimated', 'expected' भाषा — guarantee नहीं।",
    },
    {
      point: "Section 6 — Terms और Scope",
      detail:
        "Scope of work — inclusions और exclusions (जैसे civil work, roof repair, extra cable run, DISCOM fees), payment terms और schedule, delivery/installation timeline (approximate), warranties (panel product + performance, inverter, battery, workmanship — brand documents के अनुसार), AMC (अगर), cancellation policy, quotation validity। Terms company policy से — salesperson बदल नहीं सकता।",
    },
  ],

  visualAnalogy: {
    text: [
      "Quotation = prescription (क्या, कितना) + bill (कितने का) + advice (payback, care, warranty)।",
      "हर number का logic Phase 4 के किसी लेसन से आता है।",
      "अच्छी quotation = कम सवाल, ज़्यादा trust।",
    ],
    diagram: `
   ┌──────────────── SOLAR QUOTATION — STRUCTURE ────────────────┐
   │ 1. CUSTOMER & SITE   consumer no., category, sanctioned load, │
   │                      phase, roof area, shading     (L53,58,60)│
   │ 2. DESIGN            consumption → kWp → panels → inverter    │
   │                      (→ battery) → structure     (L52,55-57) │
   │ 3. BOM               brand/model/spec/qty — panels, inverter, │
   │                      cables, DB, earthing, LA, SPD (L42-48)   │
   │ 4. PRICING           items + install + liaison + transport    │
   │                      + taxes = GROSS − subsidy* = NET (L65-66)│
   │ 5. PERFORMANCE       generation, coverage, before/after bill, │
   │                      savings, payback + ASSUMPTIONS (L59-64)  │
   │ 6. TERMS             scope, inclusions/exclusions, payment,   │
   │                      timeline, warranty, AMC, validity        │
   └──────────────────────────────────────────────────────────────┘
     * subsidy = conditional, eligibility confirm होने तक

   FINAL SANITY CHECK (DUR + logic)
   [ ] kWp ↔ consumption मेल खाता?   [ ] Roof में fit होता?
   [ ] DC/AC ratio ठीक?              [ ] Phase/sanctioned load ठीक?
   [ ] Generation realistic (~1,300-1,500/kWp)?
   [ ] Payback realistic?            [ ] Fixed charges अलग?
   [ ] Subsidy conditional?          [ ] Exclusions साफ़?
    `,
  },

  solarExample: [
    "Full walk-through (illustrative): Consumption avg 360 units/महीना → 12/दिन → ~3.2 kWp → 6 × 540 W = 3.24 kWp → 3 kW single-phase inverter (ratio ~1.08) → RCC, flush structure; generation ~4,400/yr; coverage ~100%; savings ~₹30,000/yr (₹7/unit); gross cost (company price) − subsidy (if eligible) = net; payback with/without दोनों।",
    "Quotation भेजने से पहले sanity check में पकड़ा: generation 8,000 units/yr लिखा था 3.24 kWp के लिए — ~2,470/kWp, unrealistic; formula में PR छूट गया था, ठीक किया।",
    "Exclusions में 'parapet height बढ़ाना' और 'DISCOM fees' साफ़ लिखे — installation के समय कोई dispute नहीं।",
  ],

  realLifeExample: [
    "Car showroom की on-road quotation: model, variant, colour, ex-showroom, insurance, registration, accessories, offers, delivery date — सब एक page पर।",
    "Interior designer का estimate: drawing (design), material list (BOM), rates, labour, timeline, terms।",
  ],

  salesExample: {
    context:
      "Customer Nikhil & Shruti Bansal (Jaipur) को 3.24 kWp quotation भेजी गई है। Video call पर Nikhil कहते हैं: 'बहुत सारे pages हैं, बस बताओ total कितना और कब तक पैसा वसूल?'",
    wrong: [
      { speaker: "कस्टमर", text: "Total कितना और कब तक पैसा वसूल?" },
      { speaker: "सेल्सपर्सन", text: "Sir, last page पर total है, 3 साल में वसूल। बस sign कर दीजिए।" },
    ],
    wrongDebrief:
      "Walk-through नहीं दिया, conditions (subsidy, assumptions) skip कीं, और pressure से close करने की कोशिश। Customer बाद में details पढ़कर surprise होगा या भरोसा खोएगा।",
    right: [
      { speaker: "कस्टमर", text: "Total कितना और कब तक पैसा वसूल?" },
      {
        speaker: "सेल्सपर्सन",
        text: "ज़रूर sir, मैं 5 मिनट में मुख्य बातें बताता हूँ, फिर आपके सवाल। Page 1: आपका average 360 units/महीना, इसलिए 3.24 kW — 6 panels। Page 2: हर item का brand — panels DCR हैं ताकि subsidy के लिए eligible रहें। Page 3: gross cost, expected subsidy, और net cost — subsidy installation के बाद आपके account में आती है, इसलिए payment schedule भी वहीं है।",
      },
      { speaker: "कस्टमर", text: "और payback?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Page 4 पर: साल में लगभग 4,200-4,500 units, बचत करीब ₹29,000-31,000 — fixed charge अलग। Payback subsidy के साथ लगभग 3.5-4 साल, बिना subsidy करीब 6 साल — assumptions नीचे लिखे हैं। Page 5 पर warranty, scope और क्या शामिल नहीं है। Shruti जी, आपके कोई सवाल? और अगर आप चाहें तो मैं comparison checklist भी भेज दूँ ताकि बाकी quotations से मिलान कर सकें।",
      },
    ],
    rightDebrief:
      "Structured walk-through, हर section का logic, conditions और assumptions साफ़, दोनों decision-makers को शामिल किया, और comparison के लिए empower किया — trust-based close।",
  },

  mistakes: [
    {
      mistake: "Quotation में brands/specs की जगह 'as required', 'standard' लिखना",
      fix: "Itemized BOM — brand, model, spec, qty।",
    },
    {
      mistake: "Subsidy को पक्का दिखाकर सिर्फ़ net price",
      fix: "Gross, expected subsidy (conditional), net — तीनों।",
    },
    {
      mistake: "Exclusions न लिखना",
      fix: "Civil work, DISCOM fees, extra cable आदि साफ़।",
    },
    {
      mistake: "Sanity check के बिना भेजना",
      fix: "DUR + logic checklist हर quotation पर।",
    },
    {
      mistake: "Walk-through के बिना 'बस sign कर दो'",
      fix: "Section-by-section समझाओ, सवाल आमंत्रित करो।",
    },
  ],

  bestPractices: [
    "हर quotation 6 sections में — customer/site, design, BOM, pricing, performance, terms।",
    "भेजने से पहले sanity checklist।",
    "Walk-through call/meeting — 5 मिनट की summary, फिर सवाल।",
    "सभी decision-makers (पति-पत्नी, partners) को शामिल करो।",
    "Comparison checklist साथ भेजो; validity date याद दिलाओ (pressure नहीं)।",
  ],

  takeaways: [
    "Quotation = Phase 4 के सारे calculations का final document।",
    "6 sections: customer/site, design, BOM, pricing, performance/financials, terms।",
    "Subsidy conditional; generation/savings 'estimated' with assumptions।",
    "Scope, inclusions/exclusions, warranty, payment terms साफ़।",
    "Sanity check + walk-through = कम disputes, ज़्यादा trust।",
  ],

  memoryTricks: [
    {
      trick: "Prescription + Bill + Advice",
      meaning: "Design/BOM + Pricing + Payback/Warranty।",
    },
    {
      trick: "C-D-B-P-P-T",
      meaning: "Customer, Design, BOM, Pricing, Performance, Terms।",
    },
    {
      trick: "भेजने से पहले DUR",
      meaning: "Decimal, Unit, Realistic — हर number।",
    },
  ],

  glossary: [
    { term: "Quotation", meaning: "Customer को दिया गया लिखित offer — design, price, terms।" },
    { term: "BOM", meaning: "Bill of Materials — सभी components की itemized list।" },
    { term: "Scope of Work", meaning: "Company क्या-क्या करेगी।" },
    { term: "Inclusions / Exclusions", meaning: "Price में क्या शामिल है / क्या नहीं।" },
    { term: "Validity", meaning: "Quotation किस तारीख़ तक valid है।" },
    { term: "Payment Schedule", meaning: "कब, कितना भुगतान (advance, installation, commissioning)।" },
    { term: "Workmanship Warranty", meaning: "Installation की quality पर company की warranty।" },
  ],

  flashcards: [
    { front: "Quotation के 6 sections?", back: "Customer/site, design, BOM, pricing, performance, terms।" },
    { front: "BOM में हर item के लिए क्या?", back: "Description, brand, model/spec, quantity।" },
    { front: "Subsidy quotation में कैसे?", back: "Gross, expected subsidy (conditional), net।" },
    { front: "Exclusions के 3 उदाहरण?", back: "Civil/roof repair, DISCOM fees, extra cable run (company policy अनुसार)।" },
    { front: "भेजने से पहले क्या?", back: "Sanity checklist — DUR + design logic।" },
  ],

  quiz: [
    {
      question: "3.24 kWp quotation में generation 8,000 units/yr लिखा है — क्या करोगे?",
      options: [
        "ठीक है, भेज दो",
        "Sanity check fail (~2,470/kWp) — calculation दोबारा करो",
        "और बढ़ाओ",
        "Customer से पूछो",
      ],
      answer: 1,
      explanation: "Typical ~1,300-1,500/kWp; PR या PSH की ग़लती।",
    },
    {
      question: "Quotation में 'Cable — as required' लिखना क्यों ग़लत?",
      options: [
        "Customer compare नहीं कर पाएगा और transparency कम",
        "Cable ज़रूरी नहीं",
        "यह सही है",
        "Cable सस्ती है",
      ],
      answer: 0,
      explanation: "Itemized spec trust बनाता है (लेसन 42)।",
    },
    {
      question: "Subsidy eligibility अभी confirm नहीं — quotation में?",
      options: [
        "सिर्फ़ net price",
        "Gross, expected subsidy (conditional), net + दोनों payback",
        "Subsidy हटा दो",
        "Subsidy पक्का लिखो",
      ],
      answer: 1,
      explanation: "Conditional और transparent।",
    },
    {
      question: "Walk-through का सबसे अच्छा तरीका?",
      options: [
        "'Last page देख लो, sign करो'",
        "Section-by-section summary, सवाल, सभी decision-makers शामिल",
        "सिर्फ़ PDF भेजो",
        "सिर्फ़ discount की बात",
      ],
      answer: 1,
      explanation: "Structured, interactive, inclusive।",
    },
    {
      question: "Quotation terms (payment, warranty) कौन तय करता है?",
      options: ["Salesperson", "Company policy", "Customer अकेले", "Competitor"],
      answer: 1,
      explanation: "Salesperson policy के बाहर commit नहीं करता।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "Avg 450 units/महीना, PSH 5, PR 0.75, 545 W panels, ratio ~1.1, rate ₹7.5 — size, panels, inverter, generation, savings निकालो (एक line each)।",
      hint: "15/दिन ÷ 3.75 = 4 kWp; 8 panels = 4.36; ~4 kW; ~5,970/yr; ~₹44,800।",
    },
    {
      type: "roleplay",
      question: "Quotation का 5 मिनट का walk-through script लिखो।",
      hint: "Need → design → BOM → pricing → performance → terms → सवाल।",
    },
    {
      type: "verbal",
      question: "Sanity checklist के 6 points बताओ।",
      hint: "kWp↔consumption, roof fit, DC/AC, phase, generation/kWp, payback, fixed charges, subsidy conditional, exclusions।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards; 6-section quotation template नोटबुक में बनाओ।",
    "**कल:** टीम से company का actual quotation format देखो — कौन सा section कहाँ है, map करो।",
    "**3 दिन बाद:** Phase 4 के सभी लेसन (50-67) के formulas की एक 1-page 'Calculation Cheat-sheet' बनाओ।",
    "**7 दिन बाद:** Bansal couple example का right version roleplay करो — colleague दोनों customers बने।",
    "**🏁 Phase 4 Milestone:** 5 असली बिजली bills (personal details छिपाकर) लेकर हाथ से पूरी sizing + generation + savings + ROI sheet बनाओ; टीम/software के numbers से 90%+ match का लक्ष्य, और team lead से review करवाओ।",
  ],

  roleplay: {
    persona: "Mr. & Mrs. Iyer, Chennai — retired couple, Mr. Iyer numbers देखते हैं, Mrs. Iyer warranty और after-sales पर ध्यान देती हैं; quotation दो दिन पहले भेजी गई।",
    setup:
      "Mr. Iyer: 'Numbers ठीक लग रहे हैं, लेकिन generation कैसे निकाला?' Mrs. Iyer: 'अगर 5 साल बाद inverter ख़राब हो गया तो? और यहाँ क्या शामिल नहीं है?'",
    customerOpening:
      "Numbers ठीक लग रहे हैं, लेकिन generation कैसे निकाला? और अगर 5 साल बाद inverter ख़राब हो गया तो?",
    yourTask: [
      "Mr. Iyer को generation का formula और assumptions (PSH, PR) समझाओ — range के साथ।",
      "Mrs. Iyer को warranty section समझाओ — panel, inverter, workmanship अलग-अलग; exact terms brand documents के अनुसार।",
      "Exclusions page साथ में पढ़ो — कोई hidden बात नहीं।",
      "AMC/after-sales support (company policy) बताओ।",
      "दोनों को decide करने का समय दो — validity याद दिलाओ, pressure नहीं।",
    ],
    evaluation: [
      "क्या दोनों decision-makers के अलग concerns address किए?",
      "क्या warranty और exclusions पर पूरी तरह transparent रहे?",
      "क्या calculation logic साफ़ समझाया?",
    ],
  },

  summary: [
    "Quotation Phase 4 के सारे calculations का final, लिखित रूप है — bill से payback तक।",
    "6 sections: customer/site, design, BOM, pricing, performance/financials, terms।",
    "Itemized BOM, conditional subsidy, estimated performance with assumptions, और साफ़ exclusions — trust की नींव।",
    "हर quotation भेजने से पहले sanity checklist; फिर structured walk-through।",
    "🎉 Phase 4 पूरा — अब आप bill से 2 मिनट में size, cost और payback का honest अंदाज़ा दे सकते हो।",
  ],

  nextPreview:
    "🎉 Phase 4 पूरा! लेसन 68 — 'रेज़िडेंशियल कस्टमर' (Phase 5: कस्टमर्स को समझना शुरू): घर वाले customer की बायिंग बिहेवियर — कौन decide करता है (परिवार), मुख्य pain points (bill, power cut), emotional vs logical triggers, आम डर और objections, और residential customer के साथ भरोसेमंद बातचीत का तरीका। आगे बढ़ने से पहले: लेसन 67 का quiz 80%+ से पास करो और Phase 4 milestone (5 bills की sizing + ROI sheet) पूरा करो।",
};

export default lesson;
