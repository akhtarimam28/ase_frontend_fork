import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 59,
  title: "जनरेशन एस्टिमेशन",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "Daily, monthly और yearly generation का formula लगाना — kWp × PSH × PR × days।",
    "Seasonal variation (गर्मी vs मानसून vs सर्दी) को estimate में शामिल करना।",
    "Panel degradation से साल-दर-साल generation पर असर समझना।",
    "Generation estimate को customer की consumption से compare करना (कितना % cover होगा)।",
    "Customer को generation estimate honestly बताना — range, conditions, और कोई 'guarantee' नहीं।",
  ],

  whyMatters: [
    "लेसन 55 में हमने ज़रूरत से size निकाला — अब उल्टा: 'इस size का system कितनी बिजली बनाएगा?' यही savings और ROI (लेसन 63) की नींव है।",
    "Customer सबसे ज़्यादा यही पूछता है: 'रोज़/महीने कितनी units बनेंगी?' — ग़लत, बढ़ा-चढ़ाकर बताया number बाद में monitoring app (लेसन 48) में साफ़ दिख जाता है।",
    "Honest estimate = installation के बाद customer खुश; inflated estimate = complaint, refund की माँग, बुरा review।",
  ],

  simple: [
    "लेसन 55 का formula उल्टा करो।",
    "Generation (रोज़) = System size (kWp) × धूप के घंटे (PSH) × बचने वाला हिस्सा (PR)।",
    "उदाहरण: 3 kWp × 5 × 0.75 = 11.25 units रोज़।",
    "महीने के लिए × 30, साल के लिए × 365।",
    "लेकिन याद रखो: यह औसत है — गर्मी में ज़्यादा, बारिश में कम; और panels हर साल थोड़ा कम बनाते हैं (degradation)।",
  ],

  professional: [
    {
      point: "Basic Formula",
      detail:
        "Daily Generation (kWh) ≈ kWp × PSH × PR। Monthly ≈ Daily × 30; Yearly ≈ kWp × Annual average PSH × PR × 365। Example: 4 kWp, PSH 5, PR 0.75 → 15 kWh/दिन → ~450/महीना → ~5,475/साल। Rough check: 1 kWp ≈ 1,300-1,500 units/साल कई Indian locations में (location पर काफ़ी depend)।",
    },
    {
      point: "Seasonal Variation",
      detail:
        "PSH महीने-दर-महीने बदलता है। कई हिस्सों में मार्च-मई सबसे अच्छे (साफ़ आसमान, हालाँकि गर्मी से PR थोड़ा घटता है — लेसन 30), जुलाई-अगस्त (मानसून) सबसे कम, सर्दी में दिन छोटे और धुंध। Monthly estimate के लिए design software/local data के monthly PSH values इस्तेमाल होते हैं। Customer को साल का average और मौसमी ऊपर-नीचे दोनों बताओ।",
    },
    {
      point: "Degradation",
      detail:
        "Panels का output हर साल थोड़ा घटता है — पहले साल थोड़ा ज़्यादा, फिर हर साल कम-कम। Exact rates panel की performance warranty/datasheet में (लेसन 32)। Long-term estimate (जैसे 25 साल) में degradation शामिल करना ज़रूरी — वरना total generation और savings ज़्यादा दिखेंगे।",
    },
    {
      point: "Generation vs Consumption",
      detail:
        "Coverage % = Yearly Generation ÷ Yearly Consumption × 100। Example: 5,475 ÷ 5,400 ≈ 101% → साल भर में लगभग पूरा cover (net metering के साथ)। लेकिन महीने-दर-महीने mismatch रहेगा — मानसून में कम, गर्मी में ज़्यादा; net metering settlement rules (लेसन 36) तय करते हैं surplus का क्या होगा।",
    },
    {
      point: "Estimate को प्रभावित करने वाले Factors",
      detail:
        "Location (PSH), orientation और tilt (लेसन 47), shading (लेसन 31, 60), temperature (लेसन 30), धूल और cleaning frequency, inverter efficiency और clipping (लेसन 56), grid availability (On-grid में grid गया तो generation बंद — लेसन 37)। इसलिए हमेशा range।",
    },
    {
      point: "Estimate कैसे बताएँ",
      detail:
        "'Expected' या 'estimated' शब्द इस्तेमाल करो, 'guaranteed' नहीं (जब तक company की कोई लिखित generation guarantee policy न हो — वो टीम से confirm)। Range दो (जैसे 'साल में लगभग 5,000-5,500 units')। मौसमी variation पहले बताओ। Assumptions (PSH, PR) transparent रखो।",
    },
  ],

  visualAnalogy: {
    text: [
      "Generation = लेसन 55 उल्टा: kWp × PSH × PR।",
      "औसत ≠ हर दिन: गर्मी ज़्यादा, बारिश कम।",
      "Degradation = panels की धीरे-धीरे 'उम्र'।",
    ],
    diagram: `
   GENERATION FORMULA
   Daily   ≈ kWp × PSH × PR           4 × 5 × 0.75 = 15 kWh
   Monthly ≈ Daily × 30                15 × 30     = 450 kWh
   Yearly  ≈ kWp × PSH × PR × 365      15 × 365    ≈ 5,475 kWh

   MONTHLY PATTERN (4 kWp, illustrative)
   Jan ▇▇▇▇▇▇ 430
   Mar ▇▇▇▇▇▇▇▇ 520
   May ▇▇▇▇▇▇▇▇ 510     ← साफ़ आसमान (गर्मी से PR थोड़ा कम)
   Jul ▇▇▇▇▇ 350        ← मानसून
   Aug ▇▇▇▇▇ 360
   Oct ▇▇▇▇▇▇▇ 470
   Dec ▇▇▇▇▇▇ 410       ← छोटे दिन, धुंध

   DEGRADATION (illustrative)
   Year 1  ████████████████████ 100%
   Year 10 ██████████████████▌  ~
   Year 25 █████████████████    ~ (warranty में guaranteed min %)

   COVERAGE % = Yearly Gen ÷ Yearly Consumption × 100
    `,
  },

  solarExample: [
    "3.24 kWp (6 × 540 W), PSH 5, PR 0.75 → ~12 kWh/दिन → ~365/महीना → ~4,400/साल।",
    "Customer की consumption 4,200 units/साल → coverage ~105% साल भर; मानसून के महीनों में grid से import, गर्मी में export।",
    "उसी system में दोपहर बाद पड़ोसी building की shadow (2 घंटे) — design software ने ~10% कम generation estimate किया; customer को पहले ही बताया।",
  ],

  realLifeExample: [
    "दुकान की monthly sale: दिवाली में ज़्यादा, बारिश में कम — साल का average planning के लिए।",
    "Car की mileage: नई car में ज़्यादा, सालों बाद थोड़ी कम — panels की degradation भी वैसी।",
  ],

  salesExample: {
    context:
      "Customer Pradeep Nair (Kochi) 5 kWp system ले रहे हैं: 'रोज़ कितनी units बनेंगी? दूसरी company ने कहा 30 units रोज़ पक्का।'",
    wrong: [
      { speaker: "कस्टमर", text: "दूसरी company ने कहा 30 units रोज़ पक्का। आप कितना देंगे?" },
      { speaker: "सेल्सपर्सन", text: "Sir, हमारा system 32 units रोज़ देगा, उनसे ज़्यादा।" },
    ],
    wrongDebrief:
      "Competitor के inflated number को और inflate किया। 5 kWp × 5 × 0.75 ≈ 19 units/दिन — 32 बहुत unrealistic है। Monitoring app में सच दिख जाएगा, complaint पक्की।",
    right: [
      { speaker: "कस्टमर", text: "दूसरी company ने कहा 30 units रोज़ पक्का। आप कितना देंगे?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, मैं आपको हिसाब दिखाता हूँ ताकि आप ख़ुद judge कर सकें। 5 kW × Kochi के लिए लगभग 4.5-5 धूप के घंटे × लगभग 0.75-0.8 (losses के बाद) ≈ 17 से 20 units रोज़ का साल भर का औसत। साफ़ धूप वाले दिनों में ज़्यादा, मानसून में काफ़ी कम।",
      },
      { speaker: "कस्टमर", text: "तो 30 कैसे बोला उन्होंने?" },
      {
        speaker: "सेल्सपर्सन",
        text: "मैं उनके calculation के बारे में नहीं कह सकता — आप उनसे assumptions पूछ लीजिए: कितने sun hours और कितना loss माना। हमारी टीम design software से आपकी छत के हिसाब से monthly estimate देगी — और install के बाद आप app पर ख़ुद देख सकेंगे।",
      },
    ],
    rightDebrief:
      "Transparent formula दिखाया, range दी, मौसमी variation बताया, competitor पर आरोप नहीं लगाया बल्कि customer को सही सवाल दिया, और monitoring से verify करने का भरोसा दिया।",
  },

  mistakes: [
    {
      mistake: "Peak दिन (साफ़ गर्मी) का generation साल भर का average बताना",
      fix: "Annual average + मौसमी range।",
    },
    {
      mistake: "PR भूलकर kWp × PSH बताना",
      fix: "हमेशा × PR — वरना inflated।",
    },
    {
      mistake: "Competitor से ज़्यादा number बोलने की होड़",
      fix: "Formula और assumptions दिखाओ — customer judge करे।",
    },
    {
      mistake: "25 साल estimate में degradation भूलना",
      fix: "Datasheet/warranty के degradation के साथ।",
    },
    {
      mistake: "'Guaranteed' शब्द इस्तेमाल करना",
      fix: "'Expected/Estimated' — लिखित company policy हो तभी guarantee की बात।",
    },
  ],

  bestPractices: [
    "Formula customer के सामने calculator पर — transparency।",
    "Annual average + monthly/seasonal range दोनों बताओ।",
    "Assumptions (PSH, PR) बोलकर बताओ — 'लगभग'।",
    "Coverage % निकालकर दिखाओ — consumption से तुलना।",
    "Install के बाद monitoring app से verify करने का भरोसा दो।",
  ],

  takeaways: [
    "Daily ≈ kWp × PSH × PR; Monthly × 30; Yearly × 365।",
    "Rough: 1 kWp ≈ 1,300-1,500 units/साल (location पर)।",
    "Generation मौसम के साथ बदलता है — मानसून में कम।",
    "Degradation से हर साल थोड़ा कम — long-term estimate में शामिल करो।",
    "Estimate = range + assumptions, 'guarantee' नहीं।",
  ],

  memoryTricks: [
    {
      trick: "K × P × P",
      meaning: "kWp × PSH × PR = daily units।",
    },
    {
      trick: "1 kW ≈ 4/दिन ≈ 120/महीना ≈ 1,400/साल",
      meaning: "Rough ladder (location पर depend)।",
    },
    {
      trick: "Estimate, Guarantee नहीं",
      meaning: "Expected range बताओ।",
    },
  ],

  glossary: [
    { term: "Generation Estimate", meaning: "System द्वारा अपेक्षित बिजली उत्पादन का अनुमान।" },
    { term: "Specific Yield", meaning: "प्रति kWp साल में बनी units (kWh/kWp/year)।" },
    { term: "Seasonal Variation", meaning: "मौसम के साथ generation में बदलाव।" },
    { term: "Degradation", meaning: "समय के साथ panel output का धीरे-धीरे घटना।" },
    { term: "Coverage %", meaning: "Generation ÷ Consumption × 100।" },
    { term: "Design Software", meaning: "Location, shading, losses के साथ generation simulate करने वाला tool।" },
  ],

  flashcards: [
    { front: "Daily generation formula?", back: "kWp × PSH × PR।" },
    { front: "5 kWp, PSH 5, PR 0.75 = daily?", back: "18.75 kWh।" },
    { front: "Specific yield क्या है?", back: "kWh per kWp per year।" },
    { front: "Coverage % formula?", back: "Yearly Gen ÷ Yearly Consumption × 100।" },
    { front: "Estimate बताने का सही तरीका?", back: "Range + assumptions + मौसमी variation; 'guarantee' नहीं।" },
  ],

  quiz: [
    {
      question: "3 kWp, PSH 5, PR 0.8 — daily generation?",
      options: ["15 kWh", "12 kWh", "3.75 kWh", "24 kWh"],
      answer: 1,
      explanation: "3 × 5 × 0.8 = 12 kWh।",
    },
    {
      question: "Daily 12 kWh — yearly लगभग?",
      options: ["360", "4,380", "1,200", "12,000"],
      answer: 1,
      explanation: "12 × 365 = 4,380 kWh।",
    },
    {
      question: "Yearly gen 4,800, consumption 6,000 — coverage?",
      options: ["125%", "80%", "60%", "100%"],
      answer: 1,
      explanation: "4,800 ÷ 6,000 × 100 = 80%।",
    },
    {
      question: "5 kWp के लिए '32 units/दिन पक्का' — यह claim?",
      options: [
        "Realistic है",
        "Unrealistic लगता है — formula से ~17-20 range",
        "Conservative है",
        "Normal है",
      ],
      answer: 1,
      explanation: "5 × ~5 × ~0.75 ≈ 19 — 32 बहुत ज़्यादा।",
    },
    {
      question: "25 साल generation estimate में क्या शामिल करना ज़रूरी?",
      options: ["Panel का रंग", "Degradation", "Battery", "Customer की उम्र"],
      answer: 1,
      explanation: "हर साल output थोड़ा घटता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "4.32 kWp, PSH 5.2, PR 0.77 — daily, monthly, yearly generation?",
      hint: "4.32 × 5.2 × 0.77 ≈ 17.3; × 30; × 365।",
    },
    {
      type: "calculation",
      question: "Consumption 380 units/महीना; ऊपर वाले system का coverage %?",
      hint: "Yearly gen ÷ (380 × 12) × 100।",
    },
    {
      type: "roleplay",
      question: "Competitor के inflated generation claim पर कैसे जवाब दोगे, बिना आरोप लगाए?",
      hint: "Formula दिखाओ; customer को assumptions पूछने दो।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** 10 practice: अलग kWp/PSH/PR के लिए daily, monthly, yearly।",
    "**3 दिन बाद:** अपने घर के system size (लेसन 55) का yearly generation और coverage % निकालो।",
    "**7 दिन बाद:** Pradeep Nair example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 48 (monitoring) और 55 (sizing) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Amit Khanna, Chandigarh — bank manager, सब कुछ numbers में चाहिए, 25 साल का total generation पूछ रहे हैं।",
    setup:
      "Amit जी कहते हैं: '5 kWp system 25 साल में कुल कितनी units बनाएगा? मुझे एक number चाहिए जिस पर मैं ROI निकाल सकूँ।'",
    customerOpening:
      "5 kWp system 25 साल में कुल कितनी units बनाएगा? मुझे एक number चाहिए जिस पर मैं ROI निकाल सकूँ।",
    yourTask: [
      "First-year estimate निकालो: 5 × ~5 × ~0.75 × 365 ≈ 6,800 units (range में)।",
      "Degradation समझाओ — 25 साल का total simple ×25 से कम होगा; exact rate datasheet/warranty से।",
      "Single number की जगह range और assumptions दो — 'conservative और expected' दो scenarios।",
      "Design software से detailed estimate टीम से दिलवाने का offer।",
      "ROI calculation (लेसन 63) का preview — लेकिन exact numbers टीम/quotation से।",
    ],
    evaluation: [
      "क्या degradation को estimate में शामिल किया?",
      "क्या 'एक पक्का number' माँगने पर भी range और assumptions के साथ जवाब दिया?",
      "क्या numbers-oriented customer के साथ transparent रहे?",
    ],
  },

  summary: [
    "Generation estimate: Daily ≈ kWp × PSH × PR; monthly × 30; yearly × 365।",
    "Rough: 1 kWp ≈ 1,300-1,500 units/साल — location पर काफ़ी depend।",
    "Generation मौसम के साथ बदलता है; degradation से हर साल थोड़ा घटता है।",
    "Coverage % (generation ÷ consumption) customer को साफ़ picture देता है।",
    "Estimate हमेशा range और assumptions के साथ — 'guarantee' नहीं; competitor के inflated claims पर formula से जवाब।",
  ],

  nextPreview:
    "लेसन 60 — 'शैडो लॉस': Shadow का generation पर असर अब numbers में — कितनी shadow कितना loss, सुबह/दोपहर/शाम की shadow का फ़र्क़, string में एक panel की shadow का असर (लेसन 31 याद करो), shadow analysis tools, और customer को shadow loss honestly बताना। आगे बढ़ने से पहले: लेसन 59 का quiz 80%+ से पास करो और Amit Khanna roleplay एक बार practice करो।",
};

export default lesson;
