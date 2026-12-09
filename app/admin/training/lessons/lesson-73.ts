import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 73,
  title: "हॉस्पिटल",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "Hospital/clinic/nursing home customer की ज़रूरतें समझना — 24×7 load, critical equipment, बड़ा bill।",
    "Solar का role साफ़ करना — bill कम करना; life-critical backup का primary source नहीं।",
    "Decision-makers पहचानना — owner doctor/trustees, administrator, biomedical/maintenance, finance।",
    "Hospital installation की ख़ास सावधानियाँ जानना — power quality, minimal disruption, safety, hygiene।",
    "Life-safety से जुड़े माहौल में बिना overpromise के, ज़िम्मेदारी से बात करना।",
  ],

  whyMatters: [
    "Hospitals का बिजली bill बहुत बड़ा होता है (AC, OT, ICU, labs, lifts, 24×7 lights) — solar से अच्छी बचत संभव।",
    "लेकिन यहाँ बिजली सिर्फ़ खर्च नहीं, मरीज़ों की ज़िंदगी से जुड़ी है — ICU, ventilators, OT में एक पल का power interruption भी गंभीर।",
    "ग़लत promise ('solar से ICU चल जाएगा') न सिर्फ़ unethical है, बल्कि ख़तरनाक भी।",
    "Hospital management बहुत सावधान और risk-averse होता है — honest, technically sound approach ही भरोसा जीतता है।",
  ],

  simple: [
    "Hospital को सोचो **24 घंटे जागने वाला शहर** की तरह।",
    "दिन में भी, रात में भी — AC, lights, machines, lifts सब चलते रहते हैं।",
    "Solar दिन में बिजली बनाकर इस भारी bill का एक हिस्सा कम कर सकता है — यही उसका मुख्य काम।",
    "लेकिन ICU, OT जैसे critical हिस्सों के लिए hospital के पास पहले से dedicated backup (UPS, generator) होते हैं — solar उनकी जगह नहीं लेता, बस साथ में काम करता है।",
    "Hospital के साथ बात = ज़िम्मेदारी, safety और ईमानदारी।",
  ],

  professional: [
    {
      point: "Hospital Load Profile",
      detail:
        "24×7 load — HVAC/AC अक्सर सबसे बड़ा हिस्सा, फिर lighting, medical equipment, labs, lifts, laundry/kitchen, water heating। दिन में load ज़्यादा (OPD, OT), रात में कम लेकिन zero नहीं। Solar generation पूरी तरह self-consumed होने की संभावना ज़्यादा (लेसन 52) — लेकिन 24×7 load का सिर्फ़ दिन वाला हिस्सा cover होगा।",
    },
    {
      point: "Solar का सही Role",
      detail:
        "Primary purpose: energy cost reduction (On-grid, high self-consumption)। Life-critical loads (ICU, OT, ventilators, life-support) के लिए hospitals के पास dedicated UPS/generator/redundant systems होते हैं — solar इनकी जगह primary backup नहीं। Hybrid/battery कुछ non-critical backup के लिए विचार हो सकता है, लेकिन critical medical backup design hospital के electrical/biomedical engineers और specialists की ज़िम्मेदारी है।",
    },
    {
      point: "Decision-Makers",
      detail:
        "Owner doctor/Trustees/Board (final), Hospital Administrator/CEO (operations, cost), Biomedical/Maintenance Engineer (electrical safety, equipment compatibility, power quality), Finance/Accounts (ROI, budget), कभी NABH/quality team (compliance)। Technical सवालों के लिए engineering टीम से meeting।",
    },
    {
      point: "Power Quality और Integration",
      detail:
        "Medical equipment power quality (voltage stability, harmonics) के प्रति sensitive हो सकते हैं। Solar inverter का grid integration hospital के existing electrical system (DG, UPS, changeover) के साथ ठीक से design होना चाहिए — यह detailed engineering का विषय है। Salesperson: concern acknowledge करो, technical review arrange करो।",
    },
    {
      point: "Installation सावधानियाँ",
      detail:
        "Zero/minimal disruption — connection work planned shutdown windows में, non-critical sections से, hospital के साथ coordination में। Noise, dust और hygiene control (patients के पास)। Roof access restricted। Safety (earthing, SPD, LA — लेसन 43-44)। Fire safety norms का पालन (टीम/authorities से)।",
    },
    {
      point: "Business Angles",
      detail:
        "Private hospitals: commercial tariff (अक्सर ज़्यादा) → अच्छी savings; ROI, financing/OPEX options; tax angles CA से (लेसन 69)। Charitable/trust hospitals: budget limited — financing/OPEX या CSR partnerships पर विचार (company/टीम से)। Government hospitals: अलग procurement (लेसन 72 की तरह)।",
    },
  ],

  visualAnalogy: {
    text: [
      "Hospital = 24 घंटे जागने वाला शहर।",
      "Solar = दिन में bill का बोझ हल्का करने वाला साथी।",
      "Critical backup = hospital के dedicated UPS/DG — solar उनकी जगह नहीं।",
    ],
    diagram: `
   HOSPITAL LOAD vs SOLAR (24 घंटे)
   Load:  ▅▅▅▅▅▆▇████████▇▆▆▅▅▅▅▅   (रात में भी काफ़ी)
   Solar: ▁▁▁▁▁▁▂▄▆████▆▄▂▁▁▁▁▁▁▁
          0   4   8   12  16  20  24
   → दिन का generation ~पूरा self-consumed ✓
   → 24×7 load का सिर्फ़ दिन वाला हिस्सा cover

   ROLE CLARITY
   ┌─────────────────────────────┬──────────────────────────────┐
   │ SOLAR (On-grid)             │ CRITICAL BACKUP (existing)   │
   ├─────────────────────────────┼──────────────────────────────┤
   │ Energy cost कम करना          │ ICU, OT, ventilators         │
   │ दिन में generation           │ UPS + DG + redundancy        │
   │ Bill savings, ROI           │ Hospital engineers/specialists│
   └─────────────────────────────┴──────────────────────────────┘
     Solar ≠ life-critical backup का replacement

   INSTALLATION: planned shutdown • non-critical sections पहले
                 • noise/dust/hygiene control • restricted access
    `,
  },

  solarExample: [
    "50-bed private hospital, बड़ा AC load: 60 kWp On-grid — दिन का generation लगभग पूरा इस्तेमाल; bill में अच्छी कमी। ICU/OT backup existing UPS/DG पर ही।",
    "Biomedical engineer ने power quality पर सवाल उठाए — salesperson ने design engineer के साथ technical meeting और integration plan arrange किया।",
    "Installation: connection का काम रविवार सुबह planned shutdown में, hospital administrator के साथ coordination; OT schedule उसी हिसाब से adjust।",
    "Charitable clinic, limited budget — company के OPEX/financing option पर चर्चा (policy के अनुसार)।",
  ],

  realLifeExample: [
    "Hospital में पहले से generator और UPS होते हैं — solar उस team में एक और खिलाड़ी है जो रोज़ का खर्च कम करता है, emergency goalkeeper नहीं।",
    "Hotel की तरह 24×7, लेकिन stakes बहुत ऊँचे।",
  ],

  salesExample: {
    context:
      "Customer Dr. Anil Mehta, owner — Mehta Nursing Home (Indore), 30 beds, ICU भी। Call पर: 'Solar लगवाने से ICU का backup भी solar से हो जाएगा? Generator का diesel बहुत खाता है।'",
    wrong: [
      { speaker: "कस्टमर", text: "Solar से ICU backup हो जाएगा? Generator का diesel बचेगा?" },
      { speaker: "सेल्सपर्सन", text: "हाँ doctor साहब, battery लगा देंगे, ICU भी चलेगा, generator की ज़रूरत ही नहीं।" },
    ],
    wrongDebrief:
      "Life-critical load पर ख़तरनाक overpromise। ICU backup के लिए redundancy, instant changeover, सही capacity — यह specialist engineering है; 'generator की ज़रूरत नहीं' कहना मरीज़ों की safety से खिलवाड़।",
    right: [
      { speaker: "कस्टमर", text: "Solar से ICU backup हो जाएगा? Generator का diesel बचेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Doctor साहब, मैं साफ़ बताता हूँ — ICU जैसे life-critical load का backup आपके dedicated UPS और generator पर ही रहना चाहिए, solar उसकी जगह नहीं लेगा। Solar का असली फ़ायदा है दिन में आपका बिजली bill कम करना — nursing home का load दिन में ज़्यादा होता है, तो लगभग पूरी solar बिजली सीधे इस्तेमाल होगी।",
      },
      { speaker: "कस्टमर", text: "और diesel?" },
      {
        speaker: "सेल्सपर्सन",
        text: "अगर दिन में power cut होता है, तो कुछ non-critical load के लिए Hybrid design से generator का चलना कुछ कम हो सकता है — लेकिन यह आपके electrical setup पर depend करता है। मैं हमारे design engineer और आपके maintenance/biomedical engineer की एक technical meeting रखवाता हूँ — वो तय करेंगे क्या safe और practical है। साथ में आपके 12 महीने के bills से savings का estimate भी बनाते हैं।",
      },
    ],
    rightDebrief:
      "Life-critical boundary साफ़ रखी, solar का सही value (bill savings) बताया, diesel पर conditional और technical-review-based जवाब दिया, और specialists को involve किया।",
  },

  mistakes: [
    {
      mistake: "'Solar से ICU/OT backup हो जाएगा' कहना",
      fix: "Critical backup = dedicated UPS/DG; solar = cost reduction।",
    },
    {
      mistake: "Biomedical/maintenance engineer को bypass करना",
      fix: "Technical review में उन्हें शामिल करो।",
    },
    {
      mistake: "Installation disruption की planning न करना",
      fix: "Planned shutdown, non-critical पहले, coordination।",
    },
    {
      mistake: "Power quality concerns dismiss करना",
      fix: "Acknowledge करो, engineering review।",
    },
    {
      mistake: "Charitable/government hospital को private की तरह pitch",
      fix: "Budget/procurement के हिसाब से approach।",
    },
  ],

  bestPractices: [
    "पहली बात में ही role clarity — solar = savings, critical backup = existing systems।",
    "Biomedical/maintenance engineer के साथ technical meeting।",
    "Installation plan — shutdown windows, hygiene, noise control।",
    "12 months bills से high self-consumption based savings।",
    "Hospital type के हिसाब से financing/procurement approach।",
  ],

  takeaways: [
    "Hospital load 24×7, बड़ा — solar दिन का हिस्सा cover करके bill कम करता है।",
    "Life-critical backup (ICU, OT) के लिए dedicated UPS/DG — solar replacement नहीं।",
    "Decision: owner/board, administrator, biomedical/maintenance, finance।",
    "Power quality, integration और installation disruption — engineering planning।",
    "Honest, responsible communication — कोई life-safety overpromise नहीं।",
  ],

  memoryTricks: [
    {
      trick: "Solar = Savings, UPS/DG = Safety",
      meaning: "Role clarity।",
    },
    {
      trick: "ICU का backup, specialist का काम",
      meaning: "Salesperson promise नहीं करता।",
    },
    {
      trick: "Hospital में install = Surgery जैसी planning",
      meaning: "Minimal disruption, hygiene, coordination।",
    },
  ],

  glossary: [
    { term: "Critical Load", meaning: "वो load जिसका बंद होना जान/गंभीर नुकसान का कारण बन सकता है (ICU, OT)।" },
    { term: "DG Set", meaning: "Diesel Generator — backup power source।" },
    { term: "Redundancy", meaning: "Critical systems के लिए एक से ज़्यादा backup रास्ते।" },
    { term: "Biomedical Engineer", meaning: "Hospital के medical equipment और उनकी safety के ज़िम्मेदार engineer।" },
    { term: "Power Quality", meaning: "Voltage stability, harmonics आदि — sensitive equipment के लिए ज़रूरी।" },
    { term: "Planned Shutdown", meaning: "पहले से तय समय पर, coordination के साथ बिजली बंद करना।" },
    { term: "NABH", meaning: "Hospitals के लिए quality accreditation (compliance टीम देखती है)।" },
  ],

  flashcards: [
    { front: "Hospital में solar का मुख्य role?", back: "Energy cost reduction (दिन का load)।" },
    { front: "ICU/OT backup किस पर?", back: "Dedicated UPS/DG/redundant systems — solar नहीं।" },
    { front: "Hospital के 4 decision-makers?", back: "Owner/board, administrator, biomedical/maintenance, finance।" },
    { front: "Hospital installation की 3 सावधानियाँ?", back: "Planned shutdown, hygiene/noise control, restricted access।" },
    { front: "Power quality concern पर?", back: "Acknowledge + engineering review।" },
  ],

  quiz: [
    {
      question: "Hospital में solar का primary purpose?",
      options: ["ICU backup", "Energy cost कम करना", "Generator replacement", "OT lighting only"],
      answer: 1,
      explanation: "Critical backup existing systems पर।",
    },
    {
      question: "Doctor पूछें 'solar से ICU backup होगा?' — सही जवाब?",
      options: [
        "'हाँ, battery लगा देंगे'",
        "'ICU backup dedicated UPS/DG पर रहना चाहिए; solar bill savings के लिए — technical review रखते हैं'",
        "'पता नहीं'",
        "'Generator हटा दो'",
      ],
      answer: 1,
      explanation: "Life-safety पर ज़िम्मेदार जवाब।",
    },
    {
      question: "Hospital में solar generation का self-consumption आमतौर पर?",
      options: ["बहुत कम", "बहुत ज़्यादा (24×7 load)", "Zero", "सिर्फ़ रात में"],
      answer: 1,
      explanation: "Load हमेशा रहता है।",
    },
    {
      question: "Installation के समय सबसे ज़रूरी?",
      options: [
        "Discount",
        "Planned shutdown, minimal disruption, hygiene, coordination",
        "Weekend party",
        "Brochure",
      ],
      answer: 1,
      explanation: "Patient care disturb न हो।",
    },
    {
      question: "Biomedical engineer power quality पर सवाल करे — approach?",
      options: ["Dismiss", "Engineering टीम के साथ technical meeting", "Ignore", "Price कम करो"],
      answer: 1,
      explanation: "Technical concerns specialists से।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Hospital customer को solar और critical backup की role clarity 30 seconds में समझाओ।",
      hint: "Solar = savings, UPS/DG = safety।",
    },
    {
      type: "roleplay",
      question: "Hospital administrator के लिए installation plan के 4 points बताओ।",
      hint: "Shutdown window, sections का क्रम, hygiene, access control।",
    },
    {
      type: "verbal",
      question: "Private, charitable और government hospital — approach में फ़र्क़।",
      hint: "ROI/financing, budget/OPEX/CSR, procurement channel।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने इलाक़े के 5 hospitals/clinics की list — size, private/charitable/government।",
    "**3 दिन बाद:** Hospital के लिए 'role clarity' वाला 1-page pitch बनाओ।",
    "**7 दिन बाद:** Dr. Anil Mehta example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 39 (Hybrid), 54/57 (battery backup/sizing), 69 (commercial) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mrs. Lakshmi Iyer, Administrator — City Care Hospital (Chennai), बहुत systematic, NABH compliance की चिंता, हर चीज़ लिखित में चाहिए।",
    setup:
      "Lakshmi जी कहती हैं: 'Savings अच्छी लग रही है, लेकिन installation के दौरान patient care disturb नहीं होनी चाहिए, और हमारे compliance documents में सब ठीक बैठना चाहिए। Plan लिखित में दीजिए।'",
    customerOpening:
      "Installation के दौरान patient care disturb नहीं होनी चाहिए, और compliance में सब ठीक बैठना चाहिए। Plan लिखित में दीजिए।",
    yourTask: [
      "उनकी systematic approach का सम्मान करो।",
      "Written installation plan का वादा — phases, shutdown windows, safety, hygiene measures (टीम से)।",
      "Compliance से जुड़े documents (certifications, test reports, warranties) की list टीम से दिलवाओ — compliance की exact interpretation उनकी quality टीम की।",
      "Biomedical/maintenance engineer के साथ technical meeting propose करो।",
      "Timeline realistic रखो — overpromise नहीं।",
    ],
    evaluation: [
      "क्या patient care को सबसे ऊपर रखा?",
      "क्या लिखित, structured plan offer किया?",
      "क्या compliance पर ख़ुद interpretation देने से बचे?",
    ],
  },

  summary: [
    "Hospitals का 24×7 भारी load solar के लिए high self-consumption देता है — दिन में bill में अच्छी कमी।",
    "Life-critical backup (ICU, OT) dedicated UPS/DG पर — solar उसका replacement नहीं; यह boundary हमेशा साफ़ रखो।",
    "Decision में owner/board, administrator, biomedical/maintenance और finance — technical सवाल engineering review से।",
    "Installation में planned shutdown, minimal disruption, hygiene और restricted access।",
    "Life-safety से जुड़े माहौल में ज़िम्मेदार, ईमानदार communication — कोई overpromise नहीं।",
  ],

  nextPreview:
    "लेसन 74 — 'होटल': Hotels और restaurants — 24×7 load, AC/kitchen/laundry/hot water का बड़ा हिस्सा, guest experience पर असर न हो, seasonal occupancy, solar water heater का पहला ज़िक्र, decision-makers (owner, GM, chief engineer), और green branding को honestly इस्तेमाल करना। आगे बढ़ने से पहले: लेसन 73 का quiz 80%+ से पास करो और Lakshmi Iyer roleplay एक बार practice करो।",
};

export default lesson;
