import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 61,
  title: "परफ़ॉर्मेंस रेशियो (PR)",
  phase: "4",
  duration: "45 मिनट",

  objectives: [
    "Performance Ratio (PR) का मतलब समझना — 'theoretical vs actual' generation।",
    "PR में आने वाले मुख्य losses पहचानना — temperature, dust, cable, inverter, mismatch, shadow।",
    "PR का formula लगाना — Actual ÷ (kWp × PSH × days)।",
    "Typical PR range और 'अच्छा PR' का मतलब जानना।",
    "PR का इस्तेमाल installed system के health check में और customer communication में करना।",
  ],

  whyMatters: [
    "लेसन 55 और 59 में हमने PR ~0.75-0.8 मानकर sizing और generation निकाला — अब समझते हैं वो number आता कहाँ से है।",
    "PR system की 'quality score' जैसा है — अच्छी design, अच्छे components, और नियमित cleaning से PR अच्छा रहता है।",
    "Installed customer की complaint ('generation कम है') को judge करने का सबसे objective तरीका PR है — मौसम का असर निकालकर।",
    "Competitor के बहुत ऊँचे PR assumption (जैसे 0.95) से inflated generation claims पकड़ में आते हैं।",
  ],

  simple: [
    "PR को सोचो **exam के marks** की तरह — 100 में से कितने आए।",
    "Panels की rated capacity और धूप से 'theoretically' जितनी बिजली बननी चाहिए = पूरे 100 marks।",
    "असल में गर्मी, धूल, तारों का loss, inverter loss — इन सबसे कुछ marks कटते हैं।",
    "जो बचा = PR। जैसे 78 marks = PR 0.78।",
    "कोई system 100 marks (PR 1.0) नहीं लाता — 75-80 का score आमतौर पर अच्छा माना जाता है (location/design पर depend)।",
  ],

  professional: [
    {
      point: "Definition और Formula",
      detail:
        "PR = Actual Energy Output ÷ Theoretical (Reference) Output। Theoretical ≈ kWp × PSH (या irradiation kWh/m²/1 kW/m²) × days। उदाहरण: 4 kWp, महीने में PSH 5 (30 दिन) → theoretical 4 × 5 × 30 = 600 kWh; actual 462 kWh → PR = 462 ÷ 600 = 0.77। PR मौसम (धूप कितनी थी) को normalize कर देता है — इसलिए कम धूप वाले महीने में भी PR से system health पता चलता है।",
    },
    {
      point: "Main Losses (PR में शामिल)",
      detail:
        "Temperature loss (गर्मी में output घटता — लेसन 30; अक्सर सबसे बड़ा हिस्सा), Soiling/dust (लेसन 48), Shading (लेसन 60), Cable/wiring loss (लेसन 42), Inverter efficiency loss (लेसन 33) और clipping (लेसन 56), Mismatch (panels में छोटे फ़र्क़, string issues), Low-light/angle losses, System availability (grid off, faults — लेसन 37)।",
    },
    {
      point: "Typical PR Range",
      detail:
        "Well-designed, अच्छे से maintained rooftop systems का PR अक्सर ~0.75-0.85 range में बताया जाता है; गर्म जगहों पर temperature loss से थोड़ा कम, ठंडी जगहों पर थोड़ा ज़्यादा। 0.9+ का claim असामान्य रूप से ऊँचा लगता है — assumptions check करो। Exact expected PR design software/टीम से।",
    },
    {
      point: "Seasonal PR",
      detail:
        "गर्मी में धूप ज़्यादा लेकिन panels गर्म = PR थोड़ा कम; सर्दी में धूप कम लेकिन panels ठंडे = PR अक्सर थोड़ा बेहतर। इसलिए generation और PR दोनों अलग-अलग चीज़ें दिखाते हैं — generation 'कितना बना', PR 'कितनी अच्छी तरह बना'।",
    },
    {
      point: "PR से Health Check",
      detail:
        "अगर किसी system का PR अचानक या लगातार गिर रहा है (same season की तुलना में), तो संभावित कारण: धूल जमा, नई shadow, string/connector fault (लेसन 45), inverter issue, या grid downtime। Monitoring data (लेसन 48) और irradiance data से service टीम PR निकालकर diagnose करती है।",
    },
    {
      point: "PR कैसे सुधारें",
      detail:
        "अच्छा design (shadow-free layout, सही tilt, ventilation के लिए panels के नीचे gap), सही cable size, quality inverter, अच्छे components, नियमित cleaning, और fault पर तुरंत service। यह सब installation quality का हिस्सा है — आपकी sales value।",
    },
  ],

  visualAnalogy: {
    text: [
      "PR = exam के marks — 100 में से कितने बचे losses के बाद।",
      "Generation = कितना बना; PR = कितनी अच्छी तरह बना।",
      "PR मौसम को normalize करता है — health check का सबसे objective तरीका।",
    ],
    diagram: `
   PR = Actual ÷ (kWp × PSH × days)

   LOSS WATERFALL (illustrative — 100 से शुरू)
   Theoretical  ████████████████████ 100
   − Temperature ███████████████████▏  ~ −7 to −12   (गर्मी)
   − Soiling     ██████████████████▌   ~ −2 to −5    (धूल)
   − Shading     ██████████████████    ~ 0 to −5+    (site)
   − Cable/Mismatch ████████████████▊  ~ −2 to −4
   − Inverter    ████████████████      ~ −2 to −4
   = ACTUAL (PR) ███████████████▋      ≈ 75–80
   (हर site पर losses अलग — numbers सिर्फ़ समझने के लिए)

   GENERATION vs PR
           Generation   PR
   May     ▇▇▇▇▇▇▇▇     ▇▇▇▇▇▇  (धूप ज़्यादा, गर्मी से PR कम)
   Jul     ▇▇▇▇▇        ▇▇▇▇▇▇▇ (धूप कम, PR ठीक)
   Dec     ▇▇▇▇▇▇       ▇▇▇▇▇▇▇▇ (ठंड → PR बेहतर)
    `,
  },

  solarExample: [
    "5 kWp system, जुलाई में generation सिर्फ़ 420 units — customer परेशान। उस महीने का PSH ~3.6 → theoretical 5 × 3.6 × 31 ≈ 558 → PR ≈ 0.75 — normal; कम generation मानसून की वजह से, system ठीक।",
    "उसी system में मार्च का PR 0.62 (पिछले मार्च 0.77) — जाँच में पता चला 3 महीने से cleaning नहीं हुई, और एक connector गर्म। Fix के बाद PR वापस normal।",
    "Competitor ने generation estimate में PR 0.95 माना — inflated; आपने customer को दिखाया कि typical 0.75-0.8 से number ~15-20% कम आएगा।",
  ],

  realLifeExample: [
    "Car की mileage: company बताती है 20 km/L (ideal), असल में traffic, AC, सड़क से 15-16 — वही 'PR'।",
    "Salary: CTC (theoretical) vs in-hand (actual) — tax, PF कटकर। PR भी 'in-hand' बिजली।",
  ],

  salesExample: {
    context:
      "Installed customer Rajesh Bhatia (Jaipur) का call: 'मई में 5 kW system ने 640 units बनाए, आपकी company ने तो साल का average 600/महीना बताया था। फिर सर्दी में 520 क्यों? System ख़राब तो नहीं?'",
    wrong: [
      { speaker: "कस्टमर", text: "सर्दी में 520 क्यों? System ख़राब तो नहीं?" },
      { speaker: "सेल्सपर्सन", text: "Sir, सर्दी है ना, कम ही बनेगा। सब normal है।" },
    ],
    wrongDebrief:
      "जवाब शायद सही हो, लेकिन बिना data के — customer को 'टालना' जैसा लगेगा। अगर सच में कोई issue हुआ तो miss हो जाएगा।",
    right: [
      { speaker: "कस्टमर", text: "सर्दी में 520 क्यों? System ख़राब तो नहीं?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, अच्छा सवाल। Generation धूप पर depend करता है — सर्दी में दिन छोटे और धूप कमज़ोर होती है, तो कम बनना normal है। लेकिन system ठीक है या नहीं, यह हम 'Performance Ratio' से check करते हैं — यानी उस महीने जितनी धूप थी, उसके हिसाब से system ने कितना अच्छा काम किया।",
      },
      { speaker: "कस्टमर", text: "वो कैसे पता चलेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "हमारी service टीम आपके monitoring data और उस महीने के धूप के data से PR निकालेगी। अगर PR normal range में है, तो system ठीक है — बस मौसम का असर। अगर कम है, तो cleaning या fault की जाँच करेंगे। मैं आज ही request डाल देता हूँ और 2 दिन में update दूँगा।",
      },
    ],
    rightDebrief:
      "Seasonal logic समझाया, PR को simple भाषा में introduce किया, data-based जाँच का commitment दिया, और follow-up timeline तय की।",
  },

  mistakes: [
    {
      mistake: "Generation कम = system ख़राब मान लेना (या उल्टा, बिना data 'सब normal')",
      fix: "PR से मौसम का असर अलग करके judge करो।",
    },
    {
      mistake: "बहुत ऊँचा PR (0.9+) assume करके estimate बनाना",
      fix: "Realistic ~0.75-0.85; design software से।",
    },
    {
      mistake: "Generation और PR को same समझना",
      fix: "Generation = कितना; PR = कितनी अच्छी तरह।",
    },
    {
      mistake: "PR को customer पर technical jargon की तरह फेंकना",
      fix: "Exam marks या mileage analogy से।",
    },
  ],

  bestPractices: [
    "PR को 'exam marks' या 'mileage' से समझाओ।",
    "Competitor quotations में PR assumption पूछने की सलाह दो।",
    "Complaints पर PR-based जाँच — data के साथ जवाब।",
    "Cleaning और maintenance को PR बनाए रखने से जोड़ो — AMC value।",
    "Installation quality (layout, cable, ventilation) को अच्छे PR से जोड़कर sales value बनाओ।",
  ],

  takeaways: [
    "PR = Actual ÷ Theoretical (kWp × PSH × days)।",
    "Losses: temperature, dust, shadow, cable, inverter, mismatch, downtime।",
    "Typical well-designed rooftop PR ~0.75-0.85 (location/design पर)।",
    "PR मौसम normalize करता है — system health का objective check।",
    "Generation = कितना बना; PR = कितनी अच्छी तरह बना।",
  ],

  memoryTricks: [
    {
      trick: "PR = Marks out of 100",
      meaning: "Losses के बाद कितना बचा।",
    },
    {
      trick: "CTC vs In-hand",
      meaning: "Theoretical vs actual generation।",
    },
    {
      trick: "0.9+ = सवाल पूछो",
      meaning: "बहुत ऊँचा PR assumption = inflated estimate।",
    },
  ],

  glossary: [
    { term: "Performance Ratio (PR)", meaning: "Actual output ÷ theoretical output — system की quality का माप।" },
    { term: "Theoretical Output", meaning: "बिना losses के kWp × PSH × days से निकली energy।" },
    { term: "Soiling Loss", meaning: "धूल/गंदगी से होने वाला energy loss।" },
    { term: "Mismatch Loss", meaning: "Panels के बीच छोटे फ़र्क़ से string में होने वाला loss।" },
    { term: "Irradiation", meaning: "एक अवधि में surface पर पड़ी कुल solar energy (kWh/m²)।" },
    { term: "Availability", meaning: "System कितने समय चालू/उपलब्ध रहा।" },
  ],

  flashcards: [
    { front: "PR formula?", back: "Actual ÷ (kWp × PSH × days)।" },
    { front: "4 kWp, PSH 5, 30 दिन, actual 480 — PR?", back: "480 ÷ 600 = 0.8।" },
    { front: "Typical PR range?", back: "~0.75-0.85 (rooftop, design पर)।" },
    { front: "PR में सबसे बड़ा loss अक्सर?", back: "Temperature (गर्मी)।" },
    { front: "Generation vs PR?", back: "Generation = कितना; PR = कितनी अच्छी तरह।" },
  ],

  quiz: [
    {
      question: "5 kWp, महीने का PSH 4.8, 30 दिन, actual 540 kWh — PR?",
      options: ["0.75", "0.9", "0.6", "1.1"],
      answer: 0,
      explanation: "Theoretical 5 × 4.8 × 30 = 720; 540 ÷ 720 = 0.75।",
    },
    {
      question: "PR का मुख्य फ़ायदा क्या है?",
      options: [
        "Panel का रंग बताता है",
        "मौसम का असर normalize करके system health दिखाता है",
        "Bill बताता है",
        "Battery size बताता है",
      ],
      answer: 1,
      explanation: "कम धूप वाले महीने में भी system की quality judge हो सकती है।",
    },
    {
      question: "गर्मी में PR अक्सर थोड़ा कम क्यों?",
      options: ["धूप कम", "Panels गर्म होने से output घटता है", "Inverter बंद", "Grid off"],
      answer: 1,
      explanation: "Temperature loss (लेसन 30)।",
    },
    {
      question: "Competitor ने PR 0.95 मानकर estimate दिया — इसका मतलब?",
      options: [
        "Conservative estimate",
        "Generation estimate inflated होने की संभावना",
        "Normal",
        "कम generation",
      ],
      answer: 1,
      explanation: "Typical से बहुत ऊँचा assumption।",
    },
    {
      question: "Same season में PR 0.77 से गिरकर 0.62 — संभावित कारण?",
      options: ["Normal मौसम", "धूल/fault/नई shadow — जाँच ज़रूरी", "Panels नए हो गए", "कुछ नहीं"],
      answer: 1,
      explanation: "PR में बड़ी गिरावट = health issue का संकेत।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "3.24 kWp, महीने का PSH 5.5, 31 दिन, actual 420 kWh — PR निकालो। Normal है?",
      hint: "3.24 × 5.5 × 31 ≈ 552; 420 ÷ 552।",
    },
    {
      type: "verbal",
      question: "PR को customer को exam marks analogy से 30 seconds में समझाओ।",
      hint: "100 में से losses के बाद बचे marks।",
    },
    {
      type: "verbal",
      question: "PR के 5 मुख्य losses बताओ।",
      hint: "Temperature, dust, shadow, cable, inverter (+ mismatch, downtime)।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** 5 practice: अलग systems का PR निकालो (kWp, PSH, days, actual दिए हों)।",
    "**3 दिन बाद:** लेसन 30, 42, 48, 60 के flashcards साथ revise करो — PR के losses से जोड़ो।",
    "**7 दिन बाद:** Rajesh Bhatia example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 55, 59 के formulas दोहराओ।",
  ],

  roleplay: {
    persona: "Er. Suresh Patel, Vadodara — retired electrical engineer, technical, कहते हैं 'मेरा PR 0.85 से कम नहीं आना चाहिए'।",
    setup:
      "Suresh जी कहते हैं: 'मैंने पढ़ा है अच्छे systems का PR 0.85 होता है। आप लिखकर दो कि मेरा PR 0.85 से कम नहीं आएगा।'",
    customerOpening:
      "अच्छे systems का PR 0.85 होता है। आप लिखकर दो कि मेरा PR 0.85 से कम नहीं आएगा।",
    yourTask: [
      "उनकी technical knowledge का सम्मान करो।",
      "Honest रहो: PR location, गर्मी, shadow, cleaning और grid availability पर depend करता है — गर्म जगहों पर temperature loss से PR अक्सर थोड़ा कम।",
      "Written PR guarantee देना आपके अधिकार में नहीं — company policy टीम से confirm करने का वादा करो।",
      "Design software से उनकी site का expected PR/generation estimate दिलवाने का offer।",
      "Quality factors (layout, cable sizing, ventilation, cleaning) बताओ जो PR अच्छा रखते हैं।",
    ],
    evaluation: [
      "क्या technical customer के साथ respectful और accurate रहे?",
      "क्या unauthorized written guarantee देने से बचे?",
      "क्या PR को प्रभावित करने वाले factors honestly बताए?",
    ],
  },

  summary: [
    "PR = Actual output ÷ Theoretical output (kWp × PSH × days) — system की 'quality score'।",
    "Temperature, dust, shadow, cable, inverter, mismatch और downtime losses PR में आते हैं।",
    "Well-designed rooftop systems का PR अक्सर ~0.75-0.85 range में — बहुत ऊँचे claims पर सवाल पूछो।",
    "PR मौसम का असर normalize करता है — complaints की objective जाँच का तरीका।",
    "अच्छा design, quality components और नियमित cleaning PR को अच्छा रखते हैं — यही आपकी sales value है।",
  ],

  nextPreview:
    "लेसन 62 — 'CUF (Capacity Utilization Factor)': PR के साथ इस्तेमाल होने वाला दूसरा performance number — CUF क्या है, formula (Annual kWh ÷ (kWp × 8760)), typical CUF range, PR और CUF का फ़र्क़, और बड़े/commercial customers के साथ CUF की बात कैसे करें। आगे बढ़ने से पहले: लेसन 61 का quiz 80%+ से पास करो और Er. Suresh Patel roleplay एक बार practice करो।",
};

export default lesson;
