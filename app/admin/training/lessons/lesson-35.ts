import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 35,
  title: "बैटरी — बेसिक्स",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "बैटरी solar system में कब ज़रूरी है (और कब नहीं) — समझना।",
    "On-grid, Off-grid, Hybrid में battery का role फ़र्क़ बताना।",
    "Lithium vs Lead-acid का बुनियादी फ़र्क़ समझना।",
    "Capacity (kWh), Cycle Life, और DoD (Depth of Discharge) जैसी terms explain करना।",
    "Customer को battery की honest ज़रूरत (या ग़ैर-ज़रूरत) बता पाना — बिना unnecessary upsell किए।",
  ],

  whyMatters: [
    "हर customer battery नहीं चाहता/ज़रूरत नहीं रखता — लेकिन बहुत से customers 'बैटरी backup भी आएगा ना?' पूछते हैं।",
    "अगर आप गलत बता दो कि on-grid system में battery backup है, तो customer बाद में गुस्सा होगा जब power cut में कुछ नहीं चलेगा।",
    "Battery एक बड़ा additional cost है — सही जानकारी देने से customer का budget सही decision ले पाता है।",
    "यह लेसन आपको battery की honest, simple language देता है जो trust बनाती है।",
  ],

  simple: [
    "सोचो battery एक **पानी की टंकी** की तरह है।",
    "Solar panels = नल जो पानी (बिजली) भरता है जब धूप (sunlight) हो।",
    "घर का इस्तेमाल = पानी निकालना, चाहे धूप हो या न हो।",
    "बिना टंकी (battery) के: सिर्फ़ तभी पानी मिलेगा जब नल चल रहा है (दिन में, जब धूप है)।",
    "टंकी (battery) के साथ: दिन में भर लो, रात में या बादल के दिन भी इस्तेमाल करो।",
    "On-grid में टंकी नहीं होती — grid ही backup है (power cut में कुछ नहीं)। Off-grid/Hybrid में टंकी होती है।",
  ],

  professional: [
    {
      point: "Battery का Role — On-grid vs Off-grid vs Hybrid",
      detail:
        "On-grid: कोई battery नहीं, extra बिजली grid में export होती है (net metering), grid जाने पर system बंद। Off-grid: कोई grid connection नहीं, पूरी बिजली battery से store/use होती है — remote areas के लिए। Hybrid: Grid + Battery दोनों — दिन में excess battery में store, रात/power cut में battery से use, फिर भी grid available है।",
    },
    {
      point: "Lithium (Li-ion / LiFePO4) Battery",
      detail:
        "ज़्यादा cycle life (typically 4000-6000+ cycles), ज़्यादा DoD (80-100% usable), compact size, lighter weight, लंबी warranty (typically 5-10 साल)। Upfront cost ज़्यादा लेकिन long-term value बेहतर। Modern hybrid/off-grid systems में अब ज़्यादातर Lithium recommend होता है।",
    },
    {
      point: "Lead-acid Battery",
      detail:
        "Upfront cost कम, लेकिन cycle life कम (typically 500-1200 cycles), DoD सिर्फ़ 50% तक use करना safe है (वरना battery life घटती है), size/weight ज़्यादा, maintenance (पानी check करना) ज़रूरी हो सकता है कुछ types में। Budget-sensitive customers के लिए एक option, लेकिन trade-offs honestly बताना ज़रूरी है।",
    },
    {
      point: "Capacity (kWh)",
      detail:
        "Battery कितनी बिजली store कर सकती है — kWh में measure होती है (जैसे 5kWh बैटरी)। Customer के load requirement के हिसाब से sizing होती है — सिर्फ़ उनकी ज़रूरत पूछकर guess नहीं करना।",
    },
    {
      point: "Cycle Life",
      detail:
        "Battery कितनी बार full charge-discharge cycle कर सकती है इससे पहले उसकी capacity घटने लगे। ज़्यादा cycle life = लंबी उम्र। Lithium का cycle life Lead-acid से काफ़ी ज़्यादा होता है।",
    },
    {
      point: "DoD (Depth of Discharge)",
      detail:
        "Battery की कुल capacity का कितना % safely use किया जा सकता है। Lithium में 80-100% DoD common है, Lead-acid में सिर्फ़ ~50% — मतलब same usable backup के लिए Lead-acid battery का physical size/capacity ज़्यादा लगता है।",
    },
  ],

  visualAnalogy: {
    text: [
      "Battery = पानी की टंकी — दिन में भरो, ज़रूरत पड़ने पर इस्तेमाल करो।",
      "On-grid = सीधा नल कनेक्शन, कोई टंकी नहीं।",
      "Off-grid = सिर्फ़ टंकी, कोई नल कनेक्शन (grid) नहीं।",
      "Hybrid = नल भी, टंकी भी — दोनों का फ़ायदा।",
    ],
    diagram: `
  ON-GRID:
  Panel ──► Inverter ──► Home + Grid (excess export)
  (कोई battery नहीं; grid गई तो सिस्टम बंद)

  OFF-GRID:
  Panel ──► Charge Controller ──► BATTERY ──► Inverter ──► Home
  (कोई grid connection नहीं; पूरा load battery पर depend)

  HYBRID:
  Panel ──► Hybrid Inverter ──┬──► Home (direct use)
                               ├──► BATTERY (store excess)
                               └──► Grid (export/import)
  (दिन में battery चार्ज, रात/outage में battery से चले, grid भी available)
    `,
  },

  solarExample: [
    "Off-grid cabin में जहाँ grid connection नहीं है — पूरा system battery पर depend करता है, battery sizing बहुत carefully load के हिसाब से करनी होती है।",
    "Hybrid 5kW home system में 5kWh Lithium battery — शाम को 2-3 घंटे का backup (fridge, lights, fan) मिल सकता है, exact backup load के हिसाब से depend करता है।",
    "Standard on-grid residential system में battery नहीं होती — दिन में generated बिजली इस्तेमाल होती है या grid में export होती है, power cut में कुछ नहीं चलता।",
  ],

  realLifeExample: [
    "Mobile power bank की तरह सोचो — दिन में चार्ज करो (solar से), रात में या ज़रूरत पड़ने पर इस्तेमाल करो (battery से)।",
    "घर का inverter/UPS भी वही काम करता है — बिजली ना हो तब भी कुछ समय के लिए चला देता है, लेकिन capacity limited होती है।",
  ],

  salesExample: {
    context:
      "Customer Sunil Thakur ने 4kW system के लिए enquiry की है। वो पूछ रहे हैं: 'अगर power cut हो जाए तो मेरा AC और fridge चलते रहेंगे ना, सोलर से?'",
    wrong: [
      { speaker: "कस्टमर", text: "अगर power cut हो जाए तो मेरा AC और fridge चलते रहेंगे ना, सोलर से?" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, बिलकुल चलेगा, सोलर लग जाएगा तो टेंशन खत्म।" },
      { speaker: "कस्टमर", text: "ठीक है, बुक कर दो फिर।" },
    ],
    wrongDebrief:
      "बिना battery के on-grid system में power cut होने पर कुछ नहीं चलता — यह पूरी तरह गलत जवाब है और customer installation के बाद बहुत गुस्सा होगा जब पहली बार power cut में कुछ नहीं चलेगा।",
    right: [
      { speaker: "कस्टमर", text: "अगर power cut हो जाए तो मेरा AC और fridge चलते रहेंगे ना, सोलर से?" },
      {
        speaker: "सेल्सपर्सन",
        text: "अच्छा सवाल है sir। Standard on-grid सोलर सिस्टम में battery नहीं होती — ये grid के साथ sync होकर काम करता है, इसलिए grid जाने पर सिस्टम भी बंद हो जाता है, safety के लिए। अगर आपको power cut में backup चाहिए, तो हमें hybrid system (battery के साथ) recommend करना होगा — उसकी cost ज़्यादा होगी, लेकिन backup मिलेगा।",
      },
      { speaker: "कस्टमर", text: "अच्छा, तो battery वाला कितना extra पड़ेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, exact cost आपके load requirement (AC, fridge कितने घंटे चलाना है) के हिसाब से tय होगी। मैं टीम से सही sizing और quotation निकालकर आपको बताता हूँ।",
      },
    ],
    rightDebrief:
      "Honest clarification कि standard system में backup नहीं है, फिर hybrid का alternative दिया, और exact sizing/cost टीम पर छोड़ा — यह customer को सही decision लेने में मदद करता है।",
  },

  mistakes: [
    {
      mistake: "On-grid system को battery backup के साथ confuse करना या customer को गलत बताना",
      fix: "हमेशा clear करो: standard on-grid में battery नहीं होती, power cut में सिस्टम बंद होता है।",
    },
    {
      mistake: "हर customer को Lithium battery push करना चाहे budget-sensitive हो",
      fix: "Lead-acid का honest trade-off (कम cost, कम cycle life) भी बताओ — decision customer का है।",
    },
    {
      mistake: "Battery की exact backup duration (घंटे) guess करके बता देना",
      fix: "Backup duration load (कितने appliances, कितने घंटे) पर depend करता है — टीम से sizing confirm करो।",
    },
    {
      mistake: "DoD और capacity को same समझना",
      fix: "Capacity = total kWh storage। DoD = उसमें से कितना % safely use हो सकता है — दोनों अलग concepts हैं।",
    },
  ],

  bestPractices: [
    "हमेशा पहले पूछो: 'आपको backup चाहिए power cut के लिए, या सिर्फ़ bill कम करना है?' — ये decide करता है battery ज़रूरी है या नहीं।",
    "On-grid vs Hybrid का cost difference clearly बताओ ताकि customer informed decision ले सके।",
    "Lithium vs Lead-acid दोनों के honest trade-offs बताओ — budget और requirement के हिसाब से recommend करो।",
    "Exact sizing और cost हमेशा टीम/quotation से confirm करो, खुद guess मत करो।",
    "अगर customer का area frequent power cuts वाला है, proactively hybrid का option mention करो।",
  ],

  takeaways: [
    "Battery = ऊर्जा की टंकी — दिन में store करो, ज़रूरत पड़ने पर इस्तेमाल करो।",
    "On-grid: battery नहीं। Off-grid: सिर्फ़ battery। Hybrid: दोनों (grid + battery)।",
    "Lithium: ज़्यादा cost, ज़्यादा cycle life, ज़्यादा usable DoD (80-100%)।",
    "Lead-acid: कम cost, कम cycle life, सिर्फ़ ~50% safe DoD।",
    "Capacity (kWh), Cycle Life, और DoD — तीनों अलग-अलग concepts हैं, exact numbers team से confirm करो।",
  ],

  memoryTricks: [
    {
      trick: "Battery = पानी की टंकी",
      meaning: "दिन में भरो (charge), ज़रूरत पड़ने पर निकालो (discharge)।",
    },
    {
      trick: "On-Off-Hybrid = No Tank, Only Tank, Both",
      meaning: "On-grid: no battery। Off-grid: only battery। Hybrid: grid + battery दोनों।",
    },
    {
      trick: "Lithium = Li'l Lighter, Li'l Longer-lasting",
      meaning: "Lighter weight, लंबी cycle life, ज़्यादा DoD — पर ज़्यादा cost।",
    },
    {
      trick: "DoD ≠ Capacity",
      meaning: "Capacity = कुल टंकी का साइज़। DoD = उसमें से कितना safely निकाल सकते हो।",
    },
  ],

  glossary: [
    { term: "Battery Capacity", meaning: "Battery कितनी बिजली store कर सकती है, kWh में measure होता है।" },
    { term: "Cycle Life", meaning: "Battery कितनी बार full charge-discharge cycle कर सकती है इससे पहले degrade हो।" },
    { term: "DoD (Depth of Discharge)", meaning: "Battery की total capacity का कितना % safely use किया जा सकता है।" },
    { term: "Lithium (Li-ion/LiFePO4)", meaning: "Modern battery technology — ज़्यादा cycle life, ज़्यादा DoD, ज़्यादा cost।" },
    { term: "Lead-acid Battery", meaning: "पुरानी, कम cost battery technology — कम cycle life, कम safe DoD।" },
    { term: "Off-grid System", meaning: "कोई grid connection नहीं, पूरी बिजली battery से store/use होती है।" },
    { term: "Hybrid System", meaning: "Grid + Battery दोनों साथ — backup भी, grid export/import भी।" },
  ],

  flashcards: [
    { front: "On-grid system में battery होती है क्या?", back: "नहीं — standard on-grid में कोई battery नहीं होती।" },
    { front: "Hybrid system क्या combine करता है?", back: "Grid connection + Battery storage दोनों।" },
    { front: "Lithium battery का मुख्य फ़ायदा?", back: "ज़्यादा cycle life, ज़्यादा usable DoD (80-100%), compact size।" },
    { front: "Lead-acid battery का safe DoD कितना है?", back: "लगभग 50% — उससे ज़्यादा discharge करने से battery life घटती है।" },
    { front: "Capacity और DoD में फ़र्क़?", back: "Capacity = total storage (kWh)। DoD = उसमें से safely use करने योग्य %।" },
  ],

  quiz: [
    {
      question: "Standard on-grid solar system में battery होती है क्या?",
      options: ["हाँ, हमेशा होती है", "नहीं, नहीं होती", "सिर्फ़ बड़े systems में होती है", "Customer की मर्ज़ी पर depend करता है हमेशा"],
      answer: 1,
      explanation: "On-grid system grid के साथ sync होता है और उसमें battery नहीं होती — power cut में सिस्टम बंद हो जाता है।",
    },
    {
      question: "Hybrid system किसका combination है?",
      options: ["सिर्फ़ Battery", "सिर्फ़ Grid", "Grid + Battery दोनों", "सिर्फ़ Panel"],
      answer: 2,
      explanation: "Hybrid system grid connection और battery storage दोनों साथ रखता है।",
    },
    {
      question: "Lithium battery का typical DoD range क्या है?",
      options: ["10-20%", "30-40%", "80-100%", "0%"],
      answer: 2,
      explanation: "Lithium battery में 80-100% DoD safely usable होता है, जो Lead-acid से काफ़ी ज़्यादा है।",
    },
    {
      question: "Lead-acid battery में safe DoD कितना रहता है?",
      options: ["लगभग 50%", "लगभग 100%", "लगभग 10%", "लगभग 90%"],
      answer: 0,
      explanation: "Lead-acid battery में सिर्फ़ ~50% DoD safe होता है, उससे ज़्यादा discharge करने से battery life घटती है।",
    },
    {
      question: "Cycle Life किसे measure करता है?",
      options: [
        "Battery का वज़न",
        "Battery कितनी बार full charge-discharge कर सकती है इससे पहले degrade हो",
        "Battery कितनी बिजली एक साथ दे सकती है",
        "Battery का रंग",
      ],
      answer: 1,
      explanation: "Cycle life battery की durability measure करता है — कितनी बार charge-discharge हो सकती है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "On-grid, Off-grid, और Hybrid में battery का role अपने शब्दों में बताओ।",
      hint: "पानी की टंकी analogy याद करो।",
    },
    {
      type: "roleplay",
      question: "एक customer जो पूछता है 'power cut में AC चलेगा क्या' — उसे कैसे honest जवाब दोगे?",
      hint: "On-grid में backup नहीं, hybrid option mention करो।",
    },
    {
      type: "verbal",
      question: "Lithium और Lead-acid battery के बीच DoD का फ़र्क़ एक line में बताओ।",
      hint: "80-100% vs ~50%।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms (Capacity, Cycle Life, DoD, Lithium, Lead-acid, Off-grid, Hybrid) को flashcard बनाओ और 3 बार पढ़ो।",
    "**कल:** Sunil Thakur example का right version 2 बार ज़ोर से पढ़ो, फिर record करके सुनो।",
    "**3 दिन बाद:** लेसन 33, 34, 35 के flashcards साथ revise करो — Inverter + Battery का पूरा picture जोड़ो।",
    "**7 दिन बाद:** किसी colleague को explain करो: 'On-grid में battery क्यों नहीं होती?' — उनका feedback लो।",
  ],

  roleplay: {
    persona: "Meena Joshi, Lucknow — homeowner, बार-बार power cut area में रहती हैं, backup चाहती हैं लेकिन budget tight है।",
    setup:
      "Meena कहती हैं: 'हमारे एरिया में रोज़ 2-3 घंटे की power cut होती है। मुझे fridge और fan ज़रूर चाहिए चलते रहें, बाकी चल जाएगा बिना बिजली। बजट भी ज़्यादा नहीं है।'",
    customerOpening:
      "हमारे एरिया में रोज़ 2-3 घंटे की power cut होती है। मुझे fridge और fan ज़रूर चाहिए चलते रहें, बाकी चल जाएगा बिना बिजली। बजट भी ज़्यादा नहीं है।",
    yourTask: [
      "Meena की ज़रूरत (छोटा backup load, tight budget) को समझकर honest recommendation दो।",
      "On-grid vs Hybrid का cost और backup trade-off clearly explain करो।",
      "Lead-acid vs Lithium का basic trade-off mention करो (अगर budget सबसे बड़ा concern है)।",
      "Exact sizing/battery capacity को टीम पर छोड़ो, overpromise मत करो।",
      "Overselling से बचो — उनकी actual ज़रूरत (छोटा backup) के हिसाब से ही recommend करो।",
    ],
    evaluation: [
      "क्या budget constraint को respect किया या unnecessary upsell किया?",
      "क्या On-grid vs Hybrid trade-off clearly explain किया?",
      "क्या exact sizing/cost को honestly team पर छोड़ा?",
    ],
  },

  summary: [
    "Battery solar system में सिर्फ़ Off-grid और Hybrid systems में होती है — standard On-grid में नहीं।",
    "Hybrid system grid और battery दोनों का फ़ायदा देता है — दिन में store करो, रात/outage में इस्तेमाल करो।",
    "Lithium battery ज़्यादा cost लेकिन ज़्यादा cycle life और DoD (80-100%) देती है।",
    "Lead-acid battery कम cost लेकिन कम cycle life और सिर्फ़ ~50% safe DoD देती है।",
    "Backup की ज़रूरत, budget, और load requirement पूछकर ही सही recommendation बनती है — guess नहीं, honest consultation से।",
  ],

  nextPreview:
    "लेसन 36 — 'नेट मीटरिंग — बेसिक्स': अब हम सीखेंगे कि on-grid system में extra बिजली grid में कैसे जाती है, net metering कैसे काम करती है, bidirectional meter क्या है, और customer को bill credit कैसे मिलता है। आगे बढ़ने से पहले: लेसन 35 का quiz 80%+ से पास करो और Meena Joshi roleplay एक बार practice करो।",
};

export default lesson;
