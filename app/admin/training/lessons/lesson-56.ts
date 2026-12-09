import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 56,
  title: "इन्वर्टर साइज़िंग",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "On-grid inverter का size panel kWp से कैसे तय होता है — DC/AC ratio से।",
    "Single vs three-phase inverter का चुनाव (connection, size, DISCOM rules)।",
    "String और MPPT का basic concept — panels को inverter से कैसे जोड़ा जाता है।",
    "Hybrid/Off-grid inverter sizing — backup load और surge के हिसाब से।",
    "Customer को inverter size honestly समझाना — 'panel kW = inverter kW' की ग़लतफ़हमी दूर करना।",
  ],

  whyMatters: [
    "Panels तय हो गए (लेसन 55) — अब inverter। ग़लत size = या तो energy waste (बहुत छोटा) या पैसा waste (बहुत बड़ा)।",
    "Customer अक्सर दो quotations में confuse होता है: 'एक में 5 kW panel + 5 kW inverter, दूसरे में 5.5 kW panel + 5 kW inverter — कौन सही?' — आपको यह समझाना आना चाहिए।",
    "Hybrid/Off-grid में inverter backup load और motor surge न संभाल पाए तो power cut में trip — सबसे बुरा अनुभव।",
    "String/MPPT design engineer का काम है, लेकिन आपको इतना पता होना चाहिए कि customer के सवाल का basic जवाब दे सको।",
  ],

  simple: [
    "Inverter को सोचो **highway के toll gate** की तरह।",
    "Panels = आने वाली गाड़ियाँ; inverter = toll gate की lanes।",
    "दिन के ज़्यादातर समय traffic (धूप) कम या मध्यम होता है — सिर्फ़ दोपहर के peak में भारी।",
    "इसलिए toll gate को peak से थोड़ा छोटा बनाना समझदारी है — ज़्यादातर समय पूरा इस्तेमाल, और peak में थोड़ी सी गाड़ियाँ रुकें (clipping) तो बड़ा नुकसान नहीं।",
    "यही DC/AC ratio है: panels (DC) inverter (AC) से थोड़े ज़्यादा।",
  ],

  professional: [
    {
      point: "On-grid: DC/AC Ratio",
      detail:
        "DC/AC ratio = Panel kWp ÷ Inverter kW (AC)। Typical range अक्सर ~1.1-1.25 के आसपास (लेसन 33)। कारण: panels गर्मी, धूल, angle आदि से शायद ही कभी पूरा rated output देते हैं, तो थोड़ा बड़ा DC array inverter को दिन भर बेहतर इस्तेमाल करता है। बहुत ज़्यादा ratio = peak में clipping loss बढ़ता है। Exact ratio design, location, inverter datasheet की limits पर engineer तय करता है।",
    },
    {
      point: "Inverter Size निकालना",
      detail:
        "Inverter kW ≈ Panel kWp ÷ DC/AC ratio, फिर नज़दीकी available standard size (जैसे 3, 4, 5, 6, 8, 10 kW)। उदाहरण: 5.4 kWp ÷ 1.1 ≈ 4.9 → 5 kW inverter (ratio 1.08)। 6.5 kWp ÷ 1.2 ≈ 5.4 → 5 kW (ratio 1.3 — शायद ज़्यादा) या 6 kW (ratio 1.08) — engineer datasheet देखकर चुनेगा।",
    },
    {
      point: "Single vs Three-phase",
      detail:
        "Customer के connection (bill/लेसन 53) पर depend। Single-phase connection पर आमतौर पर single-phase inverter; three-phase connection पर three-phase inverter (load balancing)। कई DISCOMs में single-phase पर solar size की limit होती है और बड़े system के लिए three-phase ज़रूरी हो सकता है — exact rules टीम से confirm।",
    },
    {
      point: "Strings और MPPT (Basic)",
      detail:
        "Panels series में जोड़कर 'string' बनती है — voltage जुड़ता है, current same (लेसन 18-19)। String voltage inverter की MPPT voltage range में होना चाहिए — ठंड में voltage बढ़ता है (inverter max voltage से ऊपर न जाए), गर्मी में घटता है (minimum से नीचे न जाए)। Multiple MPPT inputs = अलग-अलग दिशा/shading वाले panels अलग track (लेसन 34)। String design engineer/software करता है।",
    },
    {
      point: "Hybrid / Off-grid Sizing",
      detail:
        "यहाँ inverter का AC rating backup के वक्त चलने वाला peak load संभाल सके (लेसन 51, 54) — ऊपर से margin। Surge capacity motor/fridge/AC start करने लायक (लेसन 38)। Battery voltage (24V/48V आदि) inverter से match होना चाहिए, और solar charging capacity panels के हिसाब से। Exact model selection टीम।",
    },
    {
      point: "Oversizing / Undersizing",
      detail:
        "Inverter बहुत छोटा (high ratio): दोपहर में clipping, energy loss। बहुत बड़ा (low ratio): ज़्यादा cost, low load पर efficiency थोड़ी कम हो सकती है। Future expansion plan हो तो थोड़ा बड़ा inverter चुनना एक valid option — लेकिन transparent तरीके से।",
    },
  ],

  visualAnalogy: {
    text: [
      "Inverter = toll gate; panels = गाड़ियाँ; DC/AC ratio = lanes को traffic से थोड़ा कम रखना।",
      "Clipping = peak में थोड़ी गाड़ियाँ रुकना — थोड़ा loss, बड़ी बचत।",
      "String = panels की series — voltage जुड़ता है।",
    ],
    diagram: `
   DC/AC RATIO = Panel kWp ÷ Inverter kW   (typical ~1.1–1.25)

   POWER (एक साफ़ दिन):
          Panel DC output
             ▁▂▄▆████▆▄▂▁
   Inverter ─────────────────── 5 kW limit
   (clipping)      ‾‾‾‾          ← peak का थोड़ा हिस्सा कटा (छोटा loss)
   सुबह-शाम: inverter पूरा इस्तेमाल  ✓

   STRING (series):
   [Panel]─[Panel]─[Panel]─[Panel]─[Panel]─[Panel] ──► MPPT 1
    ~40V  + ~40V  + ...                 = string voltage
   (ठंड में ↑ voltage — inverter max से ऊपर नहीं)
   (गर्मी में ↓ voltage — MPPT min से नीचे नहीं)

   अलग दिशा/shading वाले panels ──► MPPT 2

   HYBRID/OFF-GRID:
   Inverter AC rating ≥ peak backup load + margin
   Surge rating     ≥ motor/fridge/AC starting
   Battery voltage  = inverter battery voltage
    `,
  },

  solarExample: [
    "5.4 kWp (10 × 540 W) on-grid, single-phase घर → 5 kW single-phase inverter (ratio ~1.08)।",
    "8.6 kWp commercial, three-phase connection → 8 kW three-phase inverter (ratio ~1.08) — DISCOM limits और phase balancing के साथ।",
    "छत के दो हिस्से — 6 panels south, 4 panels west → 2 MPPT inputs वाला inverter ताकि दोनों अलग track हों।",
    "Hybrid: backup load ~1.2 kW + 1 HP motor → inverter AC rating पर margin और surge capacity check; टीम ने 3 kVA+ class का model suggest किया (exact model datasheet से)।",
  ],

  realLifeExample: [
    "घर का water pump: tank तक पानी लाने वाली pipe का size peak flow नहीं, average flow के हिसाब से — थोड़ा overflow कभी-कभी चलता है।",
    "Restaurant की seating: peak lunch hour के लिए नहीं, दिन भर के average के लिए design — peak में थोड़ा wait।",
  ],

  salesExample: {
    context:
      "Customer Gaurav Mehta (Indore) दो quotations compare कर रहे हैं: 'आपकी quotation में 5.4 kW panels और 5 kW inverter है, दूसरी में 5 kW panels और 5 kW inverter। आपने inverter छोटा क्यों दिया?'",
    wrong: [
      { speaker: "कस्टमर", text: "आपने inverter panels से छोटा क्यों दिया?" },
      { speaker: "सेल्सपर्सन", text: "Sir, ऐसा ही होता है, आप tension मत लो।" },
    ],
    wrongDebrief:
      "Valid सवाल का कोई explanation नहीं — customer को लगेगा कुछ छुपाया जा रहा है या cost cut किया गया।",
    right: [
      { speaker: "कस्टमर", text: "आपने inverter panels से छोटा क्यों दिया?" },
      {
        speaker: "सेल्सपर्सन",
        text: "बहुत अच्छा सवाल sir। Panels अपनी rated power लगभग कभी पूरी नहीं देते — गर्मी, धूल, सुबह-शाम की धूप की वजह से। अगर panels inverter से थोड़े ज़्यादा हों, तो inverter दिन भर बेहतर इस्तेमाल होता है। इसे DC/AC ratio कहते हैं — आपके case में 5.4 ÷ 5 ≈ 1.08, जो एक normal range है।",
      },
      { speaker: "कस्टमर", text: "तो दूसरी quotation ग़लत है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "नहीं sir, 1:1 भी चलता है — बस उसमें inverter capacity का थोड़ा कम इस्तेमाल होगा। फ़र्क़ यह है कि हमारी quotation में 0.4 kW ज़्यादा panels हैं, तो साल भर generation थोड़ा ज़्यादा होगा। Generation का estimate मैं दोनों के लिए टीम से निकलवा देता हूँ, आप compare कर लीजिए।",
      },
    ],
    rightDebrief:
      "DC/AC ratio को simple भाषा में समझाया, competitor को ग़लत नहीं कहा, असली फ़र्क़ (extra panels = extra generation) honestly बताया, और data-based comparison offer किया।",
  },

  mistakes: [
    {
      mistake: "'Panel kW = Inverter kW होना ही चाहिए' मानना/बताना",
      fix: "DC/AC ratio ~1.1-1.25 normal है — समझाओ क्यों।",
    },
    {
      mistake: "बहुत ज़्यादा ratio (जैसे 1.5+) बिना engineer check",
      fix: "Clipping loss बढ़ता है; datasheet limits — design टीम।",
    },
    {
      mistake: "Single-phase connection पर three-phase inverter (या उल्टा) बता देना",
      fix: "Bill से phase check; DISCOM size limits टीम से।",
    },
    {
      mistake: "Hybrid inverter को सिर्फ़ panel size से चुनना",
      fix: "Backup peak load, surge, battery voltage — सब check।",
    },
    {
      mistake: "String voltage/MPPT के technical numbers खुद design करना",
      fix: "Basic concept समझाओ; design engineer/software।",
    },
  ],

  bestPractices: [
    "DC/AC ratio को toll gate analogy से समझाओ।",
    "Quotation में panel kWp, inverter kW और ratio साफ़ दिखाओ।",
    "Bill से phase और sanctioned load पहले देखो।",
    "Multiple roof directions/shading हो तो multi-MPPT inverter की ज़रूरत टीम से discuss करो।",
    "Hybrid में backup load list और surge items टीम को भेजो।",
  ],

  takeaways: [
    "DC/AC ratio = Panel kWp ÷ Inverter kW; typical ~1.1-1.25।",
    "Inverter ≈ Panel kWp ÷ ratio → नज़दीकी standard size।",
    "Single/three-phase connection और DISCOM rules से inverter type तय।",
    "String voltage inverter की MPPT range में (ठंड/गर्मी दोनों) — engineer design।",
    "Hybrid/Off-grid: peak backup load + surge + battery voltage के हिसाब से।",
  ],

  memoryTricks: [
    {
      trick: "Toll Gate थोड़ा छोटा",
      meaning: "Inverter panels से थोड़ा छोटा — दिन भर बेहतर इस्तेमाल।",
    },
    {
      trick: "1.1 से 1.25",
      meaning: "Typical DC/AC ratio range।",
    },
    {
      trick: "Hybrid = Load + Surge + Voltage",
      meaning: "Hybrid inverter sizing के 3 checks।",
    },
  ],

  glossary: [
    { term: "DC/AC Ratio", meaning: "Panel kWp ÷ inverter AC kW।" },
    { term: "Clipping", meaning: "Panel output inverter limit से ऊपर हो तो extra power का कट जाना।" },
    { term: "String", meaning: "Series में जुड़े panels का group।" },
    { term: "MPPT Input", meaning: "Inverter का वो input जो एक string/group को independently track करता है।" },
    { term: "MPPT Voltage Range", meaning: "वो voltage range जिसमें inverter efficiently काम करता है।" },
    { term: "kVA vs kW", meaning: "Apparent vs real power — inverter ratings में दोनों दिख सकते हैं; exact meaning datasheet से।" },
    { term: "Surge Rating", meaning: "Inverter कुछ पलों के लिए कितना extra load संभाल सकता है।" },
  ],

  flashcards: [
    { front: "DC/AC ratio formula?", back: "Panel kWp ÷ Inverter kW।" },
    { front: "Typical DC/AC ratio?", back: "~1.1–1.25 (design पर)।" },
    { front: "5.5 kWp, ratio ~1.1 → inverter?", back: "≈ 5 kW।" },
    { front: "Clipping क्या है?", back: "Peak में panel power inverter limit से ऊपर कटना।" },
    { front: "Hybrid inverter के 3 checks?", back: "Peak backup load, surge, battery voltage।" },
  ],

  quiz: [
    {
      question: "6 kWp panels, 5 kW inverter — DC/AC ratio?",
      options: ["0.83", "1.2", "1", "11"],
      answer: 1,
      explanation: "6 ÷ 5 = 1.2।",
    },
    {
      question: "Panels inverter से थोड़े ज़्यादा क्यों रखे जाते हैं?",
      options: [
        "Panels सस्ते हैं",
        "Panels शायद ही कभी पूरा rated output देते हैं — inverter दिन भर बेहतर इस्तेमाल",
        "DISCOM ज़रूरी करता है",
        "Battery के लिए",
      ],
      answer: 1,
      explanation: "Real output rated से कम रहता है — थोड़ा बड़ा DC array।",
    },
    {
      question: "बहुत ज़्यादा DC/AC ratio का नुकसान?",
      options: ["Inverter सस्ता", "Peak में clipping loss बढ़ना", "Panels गर्म", "कोई नहीं"],
      answer: 1,
      explanation: "Inverter limit से ऊपर की power कटती है।",
    },
    {
      question: "छत के दो हिस्से अलग दिशा में — inverter में क्या देखना चाहिए?",
      options: ["Multiple MPPT inputs", "बड़ा रंग", "Battery", "कुछ नहीं"],
      answer: 0,
      explanation: "अलग दिशा वाले panels अलग MPPT पर track होते हैं।",
    },
    {
      question: "Hybrid inverter चुनते वक्त सबसे ज़रूरी क्या?",
      options: [
        "सिर्फ़ panel size",
        "Backup peak load, surge capacity, battery voltage",
        "Brand का logo",
        "Panel का रंग",
      ],
      answer: 1,
      explanation: "Backup के समय inverter पूरा load और start surge संभाले।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "7.2 kWp panels — 1.1 और 1.2 ratio पर inverter size क्या होगा? कौन सा standard size चुनोगे?",
      hint: "7.2 ÷ 1.1 ≈ 6.5; 7.2 ÷ 1.2 = 6 → 6 kW (ratio 1.2)।",
    },
    {
      type: "verbal",
      question: "Customer को 'inverter panels से छोटा क्यों' — toll gate analogy से समझाओ।",
      hint: "Peak traffic कम समय; थोड़ा clipping, बेहतर इस्तेमाल।",
    },
    {
      type: "verbal",
      question: "String voltage पर ठंड और गर्मी का क्या असर होता है?",
      hint: "ठंड में ↑, गर्मी में ↓ — MPPT range।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** 10 practice: अलग kWp (3.2, 4.3, 5.4, 6.5, 8.6, 10.8) के लिए ratio 1.1-1.2 पर inverter size।",
    "**3 दिन बाद:** एक on-grid inverter datasheet में MPPT range, max DC input, MPPT count ढूँढो।",
    "**7 दिन बाद:** Gaurav Mehta example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 33, 34, 39 के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Ritesh Agarwal, Raipur — छोटा factory owner, three-phase connection, 15 kWp plan, technical सवाल पूछते हैं।",
    setup:
      "Ritesh जी कहते हैं: '15 kWp panels के लिए एक 15 kW inverter लोगे या दो छोटे? और मेरी factory में मशीनें दिन में ही चलती हैं — कोई फ़र्क़ पड़ेगा?'",
    customerOpening:
      "15 kWp panels के लिए एक 15 kW inverter लोगे या दो छोटे? और मेरी factory में मशीनें दिन में ही चलती हैं।",
    yourTask: [
      "DC/AC ratio समझाओ — 15 kWp के लिए ~12-15 kW range (design पर)।",
      "एक बड़ा vs दो छोटे inverters के trade-offs: cost, redundancy (एक fault में दूसरा चलता रहे), MPPT/roof layout — final decision engineer।",
      "Three-phase connection और DISCOM rules confirm करने की बात।",
      "Daytime load = high self-consumption (लेसन 52) — positive बात, लेकिन inverter sizing पर सीधा असर कम (On-grid में)।",
      "Technical claims पर overconfident मत बनो — 'design team detail देगी'।",
    ],
    evaluation: [
      "क्या DC/AC ratio सही समझाया?",
      "क्या single vs multiple inverter के trade-offs balanced रखे?",
      "क्या final design को engineer पर छोड़ा?",
    ],
  },

  summary: [
    "On-grid inverter का size DC/AC ratio (~1.1-1.25) से — panels inverter से थोड़े ज़्यादा।",
    "Inverter ≈ Panel kWp ÷ ratio, फिर नज़दीकी standard size।",
    "Phase (single/three) और DISCOM rules inverter type तय करते हैं।",
    "String voltage MPPT range में रहे — ठंड-गर्मी दोनों में; multi-MPPT अलग दिशाओं के लिए।",
    "Hybrid/Off-grid: peak backup load + surge + battery voltage के हिसाब से sizing।",
  ],

  nextPreview:
    "लेसन 57 — 'बैटरी साइज़िंग': लेसन 54 में 'दी हुई battery से कितना backup' सीखा — अब उल्टा: 'इतना backup चाहिए, तो कितनी बड़ी battery?' Required kWh, DoD और efficiency से nominal capacity, Ah में बदलना, autonomy days (Off-grid), और battery bank configuration (series/parallel) का basic। आगे बढ़ने से पहले: लेसन 56 का quiz 80%+ से पास करो और Ritesh Agarwal roleplay एक बार practice करो।",
};

export default lesson;
