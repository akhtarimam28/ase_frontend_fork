import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 75,
  title: "फ़ैक्ट्री",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "छोटी-मझोली factories (MSME) की ज़रूरतें समझना — लेसन 70 के बड़े industrial plants से फ़र्क़।",
    "Shift pattern (1, 2, 3 shifts) और machine load का solar savings पर असर समझना।",
    "Tin/metal shed roofs की ख़ास बातें — strength, sheet condition, mounting, skylights।",
    "Factory environment की चुनौतियाँ — dust/soiling, heat, fire safety, factory floor safety।",
    "Owner-driven MSME से cash flow, financing और तेज़-लेकिन-सावधान decision के साथ बात करना।",
  ],

  whyMatters: [
    "MSME factories (fabrication, plastics, textiles, printing, food processing, workshops) हर industrial area में हैं — बहुत बड़ा, अक्सर under-served market।",
    "बिजली इनके लिए बड़ा operating cost है — और अक्सर commercial/industrial tariff पर।",
    "यहाँ decision अक्सर owner ख़ुद लेता है — तेज़ हो सकता है, लेकिन cash flow बहुत sensitive।",
    "Tin shed roof, dust और fire safety — ये technical बातें ग़लत हुईं तो नुकसान बड़ा।",
  ],

  simple: [
    "MSME factory को सोचो **एक मेहनती कारीगर की बड़ी workshop** की तरह।",
    "मालिक ख़ुद सब देखता है — machines, मज़दूर, पैसा।",
    "Machines दिन में चलती हैं (अक्सर) — solar के समय। जितनी ज़्यादा day-shift, उतना सीधा फ़ायदा।",
    "छत अक्सर टीन की — हल्की, लेकिन panels का वज़न और हवा झेलने लायक है या नहीं, यह check ज़रूरी।",
    "धूल ज़्यादा = panels जल्दी गंदे = cleaning ज़्यादा।",
  ],

  professional: [
    {
      point: "MSME vs Large Industrial",
      detail:
        "MSME: owner/1-2 partners decide, process informal और तेज़, budget tight, cash flow sensitive, अक्सर LT connection। Large plants (लेसन 70): committee, formal procurement, HT, लंबा cycle। MSME में owner से सीधा relationship सबसे अहम।",
    },
    {
      point: "Shift Pattern का असर",
      detail:
        "Single day shift (9-6): load solar hours से अच्छा match → बहुत high self-consumption, सीधी बचत। Two shifts: दिन वाली shift में बचत, शाम/रात grid से। Three shifts (24×7): solar सिर्फ़ दिन का हिस्सा cover करेगा — फिर भी self-consumption high, लेकिन bill में % कमी कम। Sundays/holidays पर surplus export — net metering rules (लेसन 64)। Machine load list और shift timing पहले पूछो।",
    },
    {
      point: "Tin / Metal Shed Roof",
      detail:
        "Check: sheet की condition (जंग, पुरानी, leakage), purlins/structure की strength — panels और wind load (लेसन 47) झेल सके या नहीं (structural assessment टीम/engineer से), mounting method (sheet profile के हिसाब से clamps/rails — penetration कम से कम और proper sealing), skylights/transparent sheets (उनपर panels नहीं, shading pattern बदलता है), roof slope और orientation। पुरानी sheet हो तो पहले replacement की सलाह।",
    },
    {
      point: "Factory Environment Challenges",
      detail:
        "Dust/soiling: cement, flour, textile fibre, metal dust — panels जल्दी गंदे, PR गिरता (लेसन 61) — cleaning schedule और access। Chimney/exhaust: soot और heat — panel placement दूर। Fire safety: wiring, DC isolation (लेसन 46), cable routing, local fire norms — टीम/authorities से। Corrosive environment (chemicals, coastal) — structure protection।",
    },
    {
      point: "Safety on Site",
      detail:
        "Factory floor पर काम चलते समय installation — crane/material lifting, roof पर काम (fall protection), मज़दूरों की safety, machine areas से दूरी। Installation schedule Sunday/holiday या कम production वाले दिनों में — owner के साथ plan।",
    },
    {
      point: "Cash Flow और Financing",
      detail:
        "MSME owner के लिए upfront cost बड़ा सवाल — payback (लेसन 63, without residential subsidy), financing/term loan/EMI या OPEX models (company policy — लेसन 70), tax angles CA से (लेसन 69)। Pitch में monthly savings vs EMI तुलना अक्सर सबसे आसान समझ आती है (exact EMI terms टीम/lender से)।",
    },
  ],

  visualAnalogy: {
    text: [
      "MSME factory = मेहनती कारीगर की बड़ी workshop — मालिक सब देखता है।",
      "Day shift = solar shift।",
      "टीन की छत = check पहले, panel बाद में।",
    ],
    diagram: `
   SHIFT PATTERN vs SOLAR
   Solar:        ▁▁▂▄▆███▆▄▂▁▁▁▁▁▁▁▁▁▁▁▁▁
   1 shift(9-6): ▁▁▁▅██████▅▁▁▁▁▁▁▁▁▁▁▁▁▁  → बहुत अच्छा match ✓✓
   2 shifts:     ▁▁▁▅████████████▅▁▁▁▁▁▁▁  → दिन वाला हिस्सा ✓
   3 shifts:     ██████████████████████████ → सिर्फ़ दिन का हिस्सा
                 0     6     12    18    24

   TIN SHED ROOF CHECKLIST
   [ ] Sheet condition (जंग/leakage) — पुरानी हो तो पहले बदलो
   [ ] Purlin/structure strength — engineer assessment
   [ ] Mounting: sheet-profile clamps/rails, minimal penetration + sealing
   [ ] Skylights पर panels नहीं
   [ ] Chimney/exhaust से दूरी

   FACTORY CHALLENGES → SOLUTIONS
   Dust/soiling    → cleaning schedule (PR बचाओ)
   Fire risk       → proper DC isolation, cable routing, norms
   Floor safety    → holiday installation, fall protection
    `,
  },

  solarExample: [
    "Fabrication workshop (single shift), tin shed: 25 kWp — दिन में machines, लगभग पूरा self-consumption; Sundays का surplus net metering से adjust।",
    "Flour mill — बहुत dust: cleaning frequency बढ़ाई, customer के लिए safe cleaning access (walkway) design में।",
    "Plastic moulding (3 shifts) — solar ने दिन का हिस्सा cover किया; owner को पहले ही बताया कि bill में % कमी single-shift factory जितनी नहीं होगी।",
    "पुराना जंग लगा shed — पहले sheet replacement, फिर solar; owner ने दोनों साथ plan किए।",
  ],

  realLifeExample: [
    "दुकान में नई machine लगाने से पहले फ़र्श/दीवार की मज़बूती check करते हो — टीन की छत भी वैसे ही।",
    "Workshop में मशीन की नियमित सफ़ाई से output बना रहता है — panels भी।",
  ],

  salesExample: {
    context:
      "Customer Mr. Harish Patel — owner, Patel Engineering Works (Rajkot), CNC machines, single shift, tin shed। Call पर: 'Bill ₹40,000 महीने का आता है। मेरी छत टीन की है, उस पर लग जाएगा? और एक साथ इतना पैसा नहीं लगा सकता।'",
    wrong: [
      { speaker: "कस्टमर", text: "टीन की छत पर लग जाएगा? और एक साथ इतना पैसा नहीं।" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, टीन पर आराम से लगता है। पैसे की चिंता मत करो, बाद में देख लेंगे।" },
    ],
    wrongDebrief:
      "बिना roof assessment के confirm किया, और cash flow concern dismiss किया। अगर sheet कमज़ोर निकली या financing नहीं बनी, तो deal और भरोसा दोनों गए।",
    right: [
      { speaker: "कस्टमर", text: "टीन की छत पर लग जाएगा? और एक साथ इतना पैसा नहीं।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, टीन shed पर solar आमतौर पर लगता है — लेकिन पहले हमारा engineer sheet की condition और structure की strength check करेगा, ताकि panels और हवा का वज़न safely झेल सके। Single shift में आपकी machines दिन में चलती हैं, तो solar की लगभग पूरी बिजली सीधे इस्तेमाल होगी — यह बहुत अच्छा match है।",
      },
      { speaker: "कस्टमर", text: "और पैसा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "आपके 12 महीने के bills से savings का estimate बनाकर हम financing/EMI options (हमारी company policy और lender के terms के अनुसार) के साथ comparison दिखाएँगे — कि monthly बचत और EMI कैसे तुलना करते हैं। Tax फ़ायदों के लिए अपने CA से confirm कर लीजिए। Installation Sunday को plan करेंगे ताकि production न रुके। क्या मैं कल site survey fix कर दूँ?",
      },
    ],
    rightDebrief:
      "Roof assessment को prerequisite बनाया, single-shift का benefit बताया, cash flow को savings-vs-EMI comparison से address किया (terms conditional), tax CA पर, production-friendly installation, और clear next step।",
  },

  mistakes: [
    {
      mistake: "Tin shed पर बिना structural check confirm करना",
      fix: "Engineer assessment पहले।",
    },
    {
      mistake: "3-shift factory को single-shift जितनी % bill reduction बताना",
      fix: "Shift pattern से realistic % — self-consumption high, लेकिन coverage कम।",
    },
    {
      mistake: "Dust-heavy factory में cleaning plan न देना",
      fix: "Cleaning schedule + safe access design में।",
    },
    {
      mistake: "Skylights/chimney के पास panels",
      fix: "Layout में avoid।",
    },
    {
      mistake: "Cash flow concern dismiss",
      fix: "Savings vs EMI comparison, financing options।",
    },
  ],

  bestPractices: [
    "पहली call में: shifts, machines, bill, roof type।",
    "Tin shed के लिए structural assessment site survey का हिस्सा।",
    "Dust/environment के हिसाब से cleaning और maintenance plan।",
    "Savings vs EMI — owner की भाषा में।",
    "Production-friendly installation schedule।",
  ],

  takeaways: [
    "MSME: owner-driven, तेज़ लेकिन cash-flow-sensitive decisions।",
    "Shift pattern तय करता है कि bill का कितना % solar cover करेगा।",
    "Tin shed: sheet condition, structure strength, mounting method, skylights — engineer check।",
    "Dust, heat, fire safety — factory environment की ख़ास planning।",
    "Financing (savings vs EMI) और production-friendly installation।",
  ],

  memoryTricks: [
    {
      trick: "Day Shift = Solar Shift",
      meaning: "Single shift = best match।",
    },
    {
      trick: "टीन पहले, Panel बाद",
      meaning: "Roof check prerequisite।",
    },
    {
      trick: "धूल ज़्यादा = सफ़ाई ज़्यादा",
      meaning: "PR बचाने के लिए cleaning plan।",
    },
  ],

  glossary: [
    { term: "MSME", meaning: "Micro, Small and Medium Enterprises — छोटे-मझोले उद्योग।" },
    { term: "Shift", meaning: "Factory में काम का एक निश्चित समय-खंड (जैसे 8-9 घंटे)।" },
    { term: "Tin / Metal Shed", meaning: "Metal sheets से बनी factory roofing।" },
    { term: "Purlin", meaning: "Shed roof की sheets को सहारा देने वाले horizontal members।" },
    { term: "Skylight", meaning: "Roof में light के लिए लगी transparent sheet।" },
    { term: "Soiling", meaning: "Panels पर धूल/गंदगी जमना — generation घटाता है।" },
    { term: "Fall Protection", meaning: "ऊँचाई पर काम करते समय गिरने से बचाव के उपाय।" },
  ],

  flashcards: [
    { front: "Solar के लिए सबसे अच्छा shift pattern?", back: "Single day shift।" },
    { front: "3-shift factory में solar?", back: "High self-consumption, लेकिन bill का छोटा % cover।" },
    { front: "Tin shed roof के 4 checks?", back: "Sheet condition, structure strength, mounting, skylights।" },
    { front: "Dust-heavy factory में क्या ज़रूरी?", back: "Cleaning schedule + safe access।" },
    { front: "MSME cash flow concern का जवाब?", back: "Savings vs EMI comparison (terms conditional)।" },
  ],

  quiz: [
    {
      question: "किस factory में solar का % bill reduction सबसे ज़्यादा होने की संभावना?",
      options: ["3-shift", "Single day shift", "सिर्फ़ रात की shift", "बंद factory"],
      answer: 1,
      explanation: "Load solar hours से match।",
    },
    {
      question: "Tin shed पर installation से पहले सबसे ज़रूरी?",
      options: ["Discount", "Sheet और structure का engineer assessment", "Battery", "Brochure"],
      answer: 1,
      explanation: "Safety और structural capacity।",
    },
    {
      question: "Flour mill में panels की मुख्य चुनौती?",
      options: ["कम धूप", "Dust/soiling — PR गिरना", "Grid नहीं", "Subsidy"],
      answer: 1,
      explanation: "Cleaning plan ज़रूरी।",
    },
    {
      question: "Skylights पर panels क्यों नहीं?",
      options: [
        "Skylight का मकसद (light) ख़त्म, और structure/mounting अलग",
        "Panels सस्ते हो जाते हैं",
        "DISCOM rule",
        "कोई कारण नहीं",
      ],
      answer: 0,
      explanation: "Layout में skylights avoid।",
    },
    {
      question: "MSME owner कहे 'एक साथ पैसा नहीं' — सही approach?",
      options: [
        "'बाद में देख लेंगे'",
        "Savings vs EMI comparison, financing options (policy/lender terms), tax CA से",
        "Deal छोड़ दो",
        "Price बढ़ाओ",
      ],
      answer: 1,
      explanation: "Cash flow को owner की भाषा में address।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "1, 2 और 3 shift factories में solar के फ़ायदे का फ़र्क़ समझाओ।",
      hint: "Load timing vs solar hours।",
    },
    {
      type: "roleplay",
      question: "Tin shed वाले owner को structural check की ज़रूरत politely कैसे समझाओगे?",
      hint: "Safety, panels + wind load, long life।",
    },
    {
      type: "calculation",
      question: "Monthly savings ₹28,000 (estimate), EMI (मान लो) ₹22,000 — owner को कैसे present करोगे?",
      hint: "Net positive cash flow ~₹6,000/महीना (illustrative, terms conditional)।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने industrial area की 10 MSME units — type, shifts (अंदाज़ा), roof type, dust level।",
    "**3 दिन बाद:** MSME के लिए 'Savings vs EMI' 1-page template बनाओ।",
    "**7 दिन बाद:** Harish Patel example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 47 (structure), 61 (PR/soiling), 70 (industrial) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mr. Sukhwinder Singh — owner, Singh Rice Mill (Punjab), seasonal (धान के season में 24×7, बाकी महीनों कम), बहुत धूल, पुराना shed।",
    setup:
      "Sukhwinder जी कहते हैं: 'मेरी mill 4-5 महीने पूरे ज़ोर से चलती है, बाकी समय कम। धूल बहुत है, और shed भी पुराना है। Solar का फ़ायदा होगा?'",
    customerOpening:
      "मेरी mill 4-5 महीने पूरे ज़ोर से चलती है, बाकी समय कम। धूल बहुत है, और shed भी पुराना है। Solar का फ़ायदा होगा?",
    yourTask: [
      "Seasonal load को समझो — off-season surplus, net metering settlement rules (लेसन 64) पर।",
      "Dust → cleaning plan; पुराना shed → structural assessment, ज़रूरत हो तो sheet replacement पहले।",
      "'फ़ायदा होगा या नहीं' — 12 months bills और site survey से numbers पर, अंदाज़े से नहीं।",
      "Sizing को peak season से नहीं, सालाना pattern से रखने का logic।",
      "Honest रहो: अगर numbers कमज़ोर निकले, तो साफ़ बताओ।",
    ],
    evaluation: [
      "क्या seasonal pattern और settlement rules का असर समझाया?",
      "क्या dust और पुराने shed को seriously लिया?",
      "क्या 'फ़ायदा' का जवाब data पर छोड़ा, overpromise नहीं?",
    ],
  },

  summary: [
    "MSME factories owner-driven होती हैं — तेज़ decisions, लेकिन cash flow बहुत sensitive।",
    "Shift pattern से तय होता है कि solar bill का कितना % cover करेगा — single day shift सबसे अच्छा match।",
    "Tin shed roofs पर sheet condition, structure strength, mounting और skylights — engineer assessment ज़रूरी।",
    "Dust, heat और fire safety के लिए cleaning plan, सही DC isolation/cabling और production-friendly installation।",
    "Savings vs EMI comparison, financing options और CA-based tax advice से owner का decision आसान बनाओ।",
  ],

  nextPreview:
    "लेसन 76 — 'अलग-अलग बायिंग बिहेवियर': अब तक हमने customer types देखे — अब उनके buying styles: analytical (numbers), driver (तेज़, result), amiable (relationship, भरोसा), expressive (story, vision) — हर style को कैसे पहचानें और उसके हिसाब से अपनी बात कैसे ढालें, बिना manipulation के। आगे बढ़ने से पहले: लेसन 75 का quiz 80%+ से पास करो और Sukhwinder Singh roleplay एक बार practice करो।",
};

export default lesson;
