import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 50,
  title: "बेसिक अरिथमेटिक रिफ़्रेशर",
  phase: "4",
  duration: "45 मिनट",

  objectives: [
    "Solar calculations के लिए ज़रूरी 5 गणित skills दोहराना — गुणा, भाग, percentage, average, rounding।",
    "Units बदलना सीखना — W ↔ kW, Wh ↔ kWh, ₹ हज़ार/लाख।",
    "Phone calculator से जल्दी और सही हिसाब लगाना।",
    "Mental math की आसान tricks — call पर रुके बिना rough estimate देना।",
    "अपना हिसाब ख़ुद check करने की आदत (sanity check) डालना।",
  ],

  whyMatters: [
    "Phase 4 में हम bill से system size, generation, ROI, payback और quotation निकालेंगे — यह सब सिर्फ़ इन्हीं basic गणित पर टिका है।",
    "बहुत से salespeople गणित से डरते हैं और call पर 'मैं engineer से पूछकर बताता हूँ' कहकर customer खो देते हैं।",
    "आपको engineer नहीं बनना — बस 6वीं-7वीं क्लास का गणित और phone calculator चलाना काफ़ी है।",
    "एक ग़लत decimal (5 kW की जगह 50 kW) customer के सामने आपकी credibility ख़त्म कर सकता है — इसलिए sanity check की आदत ज़रूरी है।",
  ],

  simple: [
    "डरो मत — solar का पूरा गणित बस चार काम हैं: **जोड़, घटाना, गुणा, भाग**।",
    "और तीन ज़रूरी चीज़ें: **Percentage** (कितना हिस्सा), **Average** (औसत), और **Units बदलना** (W से kW)।",
    "Units बदलना वैसा ही है जैसे पैसे: 1000 पैसे नहीं, 100 पैसे = 1 रुपया। बिजली में: 1000 W = 1 kW।",
    "Phone का calculator आपका दोस्त है — हर call पर पास रखो।",
    "हर जवाब के बाद ख़ुद से पूछो: 'क्या यह number समझ में आता है?' — यही sanity check है।",
  ],

  professional: [
    {
      point: "Units बदलना — सबसे ज़रूरी",
      detail:
        "1 kW = 1000 W  →  W से kW: ÷ 1000 (550 W = 0.55 kW)। kW से W: × 1000 (3 kW = 3000 W)। Same for energy: 1 kWh = 1000 Wh = 1 'unit' (बिजली बिल वाला)। Battery: Wh = V × Ah; kWh = Wh ÷ 1000 (लेसन 40)। पैसे: 1 लाख = 1,00,000; 1.5 लाख = 1,50,000।",
    },
    {
      point: "Percentage",
      detail:
        "X का Y% = X × Y ÷ 100। उदाहरण: ₹2,00,000 का 30% = 2,00,000 × 30 ÷ 100 = ₹60,000। कितना % है: (हिस्सा ÷ कुल) × 100 — जैसे 4.5 kWh usable ÷ 5 kWh total × 100 = 90% DoD। % कम/ज़्यादा: नया = पुराना × (1 ± %/100) — जैसे 550 W पर 10% loss = 550 × 0.9 = 495 W।",
    },
    {
      point: "Average (औसत)",
      detail:
        "Average = सबका जोड़ ÷ गिनती। 6 महीने के bill units: 300, 280, 350, 420, 450, 400 → जोड़ 2200 ÷ 6 ≈ 367 units/महीना। Solar sizing में अक्सर कई महीनों (आदर्श रूप से 12) का average लिया जाता है, क्योंकि गर्मी-सर्दी में खपत बदलती है।",
    },
    {
      point: "Per-day / Per-month / Per-year",
      detail:
        "महीना ≈ 30 दिन, साल = 12 महीने ≈ 365 दिन। 360 units/महीना ÷ 30 = 12 units/दिन। 12 units/दिन × 365 ≈ 4380 units/साल। Calculations में ये conversions बार-बार आएँगे।",
    },
    {
      point: "Rounding",
      detail:
        "Customer को rough estimate देते वक्त round numbers बेहतर — 3.67 kW → 'लगभग 3.5 से 4 kW'। लेकिन final quotation के numbers exact होते हैं और टीम/software से आते हैं। Rounding से 'range' बनाओ, 'पक्का number' नहीं।",
    },
    {
      point: "Sanity Check",
      detail:
        "हर result को common sense से परखो: (1) Decimal सही जगह? (2) Unit सही (kW या kWh)? (3) Number realistic है? उदाहरण: 300 units/महीना वाले घर के लिए 30 kW निकले — ज़ाहिर है ग़लती है (decimal या unit)। 1 kW का system रोज़ 50 units — असंभव, ग़लती।",
    },
  ],

  visualAnalogy: {
    text: [
      "Units बदलना = पैसे बदलना: 100 पैसे = ₹1; 1000 W = 1 kW।",
      "Percentage = 100 में से कितना हिस्सा।",
      "Sanity check = हिसाब के बाद 'क्या यह सही लग रहा है?'",
    ],
    diagram: `
   UNIT LADDER (हमेशा ÷1000 या ×1000)

        W  ──÷1000──►  kW  ──÷1000──►  MW
        ◄──×1000───        ◄──×1000───

        Wh ──÷1000──►  kWh (= 1 UNIT) ──÷1000──►  MWh

   ⚠ kW ≠ kWh
     kW  = इस पल की ताक़त (speed)       → system size
     kWh = कुल बनी/ख़र्च हुई बिजली (दूरी) → bill units, generation

   PERCENTAGE FORMULAS
   X का Y%        = X × Y ÷ 100
   कितना %        = (हिस्सा ÷ कुल) × 100
   Y% घटाओ       = X × (1 − Y/100)
   Y% बढ़ाओ       = X × (1 + Y/100)

   SANITY CHECK ✓
   [ ] Decimal सही?   [ ] Unit सही?   [ ] Number realistic?
    `,
  },

  solarExample: [
    "10 panels × 550 W = 5500 W = 5.5 kW (W ÷ 1000)।",
    "Bill: 6 महीनों का average 360 units/महीना → 360 ÷ 30 = 12 units/दिन।",
    "System cost ₹2,50,000 पर (मान लो) ₹78,000 subsidy → net = 2,50,000 − 78,000 = ₹1,72,000। Subsidy % ≈ 78,000 ÷ 2,50,000 × 100 ≈ 31%। (Subsidy की असली रकम scheme rules और system size पर depend करती है — यह सिर्फ़ गणित का उदाहरण है।)",
    "Battery: 51.2 V × 100 Ah = 5120 Wh = 5.12 kWh; 90% usable → 5.12 × 0.9 ≈ 4.6 kWh।",
  ],

  realLifeExample: [
    "Mobile data: 1 GB = 1024 MB (लगभग 1000) — वही ladder वाला concept।",
    "Sale में '30% off' — ₹1,000 की चीज़ पर 1000 × 30 ÷ 100 = ₹300 छूट, ₹700 देना।",
    "Cricket में run rate — कुल runs ÷ overs = average।",
  ],

  salesExample: {
    context:
      "Customer Ramesh Choudhary call पर पूछते हैं: 'मेरा bill महीने में लगभग 400 units आता है। मोटा-मोटा कितने kW का लगेगा?' (Phase 4 में पूरा तरीका सीखेंगे — यहाँ फ़ोकस गणित की confidence और honesty पर है।)",
    wrong: [
      { speaker: "कस्टमर", text: "400 units महीना आता है, कितने kW का लगेगा?" },
      { speaker: "सेल्सपर्सन", text: "उम्म... sir, गणित तो engineer करेगा, मैं बाद में बताता हूँ।" },
      { speaker: "कस्टमर", text: "अरे मोटा-मोटा तो बताओ।" },
      { speaker: "सेल्सपर्सन", text: "शायद 10-12 kW, पक्का नहीं पता।" },
    ],
    wrongDebrief:
      "पहले गणित से भागा, फिर बिना हिसाब का random number बोल दिया — जो असल ज़रूरत से कई गुना ज़्यादा लगता है। Customer को या तो डर लगेगा (महँगा) या भरोसा टूटेगा।",
    right: [
      { speaker: "कस्टमर", text: "400 units महीना आता है, कितने kW का लगेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, एक मिनट — 400 units महीना मतलब रोज़ लगभग 400 ÷ 30 ≈ 13 units। हमारे इलाक़े में एक rough rule है कि 1 kW रोज़ लगभग 4 units बनाता है (मौसम और छत पर depend करता है)। तो 13 ÷ 4 ≈ 3.3 kW — यानी मोटा-मोटा 3 से 4 kW की range।",
      },
      { speaker: "कस्टमर", text: "बढ़िया, exact कितना?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Exact size के लिए हमें आपके 6-12 महीनों के bills, छत का area और shading देखनी होगी — तब टीम पक्का design और quotation बनाएगी। क्या आप पिछले कुछ bills WhatsApp कर सकते हैं?",
      },
    ],
    rightDebrief:
      "Calculator की तरह साफ़ steps दिखाए (units/दिन → kW), rough rule को 'approximate' कहकर बताया, range दी (पक्का number नहीं), और exact sizing के लिए अगला step (bills माँगना) तय किया। गणित ने credibility बनाई और lead आगे बढ़ी।",
  },

  mistakes: [
    {
      mistake: "kW और kWh को mix करना",
      fix: "kW = system size/power; kWh = units/energy। हर number के साथ unit बोलो।",
    },
    {
      mistake: "Decimal ग़लत (5.5 की जगह 55)",
      fix: "हर result का sanity check — 'क्या यह realistic है?'",
    },
    {
      mistake: "गणित से डरकर call पर random number बोलना",
      fix: "Calculator निकालो, steps ज़ोर से बोलो, range दो।",
    },
    {
      mistake: "Rough estimate को 'पक्का' बताना",
      fix: "हमेशा 'लगभग/range' कहो; exact numbers टीम के design से।",
    },
    {
      mistake: "सिर्फ़ 1 महीने के bill से हिसाब",
      fix: "कई महीनों (आदर्श 12) का average लो — मौसम से खपत बदलती है।",
    },
  ],

  bestPractices: [
    "हर call पर phone calculator और नोटबुक तैयार रखो।",
    "Calculation के steps customer को ज़ोर से बताओ — transparency से भरोसा बनता है।",
    "हर number के साथ unit बोलो — '3.3 kW', '13 units', '₹1.7 लाख'।",
    "Rough estimates हमेशा range में; exact numbers टीम से।",
    "रोज़ 5 मिनट mental math practice — ÷30, ×365, ÷1000, %।",
  ],

  takeaways: [
    "Solar गणित = जोड़, घटाना, गुणा, भाग + percentage + average + unit conversion।",
    "W ↔ kW, Wh ↔ kWh: हमेशा ÷1000 या ×1000; 1 kWh = 1 unit।",
    "X का Y% = X × Y ÷ 100; Average = जोड़ ÷ गिनती।",
    "महीना ≈ 30 दिन, साल ≈ 365 दिन।",
    "हर result पर sanity check — decimal, unit, realistic?",
  ],

  memoryTricks: [
    {
      trick: "1000 का जादू",
      meaning: "W→kW, Wh→kWh, kW→MW — हर बार ÷1000।",
    },
    {
      trick: "kW = Speed, kWh = दूरी",
      meaning: "Speed (power) × समय (घंटे) = दूरी (energy)।",
    },
    {
      trick: "Decimal, Unit, Realistic — DUR",
      meaning: "हर result का 3-point sanity check।",
    },
  ],

  glossary: [
    { term: "Unit Conversion", meaning: "एक unit से दूसरी में बदलना (जैसे W से kW)।" },
    { term: "Percentage (%)", meaning: "100 में से कितना हिस्सा।" },
    { term: "Average (औसत)", meaning: "सबका जोड़ ÷ गिनती।" },
    { term: "Rounding", meaning: "Number को आसान/गोल रूप में बदलना (3.67 → लगभग 3.5-4)।" },
    { term: "Sanity Check", meaning: "Result realistic है या नहीं — common sense से परखना।" },
    { term: "Unit (बिजली)", meaning: "1 kWh — बिजली बिल में गिनी जाने वाली energy।" },
    { term: "Rough Estimate", meaning: "मोटा-मोटा अंदाज़ा, range में — exact quotation नहीं।" },
  ],

  flashcards: [
    { front: "750 W = ? kW", back: "0.75 kW (÷1000)।" },
    { front: "4.2 kW = ? W", back: "4200 W (×1000)।" },
    { front: "₹3,00,000 का 25%?", back: "3,00,000 × 25 ÷ 100 = ₹75,000।" },
    { front: "450 units/महीना = ? units/दिन", back: "450 ÷ 30 = 15 units/दिन।" },
    { front: "kW vs kWh?", back: "kW = power (speed); kWh = energy/units (दूरी)।" },
    { front: "Sanity check के 3 points?", back: "Decimal, Unit, Realistic (DUR)।" },
  ],

  quiz: [
    {
      question: "12 panels × 540 W = कितने kW?",
      options: ["6.48 kW", "64.8 kW", "0.648 kW", "648 kW"],
      answer: 0,
      explanation: "12 × 540 = 6480 W ÷ 1000 = 6.48 kW।",
    },
    {
      question: "₹2,40,000 का 20% कितना है?",
      options: ["₹24,000", "₹48,000", "₹4,800", "₹2,00,000"],
      answer: 1,
      explanation: "2,40,000 × 20 ÷ 100 = ₹48,000।",
    },
    {
      question: "4 महीनों के bill: 300, 350, 400, 450 units। Average?",
      options: ["350", "375", "400", "1500"],
      answer: 1,
      explanation: "जोड़ 1500 ÷ 4 = 375 units/महीना।",
    },
    {
      question: "540 units/महीना — रोज़ कितने units (30 दिन मानकर)?",
      options: ["18", "54", "1.8", "180"],
      answer: 0,
      explanation: "540 ÷ 30 = 18 units/दिन।",
    },
    {
      question: "किसी ने 250 units/महीना वाले घर के लिए 25 kW बताया। सबसे सही प्रतिक्रिया?",
      options: [
        "ठीक है, यही लगाओ",
        "Sanity check fail — decimal/unit की ग़लती लगती है, दोबारा हिसाब करो",
        "और बड़ा system लगाओ",
        "Customer से पूछो",
      ],
      answer: 1,
      explanation: "250 units/महीना ≈ 8 units/दिन ≈ 2 kW range — 25 kW unrealistic है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "8 panels × 575 W = कितने kW? फिर 15% loss के बाद कितने kW?",
      hint: "8 × 575 ÷ 1000, फिर × 0.85।",
    },
    {
      type: "calculation",
      question: "6 महीने के bills: 320, 300, 380, 460, 500, 420। Average units/महीना और units/दिन निकालो।",
      hint: "जोड़ ÷ 6, फिर ÷ 30।",
    },
    {
      type: "verbal",
      question: "kW और kWh का फ़र्क़ speed-दूरी analogy से समझाओ।",
      hint: "Power × घंटे = energy।",
    },
  ],

  homework: [
    "**आज:** Unit ladder और percentage formulas नोटबुक में बड़े-बड़े लिखो; 6 flashcards बनाओ।",
    "**कल:** 20 practice sums: 5 W↔kW, 5 percentage, 5 average, 5 ÷30/×365 — phone calculator से।",
    "**3 दिन बाद:** अपने घर के पिछले 6 बिजली bills (या जितने मिलें) से average units/महीना और units/दिन निकालो।",
    "**7 दिन बाद:** Ramesh Choudhary example का right version roleplay करो — calculator steps ज़ोर से बोलते हुए।",
    "**Spaced repetition:** लेसन 22 (वॉट और किलोवॉट) और 23 (kWh) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Sneha Agarwal, Jaipur — CA (chartered accountant), numbers में बहुत तेज़, आपकी हर calculation cross-check करेंगी।",
    setup:
      "Sneha जी कहती हैं: 'मेरा पिछले साल का total 4,800 units था। मुझे step-by-step बताइए — रोज़ कितने units, और rough system size। मैं साथ में calculator पर check करूँगी।'",
    customerOpening:
      "मेरा पिछले साल का total 4,800 units था। मुझे step-by-step बताइए — मैं साथ में check करूँगी।",
    yourTask: [
      "Calm रहो — calculator निकालो और हर step ज़ोर से बोलो।",
      "4,800 ÷ 12 = 400 units/महीना; 400 ÷ 30 ≈ 13.3 units/दिन (या 4,800 ÷ 365 ≈ 13.2)।",
      "Rough rule (~4 units/kW/दिन, location पर depend) से ≈ 3.3 kW — 'लगभग 3-4 kW range' कहो।",
      "Clearly बताओ कि rule approximate है और exact design site survey और टीम से होगा।",
      "अगर customer आपकी गलती पकड़ें, तो धन्यवाद कहो और सुधारो — defensive मत बनो।",
    ],
    evaluation: [
      "क्या हर step साफ़ और सही बोला?",
      "क्या units (kW/kWh) सही इस्तेमाल किए?",
      "क्या rough estimate को range और approximate बताया?",
      "क्या गलती पकड़े जाने पर graceful रहे?",
    ],
  },

  summary: [
    "Solar का पूरा गणित basic arithmetic है — गुणा, भाग, percentage, average और unit conversion।",
    "W ↔ kW और Wh ↔ kWh हमेशा ÷1000 / ×1000; 1 kWh = 1 बिजली unit।",
    "महीना ≈ 30 दिन, साल ≈ 365 दिन — per-day/month/year conversions बार-बार आएँगे।",
    "Rough estimates range में दो; exact numbers टीम के design से।",
    "हर result पर DUR sanity check — Decimal, Unit, Realistic।",
  ],

  nextPreview:
    "लेसन 51 — 'लोड कैलकुलेशन': अब असली solar गणित शुरू — घर के हर appliance का wattage कैसे पता करें (label/nameplate), connected load vs actual running load, रोज़ की energy (W × घंटे = Wh), और customer से load list कैसे बनवाएँ। आगे बढ़ने से पहले: लेसन 50 का quiz 80%+ से पास करो और Sneha Agarwal roleplay एक बार practice करो।",
};

export default lesson;
