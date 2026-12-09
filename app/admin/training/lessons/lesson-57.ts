import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 57,
  title: "बैटरी साइज़िंग",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "Required backup energy (kWh) निकालना — backup load × घंटे।",
    "DoD और inverter efficiency से nominal battery capacity निकालना।",
    "kWh को Ah में बदलना (system voltage के हिसाब से)।",
    "Off-grid में autonomy days और daily energy से battery sizing समझना।",
    "Battery bank configuration (series/parallel) का basic, और customer को honest options देना।",
  ],

  whyMatters: [
    "लेसन 54 में सीखा 'दी हुई battery से कितना backup' — असल sales में customer उल्टा पूछता है: 'मुझे 4 घंटे backup चाहिए, कितनी battery लगेगी?'",
    "Battery Hybrid/Off-grid system का सबसे महँगा हिस्सा हो सकता है — undersize = backup कम, complaint; oversize = बहुत ज़्यादा खर्च।",
    "Lithium vs Lead-acid में same backup के लिए nominal capacity बहुत अलग निकलती है — यह फ़र्क़ customer को numbers से दिखाना ज़रूरी है।",
  ],

  simple: [
    "लेसन 54 को उल्टा करो — अब हमें पता है गाड़ी कितनी देर चलानी है, tank का size निकालना है।",
    "Step 1: कितना fuel चाहिए = खर्च/घंटा (load) × घंटे।",
    "Step 2: Tank पूरा ख़ाली नहीं कर सकते (DoD), और रास्ते में leak (inverter loss) — तो tank उससे बड़ा चाहिए।",
    "Step 3: Battery Ah में बिकती है — kWh को system voltage से भाग करके Ah।",
    "बस — 3 steps में battery size।",
  ],

  professional: [
    {
      point: "Step 1 — Required Energy",
      detail:
        "Required kWh = Backup Load (kW) × Backup Hours। उदाहरण: 0.5 kW × 4 घंटे = 2 kWh। Load लेसन 51/54 की तरह — power cut में साथ चलने वाले appliances का average।",
    },
    {
      point: "Step 2 — Nominal Capacity",
      detail:
        "Nominal kWh = Required kWh ÷ (DoD × Inverter Efficiency)। Lithium (DoD 0.9, eff. 0.9): 2 ÷ 0.81 ≈ 2.5 kWh। Lead-acid (DoD 0.5, eff. 0.85): 2 ÷ 0.425 ≈ 4.7 kWh — लगभग दोगुना! (DoD/efficiency rough values; exact datasheet से।)",
    },
    {
      point: "Step 3 — kWh से Ah",
      detail:
        "Ah = Nominal Wh ÷ System Voltage। 4.7 kWh Lead-acid, 24V system → 4700 ÷ 24 ≈ 196 Ah → 2 × 12V 200Ah (series में 24V)। Lithium 2.5 kWh, 48V (51.2V) → 2500 ÷ 51.2 ≈ 49 Ah → standard 50 या 100 Ah module (available sizes पर)।",
    },
    {
      point: "Series और Parallel (Basic)",
      detail:
        "Series: voltage जुड़ता है, Ah same — 2 × 12V 200Ah = 24V 200Ah। Parallel: Ah जुड़ता है, voltage same — 2 × 12V 200Ah = 12V 400Ah। Battery bank का voltage inverter के battery voltage से match होना ज़रूरी (लेसन 56)। Lithium modules के लिए manufacturer की parallel/series guidelines और BMS compatibility — टीम/datasheet।",
    },
    {
      point: "Off-grid — Daily Energy + Autonomy",
      detail:
        "Off-grid में battery को सिर्फ़ power cut नहीं, पूरी रात (और बादल वाले दिन) चलाना है। Required kWh ≈ Night-time daily energy (या पूरा daily, design पर) × Autonomy Days। Autonomy = बिना धूप के कितने दिन चले (जैसे 1-2 दिन)। ज़्यादा autonomy = बहुत बड़ी, महँगी battery — trade-off customer से discuss करो। Panels भी इतने हों कि battery दिन में recharge हो (लेसन 55)।",
    },
    {
      point: "Margin और Ageing",
      detail:
        "Battery की capacity समय के साथ घटती है (लेसन 40-41) — design में कुछ margin अक्सर रखा जाता है ताकि कुछ साल बाद भी backup ठीक रहे। Margin कितना — design team। Customer को यह logic बताओ ताकि 'थोड़ी बड़ी battery क्यों' का सवाल न उठे।",
    },
  ],

  visualAnalogy: {
    text: [
      "Battery sizing = लेसन 54 उल्टा: घंटे पता हैं, tank निकालो।",
      "Required → ÷ (DoD × Eff.) → Nominal → ÷ Voltage → Ah।",
      "Series = voltage बढ़े; Parallel = Ah बढ़े।",
    ],
    diagram: `
   BATTERY SIZING — 3 STEPS
   ┌───────────────────────────────────────────────────────────────┐
   │ STEP 1  Required kWh = Load kW × Hours                        │
   │         0.5 × 4 = 2 kWh                                       │
   │                                                               │
   │ STEP 2  Nominal kWh = Required ÷ (DoD × Inv.Eff.)             │
   │         Lithium : 2 ÷ (0.9 × 0.9)  ≈ 2.5 kWh                  │
   │         Lead-acid: 2 ÷ (0.5 × 0.85) ≈ 4.7 kWh  ← लगभग दोगुना!  │
   │                                                               │
   │ STEP 3  Ah = Nominal Wh ÷ System V                            │
   │         Lead-acid 24V : 4700 ÷ 24   ≈ 196 Ah → 2×12V 200Ah    │
   │         Lithium 51.2V : 2500 ÷ 51.2 ≈ 49 Ah  → 50/100Ah module │
   └───────────────────────────────────────────────────────────────┘

   SERIES (voltage जुड़ता)        PARALLEL (Ah जुड़ता)
   [12V 200Ah]+[12V 200Ah]         [12V 200Ah]
        = 24V 200Ah                [12V 200Ah]  = 12V 400Ah
    `,
  },

  solarExample: [
    "Hybrid: 450 W backup load, 5 घंटे → 2.25 kWh required → Lithium ≈ 2.8 kWh nominal → 51.2V system में ~55 Ah → 100 Ah module (5.12 kWh) सबसे नज़दीकी — यह ज़रूरत से ज़्यादा backup देगा, customer को बताया।",
    "Off-grid farmhouse: रात की energy ~3 kWh, autonomy 1 दिन → 3 kWh required → Lead-acid 3 ÷ 0.425 ≈ 7 kWh → 48V bank ≈ 147 Ah → 4 × 12V 150Ah series।",
    "Same farmhouse, autonomy 2 दिन → battery दोगुनी — cost भी लगभग दोगुनी। Customer ने 1 दिन + बादल वाले दिनों में load कम रखने का फ़ैसला किया।",
  ],

  realLifeExample: [
    "Road trip planning: 400 km जाना है, mileage 15 km/L → 27 L; tank पूरी ख़ाली नहीं करनी, 20% reserve → 33 L tank चाहिए।",
    "Power bank ख़रीदना: phone 4000 mAh, 2 बार charge करना है, losses भी — इसलिए 10000 mAh लेते हो, 8000 नहीं।",
  ],

  salesExample: {
    context:
      "Customer Nisha Rao (Mangaluru) Hybrid चाहती हैं: 'हमारे यहाँ रात में 3-4 घंटे power cut होता है। लाइट, पंखे, fridge, WiFi चलने चाहिए। कितनी बड़ी battery लगेगी?'",
    wrong: [
      { speaker: "कस्टमर", text: "रात में 3-4 घंटे power cut, कितनी battery लगेगी?" },
      { speaker: "सेल्सपर्सन", text: "Madam, 150Ah की लगा देंगे, सबके यहाँ यही लगती है।" },
    ],
    wrongDebrief:
      "Load और hours से calculation नहीं, voltage नहीं बताया (12V 150Ah = सिर्फ़ 1.8 kWh), battery type का फ़र्क़ नहीं। 'सबके यहाँ यही' — consultant नहीं, guesswork।",
    right: [
      { speaker: "कस्टमर", text: "रात में 3-4 घंटे power cut, कितनी battery लगेगी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, आपका backup load लगभग — 4 लाइट, 3 पंखे, fridge, WiFi — करीब 400 W। 4 घंटे के लिए 0.4 × 4 = 1.6 kWh चाहिए। Lithium में usable और losses जोड़कर करीब 2 kWh nominal, Lead-acid में करीब 3.8 kWh — लगभग दोगुनी।",
      },
      { speaker: "कस्टमर", text: "तो कौन सी लूँ?" },
      {
        speaker: "सेल्सपर्सन",
        text: "दोनों के trade-off हैं: Lead-acid पहले सस्ती, लेकिन बड़ी, भारी, maintenance वाली और जल्दी बदलनी पड़ती है; Lithium पहले महँगी, लेकिन compact और लंबी चलती है। Market में available sizes के हिसाब से टीम दोनों options की exact capacity और quotation बनाएगी — थोड़ा margin रखकर, ताकि कुछ साल बाद भी 4 घंटे मिलें।",
      },
    ],
    rightDebrief:
      "Load × hours से required energy निकाली, दोनों battery types का nominal फ़र्क़ numbers में दिखाया, honest trade-offs दिए, और margin का logic बताया।",
  },

  mistakes: [
    {
      mistake: "Battery को सिर्फ़ Ah में बताना (voltage के बिना)",
      fix: "हमेशा V × Ah = Wh/kWh में बात करो।",
    },
    {
      mistake: "Required kWh को nominal मान लेना (DoD/efficiency भूलना)",
      fix: "Nominal = Required ÷ (DoD × Eff.)।",
    },
    {
      mistake: "Lead-acid और Lithium के लिए same nominal size",
      fix: "Lead-acid का nominal लगभग दोगुना चाहिए same backup के लिए।",
    },
    {
      mistake: "Off-grid में autonomy भूल जाना",
      fix: "बादल वाले दिनों के लिए autonomy days discuss करो।",
    },
    {
      mistake: "Battery bank voltage को inverter से match न करना",
      fix: "Series/parallel configuration inverter battery voltage के हिसाब से।",
    },
  ],

  bestPractices: [
    "3-step calculation customer को calculator पर दिखाओ।",
    "हर battery option kWh में compare करो, सिर्फ़ Ah में नहीं।",
    "Lithium vs Lead-acid का nominal size और cost दोनों compare करो।",
    "Off-grid में autonomy का cost trade-off खुलकर बताओ।",
    "Ageing margin का logic बताओ — exact margin टीम से।",
  ],

  takeaways: [
    "Required kWh = Backup Load (kW) × Hours।",
    "Nominal kWh = Required ÷ (DoD × Inverter Eff.)।",
    "Ah = Nominal Wh ÷ System Voltage।",
    "Lead-acid का nominal Lithium से लगभग दोगुना (same backup के लिए)।",
    "Series = voltage बढ़े; Parallel = Ah बढ़े; Off-grid में autonomy days।",
  ],

  memoryTricks: [
    {
      trick: "L × H ÷ (D × E) ÷ V",
      meaning: "Load × Hours ÷ (DoD × Eff.) ÷ Voltage = Ah।",
    },
    {
      trick: "Series = Voltage, Parallel = Ah",
      meaning: "S-V, P-A।",
    },
    {
      trick: "Lead-acid = Double",
      meaning: "Same backup के लिए लगभग दोगुनी capacity।",
    },
  ],

  glossary: [
    { term: "Required Energy", meaning: "Backup के लिए असल में चाहिए kWh (load × घंटे)।" },
    { term: "Nominal Capacity", meaning: "Battery की rated कुल capacity (V × Ah)।" },
    { term: "System Voltage", meaning: "Battery bank/inverter का voltage (12/24/48V आदि)।" },
    { term: "Series Connection", meaning: "Batteries जोड़कर voltage बढ़ाना, Ah same।" },
    { term: "Parallel Connection", meaning: "Batteries जोड़कर Ah बढ़ाना, voltage same।" },
    { term: "Autonomy Days", meaning: "बिना solar charging के battery कितने दिन load चला सके।" },
    { term: "Design Margin", meaning: "Ageing और uncertainties के लिए extra capacity।" },
  ],

  flashcards: [
    { front: "Battery sizing के 3 steps?", back: "Load × Hours → ÷ (DoD × Eff.) → ÷ Voltage = Ah।" },
    { front: "0.6 kW × 3 घंटे = required?", back: "1.8 kWh।" },
    { front: "1.8 kWh, Lithium (0.81)?", back: "≈ 2.2 kWh nominal।" },
    { front: "2 × 12V 150Ah series?", back: "24V 150Ah = 3.6 kWh।" },
    { front: "2 × 12V 150Ah parallel?", back: "12V 300Ah = 3.6 kWh।" },
  ],

  quiz: [
    {
      question: "Backup load 0.8 kW, 3 घंटे — required energy?",
      options: ["0.8 kWh", "2.4 kWh", "3.8 kWh", "24 kWh"],
      answer: 1,
      explanation: "0.8 × 3 = 2.4 kWh।",
    },
    {
      question: "Required 2 kWh, Lead-acid (DoD 0.5, eff. 0.85) — nominal?",
      options: ["2 kWh", "≈ 2.5 kWh", "≈ 4.7 kWh", "1 kWh"],
      answer: 2,
      explanation: "2 ÷ (0.5 × 0.85) = 2 ÷ 0.425 ≈ 4.7 kWh।",
    },
    {
      question: "4.8 kWh nominal, 48V system — Ah?",
      options: ["100 Ah", "10 Ah", "48 Ah", "480 Ah"],
      answer: 0,
      explanation: "4800 ÷ 48 = 100 Ah।",
    },
    {
      question: "4 × 12V 100Ah series में जोड़ें तो?",
      options: ["12V 400Ah", "48V 100Ah", "48V 400Ah", "12V 100Ah"],
      answer: 1,
      explanation: "Series: voltage जुड़ता (48V), Ah same (100)।",
    },
    {
      question: "Off-grid में autonomy 1 से 2 दिन करने का असर?",
      options: ["Battery आधी", "Battery लगभग दोगुनी और cost भी", "कोई असर नहीं", "Panel छोटे"],
      answer: 1,
      explanation: "Autonomy days के साथ required kWh बढ़ता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "Backup load 600 W, 5 घंटे, Lithium (0.81), 51.2V — nominal kWh और Ah?",
      hint: "0.6 × 5 = 3; ÷ 0.81 ≈ 3.7; × 1000 ÷ 51.2।",
    },
    {
      type: "calculation",
      question: "Same requirement Lead-acid (0.425), 24V — nominal kWh और Ah? कितनी 12V 150Ah batteries (series/parallel)?",
      hint: "3 ÷ 0.425 ≈ 7.06 kWh; ÷ 24 ≈ 294 Ah → 2S2P।",
    },
    {
      type: "verbal",
      question: "Customer को 'Lead-acid ज़्यादा बड़ी क्यों' 30 seconds में समझाओ।",
      hint: "Safe DoD ~50%।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards; 3-step formula card बनाओ।",
    "**कल:** 10 practice sums — 5 Lithium, 5 Lead-acid, अलग loads/hours/voltages।",
    "**3 दिन बाद:** अपने घर के backup load (लेसन 54 homework) के लिए 4 घंटे backup — दोनों battery types का size निकालो।",
    "**7 दिन बाद:** Nisha Rao example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 40, 41, 54 के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Jagdish Prasad, Jharkhand — गाँव में छोटा clinic, grid अविश्वसनीय, रात में vaccine fridge (~150 W average) और 2 LED ज़रूरी।",
    setup:
      "Jagdish जी कहते हैं: 'Clinic में vaccine fridge बंद नहीं होना चाहिए, रात भर — और कभी-कभी 2 दिन बादल रहते हैं। कितनी battery लगेगी? बजट सीमित है।'",
    customerOpening:
      "Clinic में vaccine fridge बंद नहीं होना चाहिए, रात भर — और कभी-कभी 2 दिन बादल रहते हैं।",
    yourTask: [
      "Critical load की गंभीरता समझो — empathy।",
      "Load: fridge ~150 W + LEDs ~20 W ≈ 170 W; रात 12 घंटे ≈ 2 kWh; 2 दिन autonomy ≈ 4 kWh+ required।",
      "Lithium vs Lead-acid nominal size और cost trade-off बताओ।",
      "Honest रहो: medical refrigeration के लिए extra margin, और fridge manufacturer की requirements/guidelines check करना ज़रूरी।",
      "Budget के साथ options दो; exact design टीम; क्या कोई सरकारी/NGO scheme लागू हो सकती है — टीम से पता करने का offer।",
    ],
    evaluation: [
      "क्या critical/medical load को extra margin के साथ treat किया?",
      "क्या autonomy की ज़रूरत और cost honestly बताई?",
      "क्या overpromise ('कभी बंद नहीं होगा') से बचा?",
    ],
  },

  summary: [
    "Battery sizing: Required kWh (Load × Hours) → Nominal (÷ DoD × Eff.) → Ah (÷ Voltage)।",
    "Lead-acid को same backup के लिए Lithium से लगभग दोगुनी nominal capacity चाहिए।",
    "Series में voltage और parallel में Ah बढ़ता है — bank voltage inverter से match हो।",
    "Off-grid में autonomy days battery size और cost दोनों बढ़ाते हैं — trade-off discuss करो।",
    "Ageing margin रखो और हमेशा kWh में compare करो, सिर्फ़ Ah में नहीं।",
  ],

  nextPreview:
    "लेसन 58 — 'रूफ़ एरिया कैलकुलेशन': System size तय — लेकिन छत पर जगह है? Panel का size (m²/sq ft), 1 kW के लिए लगभग कितनी जगह, shadow-free area, walkway/maintenance space, parapet और water tank के आसपास की दूरी, और photo/video से rough roof assessment। आगे बढ़ने से पहले: लेसन 57 का quiz 80%+ से पास करो और Jagdish Prasad roleplay एक बार practice करो।",
};

export default lesson;
