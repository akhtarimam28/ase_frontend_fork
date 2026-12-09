import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 70,
  title: "इंडस्ट्रियल कस्टमर",
  phase: "5",
  duration: "55 मिनट",

  objectives: [
    "Industrial customer (factory, manufacturing unit, warehouse, cold storage) की buying behaviour समझना।",
    "HT/LT connection, contract demand और demand charges का basic concept जानना।",
    "बड़े systems (100 kW+) में decision process — multiple stakeholders और procurement steps समझना।",
    "Techno-commercial offer, site visit, technical evaluation जैसे steps में salesperson का role समझना।",
    "लंबे sales cycle में professional follow-up और relationship बनाना सीखना।",
  ],

  whyMatters: [
    "Industrial projects बड़े होते हैं — एक deal कई residential deals के बराबर हो सकती है।",
    "लेकिन यहाँ 'एक call में close' नहीं होता — decision हफ़्तों से महीनों तक चलता है, कई लोग evaluate करते हैं।",
    "Factory के लिए बिजली सबसे बड़े operating costs में से एक हो सकती है — solar सीधे profitability पर असर डालता है।",
    "Telecaller/salesperson का काम: सही व्यक्ति तक पहुँचना, requirement समझना, technical टीम के साथ coordinate करना, और लंबे cycle में भरोसा बनाए रखना।",
  ],

  simple: [
    "Industrial customer को सोचो **एक बड़ी company जो नई production line ख़रीद रही है**।",
    "फ़ैसला एक व्यक्ति नहीं, एक committee करती है — plant head, electrical engineer, purchase, finance, और owner/director।",
    "हर कोई अलग चीज़ देखता है: engineer — technical quality; purchase — price और terms; finance — ROI और cash flow; owner — long-term फ़ायदा और risk।",
    "Process formal होता है: requirement → site visit → proposal → technical review → negotiation → order।",
    "आपका काम: धैर्य, professionalism, और हर व्यक्ति को सही जानकारी सही समय पर।",
  ],

  professional: [
    {
      point: "Connection Types और Charges (basic)",
      detail:
        "बड़े industrial consumers अक्सर HT (High Tension) connection पर होते हैं, छोटे LT (Low Tension) पर। Bill में energy charges के साथ demand charges (contract/maximum demand kVA पर), power factor से जुड़े charges/incentives, time-of-day tariffs जैसे elements हो सकते हैं — DISCOM/state पर depend। Solar मुख्य रूप से energy charge कम करता है; demand charges पर असर सीमित हो सकता है — technical टीम से analysis।",
    },
    {
      point: "Stakeholders (Buying Committee)",
      detail:
        "Owner/Director (final approval, strategy), Plant Head/Operations (production disruption न हो), Electrical Engineer/Maintenance (technical specs, safety, grid integration), Purchase/Procurement (vendor comparison, terms, negotiation), Finance/CFO (ROI, IRR, cash flow, financing), कभी ESG/sustainability team (green targets)। हर किसी के लिए अलग information।",
    },
    {
      point: "Procurement Process",
      detail:
        "आम steps: Enquiry/requirement → Site survey (roof/ground, load data, single-line diagram) → Techno-commercial proposal (design, BOM, generation simulation — लेसन 59-62, price, terms) → Technical evaluation/clarifications → Commercial negotiation → Purchase order → Execution plan। कभी formal tender/RFQ। Salesperson coordinator की तरह — technical सवाल engineering टीम से।",
    },
    {
      point: "Industrial Pain Points और Triggers",
      detail:
        "Pain: बहुत बड़ा monthly electricity cost, बढ़ते tariffs, power cuts/quality issues से production loss, diesel generator cost। Triggers: cost-cutting drive, expansion, export customers की green/sustainability माँग, competitor factory का solar, financing/OPEX options की उपलब्धता।",
    },
    {
      point: "Business Models",
      detail:
        "CAPEX: customer ख़ुद ख़रीदता है (ownership, बड़ी upfront cost)। OPEX/RESCO/PPA: developer system लगाता और own करता है, customer per-unit बिजली ख़रीदता है (कम/zero upfront)। Open access/group captive जैसे options भी कुछ states में — rules complex, टीम/specialists से। आप options introduce करो, details विशेषज्ञ।",
    },
    {
      point: "Long Sales Cycle Management",
      detail:
        "CRM में हर stakeholder, हर meeting, हर document का record; follow-up calendar; हर follow-up में value (clarification, revised simulation, case study); next step हमेशा clear ('Thursday तक technical clarifications भेजेंगे')। Pressure नहीं — professional persistence।",
    },
  ],

  visualAnalogy: {
    text: [
      "Industrial = बड़ी company की नई production line — committee decision।",
      "हर stakeholder की अलग चिंता — अलग information।",
      "Formal process, लंबा cycle — professional persistence।",
    ],
    diagram: `
   INDUSTRIAL BUYING COMMITTEE
                    ┌────────────────────┐
                    │  OWNER / DIRECTOR  │  final approval, risk
                    └─────────┬──────────┘
     ┌──────────────┬─────────┼──────────┬───────────────┐
   ┌─▼──────────┐ ┌─▼────────┐ ┌─▼──────┐ ┌─▼─────────┐ ┌─▼──────┐
   │ PLANT HEAD │ │ELECTRICAL│ │PURCHASE│ │ FINANCE   │ │  ESG   │
   │ no prod.   │ │ENGINEER  │ │price,  │ │ ROI, IRR, │ │ green  │
   │ disruption │ │specs,    │ │terms,  │ │ cash flow │ │ targets│
   │            │ │safety    │ │compare │ │           │ │        │
   └────────────┘ └──────────┘ └────────┘ └───────────┘ └────────┘

   PROCUREMENT FLOW (weeks → months)
   Enquiry → Site Survey → Techno-Commercial Proposal → Technical Review
      → Clarifications → Negotiation → PO → Execution

   BUSINESS MODELS
   CAPEX: ख़ुद ख़रीदो — ownership, upfront cost
   OPEX/PPA: developer own करे — per-unit बिजली ख़रीदो, कम upfront
    `,
  },

  solarExample: [
    "Textile factory, बड़ा rooftop shed: plant head को चिंता installation में production shutdown — execution plan में shift-wise काम और minimal shutdown windows दिखाए।",
    "Electrical engineer ने single-line diagram, protection coordination और grid integration पर सवाल पूछे — salesperson ने technical meeting design engineer के साथ arrange की।",
    "Finance team ने CAPEX vs OPEX दोनों का comparison माँगा — company ने दोनों proposals दिए; customer ने OPEX चुना।",
    "Export-oriented unit — buyer की sustainability माँग के लिए generation और CO₂ reporting monitoring से।",
  ],

  realLifeExample: [
    "Company में नई ERP software ख़रीदना: IT, finance, operations, management — सब evaluate करते हैं, महीनों का process।",
    "Hospital में नई MRI machine — doctors, engineers, purchase, finance, management।",
  ],

  salesExample: {
    context:
      "Lead: Shree Ganesh Plastics (Rajkot), monthly bill बहुत बड़ा। Telecaller का पहला call — reception से purchase department तक पहुँचा। Purchase Manager Mr. Desai: 'हमें कई vendors के calls आते हैं। Brochure email कर दो।'",
    wrong: [
      { speaker: "कस्टमर", text: "Brochure email कर दो।" },
      { speaker: "सेल्सपर्सन", text: "ठीक है sir, भेज देता हूँ।" },
    ],
    wrongDebrief:
      "Brochure भेजकर बात ख़त्म — कोई requirement नहीं समझी, कोई next step नहीं, कोई stakeholder नहीं पहचाना। Brochure बाकी 10 vendors की तरह inbox में खो जाएगा।",
    right: [
      { speaker: "कस्टमर", text: "Brochure email कर दो।" },
      {
        speaker: "सेल्सपर्सन",
        text: "ज़रूर sir, अभी भेजता हूँ। बस 2 छोटे सवाल ताकि मैं generic brochure की जगह आपके plant के लिए relevant जानकारी भेज सकूँ: आपकी factory की छत लगभग कितनी बड़ी है, और monthly बिजली consumption roughly कितना है?",
      },
      { speaker: "कस्टमर", text: "बड़ा shed है, consumption मुझे exact नहीं पता — वो electrical department देखता है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "समझ गया। अगर आप मुझे electrical department के किसी व्यक्ति से connect कर दें, तो हम पिछले 12 महीने के bills से एक free preliminary assessment बना सकते हैं — rough size, savings, और CAPEX व OPEX दोनों options। फिर अगर आपको सही लगे, तो site survey। मैं brochure के साथ एक similar factory का case study भी भेज रहा हूँ। क्या मैं गुरुवार को follow-up कर सकता हूँ?",
      },
    ],
    rightDebrief:
      "Brochure request को qualifying conversation में बदला, सही stakeholder (electrical dept) तक पहुँचने का रास्ता माँगा, specific value (preliminary assessment, case study) offer किया, और clear next step तय किया।",
  },

  mistakes: [
    {
      mistake: "सिर्फ़ एक contact पर निर्भर रहना",
      fix: "Buying committee map करो — owner, plant, electrical, purchase, finance।",
    },
    {
      mistake: "Technical सवालों पर अंदाज़े से जवाब",
      fix: "Engineering टीम के साथ technical meeting arrange करो।",
    },
    {
      mistake: "Demand charges भी solar से पूरी तरह ख़त्म होंगे — ऐसा claim",
      fix: "Solar मुख्य रूप से energy charge; demand impact technical analysis से।",
    },
    {
      mistake: "Follow-up में बार-बार 'कोई update?'",
      fix: "हर follow-up में नई value; clear next step।",
    },
    {
      mistake: "Production disruption की बात न करना",
      fix: "Execution plan — shift-wise, minimal shutdown।",
    },
  ],

  bestPractices: [
    "हर industrial lead में stakeholder map बनाओ (CRM में)।",
    "Brochure request को qualifying सवालों में बदलो।",
    "Preliminary assessment (12 months bills) free value के रूप में।",
    "CAPEX और OPEX दोनों options introduce करो।",
    "Technical सवाल → engineering टीम; commercial → management; आप coordinator।",
  ],

  takeaways: [
    "Industrial = committee decision, formal process, लंबा cycle।",
    "HT/LT, demand charges, power factor, ToD tariffs — bill complex; solar मुख्य रूप से energy charge पर असर।",
    "Stakeholders: owner, plant head, electrical, purchase, finance, ESG — हर एक की अलग चिंता।",
    "CAPEX vs OPEX/PPA — options introduce, details specialists से।",
    "CRM, value-based follow-up, clear next steps — professional persistence।",
  ],

  memoryTricks: [
    {
      trick: "Industrial = Committee",
      meaning: "एक नहीं, कई decision-makers।",
    },
    {
      trick: "Brochure = Start, End नहीं",
      meaning: "Request को qualifying conversation में बदलो।",
    },
    {
      trick: "CAPEX ख़रीदो, OPEX बिजली ख़रीदो",
      meaning: "दो business models।",
    },
  ],

  glossary: [
    { term: "HT / LT Connection", meaning: "High Tension / Low Tension — बड़े/छोटे consumers के supply voltage levels।" },
    { term: "Contract Demand", meaning: "DISCOM से agreed maximum demand (kVA)।" },
    { term: "Demand Charges", meaning: "Contract/maximum demand पर लगने वाले charges।" },
    { term: "Techno-Commercial Proposal", meaning: "Technical design और commercial terms दोनों वाला detailed offer।" },
    { term: "CAPEX Model", meaning: "Customer system ख़रीदकर own करता है।" },
    { term: "OPEX / PPA Model", meaning: "Developer system own करे, customer per-unit बिजली ख़रीदे।" },
    { term: "Single-Line Diagram (SLD)", meaning: "Electrical system का simplified technical drawing।" },
    { term: "Buying Committee", meaning: "Purchase decision में शामिल सभी stakeholders।" },
  ],

  flashcards: [
    { front: "Industrial buying committee में कौन?", back: "Owner, plant head, electrical engineer, purchase, finance, (ESG)।" },
    { front: "Solar किस charge पर मुख्य असर?", back: "Energy charge; demand charges पर असर technical analysis से।" },
    { front: "CAPEX vs OPEX?", back: "CAPEX = ख़ुद ख़रीदो; OPEX/PPA = per-unit बिजली ख़रीदो।" },
    { front: "Brochure माँगे तो?", back: "भेजो + 2 qualifying सवाल + next step।" },
    { front: "Industrial procurement steps?", back: "Enquiry → survey → proposal → review → negotiation → PO।" },
  ],

  quiz: [
    {
      question: "Industrial solar decision आमतौर पर कौन लेता है?",
      options: ["सिर्फ़ receptionist", "Buying committee (multiple stakeholders)", "Telecaller", "DISCOM"],
      answer: 1,
      explanation: "Owner, plant, electrical, purchase, finance।",
    },
    {
      question: "Electrical engineer का मुख्य concern?",
      options: ["Brochure design", "Technical specs, safety, grid integration", "Office decoration", "Marketing"],
      answer: 1,
      explanation: "Technical evaluation उनका काम।",
    },
    {
      question: "Purchase manager कहे 'brochure email कर दो' — सबसे अच्छा approach?",
      options: [
        "भेजकर भूल जाओ",
        "भेजो + qualifying सवाल + सही stakeholder तक पहुँच + next step",
        "मना कर दो",
        "बार-बार call करो",
      ],
      answer: 1,
      explanation: "Brochure को conversation की शुरुआत बनाओ।",
    },
    {
      question: "OPEX/PPA model में customer क्या ख़रीदता है?",
      options: ["Panels", "Per-unit बिजली", "Inverter", "Structure"],
      answer: 1,
      explanation: "Developer system own करता है।",
    },
    {
      question: "Plant head की सबसे बड़ी चिंता installation के दौरान?",
      options: ["Panel का रंग", "Production disruption", "Brochure", "Subsidy"],
      answer: 1,
      explanation: "Shift-wise execution plan से address करो।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Buying committee के 5 roles और हर एक को क्या information दोगे?",
      hint: "Specs, ROI, price/terms, execution plan, strategy।",
    },
    {
      type: "roleplay",
      question: "Reception से सही decision-maker तक पहुँचने का polite script लिखो।",
      hint: "Purpose clear, किसके department, respect।",
    },
    {
      type: "verbal",
      question: "Long sales cycle में value-based follow-up के 4 उदाहरण।",
      hint: "Preliminary assessment, case study, revised simulation, technical clarification।",
    },
  ],

  homework: [
    "**आज:** 8 glossary terms के flashcards बनाओ।",
    "**कल:** अपने इलाक़े के industrial area की 10 factories की list — type, छत का अंदाज़ा (Google Maps से), संभावित stakeholders।",
    "**3 दिन बाद:** एक 'Industrial stakeholder map' template बनाओ (CRM के लिए)।",
    "**7 दिन बाद:** Shree Ganesh Plastics example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 61 (PR), 62 (CUF), 66 (cost) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mr. Rao, CFO — Deccan Cold Storage (Telangana), 24×7 load, बहुत बड़ा bill, finance-oriented, सीधे पूछते हैं IRR और risk।",
    setup:
      "Mr. Rao कहते हैं: 'हमारा load 24 घंटे है, solar सिर्फ़ दिन में बनेगा। CAPEX लगाएँ या PPA? IRR क्या होगा, और risk क्या हैं?'",
    customerOpening:
      "हमारा load 24 घंटे है, solar सिर्फ़ दिन में बनेगा। CAPEX लगाएँ या PPA? IRR क्या होगा, और risk क्या हैं?",
    yourTask: [
      "Honest रहो: 24×7 load में solar दिन का हिस्सा cover करेगा — high self-consumption, लेकिन रात grid/other source से।",
      "CAPEX vs PPA के trade-offs (ownership vs upfront, long-term savings vs flexibility) basic स्तर पर।",
      "IRR और detailed financials के लिए finance/engineering टीम के साथ meeting propose करो — ख़ुद numbers मत गढ़ो।",
      "Risks honestly: generation variation, tariff/policy बदलाव, maintenance, roof condition।",
      "Next step: 12 महीने के bills + load profile के साथ preliminary proposal।",
    ],
    evaluation: [
      "क्या 24×7 load के बारे में honest रहे?",
      "क्या IRR जैसे numbers ख़ुद गढ़ने से बचे?",
      "क्या risks transparently बताए और clear next step दिया?",
    ],
  },

  summary: [
    "Industrial customers committee के ज़रिए formal, लंबे process में decide करते हैं।",
    "HT/LT, demand charges, power factor, ToD जैसे bill elements — solar मुख्य रूप से energy charge पर असर।",
    "Owner, plant head, electrical, purchase, finance — हर stakeholder को उसकी ज़रूरत की information दो।",
    "CAPEX और OPEX/PPA दोनों options introduce करो; technical/financial details specialists से।",
    "CRM, value-based follow-up और clear next steps से लंबे sales cycle में professional persistence।",
  ],

  nextPreview:
    "लेसन 71 — 'फ़ार्म / किसान (PM-KUSUM)': किसान customer की दुनिया — solar water pump, diesel pump की जगह solar, PM-KUSUM जैसी schemes का basic परिचय (eligibility और rules टीम/official sources से), pump HP और पानी की ज़रूरत, ग्रामीण customer के साथ भरोसा बनाना, और भाषा/संस्कृति का सम्मान। आगे बढ़ने से पहले: लेसन 70 का quiz 80%+ से पास करो और Mr. Rao roleplay एक बार practice करो।",
};

export default lesson;
