import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 42,
  title: "केबल्स (DC / AC)",
  phase: "3",
  duration: "45 मिनट",

  objectives: [
    "Solar system में DC cable और AC cable कहाँ-कहाँ लगती हैं — समझाना।",
    "DC solar cable आम बिजली के तार से अलग क्यों है (UV, temperature, double insulation) — बताना।",
    "Cable size (sq mm) और voltage drop का सरल concept समझना।",
    "Copper vs Aluminium cable का फ़र्क़ जानना।",
    "Customer को 'सस्ती cable' के ख़तरे honestly समझाना — बिना डर बेचे।",
  ],

  whyMatters: [
    "Customers panel और इन्वर्टर का brand तो पूछते हैं, लेकिन cable के बारे में कोई नहीं पूछता — और यहीं सस्ती quotations पैसा बचाती हैं।",
    "ग़लत या घटिया cable से generation loss (voltage drop), गर्म होना, और सबसे बुरे case में आग का ख़तरा हो सकता है।",
    "जब customer पूछे 'दूसरी कंपनी ₹10,000 सस्ता दे रही है', तो cable quality उन बातों में से एक है जो आप honestly समझा सकते हो — competitor को बुरा बोले बिना।",
  ],

  simple: [
    "Cable को सोचो **पानी की पाइप** की तरह।",
    "बिजली = पानी। Cable = पाइप।",
    "पतली पाइप में ज़्यादा पानी भेजोगे तो दबाव (pressure) रास्ते में ही कम हो जाएगा, और पाइप पर ज़ोर पड़ेगा — यही 'voltage drop' और 'गर्म होना' है।",
    "मोटी पाइप (ज़्यादा sq mm) = कम नुकसान, ज़्यादा safe।",
    "छत पर लगने वाली DC cable पूरे दिन धूप, बारिश, गर्मी झेलती है — इसलिए वो एक ख़ास 'outdoor पाइप' होनी चाहिए, घर के अंदर वाली साधारण पाइप नहीं।",
  ],

  professional: [
    {
      point: "DC vs AC Cable — कहाँ लगती है",
      detail:
        "DC cable: Panels से panels (string wiring), और panels से इन्वर्टर तक (DCDB के रास्ते)। Battery systems में battery से इन्वर्टर तक भी DC cable। AC cable: इन्वर्टर से ACDB, फिर घर के main distribution board / meter तक।",
    },
    {
      point: "DC Solar Cable की ख़ासियत",
      detail:
        "Solar-specific DC cables आमतौर पर UV-resistant, ज़्यादा temperature झेलने वाली, double-insulated होती हैं, और solar DC voltages के लिए rated होती हैं। साधारण PVC घरेलू तार छत की धूप में कुछ सालों में भुरभुरा हो सकता है। Exact standards और certification (जैसे relevant IS/IEC) टीम/datasheet से confirm करो।",
    },
    {
      point: "Cable Size (sq mm) और Current",
      detail:
        "Cable का cross-section area sq mm में मापा जाता है (जैसे 4 sq mm, 6 sq mm)। ज़्यादा current = मोटी cable चाहिए। ज़रूरत से पतली cable गर्म होती है और energy बर्बाद करती है। Size current, लंबाई, और installation condition पर engineer तय करता है।",
    },
    {
      point: "Voltage Drop",
      detail:
        "Cable में resistance होता है (लेसन 20 याद करो), तो लंबी और पतली cable में कुछ voltage रास्ते में ही 'खो' जाता है — यानी energy loss। अच्छे design में voltage drop को कम रखा जाता है (design limit engineer तय करता है)। इसीलिए इन्वर्टर को panels के पास रखना और सही cable size चुनना ज़रूरी है।",
    },
    {
      point: "Copper vs Aluminium",
      detail:
        "Copper: बेहतर conductivity, लचीली, joint reliable — solar DC wiring में आमतौर पर copper ही इस्तेमाल होता है। Aluminium: सस्ती और हल्की, लेकिन same current के लिए मोटी चाहिए, और joints पर ज़्यादा सावधानी चाहिए — कुछ लंबी AC runs (बड़े projects) में इस्तेमाल होती है। Choice engineer/design पर।",
    },
    {
      point: "Routing और Protection",
      detail:
        "Cables को conduit/cable tray में, ठीक से clamp करके, तीखे किनारों से दूर, और पानी जमने वाली जगहों से बचाकर लगाना चाहिए। लटकती या धूप में खुली पड़ी cables समय के साथ नुकसान उठाती हैं।",
    },
  ],

  visualAnalogy: {
    text: [
      "Cable = पानी की पाइप; sq mm = पाइप की मोटाई।",
      "पतली/लंबी पाइप = रास्ते में दबाव कम (voltage drop) + ज़्यादा गर्मी।",
      "छत की DC cable = outdoor पाइप जो धूप-बारिश झेल सके।",
    ],
    diagram: `
   ☀ PANELS ══DC══ PANELS ══DC══┐        (UV-resistant DC solar cable)
                                │
                          ┌─────▼─────┐
                          │   DCDB    │
                          └─────┬─────┘
                                │ DC
                          ┌─────▼─────┐
                          │ INVERTER  │
                          └─────┬─────┘
                                │ AC
                          ┌─────▼─────┐
                          │   ACDB    │
                          └─────┬─────┘
                                │ AC
                      घर का MAIN BOARD / METER

   VOLTAGE DROP (पाइप analogy):
   मोटी, छोटी cable : ════════════►  ज़्यादा energy पहुँची ✓
   पतली, लंबी cable : ────────────►  रास्ते में loss + गर्मी ✗
    `,
  },

  solarExample: [
    "Panels छत पर, इन्वर्टर ground floor पर 30-40 मीटर दूर — लंबी DC run में voltage drop बढ़ता है; engineer cable size बढ़ाएगा या इन्वर्टर की जगह बदलने की सलाह देगा।",
    "एक सस्ती quotation में DC wiring के लिए साधारण घरेलू PVC तार — 2-3 गर्मियों बाद insulation फटने लगा, joint गर्म होने लगे। यह 'सस्ता' बाद में बहुत महँगा पड़ता है।",
    "Cable tray में ठीक से बिछी, clamp की हुई cables — साफ़ installation, लंबी life, maintenance आसान।",
  ],

  realLifeExample: [
    "जैसे घर में AC के लिए electrician मोटा तार डालता है — पतले तार पर AC चलाओगे तो तार गर्म होगा, MCB बार-बार trip होगा।",
    "जैसे बगीचे की पतली लंबी पाइप — नल पूरा खोलो फिर भी आख़िर में पानी धीरे आता है।",
  ],

  salesExample: {
    context:
      "Customer Vikas Agarwal (Lucknow) कहते हैं: 'दूसरी कंपनी same panel-इन्वर्टर के साथ ₹10,000 कम में दे रही है। आप इतना ज़्यादा क्यों?'",
    wrong: [
      { speaker: "कस्टमर", text: "दूसरी कंपनी same panel-इन्वर्टर के साथ ₹10,000 कम में दे रही है।" },
      { speaker: "सेल्सपर्सन", text: "Sir वो लोग घटिया माल लगाते हैं, उनकी cable से आग लग जाएगी, धोखेबाज़ हैं।" },
    ],
    wrongDebrief:
      "Competitor को बिना सबूत बुरा बोला और डर बेचा। यह unprofessional है और customer को लगेगा आप ख़ुद को बचाने के लिए झूठ बोल रहे हो।",
    right: [
      { speaker: "कस्टमर", text: "दूसरी कंपनी same panel-इन्वर्टर के साथ ₹10,000 कम में दे रही है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, अच्छा किया आपने compare किया। Panel और इन्वर्टर same हों तो फ़र्क़ अक्सर उन चीज़ों में होता है जो quotation में छोटे अक्षरों में लिखी होती हैं — जैसे DC cable की quality और size, structure, earthing, और protection devices। क्या आप उनकी quotation में cable का brand, type और sq mm देख सकते हैं?",
      },
      { speaker: "कस्टमर", text: "उसमें बस 'cable — as required' लिखा है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, हमारी quotation में हम cable का type (UV-resistant DC solar cable), size और brand साफ़ लिखते हैं — क्योंकि छत पर यह 20-25 साल धूप-बारिश झेलती है। मैं आपको एक simple checklist भेजता हूँ जिससे आप दोनों quotations line-by-line compare कर सकें, फिर जो सही लगे वही चुनिए।",
      },
    ],
    rightDebrief:
      "Competitor को बुरा नहीं बोला, customer को compare करने के लिए empower किया, और transparency (specific cable details) को अपनी value बनाया।",
  },

  mistakes: [
    {
      mistake: "Competitor की cable को 'आग लगाने वाली' बोलकर डर बेचना",
      fix: "Specs compare करने की checklist दो — customer खुद तय करे।",
    },
    {
      mistake: "'Cable तो cable है, सब same' कहना",
      fix: "DC solar cable की UV-resistance, temperature rating और double insulation समझाओ।",
    },
    {
      mistake: "Cable size या voltage drop के exact numbers खुद बता देना",
      fix: "Design engineer तय करता है — 'हमारी टीम distance और current देखकर size तय करती है' कहो।",
    },
    {
      mistake: "इन्वर्टर कहीं भी लगवाने का वादा, distance की परवाह किए बिना",
      fix: "बताओ कि ज़्यादा दूरी से loss बढ़ता है; location टीम से confirm करो।",
    },
  ],

  bestPractices: [
    "Quotation में cable का type, size, brand साफ़ लिखवाओ — यह आपकी transparency दिखाता है।",
    "Price objection पर 'line-by-line comparison checklist' offer करो।",
    "Panels और इन्वर्टर की दूरी जल्दी पूछो — site survey में confirm करवाओ।",
    "Cable routing (conduit/tray, clamping) को quality का हिस्सा बताओ।",
    "Standards/certification की exact details टीम से confirm करो।",
  ],

  takeaways: [
    "DC cable: panels → DCDB → इन्वर्टर (और battery); AC cable: इन्वर्टर → ACDB → घर/meter।",
    "Solar DC cable UV-resistant, high-temperature, double-insulated होनी चाहिए।",
    "पतली/लंबी cable = voltage drop (energy loss) + गर्मी।",
    "Copper solar DC wiring में common; aluminium कुछ बड़े AC runs में।",
    "Cable quality छुपी हुई value है — transparency से समझाओ, डर से नहीं।",
  ],

  memoryTricks: [
    {
      trick: "Cable = पाइप",
      meaning: "मोटी पाइप = कम loss; पतली लंबी पाइप = दबाव कम।",
    },
    {
      trick: "छत की cable = धूप की सिपाही",
      meaning: "UV और गर्मी झेलने वाली DC solar cable ही चाहिए।",
    },
    {
      trick: "'As required' = सवाल पूछो",
      meaning: "Quotation में cable spec नहीं लिखा, तो customer को पूछने के लिए कहो।",
    },
  ],

  glossary: [
    { term: "DC Solar Cable", meaning: "Panels की DC wiring के लिए बनी UV-resistant, double-insulated cable।" },
    { term: "AC Cable", meaning: "इन्वर्टर से घर/grid तक AC बिजली ले जाने वाली cable।" },
    { term: "sq mm", meaning: "Cable के conductor का cross-section area — मोटाई का माप।" },
    { term: "Voltage Drop", meaning: "Cable के resistance की वजह से रास्ते में voltage का कम होना — energy loss।" },
    { term: "UV-resistant", meaning: "सूरज की ultraviolet किरणों से ख़राब न होने वाला।" },
    { term: "Double Insulation", meaning: "Conductor पर दो परत insulation — ज़्यादा safety।" },
    { term: "Conduit / Cable Tray", meaning: "Cables को सुरक्षित तरीके से बिछाने के लिए पाइप या tray।" },
  ],

  flashcards: [
    { front: "DC cable कहाँ लगती है?", back: "Panels से panels, panels से DCDB/इन्वर्टर, battery से इन्वर्टर।" },
    { front: "Solar DC cable की 3 ख़ासियतें?", back: "UV-resistant, high-temperature rated, double insulation।" },
    { front: "Voltage drop क्या है?", back: "Cable resistance से रास्ते में voltage कम होना — energy loss।" },
    { front: "Voltage drop कैसे कम करें?", back: "सही (मोटी) cable size, छोटी दूरी — engineer तय करे।" },
    { front: "Quotation में 'cable as required' दिखे तो?", back: "Customer को type, size, brand पूछने को कहो।" },
  ],

  quiz: [
    {
      question: "Panels से इन्वर्टर तक कौन सी cable लगती है?",
      options: ["AC cable", "DC solar cable", "Telephone cable", "TV cable"],
      answer: 1,
      explanation: "Panels DC बनाते हैं — इन्वर्टर तक DC solar cable लगती है।",
    },
    {
      question: "छत पर साधारण घरेलू PVC तार क्यों नहीं लगाना चाहिए?",
      options: [
        "उसका रंग अच्छा नहीं",
        "धूप (UV) और गर्मी में insulation जल्दी ख़राब हो सकता है",
        "वो बहुत महँगा है",
        "वो AC नहीं चलाता",
      ],
      answer: 1,
      explanation: "Solar DC cable UV/temperature resistant होती है; साधारण तार छत की धूप में जल्दी ख़राब हो सकता है।",
    },
    {
      question: "Voltage drop किन दो चीज़ों से बढ़ता है?",
      options: [
        "Cable का रंग और brand",
        "Cable की ज़्यादा लंबाई और कम मोटाई",
        "Panel का brand और इन्वर्टर का रंग",
        "मौसम और दिन",
      ],
      answer: 1,
      explanation: "लंबी और पतली cable में resistance ज़्यादा = voltage drop ज़्यादा।",
    },
    {
      question: "Solar DC wiring में आमतौर पर कौन सा conductor इस्तेमाल होता है?",
      options: ["Copper", "Iron", "Plastic", "Silver"],
      answer: 0,
      explanation: "Copper की conductivity और reliability बेहतर — solar DC wiring में common।",
    },
    {
      question: "Customer कहे 'दूसरी कंपनी सस्ता दे रही है' — सबसे सही जवाब?",
      options: [
        "'वो घटिया हैं, आग लग जाएगी'",
        "Line-by-line comparison checklist देना — cable, structure, earthing, protection",
        "तुरंत उतना ही discount देना",
        "बात ख़त्म कर देना",
      ],
      answer: 1,
      explanation: "Competitor को बुरा बोले बिना customer को compare करने के tools दो।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Voltage drop को पानी की पाइप analogy से समझाओ।",
      hint: "पतली लंबी पाइप = आख़िर में दबाव कम।",
    },
    {
      type: "roleplay",
      question: "Customer पूछे 'cable पर इतना ध्यान क्यों?' — 30 seconds में जवाब दो।",
      hint: "20-25 साल धूप-बारिश, energy loss, safety।",
    },
    {
      type: "verbal",
      question: "Quotation compare करने की checklist में cable से जुड़ी कौन सी 3 चीज़ें होंगी?",
      hint: "Type, size (sq mm), brand।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** एक 'Quotation Comparison Checklist' खुद बनाओ — panel, इन्वर्टर, cable (type/size/brand), structure, earthing, protection, warranty।",
    "**3 दिन बाद:** लेसन 20 (रेज़िस्टेंस) और 42 साथ revise करो — resistance और voltage drop का रिश्ता समझो।",
    "**7 दिन बाद:** Vikas Agarwal example का right version roleplay करो।",
  ],

  roleplay: {
    persona: "Prakash Jain, Surat — कपड़ा व्यापारी, हर चीज़ में मोल-भाव करते हैं, दो quotations हाथ में हैं।",
    setup:
      "Prakash जी कहते हैं: 'Panel और इन्वर्टर तो दोनों में same है भाई। बाकी तार-वार तो सब एक जैसा ही होता है। ₹8,000 कम करो तो आज ही order।'",
    customerOpening:
      "Panel और इन्वर्टर तो दोनों में same है भाई। बाकी तार-वार तो सब एक जैसा ही होता है। ₹8,000 कम करो तो आज ही order।",
    yourTask: [
      "उनकी negotiation style को respect करो, defensive मत बनो।",
      "'तार-वार सब एक जैसा' वाली धारणा को politely चुनौती दो — DC solar cable की ख़ासियत समझाओ।",
      "दोनों quotations line-by-line compare करने का offer दो।",
      "Discount का फ़ैसला अपने हाथ में मत लो — 'मैं manager से बात करके बताता हूँ' (company policy के अनुसार)।",
      "Competitor को बुरा बिल्कुल मत बोलो।",
    ],
    evaluation: [
      "क्या 'सब तार एक जैसे' की ग़लतफ़हमी को respectfully clear किया?",
      "क्या competitor को बुरा बोलने से बचा?",
      "क्या discount पर unauthorized commitment से बचा?",
    ],
  },

  summary: [
    "Solar system में DC cable (panels → इन्वर्टर) और AC cable (इन्वर्टर → घर) दोनों लगती हैं।",
    "DC solar cable UV-resistant, high-temperature, double-insulated होनी चाहिए — साधारण तार नहीं।",
    "पतली या लंबी cable से voltage drop (energy loss) और गर्मी बढ़ती है; size engineer तय करता है।",
    "Copper solar DC wiring में common है।",
    "Price objection में cable quality को transparency से समझाओ — competitor को बुरा बोलकर नहीं।",
  ],

  nextPreview:
    "लेसन 43 — 'अर्थिंग': Solar system की सबसे ज़रूरी लेकिन सबसे ज़्यादा नज़रअंदाज़ होने वाली safety — earthing क्या है, क्यों ज़रूरी है, DC और AC earthing, earth pit, lightning arrester का पहला परिचय, और customer को 'earthing पर पैसे क्यों' कैसे समझाएँ। आगे बढ़ने से पहले: लेसन 42 का quiz 80%+ से पास करो और Prakash Jain roleplay एक बार practice करो।",
};

export default lesson;
