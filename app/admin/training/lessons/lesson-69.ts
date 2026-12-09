import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 69,
  title: "कमर्शियल कस्टमर",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "Commercial customer (दुकान, office, showroom, clinic, छोटा business) की buying behaviour समझना।",
    "Residential से फ़र्क़ जानना — ROI, cash flow, business continuity पर फ़ोकस।",
    "Commercial tariff, daytime load और self-consumption का फ़ायदा समझना।",
    "Business angles (GST input, depreciation, financing) को सही तरीके से उठाना — exact advice CA/टीम से।",
    "Business owners से 'business की भाषा' में, कम समय में, numbers के साथ बात करना।",
  ],

  whyMatters: [
    "Commercial customers के systems अक्सर बड़े होते हैं और decision ज़्यादा rational/numbers-based — अच्छे salesperson के लिए बड़ा अवसर।",
    "उनका बिजली rate अक्सर residential से ज़्यादा होता है (tariff category पर — लेसन 53) — इसलिए savings और payback आकर्षक हो सकते हैं।",
    "Business owner का समय क़ीमती है — लंबी technical बातें नहीं, सीधे 'मेरे business को क्या फ़ायदा?'",
    "Residential subsidy schemes आमतौर पर commercial पर लागू नहीं होतीं (लेसन 65) — यह ग़लतफ़हमी शुरू में ही साफ़ करनी होती है।",
  ],

  simple: [
    "Commercial customer को सोचो **एक दुकानदार जो नई मशीन ख़रीद रहा है**।",
    "उसका सवाल: 'कितना लगेगा, कितना कमाएगी (बचाएगी), कितने साल में पैसा वापस?'",
    "दुकान दिन में खुली रहती है = दिन में बिजली का इस्तेमाल = solar का सीधा फ़ायदा (लेसन 52)।",
    "उसे परवाह है: काम न रुके (installation में downtime), cash flow (एक साथ बड़ा पैसा या EMI?), और भरोसेमंद service।",
    "Business owner से बात = छोटी, सीधी, numbers वाली।",
  ],

  professional: [
    {
      point: "Commercial vs Residential — मुख्य फ़र्क़",
      detail:
        "Decision: ज़्यादा logical/ROI-driven, कभी partners या accountant शामिल। Tariff: commercial rates अक्सर ज़्यादा (DISCOM पर)। Load: दिन में ज़्यादा — self-consumption ऊँचा। Subsidy: residential schemes आमतौर पर लागू नहीं (टीम से confirm)। Size: अक्सर बड़ा। Phase: अक्सर three-phase (लेसन 56)।",
    },
    {
      point: "Decision-Makers",
      detail:
        "Owner/proprietor (final), Partners (partnership firm), Accountant/CA (tax, cash flow), Manager (operations, downtime), कभी landlord (rented premises — छत की permission!)। पूछो: 'Final approval किसका होगा, और accounts कौन देखते हैं?'",
    },
    {
      point: "Pain Points और Triggers",
      detail:
        "Pain: बड़ा monthly bill (operating cost), demand/fixed charges, power cuts से business loss (generator पर diesel खर्च), बढ़ते rates। Triggers: profit margin पर दबाव, नया branch/expansion, generator cost, green image (customers के लिए), किसी दूसरे दुकानदार की बचत।",
    },
    {
      point: "Business Angles (Exact advice CA/टीम से)",
      detail:
        "कुछ businesses के लिए GST input credit, accelerated depreciation जैसे tax benefits की बात होती है — ये customer की tax situation और current rules पर depend करते हैं; आप सिर्फ़ यह कहो 'अपने CA से confirm करें, हम ज़रूरी documents देंगे'। Financing: business loan/EMI या OPEX/PPA models (company offer करे तो — लेसन 62 glossary)।",
    },
    {
      point: "Business Continuity",
      detail:
        "Installation के दौरान downtime (कुछ घंटे power shutdown connection के समय) — business hours के बाहर या weekend पर schedule करने का offer। Rented premises में landlord की लिखित permission। Monitoring (लेसन 48) — कई businesses में manager रोज़ देखना पसंद करते हैं।",
    },
    {
      point: "Commercial Pitch Structure",
      detail:
        "1) उनका monthly bill और tariff (लेसन 53), 2) Daytime load → high self-consumption, 3) Size और cost range, 4) Annual savings और payback (लेसन 63 — without subsidy), 5) Business benefits (CA से confirm), 6) Installation plan (downtime कम), 7) Financing options। 10 मिनट में, एक page summary के साथ।",
    },
  ],

  visualAnalogy: {
    text: [
      "Commercial customer = दुकानदार जो नई मशीन ले रहा है — cost, कमाई, payback।",
      "दिन में दुकान खुली = दिन में solar का सीधा फ़ायदा।",
      "बात छोटी, सीधी, numbers वाली।",
    ],
    diagram: `
   RESIDENTIAL vs COMMERCIAL
   ┌──────────────────┬────────────────────┬────────────────────┐
   │                  │ RESIDENTIAL        │ COMMERCIAL         │
   ├──────────────────┼────────────────────┼────────────────────┤
   │ Decision         │ परिवार, emotional  │ Owner/partners/CA, │
   │                  │ + logical          │ ज़्यादा ROI-driven  │
   │ Tariff           │ Domestic           │ अक्सर ज़्यादा rate  │
   │ Load timing      │ सुबह-शाम           │ दिन में (business) │
   │ Self-consumption │ कम-मध्यम           │ अक्सर ज़्यादा       │
   │ Subsidy          │ अक्सर eligible     │ आमतौर पर नहीं*      │
   │ Phase            │ अक्सर single       │ अक्सर three        │
   │ Extra concerns   │ leakage, भरोसा     │ downtime, cash     │
   │                  │                    │ flow, tax (CA)     │
   └──────────────────┴────────────────────┴────────────────────┘
     * current rules टीम से confirm

   COMMERCIAL LOAD vs SOLAR
   Load:  ▁▁▂▅██████▅▂▁▁   (9-6 दुकान खुली)
   Solar: ▁▁▂▄▆███▆▄▂▁▁▁   → ज़्यादातर generation सीधे इस्तेमाल ✓
    `,
  },

  solarExample: [
    "Garment showroom, bill ~₹25,000/महीना, दिन में AC-lights: 15 kWp — self-consumption ~80%, payback (बिना subsidy) residential जैसे ही आकर्षक range में — owner ने CA से tax angle check करवाया।",
    "Clinic (rented): landlord की permission पहले — लिखित NOC के बाद design।",
    "Restaurant — दोपहर-रात load, generator पर diesel खर्च: Hybrid पर विचार, लेकिन battery cost vs diesel saving का honest comparison।",
    "Office — installation weekend पर schedule किया, Monday को काम normal।",
  ],

  realLifeExample: [
    "दुकानदार नया fridge/AC ख़रीदते वक्त: 'बिजली कितनी खाएगा, कितने साल चलेगा, service कहाँ?' — solar भी वही सवाल।",
    "Business में नई machine — ROI, EMI, downtime — सब सोचकर।",
  ],

  salesExample: {
    context:
      "Customer Mr. Vikram Jain (Indore) — hardware शॉप + गोदाम, bill ~₹18,000/महीना। Call पर: 'भाई, मेरे पास 5 मिनट हैं। सीधे बताओ फ़ायदा क्या है? और subsidy कितनी मिलेगी?'",
    wrong: [
      { speaker: "कस्टमर", text: "5 मिनट हैं, फ़ायदा बताओ, subsidy कितनी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, पहले मैं आपको बताता हूँ solar कैसे काम करता है — photovoltaic effect में photons… और subsidy भी बहुत मिलेगी।",
      },
    ],
    wrongDebrief:
      "Business owner का समय बर्बाद किया (technical lecture), और subsidy का ग़लत promise — residential schemes commercial पर आमतौर पर लागू नहीं।",
    right: [
      { speaker: "कस्टमर", text: "5 मिनट हैं, फ़ायदा बताओ, subsidy कितनी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "जी sir, सीधी बात। आपकी दुकान दिन में खुली है, तो solar की बिजली ज़्यादातर सीधे इस्तेमाल होगी — यही सबसे बड़ा फ़ायदा। ₹18,000 के bill पर — आपके per-unit rate के हिसाब से — मोटा-मोटा 13-17 kW की range बनती है (bill देखकर exact), जो bill का बड़ा हिस्सा कम कर सकता है। Subsidy की बात honestly बता दूँ — सरकार की residential scheme आमतौर पर commercial connection पर लागू नहीं होती, फिर भी commercial rate ज़्यादा होने से payback अक्सर अच्छा रहता है।",
      },
      { speaker: "कस्टमर", text: "Tax में कुछ फ़ायदा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "कुछ businesses को tax benefits मिल सकते हैं, लेकिन वो आपकी situation पर depend करता है — आप अपने CA से confirm कर लीजिए, हम सारे documents देंगे। मैं आज आपके bill की photo लेकर 1 page का summary भेजता हूँ — size, cost range, savings, payback। Installation रविवार को कर सकते हैं ताकि दुकान का काम न रुके।",
      },
    ],
    rightDebrief:
      "समय का सम्मान, business language, self-consumption benefit, subsidy पर honest clarification, tax को CA पर छोड़ा, 1-page summary और downtime-free installation का offer।",
  },

  mistakes: [
    {
      mistake: "Business owner को लंबा technical lecture",
      fix: "Business benefit पहले: savings, payback, continuity।",
    },
    {
      mistake: "Commercial पर residential subsidy का promise",
      fix: "Category eligibility टीम से; without-subsidy ROI दिखाओ।",
    },
    {
      mistake: "Tax/depreciation पर ख़ुद advice",
      fix: "'CA से confirm करें, documents हम देंगे'।",
    },
    {
      mistake: "Rented premises में landlord permission भूलना",
      fix: "Ownership/NOC पहले पूछो।",
    },
    {
      mistake: "Installation downtime की बात न करना",
      fix: "Business hours के बाहर schedule offer।",
    },
  ],

  bestPractices: [
    "पहले 30 seconds में business benefit।",
    "1-page summary (size, cost, savings, payback, assumptions)।",
    "Decision-makers पूछो: owner, partner, accountant, landlord।",
    "Without-subsidy ROI; tax angle CA पर।",
    "Downtime-free installation plan और monitoring access।",
  ],

  takeaways: [
    "Commercial = ROI-driven, owner/partner/CA decision।",
    "Daytime load → high self-consumption → सीधी बचत।",
    "Commercial tariff अक्सर ज़्यादा; residential subsidy आमतौर पर नहीं।",
    "Tax/financing angles उठाओ, exact advice CA/टीम से।",
    "समय का सम्मान, business language, downtime planning।",
  ],

  memoryTricks: [
    {
      trick: "दुकानदार = मशीन ख़रीदार",
      meaning: "Cost, कमाई, payback, service।",
    },
    {
      trick: "दिन की दुकान, दिन का solar",
      meaning: "High self-consumption।",
    },
    {
      trick: "Tax = CA",
      meaning: "Advice नहीं, documents।",
    },
  ],

  glossary: [
    { term: "Commercial Customer", meaning: "दुकान, office, showroom जैसे business connections।" },
    { term: "Commercial Tariff", meaning: "Business connections के लिए बिजली rate category।" },
    { term: "Operating Cost", meaning: "Business का रोज़ का खर्च — बिजली उसका हिस्सा।" },
    { term: "Depreciation", meaning: "Asset की value का accounting में धीरे-धीरे घटना — tax से जुड़ा (CA से)।" },
    { term: "GST Input Credit", meaning: "Business द्वारा ख़रीद पर दिए GST का adjustment — eligibility CA से।" },
    { term: "NOC (Landlord)", meaning: "Rented premises में मालिक की लिखित अनुमति।" },
    { term: "Downtime", meaning: "Installation के दौरान बिजली/काम रुकने का समय।" },
  ],

  flashcards: [
    { front: "Commercial customer का मुख्य फ़ोकस?", back: "ROI, payback, cash flow, business continuity।" },
    { front: "Commercial में self-consumption ज़्यादा क्यों?", back: "Business दिन में चलता है — solar generation के समय।" },
    { front: "Commercial पर residential subsidy?", back: "आमतौर पर लागू नहीं — टीम से confirm।" },
    { front: "Tax सवाल का सही जवाब?", back: "'CA से confirm करें, documents हम देंगे'।" },
    { front: "Rented दुकान — पहले क्या?", back: "Landlord की लिखित permission/NOC।" },
  ],

  quiz: [
    {
      question: "Commercial customer से पहले 30 seconds में क्या बताना चाहिए?",
      options: ["Photovoltaic effect", "Business benefit — savings, payback", "Company history", "Panel का रंग"],
      answer: 1,
      explanation: "Business owner का समय क़ीमती।",
    },
    {
      question: "दुकान दिन में खुली — solar के लिए क्या फ़ायदा?",
      options: ["कुछ नहीं", "High self-consumption → सीधी बचत", "Subsidy ज़्यादा", "Battery ज़रूरी"],
      answer: 1,
      explanation: "Generation और load का समय मेल खाता है।",
    },
    {
      question: "Business owner पूछे 'depreciation का फ़ायदा मिलेगा?' — सही जवाब?",
      options: [
        "'हाँ, 40% पक्का'",
        "'आपकी situation पर depend — CA से confirm करें, documents हम देंगे'",
        "'नहीं मिलता'",
        "'पता नहीं'",
      ],
      answer: 1,
      explanation: "Tax advice salesperson का काम नहीं।",
    },
    {
      question: "Rented showroom में installation से पहले ज़रूरी?",
      options: ["Discount", "Landlord की लिखित permission", "Battery", "Generator"],
      answer: 1,
      explanation: "छत/premises मालिक की अनुमति।",
    },
    {
      question: "Installation downtime कम करने का तरीका?",
      options: [
        "Business hours में ही करना",
        "Weekend/business hours के बाहर schedule",
        "Downtime की बात न करना",
        "Installation टालना",
      ],
      answer: 1,
      explanation: "Business continuity का सम्मान।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Residential और commercial के 5 मुख्य फ़र्क़ बताओ।",
      hint: "Decision, tariff, load timing, subsidy, phase।",
    },
    {
      type: "roleplay",
      question: "5 मिनट वाले business owner के लिए 60-second pitch लिखो।",
      hint: "Benefit → size → savings/payback → next step।",
    },
    {
      type: "calculation",
      question: "Commercial: 12 kWp, 1,400 units/kWp, rate ₹9, cost (illustrative) ₹6,00,000, no subsidy — savings और payback?",
      hint: "16,800 × 9 = ₹1,51,200; 6,00,000 ÷ 1,51,200।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने इलाक़े की 5 दुकानें/offices observe करो — कब खुलती हैं, AC/lights का इस्तेमाल, छत की स्थिति।",
    "**3 दिन बाद:** Commercial customer के लिए 1-page summary template बनाओ।",
    "**7 दिन बाद:** Vikram Jain example का right version roleplay करो — colleague busy business owner बने।",
    "**Spaced repetition:** लेसन 52 (self-consumption), 56 (three-phase), 63 (ROI) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mrs. Fatima Khan, Hyderabad — boutique + tailoring unit (rented), partner भी हैं, accountant हर खर्च पर सवाल करते हैं।",
    setup:
      "Fatima जी कहती हैं: 'Idea अच्छा है, लेकिन जगह किराए की है, मेरे partner और accountant दोनों को convince करना होगा। आप एक meeting रखो।'",
    customerOpening:
      "जगह किराए की है, मेरे partner और accountant दोनों को convince करना होगा। आप एक meeting रखो।",
    yourTask: [
      "Meeting की तैयारी: 1-page summary (size, cost, savings, payback), assumptions।",
      "Landlord permission/NOC का मुद्दा पहले उठाओ — lease कितने साल का है? (shift करने की स्थिति भी discuss)।",
      "Partner के लिए ROI, accountant के लिए documents, tax angle 'CA से confirm'।",
      "Financing/EMI options (company policy)।",
      "Downtime-free installation plan।",
    ],
    evaluation: [
      "क्या सभी decision-makers (partner, accountant, landlord) को plan में शामिल किया?",
      "क्या rented premises और lease की अवधि का मुद्दा honestly उठाया?",
      "क्या tax पर ख़ुद advice देने से बचे?",
    ],
  },

  summary: [
    "Commercial customers ROI-driven होते हैं — owner, partners, accountant (और rented में landlord) decision में।",
    "Daytime business load से high self-consumption — सीधी और आकर्षक बचत।",
    "Commercial tariff अक्सर ज़्यादा; residential subsidy आमतौर पर लागू नहीं — without-subsidy ROI दिखाओ।",
    "Tax/depreciation/GST angles उठाओ, exact advice CA से; financing options company policy से।",
    "समय का सम्मान, 1-page numbers summary, और downtime-free installation plan — commercial selling की चाबी।",
  ],

  nextPreview:
    "लेसन 70 — 'इंडस्ट्रियल कस्टमर': Factories और बड़े units — HT/LT connections, demand charges, बहुत बड़े systems (100 kW+), procurement process (techno-commercial offers, tenders), multiple stakeholders (plant head, electrical engineer, purchase, finance), और लंबे sales cycle में professional तरीके से काम करना। आगे बढ़ने से पहले: लेसन 69 का quiz 80%+ से पास करो और Fatima Khan roleplay एक बार practice करो।",
};

export default lesson;
