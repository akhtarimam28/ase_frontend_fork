import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 52,
  title: "एनर्जी कंज़म्पशन",
  phase: "4",
  duration: "45 मिनट",

  objectives: [
    "घर की energy consumption का pattern समझना — मौसम, दिन/रात, weekday/weekend।",
    "Seasonal variation (गर्मी में AC, सर्दी में geyser) का sizing पर असर जानना।",
    "Day vs night consumption और solar self-consumption का रिश्ता समझना।",
    "सबसे ज़्यादा बिजली खाने वाले appliances पहचानना।",
    "Customer को energy saving के आसान, honest सुझाव देना — consultant की तरह।",
  ],

  whyMatters: [
    "लेसन 51 में हमने load list से रोज़ की energy निकाली — लेकिन असल खपत हर दिन, हर मौसम एक जैसी नहीं रहती।",
    "मई के bill से system size किया तो oversize हो सकता है; दिसंबर के bill से किया तो undersize — इसलिए pattern समझना ज़रूरी है।",
    "Solar दिन में बनता है — जिस घर की खपत दिन में ज़्यादा है, उसे solar का सीधा फ़ायदा ज़्यादा; जिसकी रात में, उसके लिए net metering या battery की भूमिका बढ़ती है (लेसन 35-36, 39)।",
    "Energy saving के सुझाव देना trust बनाता है — customer को लगता है आप सिर्फ़ बेचने नहीं, बचाने आए हो।",
  ],

  simple: [
    "Energy consumption को सोचो **घर के राशन** की तरह।",
    "हर महीने एक जैसा राशन नहीं लगता — त्योहार में ज़्यादा, मेहमान आएँ तो ज़्यादा।",
    "बिजली भी: गर्मी में AC-पंखे से ज़्यादा, सर्दी में geyser से, बाकी महीनों में कम।",
    "और दिन भर में भी — सुबह geyser, दोपहर में कम (सब बाहर), शाम-रात में लाइट-TV-AC।",
    "Solar दिन में बनता है — इसलिए यह जानना ज़रूरी है कि घर कब ज़्यादा बिजली खाता है।",
  ],

  professional: [
    {
      point: "Seasonal Variation",
      detail:
        "उत्तर और मध्य भारत में आमतौर पर गर्मी (अप्रैल-अगस्त) में खपत सबसे ज़्यादा (AC, cooler, पंखे), सर्दी में geyser/heater से अलग pattern। दक्षिण और coastal areas में variation अलग होता है। इसलिए sizing में कई महीनों — आदर्श रूप से 12 महीनों — का average और highest/lowest महीना दोनों देखो।",
    },
    {
      point: "Day vs Night Consumption",
      detail:
        "Solar generation सुबह ~8 से शाम ~5 के बीच ज़्यादा होता है (location/season पर depend)। Daytime load (office, दुकान, work-from-home, दिन में चलने वाले pump) solar से सीधे चलता है = 'self-consumption'। Night load के लिए On-grid में net metering (दिन का export, रात का import — लेसन 36) या Hybrid/Off-grid में battery (लेसन 39)।",
    },
    {
      point: "Self-consumption क्यों मायने रखता है",
      detail:
        "कई जगह net metering में export और import का हिसाब units में बराबर होता है, लेकिन कुछ states/schemes में export का rate import से कम हो सकता है, या settlement rules अलग हो सकते हैं। ऐसे में जितनी ज़्यादा solar बिजली सीधे इस्तेमाल हो, उतनी बेहतर बचत। Exact rules DISCOM पर depend — टीम से confirm।",
    },
    {
      point: "बड़े खपत वाले Appliances",
      detail:
        "आमतौर पर सबसे ज़्यादा: AC, geyser/water heater, electric cooking (induction/oven), water pump/motor, पुराना fridge, iron, washing machine (heater के साथ)। छोटे लेकिन लगातार चलने वाले भी जुड़ जाते हैं — fridge, router, standby devices।",
    },
    {
      point: "Load Shifting",
      detail:
        "कुछ भारी काम दिन में (solar hours) करने से self-consumption बढ़ता है: washing machine, pump, iron, dishwasher, EV charging (अगर संभव)। यह customer की सुविधा पर depend करता है — सुझाव दो, ज़बरदस्ती नहीं।",
    },
    {
      point: "Energy Efficiency — पहले बचाओ, फिर बनाओ",
      detail:
        "LED lights, BLDC पंखे, inverter AC, star-rated appliances, geyser का timer/thermostat, standby बंद — इनसे खपत घटती है, जिससे ज़रूरी solar size भी कम हो सकता है। Honest consultant यह सुझाव देता है, भले ही इससे system थोड़ा छोटा बने।",
    },
  ],

  visualAnalogy: {
    text: [
      "Consumption = घर का राशन — मौसम और दिन के हिसाब से बदलता है।",
      "Solar = दिन का खाना; रात के लिए net metering या battery।",
      "पहले बचाओ (efficiency), फिर बनाओ (solar)।",
    ],
    diagram: `
   SEASONAL PATTERN (example — उत्तर भारत का घर, units/महीना)
   Jan ▇▇▇▇ 280
   Feb ▇▇▇ 240
   Mar ▇▇▇▇ 270
   Apr ▇▇▇▇▇▇ 380
   May ▇▇▇▇▇▇▇▇ 480   ← peak (AC)
   Jun ▇▇▇▇▇▇▇▇ 500
   Jul ▇▇▇▇▇▇▇ 440
   Aug ▇▇▇▇▇▇ 410
   Sep ▇▇▇▇▇ 360
   Oct ▇▇▇▇ 300
   Nov ▇▇▇ 250
   Dec ▇▇▇▇ 290
   12-month average ≈ 350  (सिर्फ़ June देखते तो oversize!)

   DAILY PATTERN vs SOLAR
   खपत:   ▅▃▂▂▃▅▃▂▂▂▂▃▅▇▇▆▃▂     (सुबह और शाम peak)
   Solar:  ▁▁▁▂▄▆██▆▄▂▁▁▁▁▁▁▁     (दोपहर peak)
           6  8  10 12  2  4  6  8  10 (बजे)
   दिन का surplus → export/battery   |   शाम/रात → import/battery
    `,
  },

  solarExample: [
    "Office/दुकान (9-6 खुली): खपत solar hours से मेल खाती है — self-consumption बहुत ज़्यादा, सीधी बचत।",
    "Working couple (दिन में घर बंद): दिन का ज़्यादातर solar export, शाम को import — net metering बहुत अहम।",
    "Customer ने सिर्फ़ जून का 500 units वाला bill दिखाया — 12 महीनों का average ~350 निकला; उसी हिसाब से design करने से oversize और extra खर्च से बचे।",
    "घर में 6 पुराने पंखे (75 W) → BLDC (~30 W), रोज़ 10 घंटे: बचत ≈ 6 × 45 × 10 = 2.7 kWh/दिन ≈ 80 units/महीना — system size पर सीधा असर।",
  ],

  realLifeExample: [
    "Mobile data: weekend में Netflix से ज़्यादा, weekday कम — plan average के हिसाब से लेते हो, एक दिन के हिसाब से नहीं।",
    "पानी की टंकी: सुबह नहाने के समय सबसे ज़्यादा ख़र्च, दोपहर कम।",
  ],

  salesExample: {
    context:
      "Customer Anjali Sharma (Lucknow) ने सिर्फ़ मई का bill भेजा — 520 units। कहती हैं: 'इसके हिसाब से system बता दो, हमें bill zero चाहिए।'",
    wrong: [
      { speaker: "कस्टमर", text: "मई का bill 520 units है, इसी हिसाब से system बताओ।" },
      { speaker: "सेल्सपर्सन", text: "जी madam, 520 units के लिए बड़ा system लगेगा, मैं उसी का quotation भेजता हूँ।" },
    ],
    wrongDebrief:
      "सिर्फ़ peak महीने से sizing — साल के बाकी महीनों में बहुत ज़्यादा surplus बनेगा, customer ने ज़रूरत से ज़्यादा पैसा ख़र्च किया। 'Bill zero' expectation पर भी fixed charges की बात नहीं की (लेसन 36)।",
    right: [
      { speaker: "कस्टमर", text: "मई का bill 520 units है, इसी हिसाब से system बताओ।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, मई तो आमतौर पर सबसे ज़्यादा खपत वाला महीना होता है — AC की वजह से। अगर सिर्फ़ इसी से size करें तो सर्दियों में बहुत ज़्यादा बिजली बचेगी और आपका system ज़रूरत से बड़ा और महँगा हो सकता है। क्या आप पिछले 12 महीनों के bills या units भेज सकती हैं? ज़्यादातर DISCOM bill पर पिछले महीनों का history भी छपा होता है।",
      },
      { speaker: "कस्टमर", text: "अच्छा, bill पर पीछे 12 महीने की list है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "बढ़िया! उससे साल भर का average निकालकर टीम सही size बताएगी। एक बात और — घर में दिन में कोई रहता है? दिन में ज़्यादा इस्तेमाल हो तो solar का सीधा फ़ायदा ज़्यादा मिलता है। और 'bill zero' के बारे में — energy charge बहुत कम हो सकता है, लेकिन fixed charges आमतौर पर रहते हैं, exact DISCOM rules पर।",
      },
    ],
    rightDebrief:
      "Peak-month trap से बचाया (customer का पैसा बचाया), 12 महीने का data माँगा (bill history tip), day-time usage पूछा, और 'bill zero' expectation को honestly set किया।",
  },

  mistakes: [
    {
      mistake: "सिर्फ़ एक महीने (ख़ासकर गर्मी) के bill से sizing",
      fix: "12 महीनों का average + high/low महीने देखो; bill history इस्तेमाल करो।",
    },
    {
      mistake: "Day/night usage पूछे बिना net metering/battery की बात",
      fix: "पूछो: दिन में घर पर कौन रहता है, कौन से appliances कब चलते हैं।",
    },
    {
      mistake: "Energy saving सुझाव न देना क्योंकि system छोटा बनेगा",
      fix: "Honest consultant पहले बचत बताता है — trust और referrals बढ़ते हैं।",
    },
    {
      mistake: "Load shifting के लिए customer पर दबाव",
      fix: "सिर्फ़ सुझाव दो — सुविधा customer की।",
    },
  ],

  bestPractices: [
    "हमेशा 12 महीनों के bills/units माँगो — bill पर printed history की tip दो।",
    "Customer से 'दिन में घर पर कौन, कब कौन से भारी appliances' — 2 मिनट की बातचीत।",
    "Peak महीने और average दोनों customer को दिखाओ — sizing logic transparent।",
    "1-2 आसान energy saving सुझाव दो (LED, BLDC, geyser timer, inverter AC)।",
    "Self-consumption बढ़ाने के लिए load shifting के सुझाव (washing, pump, iron दिन में)।",
  ],

  takeaways: [
    "Consumption मौसम, दिन/रात और lifestyle से बदलता है — एक महीना पूरी कहानी नहीं।",
    "Sizing के लिए 12 महीनों का average सबसे भरोसेमंद शुरुआत।",
    "Daytime load = solar से सीधा इस्तेमाल (self-consumption); night load = net metering/battery।",
    "AC, geyser, pump, cooking — सबसे बड़े consumers।",
    "पहले बचाओ, फिर बनाओ — efficiency सुझाव honest consultant की पहचान।",
  ],

  memoryTricks: [
    {
      trick: "एक महीना ≠ एक साल",
      meaning: "Peak bill से sizing = oversize का ख़तरा।",
    },
    {
      trick: "दिन का solar, दिन में खाओ",
      meaning: "Self-consumption बढ़ाओ — load shifting।",
    },
    {
      trick: "पहले बचाओ, फिर बनाओ",
      meaning: "Efficiency → छोटा, सस्ता system।",
    },
  ],

  glossary: [
    { term: "Energy Consumption", meaning: "एक अवधि में ख़र्च हुई कुल बिजली (kWh/units)।" },
    { term: "Seasonal Variation", meaning: "मौसम के हिसाब से खपत में बदलाव।" },
    { term: "Self-consumption", meaning: "Solar बिजली का घर में सीधे उसी समय इस्तेमाल।" },
    { term: "Load Shifting", meaning: "भारी काम solar hours में करना ताकि self-consumption बढ़े।" },
    { term: "Peak Month", meaning: "साल का सबसे ज़्यादा खपत वाला महीना।" },
    { term: "Bill History", meaning: "Bill पर छपा पिछले महीनों के units का record।" },
    { term: "Standby Consumption", meaning: "Appliances बंद होने पर भी plug में लगे रहने से होने वाली छोटी खपत।" },
  ],

  flashcards: [
    { front: "Sizing के लिए कितने महीनों का data?", back: "आदर्श रूप से 12 महीने — average + high/low।" },
    { front: "Self-consumption क्या है?", back: "Solar बिजली का उसी समय घर में सीधा इस्तेमाल।" },
    { front: "Night load के लिए विकल्प?", back: "On-grid में net metering; Hybrid/Off-grid में battery।" },
    { front: "Load shifting के 3 उदाहरण?", back: "Washing machine, pump, iron दिन में चलाना।" },
    { front: "सबसे बड़े बिजली consumers?", back: "AC, geyser, pump/motor, electric cooking।" },
  ],

  quiz: [
    {
      question: "Customer ने सिर्फ़ जून का bill (सबसे ज़्यादा) भेजा। सही approach?",
      options: [
        "उसी से size करो",
        "12 महीनों का data माँगो — average से size",
        "आधा कर दो",
        "Customer से पूछो कितना चाहिए",
      ],
      answer: 1,
      explanation: "Peak month से oversize होगा; 12 महीने का average बेहतर।",
    },
    {
      question: "Self-consumption किसे कहते हैं?",
      options: [
        "Grid से बिजली लेना",
        "Solar बिजली का उसी समय घर में इस्तेमाल",
        "Battery को charge करना",
        "Export करना",
      ],
      answer: 1,
      explanation: "Solar hours में सीधे इस्तेमाल = self-consumption।",
    },
    {
      question: "किस customer को solar का सीधा फ़ायदा सबसे ज़्यादा?",
      options: [
        "जिसकी खपत ज़्यादातर रात में है",
        "दिन में चलने वाली दुकान/office",
        "जो साल में 2 महीने घर पर रहता है",
        "सबको बराबर",
      ],
      answer: 1,
      explanation: "Daytime load solar generation से मेल खाता है।",
    },
    {
      question: "6 पंखे 75 W से BLDC 30 W में बदले, रोज़ 10 घंटे। रोज़ कितनी बचत?",
      options: ["2.7 kWh", "0.27 kWh", "27 kWh", "4.5 kWh"],
      answer: 0,
      explanation: "6 × (75−30) × 10 = 2700 Wh = 2.7 kWh।",
    },
    {
      question: "Energy saving सुझाव देने से system छोटा बनेगा। Consultant को क्या करना चाहिए?",
      options: [
        "सुझाव मत दो, बड़ा system बेचो",
        "Honest सुझाव दो — trust और referrals बढ़ते हैं",
        "Customer को झूठ बोलो",
        "सिर्फ़ AC की बात करो",
      ],
      answer: 1,
      explanation: "पहले बचाओ, फिर बनाओ — long-term trust।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "12 महीने के units: 280, 240, 270, 380, 480, 500, 440, 410, 360, 300, 250, 290 — average निकालो।",
      hint: "जोड़ ÷ 12।",
    },
    {
      type: "verbal",
      question: "Peak month से sizing क्यों ग़लत हो सकता है — customer को 30 seconds में समझाओ।",
      hint: "बाकी महीनों में surplus, ज़्यादा खर्च।",
    },
    {
      type: "roleplay",
      question: "Customer को 2 energy saving और 2 load shifting सुझाव दो।",
      hint: "LED/BLDC/inverter AC; washing/pump दिन में।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर के bill पर printed history देखो — 12 महीनों का average, highest और lowest महीना निकालो।",
    "**3 दिन बाद:** अपने घर का 'दिन vs रात' खपत का अंदाज़ा लगाओ (लेसन 51 की load list से) — कितने % दिन में?",
    "**7 दिन बाद:** Anjali Sharma example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 36 (net metering) और 39 (Hybrid) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Rohit & Pallavi Gupta, Bengaluru — working couple, दोनों 9-7 office, weekend पर घर, EV ख़रीदने का plan।",
    setup:
      "Rohit कहते हैं: 'हम दिन में घर पर होते ही नहीं, तो solar का फ़ायदा मिलेगा भी? और अगले साल EV लेने का plan है।'",
    customerOpening:
      "हम दिन में घर पर होते ही नहीं, तो solar का फ़ायदा मिलेगा भी? और अगले साल EV लेने का plan है।",
    yourTask: [
      "Honest रहो: उनकी self-consumption कम होगी; फ़ायदा मुख्य रूप से net metering से (DISCOM rules पर depend)।",
      "Load shifting के practical सुझाव (washing machine timer, weekend पर भारी काम)।",
      "EV plan को future load की तरह note करो — sizing में ध्यान, लेकिन exact टीम तय करे।",
      "Hybrid/battery का option बताओ लेकिन cost trade-off के साथ — push मत करो।",
    ],
    evaluation: [
      "क्या कम self-consumption की सच्चाई honestly बताई?",
      "क्या future load (EV) को conversation में शामिल किया?",
      "क्या battery upsell के बिना balanced options दिए?",
    ],
  },

  summary: [
    "घर की energy consumption मौसम, दिन/रात और lifestyle के साथ बदलती है।",
    "Sizing के लिए 12 महीनों का average सबसे भरोसेमंद — सिर्फ़ peak महीने से oversize का ख़तरा।",
    "Daytime खपत solar से सीधे चलती है; रात के लिए net metering या battery।",
    "AC, geyser, pump और electric cooking सबसे बड़े consumers हैं।",
    "Energy saving और load shifting के honest सुझाव consultant की पहचान हैं।",
  ],

  nextPreview:
    "लेसन 53 — 'मंथली यूनिट कैलकुलेशन': बिजली bill को पढ़ना सीखेंगे — consumer number, sanctioned load, connection type, billed units, slab rates, fixed charges, और bill से average monthly units निकालना। यही solar sizing और savings calculation का असली input है। आगे बढ़ने से पहले: लेसन 52 का quiz 80%+ से पास करो और Gupta couple roleplay एक बार practice करो।",
};

export default lesson;
