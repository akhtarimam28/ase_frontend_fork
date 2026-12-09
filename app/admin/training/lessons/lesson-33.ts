import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 33,
  title: "इन्वर्टर — बेसिक्स",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "इन्वर्टर का मुख्य काम (DC → AC conversion) 1 लाइन में explain करना।",
    "MPPT क्या है और ये panel की efficiency कैसे बढ़ाता है — simple analogy से समझाना।",
    "On-grid, Off-grid, और Hybrid इन्वर्टर का बुनियादी फ़र्क़ बताना।",
    "Datasheet के ज़रूरी specs (rated power, efficiency, MPPT range, IP rating) पढ़ना।",
    "DC/AC ratio का concept समझना — panel kW और inverter kW हमेशा match नहीं होते।",
    "Customer को inverter के बारे में एक honest, simple answer देना।",
  ],

  whyMatters: [
    "पैनल सिर्फ़ DC बिजली बनाता है — घर के appliances AC पर चलते हैं।",
    "Inverter वो bridge है जो दोनों को जोड़ता है।",
    "Customer अक्सर पूछते हैं: 'इन्वर्टर कौन सा लगेगा? कितने का है? कितने साल चलेगा?'",
    "अगर आप सिर्फ़ panel की बात कर सकते हो और inverter पर रुक जाते हो, तो customer का confidence डगमगा जाता है।",
    "इस लेसन के बाद आप inverter की भाषा बोल सकते हो — sales conversation smooth रहेगी।",
  ],

  simple: [
    "इन्वर्टर को सोचो एक **Language Translator** की तरह।",
    "पैनल बोलता है 'DC भाषा' — बिजली एक direction में बहती है (जैसे battery)।",
    "आपका पंखा, TV, AC — ये सब बोलते हैं 'AC भाषा' — बिजली हर second 50 बार direction बदलती है।",
    "ये दोनों directly बात नहीं कर सकते।",
    "Inverter बीच में खड़ा है और translate करता है: DC (panel से) → AC (घर के appliances को)।",
    "बस — यही inverter का सबसे ज़रूरी काम है।",
  ],

  professional: [
    {
      point: "DC → AC Conversion",
      detail:
        "Core function। Solar inverter PV panels से आने वाली DC electricity को AC में convert करता है — grid-compatible 230V, 50Hz। बिना इसके panel की बिजली घर में use नहीं हो सकती।",
    },
    {
      point: "MPPT (Maximum Power Point Tracking)",
      detail:
        "Inverter हर moment panel का वो operating point खोजता है जहाँ maximum power मिले। Temperature और irradiance बदलते रहते हैं — MPPT continuously adjust करता है। एक अच्छा MPPT 97-99% efficiency maintain करता है।",
    },
    {
      point: "Grid Synchronization",
      detail:
        "On-grid inverter खुद को grid की frequency (50Hz) और phase से sync करता है — तभी net-metering possible है। Anti-islanding protection: grid गई तो inverter automatically बंद।",
    },
    {
      point: "Safety & Protection",
      detail:
        "Over-voltage, over-current, overheat protection — ये सब built-in होते हैं। Anti-islanding lineman की safety के लिए mandatory है।",
    },
    {
      point: "Monitoring",
      detail:
        "Modern inverters WiFi/Bluetooth से app पर live data देते हैं — generation, consumption, export सब track होता है।",
    },
    {
      point: "DC/AC Ratio (Clipping Ratio)",
      detail:
        "Typically 1.1–1.25। मतलब 5kW inverter पर 5.5–6.25kWp panels लगाना normal है। सुबह-शाम low irradiance में inverter 100% capacity पर काम करता है। Clipping सिर्फ़ peak afternoon hours में होती है।",
    },
  ],

  visualAnalogy: {
    text: [
      "Inverter एक 'Language Translator' है — panel की DC भाषा को घर की AC भाषा में बदलता है।",
      "MPPT stage DC को stable करता है, फिर inverter stage उसे AC में बदलता है।",
      "Grid sync हर millisecond होता है — सब automatically।",
    ],
    diagram: `
  ┌──────────────────────────────────────────────────────────────┐
  │                    SOLAR INVERTER (inside)                   │
  │                                                              │
  │  DC Input ──► [MPPT Controller] ──► [DC-DC Boost] ──►       │
  │  (from panels)    ↑                                          │
  │              Continuously                                    │
  │              adjusts V & I                                  │
  │              for max power                                   │
  │                                       ↓                     │
  │                              [DC-AC Inverter Stage]         │
  │                                       ↓                     │
  │                              [LC Filter] ──► AC Output      │
  │                                              (230V, 50Hz)   │
  │                                                              │
  │  [Grid Sync]  [Safety/Protection]  [WiFi Monitor]           │
  └──────────────────────────────────────────────────────────────┘

  Panels (DC)                    Home + Grid (AC)
  ═══════════  ──► INVERTER ──►  ═══════════════
  Variable V, I                  Stable 230V, 50Hz
    `,
  },

  solarExample: [
    "एक 5kW on-grid system में: 6.25kWp panels (25 × 250W) → 5kW string inverter।",
    "MPPT range typically 150–600V DC।",
    "Peak day में inverter पूरे 5kW export करेगा।",
    "अगर cloud आया और irradiance 50% हो गई, तो MPPT adjust करके 2.5kW पर काम करेगा — panels waste नहीं होंगे।",
    "Datasheet में 'European Efficiency: 97.5%' का मतलब है साल भर का average conversion efficiency।",
  ],

  realLifeExample: [
    "आपके घर का UPS भी एक तरह का inverter है — battery (DC) को AC में convert करता है।",
    "लेकिन solar inverter ज़्यादा smart है: वो grid से sync करता है, MPPT करता है, और net-metering के लिए export track करता है।",
    "Mobile charger भी inverter का एक simple form है — AC को DC में बदलता है (reverse direction)।",
  ],

  salesExample: {
    context:
      "Customer Rajesh Kumar ने 5kW system enquiry की है। वो पूछ रहे हैं: 'इन्वर्टर कौन सा लगेगा? कितने साल चलेगा?'",
    wrong: [
      { speaker: "कस्टमर", text: "इन्वर्टर कौन सा लगेगा? कितने साल चलेगा?" },
      { speaker: "सेल्सपर्सन", text: "Sir, बढ़िया inverter लगेगा। 10 साल वारंटी है।" },
      { speaker: "कस्टमर", text: "कौन सी कंपनी का?" },
      { speaker: "सेल्सपर्सन", text: "Sir, वो बाद में देखेंगे, पहले quotation confirm करो।" },
    ],
    wrongDebrief:
      "Vague answer और deflection। Customer की genuine concern को dismiss किया। Brand नहीं बताया, warranty claim confirm नहीं किया — इससे trust टूटता है।",
    right: [
      { speaker: "कस्टमर", text: "इन्वर्टर कौन सा लगेगा? कितने साल चलेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, आपके 5kW system के लिए हम एक reputed brand का string inverter लगाएंगे — जैसे Solis, Growatt, या Havells। Exact availability हमारी team confirm करेगी। Inverter का काम है panel की DC बिजली को आपके घर की AC में बदलना — इसमें MPPT होता है जो हर moment maximum generation ensure करता है। Warranty typically 5-10 साल होती है — exact terms quotation में mention रहेंगी।",
      },
      { speaker: "कस्टमर", text: "MPPT क्या होता है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, सोचो आपका panel एक इंजन है — MPPT उसका throttle है जो automatically सही speed maintain करता है चाहे weather कोई भी हो। इससे आपको maximum बिजली मिलती है, कोई waste नहीं।",
      },
    ],
    rightDebrief:
      "Honest है — brand availability को team पर छोड़ता है। MPPT को simple analogy से explain करता है। Warranty पर exact claim नहीं करता — quotation refer करता है।",
  },

  mistakes: [
    {
      mistake: "Inverter kW = Panel kW समझना",
      fix: "DC/AC ratio 1.1–1.25 होता है — 5kW inverter पर typically 5.5–6kWp panels normal है।",
    },
    {
      mistake: "Brand या model पक्का confirm करना जब stock team को verify करना हो",
      fix: "हमेशा 'team confirm करेगी' कहो — wrong brand promise trust तोड़ती है।",
    },
    {
      mistake: "'10 साल वारंटी' = 10 साल कोई problem नहीं",
      fix: "Warranty terms और actual reliability अलग हैं — exact terms quotation में देखो।",
    },
    {
      mistake: "On-grid inverter बिजली store करता है — यह गलत बताना",
      fix: "On-grid = no storage। Hybrid = battery possible। यह फ़र्क़ proactively clear करो।",
    },
    {
      mistake: "Efficiency % को hard guarantee मानना",
      fix: "European efficiency एक standard test condition number है — actual varies करती है।",
    },
  ],

  bestPractices: [
    "हमेशा 'DC → AC translator' analogy से शुरू करो — customer instantly समझता है।",
    "Brand और model के लिए team को refer करो, खुद confirm मत करो।",
    "Warranty की exact terms quote करने से पहले datasheet/quotation check करो।",
    "On-grid = grid के बिना काम नहीं, hybrid = backup possible — यह फ़र्क़ proactively बताओ।",
    "Customer अगर technical depth चाहे तो MPPT और anti-islanding briefly mention करो।",
  ],

  takeaways: [
    "Inverter = DC से AC का translator — solar system का 'दिमाग़'।",
    "MPPT = हर moment maximum power extract करने वाला smart controller।",
    "On-grid: grid-dependent, no battery। Off-grid: battery, no grid। Hybrid: दोनों।",
    "DC/AC ratio 1.1–1.25 normal है — panels inverter से थोड़े ज़्यादा kW के होते हैं।",
    "Brand/warranty exact details team या quotation से confirm करो।",
  ],

  memoryTricks: [
    {
      trick: "MPPT = मेरा पैनल पूरा ताक़त दे",
      meaning: "Maximum Power Point Tracking — हर moment maximum power निकालता है।",
    },
    {
      trick: "On-grid = Grid Partner",
      meaning: "Grid गई तो ये भी बंद (anti-islanding)।",
    },
    {
      trick: "Hybrid = दोनों का साथ",
      meaning: "Grid भी, battery भी — backup possible।",
    },
    {
      trick: "DC/AC ratio: 5kW inverter पर 6kW panels = normal",
      meaning: "5kW पर 10kW = wrong। 1.1–1.25 range याद रखो।",
    },
  ],

  glossary: [
    { term: "Inverter", meaning: "DC को AC में convert करने वाला device।" },
    { term: "MPPT", meaning: "Maximum Power Point Tracking — हर moment maximum power निकालने की technique।" },
    { term: "DC/AC Ratio", meaning: "Panel kWp ÷ Inverter kW; typically 1.1–1.25।" },
    { term: "Anti-islanding", meaning: "Grid जाने पर inverter automatically बंद हो जाता है — lineman safety के लिए।" },
    { term: "European Efficiency", meaning: "Real-world weighted average efficiency — datasheet में standard metric।" },
    { term: "String Inverter", meaning: "सबसे common type — panels की एक या दो strings को handle करता है।" },
    { term: "On-grid Inverter", meaning: "Grid-tied, no battery storage — net metering के लिए।" },
    { term: "Hybrid Inverter", meaning: "Grid + battery दोनों handle करता है।" },
    { term: "IP Rating", meaning: "Ingress Protection — inverter कितना dust/water proof है (जैसे IP65)।" },
  ],

  flashcards: [
    { front: "Inverter का मुख्य काम?", back: "DC (panel) → AC (home/grid) conversion।" },
    {
      front: "MPPT क्या करता है?",
      back: "हर moment panel का maximum power point track करके power extract maximize करता है।",
    },
    {
      front: "On-grid vs Off-grid मुख्य फ़र्क़?",
      back: "On-grid: grid ज़रूरी, no battery। Off-grid: battery + no grid connection।",
    },
    { front: "DC/AC ratio 1.2 का मतलब?", back: "5kW inverter पर 6kWp panels — normal और recommended।" },
    {
      front: "Anti-islanding क्यों ज़रूरी?",
      back: "Grid जाने पर inverter बंद हो — lineman को shock से बचाने के लिए।",
    },
    {
      front: "European Efficiency क्या है?",
      back: "Real-world weighted average efficiency — peak efficiency से कम लेकिन ज़्यादा realistic।",
    },
  ],

  quiz: [
    {
      question: "Solar inverter का primary function क्या है?",
      options: [
        "Solar energy store करना",
        "DC को AC में convert करना",
        "Grid से बिजली लेना",
        "Panel को cool रखना",
      ],
      answer: 1,
      explanation: "Inverter का core job DC (panel) → AC (home/grid) conversion है। Storage battery का काम है।",
    },
    {
      question: "MPPT का full form क्या है?",
      options: [
        "Maximum Panel Power Technology",
        "Minimum Power Point Tracking",
        "Maximum Power Point Tracking",
        "Multi-Phase Power Transfer",
      ],
      answer: 2,
      explanation: "MPPT = Maximum Power Point Tracking — continuously maximum power निकालने की technique।",
    },
    {
      question: "5kW inverter के साथ कितने kWp panels normal DC/AC ratio (1.2) पर लगेंगे?",
      options: ["4 kWp", "5 kWp", "6 kWp", "10 kWp"],
      answer: 2,
      explanation: "5kW × 1.2 = 6kWp। DC/AC ratio 1.1–1.25 normal है।",
    },
    {
      question: "On-grid inverter में grid power cut होने पर क्या होता है?",
      options: [
        "Battery से चलता रहता है",
        "Anti-islanding protection से automatically बंद हो जाता है",
        "Generator start हो जाता है",
        "कुछ नहीं — चलता रहता है",
      ],
      answer: 1,
      explanation:
        "On-grid inverter में anti-islanding protection होती है — grid गई तो inverter बंद। यह lineman safety के लिए mandatory है।",
    },
    {
      question: "Hybrid inverter क्या करता है जो on-grid नहीं करता?",
      options: ["MPPT", "DC to AC conversion", "Grid export", "Battery charge/discharge management"],
      answer: 3,
      explanation:
        "Hybrid inverter grid + battery दोनों handle करता है — battery management इसका extra capability है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "अपने शब्दों में बताओ: inverter क्यों ज़रूरी है — बिना inverter के क्या होगा?",
      hint: "DC vs AC, और घर के appliances क्या use करते हैं।",
    },
    {
      type: "roleplay",
      question: "MPPT को एक customer को phone पर कैसे explain करोगे? (30 seconds में)",
      hint: "Throttle / speed controller analogy use करो।",
    },
    {
      type: "verbal",
      question: "On-grid और hybrid का फ़र्क़ एक line में बताओ।",
      hint: "Battery और grid-dependency पर focus करो।",
    },
    {
      type: "calculation",
      question: "DC/AC ratio 1.2 का practical मतलब क्या है? एक example दो।",
      hint: "5kW inverter पर कितने kWp panels?",
    },
  ],

  homework: [
    "**आज:** Inverter के 6 glossary terms को flashcard बनाओ और 3 बार पढ़ो।",
    "**कल:** Sales call example का right version ज़ोर से पढ़ो — 2 बार। Record करके सुनो।",
    "**3 दिन बाद:** लेसन 28 (सोलर पैनल कैसे काम करता है) और लेसन 33 के flashcards साथ revise करो — panel + inverter का connection देखो।",
    "**7 दिन बाद:** किसी colleague को phone पर explain करो: 'हमारे system में inverter क्या करता है?' — उनका feedback लो।",
    "**Research:** एक inverter datasheet online देखो (Solis या Growatt) और ये numbers note करो: rated output power, MPPT range, efficiency, IP rating।",
  ],

  roleplay: {
    persona: "Priya Mehta, Mumbai — homeowner, mid-40s, solar के बारे में skeptical।",
    setup:
      "Priya ने 3kW system के लिए enquiry की है। वो कह रही हैं: 'मैंने सुना है inverter बहुत जल्दी ख़राब होता है और उसमें बहुत maintenance चाहिए। सच बताओ।'",
    customerOpening: "मैंने सुना है inverter बहुत जल्दी ख़राब होता है और उसमें बहुत maintenance चाहिए। सच बताओ।",
    yourTask: [
      "Priya की concern acknowledge करो — 'आपने सही सुना है कि quality varies करती है।'",
      "Honest information दो: modern quality inverters 10+ साल चलते हैं minimal maintenance के साथ।",
      "Specific maintenance points बताओ: annual cleaning, monitoring app से alerts।",
      "Brand और warranty के exact claims team पर छोड़ो।",
      "Push मत करो — information दो, decision उनकी।",
    ],
    evaluation: [
      "क्या concern को dismiss किया या acknowledge किया?",
      "क्या information honest और balanced थी?",
      "क्या brand/warranty के exact claims avoid किए?",
      "क्या customer को decide करने का space दिया?",
    ],
  },

  summary: [
    "Inverter solar system का 'translator' और 'दिमाग़' है।",
    "DC → AC conversion, MPPT से maximum generation, grid sync, और safety protection — ये सब inverter करता है।",
    "On-grid, off-grid, hybrid तीन types हैं — customer की ज़रूरत (backup चाहिए या नहीं) decide करती है कौन सा।",
    "DC/AC ratio 1.1–1.25 normal है — panels inverter से थोड़े ज़्यादा kW के होते हैं।",
    "Brand और warranty की exact details हमेशा team से confirm करो — customer को honest answer दो।",
  ],

  nextPreview:
    "लेसन 34 — 'इन्वर्टर — Types और Selection': अब हम deep dive करेंगे — String vs Microinverter vs Power Optimizer, कब कौन सा choose करना है, और किस customer situation में कौन सा inverter recommend करोगे। साथ में: system size के हिसाब से inverter selection का practical guide। आगे बढ़ने से पहले: लेसन 33 का quiz 80%+ से पास करो और Priya Mehta roleplay एक बार ज़ोर से करो।",
};

export default lesson;
