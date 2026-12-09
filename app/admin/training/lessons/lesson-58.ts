import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 58,
  title: "रूफ़ एरिया कैलकुलेशन",
  phase: "4",
  duration: "45 मिनट",

  objectives: [
    "Panel का physical size (लंबाई × चौड़ाई) और area निकालना — m² और sq ft में।",
    "1 kW के लिए लगभग कितनी shadow-free छत चाहिए — rough rule समझना।",
    "Usable roof area निकालना — parapet, water tank, staircase, walkway, shading घटाकर।",
    "छत से max possible system size निकालना।",
    "Customer से photo/video और basic measurements लेकर rough roof assessment करना।",
  ],

  whyMatters: [
    "लेसन 55 में ज़रूरत से system size निकाला — लेकिन अगर छत पर उतनी जगह नहीं, तो वो size लग ही नहीं सकता।",
    "Call पर 'आपकी छत कितनी बड़ी है?' पूछना और rough अंदाज़ा लगाना site visit से पहले ही सही expectation बनाता है।",
    "बहुत से customers सोचते हैं 'पूरी छत 1000 sq ft है, तो 10 kW लग जाएगा' — लेकिन टंकी, सीढ़ी, parapet की shadow और walkway के बाद usable area काफ़ी कम होता है।",
    "Final roof layout site survey और design टीम करती है — आपका काम सही सवाल पूछना और honest rough अंदाज़ा देना है।",
  ],

  simple: [
    "Roof area को सोचो **कमरे में गद्दे बिछाने** की तरह।",
    "कमरा 12 × 10 फ़ुट है, लेकिन अलमारी, दरवाज़ा और चलने की जगह छोड़नी है — असल में कम गद्दे आएँगे।",
    "Panels भी ऐसे ही — छत पूरी नहीं, सिर्फ़ 'खाली, धूप वाली' जगह काम की।",
    "एक बड़ा panel (~540 W) लगभग 7.5 फ़ुट × 3.7 फ़ुट का होता है — लगभग 28 sq ft।",
    "Rough rule: 1 kW के लिए लगभग 80-100 sq ft shadow-free छत (spacing समेत) — design पर depend।",
  ],

  professional: [
    {
      point: "Panel Dimensions",
      detail:
        "Panel size wattage और model पर depend करता है — datasheet में mm में दिया होता है। Example: ~540-550 W panel लगभग 2.27 m × 1.13 m ≈ 2.56 m² (≈ 27-28 sq ft)। Conversion: 1 m² ≈ 10.76 sq ft; 1 m ≈ 3.28 ft। Exact size हमेशा उस panel की datasheet से।",
    },
    {
      point: "Panels का Area vs छत का Area",
      detail:
        "सिर्फ़ panels का area: 1 kW ≈ 2 × 540 W panels ≈ 5 m² (~55 sq ft)। लेकिन असल में rows के बीच gap (ख़ासकर tilted structure में ताकि एक row दूसरी पर shadow न डाले), walkway/maintenance space, edge clearance भी चाहिए। इसलिए shadow-free छत का rough requirement अक्सर ~80-100 sq ft per kW बताया जाता है — structure type (flush vs elevated, tilt) पर बहुत depend।",
    },
    {
      point: "Usable Area निकालना",
      detail:
        "Usable = कुल छत − (water tank, staircase/mumty, AC outdoor units, dish antenna आदि) − उनकी shadow वाली जगह − parapet की shadow (ख़ासकर दीवार ऊँची हो) − walkway/edge clearance। आसपास की ऊँची building/पेड़ की shadow (लेसन 31) भी। South-facing, shadow-free हिस्सा सबसे क़ीमती।",
    },
    {
      point: "Max System Size from Roof",
      detail:
        "Max kW (rough) ≈ Usable shadow-free area (sq ft) ÷ (80-100 sq ft per kW)। Example: usable 450 sq ft → ~4.5-5.5 kW range। या panel layout से: कितने panels fit होते हैं × panel W। Final number layout drawing से आता है।",
    },
    {
      point: "Roof Type और Condition",
      detail:
        "RCC flat छत सबसे common और आसान। Tin/metal sheet छत पर अलग mounting, और sheet की strength/condition देखनी होगी। Slanted/sloped छत पर orientation और slope। पुरानी, कमज़ोर, या leakage वाली छत — पहले repair/structural check (लेसन 47)। Rented/shared छत — ownership और society/permission का सवाल।",
    },
    {
      point: "Remote Roof Assessment",
      detail:
        "Customer से: छत की 3-4 photos (चारों दिशाओं से), एक छोटा video, लंबाई-चौड़ाई (फ़ुट में), टंकी/सीढ़ी की position, आसपास ऊँची building/पेड़, और कौन सी दिशा south है (phone compass)। Google Maps satellite view से भी rough अंदाज़ा (permission/privacy का ध्यान रखते हुए)। Final — site survey।",
    },
  ],

  visualAnalogy: {
    text: [
      "Roof area = कमरे में गद्दे बिछाना — अलमारी, दरवाज़ा, रास्ता छोड़कर।",
      "Panels का area ≠ छत का area — gaps, walkway, shadow-free ज़रूरी।",
      "Rough: 1 kW ≈ 80-100 sq ft shadow-free छत।",
    ],
    diagram: `
   TOP VIEW — छत 30 ft × 25 ft = 750 sq ft (कुल)
   ┌────────────────────────────── N ──────────────────────────────┐
   │ ░░░░ parapet shadow ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
   │ ┌──────────┐ ░░░░░░                                          │
   │ │STAIRCASE │ ░shadow░        ┌──┬──┬──┬──┬──┐                 │
   │ │  (mumty) │ ░░░░░░          │P │P │P │P │P │  ← row 1        │
   │ └──────────┘                 └──┴──┴──┴──┴──┘                 │
   │ ┌────┐                          (row gap)                     │
   │ │TANK│░░                     ┌──┬──┬──┬──┬──┐                 │
   │ └────┘░░                     │P │P │P │P │P │  ← row 2        │
   │                              └──┴──┴──┴──┴──┘                 │
   │ ←── walkway ──→                                               │
   └────────────────────────────── S (सूरज) ───────────────────────┘

   कुल छत           : 750 sq ft
   − Staircase+Tank : ~150 sq ft
   − उनकी shadow    : ~80 sq ft
   − Parapet/edge   : ~100 sq ft
   − Walkway        : ~70 sq ft
   = USABLE         : ~350 sq ft  →  ≈ 3.5–4.4 kW (80-100 sq ft/kW)

   PANEL (~540-550 W): ≈ 7.5 ft × 3.7 ft ≈ 27-28 sq ft
    `,
  },

  solarExample: [
    "Customer: '1000 sq ft छत है, 10 kW लगाऊँगा'। Photos देखीं: बड़ी टंकी, दो AC units, ऊँचा parapet, पड़ोस की building की दोपहर बाद shadow — usable ~500 sq ft → ~5-6 kW realistic। Site survey से confirm।",
    "Load से 4 kW चाहिए (लेसन 55), छत में ~300 sq ft usable → ~3-3.75 kW max; elevated structure से टंकी के ऊपर/आसपास जगह बन सकती है या नहीं — टीम ने check किया।",
    "Tin shed वाली दुकान: sheet पुरानी और जंग लगी — पहले sheet replacement की सलाह, फिर solar।",
  ],

  realLifeExample: [
    "Parking lot: 1000 sq ft जगह में 10 कारें नहीं आतीं — चलने और मुड़ने की जगह चाहिए। Panels भी वैसे।",
    "Tiles लगवाना: कमरा 100 sq ft, tiles 2×2 ft (4 sq ft) — 25 tiles, लेकिन कटिंग/wastage से थोड़े ज़्यादा।",
  ],

  salesExample: {
    context:
      "Customer Sanjay Thakur (Nagpur) call पर: 'मुझे 6 kW लगवाना है। छत पर जगह तो होगी ही, बड़ा घर है।'",
    wrong: [
      { speaker: "कस्टमर", text: "6 kW लगवाना है, छत बड़ी है, जगह होगी।" },
      { speaker: "सेल्सपर्सन", text: "जी sir, बिल्कुल लग जाएगा, booking कर देते हैं।" },
    ],
    wrongDebrief:
      "बिना roof की जानकारी के confirm कर दिया। Site survey में जगह कम निकली तो customer को लगेगा पहले झूठ बोला गया — और quotation बदलनी पड़ेगी।",
    right: [
      { speaker: "कस्टमर", text: "6 kW लगवाना है, छत बड़ी है, जगह होगी।" },
      {
        speaker: "सेल्सपर्सन",
        text: "बढ़िया sir। 6 kW के लिए मोटे तौर पर 500-600 sq ft के आसपास shadow-free जगह चाहिए होती है। क्या आप बता सकते हैं छत लगभग कितनी लंबी-चौड़ी है, और उस पर टंकी, सीढ़ी का कमरा या AC units कहाँ हैं?",
      },
      { speaker: "कस्टमर", text: "40 × 30 फ़ुट है, एक कोने में टंकी और सीढ़ी।" },
      {
        speaker: "सेल्सपर्सन",
        text: "तो कुल करीब 1200 sq ft — टंकी, सीढ़ी, उनकी shadow और walkway निकालकर भी 6 kW की अच्छी संभावना लगती है। क्या आप छत की 3-4 photos अलग दिशाओं से WhatsApp कर सकते हैं? और आसपास कोई ऊँची building या पेड़ है? फिर हमारी टीम site survey में exact layout confirm करेगी।",
      },
    ],
    rightDebrief:
      "Rough rule से ज़रूरत बताई, measurements और obstructions पूछे, honest 'अच्छी संभावना' कहा (guarantee नहीं), photos माँगीं, और final confirmation site survey पर रखा।",
  },

  mistakes: [
    {
      mistake: "कुल छत area को usable area मान लेना",
      fix: "टंकी, सीढ़ी, shadows, parapet, walkway घटाओ।",
    },
    {
      mistake: "बिना roof info के size confirm करना",
      fix: "Measurements + photos पहले; final site survey।",
    },
    {
      mistake: "Panels का area = ज़रूरी छत समझना",
      fix: "Row gaps, walkway, clearance के लिए extra — rough 80-100 sq ft/kW।",
    },
    {
      mistake: "आसपास की buildings/पेड़ की shadow न पूछना",
      fix: "हमेशा पूछो — दोपहर बाद की shadow भी।",
    },
    {
      mistake: "छत की condition और ownership न पूछना",
      fix: "पुरानी/leaking छत, tin sheet, rented/society — पहले discuss।",
    },
  ],

  bestPractices: [
    "हर qualified lead से: छत का size (ft), obstructions की position, photos (4 दिशाएँ), south direction।",
    "Rough rule (80-100 sq ft/kW) से call पर ही feasibility की झलक दो।",
    "Load-based size और roof-based max size दोनों compare करो — छोटा वाला practical limit।",
    "Customer को usable area का concept समझाओ — 'पूरी छत नहीं, धूप वाली खाली जगह'।",
    "Final layout हमेशा site survey और design drawing से।",
  ],

  takeaways: [
    "~540-550 W panel ≈ 2.27 × 1.13 m ≈ 27-28 sq ft (datasheet से exact)।",
    "Rough: 1 kW ≈ 80-100 sq ft shadow-free छत (structure पर depend)।",
    "Usable area = कुल − obstructions − उनकी shadow − parapet/edge − walkway।",
    "Max kW ≈ usable sq ft ÷ 80-100।",
    "Final size = load need और roof max में से छोटा (और rules/budget)।",
  ],

  memoryTricks: [
    {
      trick: "1 kW = 100 sq ft (rough)",
      meaning: "Call पर quick feasibility check।",
    },
    {
      trick: "छत ≠ जगह",
      meaning: "कुल छत नहीं, usable shadow-free area।",
    },
    {
      trick: "4 Photos, 4 दिशाएँ",
      meaning: "Remote assessment के लिए।",
    },
  ],

  glossary: [
    { term: "Usable Roof Area", meaning: "Panels के लिए असल में उपलब्ध shadow-free जगह।" },
    { term: "Obstruction", meaning: "छत पर टंकी, सीढ़ी, AC unit आदि जो जगह/shadow लेते हैं।" },
    { term: "Parapet", meaning: "छत के किनारे की दीवार।" },
    { term: "Mumty / Staircase Room", meaning: "छत पर सीढ़ी का कमरा।" },
    { term: "Row Spacing", meaning: "Panel rows के बीच दूरी ताकि एक दूसरे पर shadow न पड़े।" },
    { term: "Site Survey", meaning: "Technical टीम द्वारा छत का on-site निरीक्षण और measurement।" },
    { term: "sq ft / m²", meaning: "Area के units; 1 m² ≈ 10.76 sq ft।" },
  ],

  flashcards: [
    { front: "1 kW के लिए rough छत?", back: "~80-100 sq ft shadow-free।" },
    { front: "540 W panel का approx area?", back: "~27-28 sq ft (~2.56 m²)।" },
    { front: "Usable area कैसे?", back: "कुल − obstructions − shadows − parapet/edge − walkway।" },
    { front: "400 sq ft usable → max kW?", back: "≈ 4-5 kW (rough)।" },
    { front: "Remote assessment में क्या माँगो?", back: "Measurements, 4 photos, obstructions, आसपास shadow, south दिशा।" },
  ],

  quiz: [
    {
      question: "छत 30 × 20 ft है। कुल area?",
      options: ["50 sq ft", "600 sq ft", "300 sq ft", "6000 sq ft"],
      answer: 1,
      explanation: "30 × 20 = 600 sq ft।",
    },
    {
      question: "Usable shadow-free area 350 sq ft। Rough max system (80-100 sq ft/kW)?",
      options: ["~1 kW", "~3.5-4.4 kW", "~10 kW", "~35 kW"],
      answer: 1,
      explanation: "350 ÷ 100 = 3.5; 350 ÷ 80 ≈ 4.4।",
    },
    {
      question: "Load से 5 kW चाहिए, छत से max 3.5 kW। Practical size?",
      options: ["5 kW", "3.5 kW (और customer को honestly बताना)", "10 kW", "0"],
      answer: 1,
      explanation: "दोनों में से छोटा practical limit है।",
    },
    {
      question: "Panels का area 1 kW ≈ 55 sq ft है, फिर छत ज़्यादा क्यों चाहिए?",
      options: [
        "Panels बड़े हो जाते हैं",
        "Row gaps, walkway, edge clearance, shadow-free ज़रूरत",
        "DISCOM rule",
        "Battery के लिए",
      ],
      answer: 1,
      explanation: "Layout में spacing और maintenance space चाहिए।",
    },
    {
      question: "Customer कहे 'छत बड़ी है, 8 kW लग जाएगा' — सही approach?",
      options: [
        "तुरंत confirm करो",
        "Measurements, obstructions, photos माँगो; rough check; final site survey",
        "मना कर दो",
        "10 kW बेच दो",
      ],
      answer: 1,
      explanation: "बिना जानकारी के confirm करना बाद में problem बनता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "छत 35 × 25 ft; टंकी+सीढ़ी 120 sq ft; shadow 60; parapet/edge 110; walkway 80। Usable area और rough max kW?",
      hint: "875 − 370 = 505 sq ft; ÷ 80-100।",
    },
    {
      type: "verbal",
      question: "Customer को 'पूरी छत क्यों काम नहीं आती' गद्दे वाली analogy से समझाओ।",
      hint: "अलमारी, दरवाज़ा, रास्ता।",
    },
    {
      type: "roleplay",
      question: "Roof photos माँगने का WhatsApp message लिखो — क्या-क्या माँगोगे?",
      hint: "4 दिशाएँ, measurements, टंकी/सीढ़ी, आसपास buildings/पेड़।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर/building की छत नापो (या अंदाज़ा लगाओ) — obstructions और shadows के साथ usable area और max kW निकालो।",
    "**3 दिन बाद:** एक panel datasheet से dimensions देखो, m² और sq ft में area निकालो।",
    "**7 दिन बाद:** Sanjay Thakur example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 31 (shadow) और 47 (structure) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Neelam Gupta, Delhi — 3 मंज़िला मकान में सबसे ऊपर का floor, छत पर दो और परिवारों की टंकियाँ भी, society/परिवार से permission का सवाल।",
    setup:
      "Neelam जी कहती हैं: 'छत तो 900 sq ft है, लेकिन नीचे वाले दोनों परिवारों की भी टंकियाँ हैं, और कपड़े भी सब वहीं सुखाते हैं। मैं कितना लगा सकती हूँ?'",
    customerOpening:
      "छत तो 900 sq ft है, लेकिन नीचे वाले दोनों परिवारों की भी टंकियाँ हैं, और कपड़े भी सब वहीं सुखाते हैं।",
    yourTask: [
      "Shared roof की स्थिति समझो — ownership/permission का मुद्दा sensitively उठाओ।",
      "Obstructions (3 टंकियाँ) और shared use (कपड़े सुखाना) से usable area घटेगा — honest अंदाज़ा।",
      "Elevated structure का option बताओ (नीचे जगह बची रहे — लेसन 47) — trade-offs के साथ।",
      "Photos और measurements माँगो; final site survey।",
      "Legal/society permission की advice खुद मत दो — 'टीम आपको process/documents के बारे में guide करेगी'।",
    ],
    evaluation: [
      "क्या shared roof और permission को sensitively उठाया?",
      "क्या usable area का honest अंदाज़ा दिया?",
      "क्या elevated structure जैसा practical solution trade-offs के साथ सुझाया?",
    ],
  },

  summary: [
    "~540-550 W panel लगभग 27-28 sq ft का होता है — exact datasheet से।",
    "Rough rule: 1 kW ≈ 80-100 sq ft shadow-free छत (spacing समेत)।",
    "Usable area = कुल छत − obstructions − shadows − parapet/edge − walkway।",
    "Final size = load-based need और roof-based max में से छोटा, फिर rules और budget।",
    "Call पर measurements और photos से rough assessment; final layout हमेशा site survey से।",
  ],

  nextPreview:
    "लेसन 59 — 'जनरेशन एस्टिमेशन': System लगेगा — लेकिन साल भर में कितनी बिजली बनेगी? Daily/monthly/yearly generation का formula (kWp × PSH × PR × days), मौसम के हिसाब से variation, पहले साल के बाद degradation, और customer को generation estimate honestly कैसे बताएँ। आगे बढ़ने से पहले: लेसन 58 का quiz 80%+ से पास करो और Neelam Gupta roleplay एक बार practice करो।",
};

export default lesson;
