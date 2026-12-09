import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 37,
  title: "On-grid इन्वर्टर",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "On-grid (Grid-tie) इन्वर्टर कैसे काम करता है — step-by-step समझाना।",
    "Anti-islanding क्यों ज़रूरी है और power cut में सिस्टम क्यों बंद होता है — honestly बताना।",
    "Single-phase vs Three-phase On-grid इन्वर्टर का फ़र्क़ और कब कौन सा लगता है — जानना।",
    "On-grid सिस्टम के फ़ायदे-नुकसान balanced तरीके से explain करना।",
    "कौन सा customer On-grid के लिए perfect fit है — 4-5 सवाल पूछकर पहचानना।",
  ],

  whyMatters: [
    "भारत में ज़्यादातर residential solar installations (ख़ासकर PM Surya Ghar जैसी subsidy वाली) On-grid ही होती हैं — यह आपका सबसे ज़्यादा बिकने वाला सिस्टम होगा।",
    "सबसे बड़ी customer complaint यही आती है: 'सोलर लगवाया, फिर भी power cut में कुछ नहीं चला!' — यह इसलिए होता है क्योंकि sale के वक्त किसी ने ये बात साफ़ नहीं बताई।",
    "अगर आप On-grid को अच्छे से समझ लो, तो आप सही customer को सही सिस्टम बेचोगे और बाद की complaints ख़त्म होंगी।",
  ],

  simple: [
    "On-grid इन्वर्टर को सोचो एक **हाईवे पर merge होने वाली गाड़ी** की तरह।",
    "हाईवे (grid) पर गाड़ियाँ एक fixed speed (50Hz) पर चल रही हैं।",
    "आपकी गाड़ी (सोलर बिजली) को हाईवे में घुसने के लिए बिल्कुल उसी speed और lane में आना पड़ता है — इसे 'sync' कहते हैं।",
    "On-grid इन्वर्टर यही करता है: सोलर की बिजली को grid की speed से मिलाकर उसमें जोड़ देता है।",
    "अगर हाईवे ही बंद हो जाए (power cut), तो आपकी गाड़ी भी रुक जाती है — क्योंकि उसे merge करने के लिए हाईवे चाहिए। यही anti-islanding है।",
  ],

  professional: [
    {
      point: "Grid-tie Working",
      detail:
        "On-grid इन्वर्टर लगातार grid का voltage, frequency (50Hz) और phase measure करता है, और सोलर की DC को उसी waveform में AC बनाकर भेजता है। घर पहले सोलर की बिजली इस्तेमाल करता है; कम पड़े तो grid से लेता है; ज़्यादा हो तो grid में export होती है (net meter से record)।",
    },
    {
      point: "Anti-islanding Protection",
      detail:
        "Grid जाने पर इन्वर्टर कुछ ही पलों में output बंद कर देता है। कारण: power cut के दौरान बिजली विभाग का lineman लाइन ठीक कर रहा हो सकता है — अगर आपका इन्वर्टर लाइन में बिजली भेजता रहे तो उसकी जान को ख़तरा है। यह एक safety requirement है, defect नहीं।",
    },
    {
      point: "Single-phase vs Three-phase",
      detail:
        "Single-phase इन्वर्टर: छोटे घर जिनका बिजली कनेक्शन single-phase है, आमतौर पर छोटे system sizes के लिए। Three-phase इन्वर्टर: जिनका कनेक्शन three-phase है (बड़े घर, दुकानें, commercial) — load तीनों phases में बराबर बँटता है। सही choice customer के मौजूदा बिजली कनेक्शन और DISCOM के rules पर depend करती है — size limits टीम से confirm करो।",
    },
    {
      point: "फ़ायदे",
      detail:
        "सबसे कम cost (battery नहीं), सबसे कम maintenance, net metering से bill में सबसे ज़्यादा बचत, आमतौर पर subsidy schemes के लिए eligible, सबसे simple installation।",
    },
    {
      point: "नुकसान / Limitations",
      detail:
        "Power cut में कोई backup नहीं (सोलर धूप होने पर भी नहीं चलेगा), grid की quality पर निर्भर (बहुत ज़्यादा voltage fluctuation वाले areas में इन्वर्टर बार-बार trip हो सकता है), net metering approval की ज़रूरत।",
    },
    {
      point: "Ideal Customer Profile",
      detail:
        "शहरी/semi-urban area जहाँ power cuts कम हों, मुख्य goal bill कम करना हो (backup नहीं), बजट-conscious customer, दिन में अच्छा load या net metering available हो।",
    },
  ],

  visualAnalogy: {
    text: [
      "On-grid इन्वर्टर = हाईवे पर merge होने वाली गाड़ी — grid की speed से sync होकर ही जुड़ सकती है।",
      "Grid बंद = हाईवे बंद = गाड़ी भी रुकी (anti-islanding)।",
      "घर पहले सोलर इस्तेमाल करता है, कमी grid से, extra grid में।",
    ],
    diagram: `
                         ☀ धूप
                           │
                    ┌──────▼──────┐
                    │   PANELS    │  (DC)
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  ON-GRID    │  ← grid का voltage/frequency
                    │  INVERTER   │    लगातार check करता है
                    └──────┬──────┘
                           │ AC (grid से synced)
                    ┌──────▼──────┐
                    │  घर का     │
                    │  DB / Load  │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ NET METER   │  import ⇄ export
                    └──────┬──────┘
                           │
                       ═══GRID═══

   Grid गया ✗  →  इन्वर्टर तुरंत OFF  →  घर में सोलर से भी बिजली नहीं
    `,
  },

  solarExample: [
    "दोपहर 12 बजे: 3kW सिस्टम 2.5kW बना रहा है, घर 1kW इस्तेमाल कर रहा है → 1.5kW grid में export।",
    "शाम 7 बजे: सोलर generation zero, घर 1.5kW इस्तेमाल कर रहा है → पूरा 1.5kW grid से import।",
    "दोपहर 2 बजे power cut: धूप तेज़ है लेकिन इन्वर्टर anti-islanding की वजह से बंद → घर में बिजली नहीं, जब तक grid वापस न आए।",
  ],

  realLifeExample: [
    "जैसे metro में चढ़ने के लिए platform और metro दोनों का होना ज़रूरी है — metro (grid) नहीं आई, तो platform (इन्वर्टर) पर खड़े रहने से कहीं नहीं पहुँचोगे।",
    "जैसे UPI payment के लिए internet चाहिए — पैसा account में है (सोलर धूप है), लेकिन network (grid) नहीं तो transaction नहीं होगा।",
  ],

  salesExample: {
    context:
      "Customer Harish Gupta (Jaipur) ने 5kW On-grid का quotation माँगा है। उनके area में हफ़्ते में 2-3 बार 1-2 घंटे का power cut होता है।",
    wrong: [
      { speaker: "कस्टमर", text: "On-grid और बाकी में क्या फ़र्क़ है? सबसे सस्ता कौन सा है?" },
      { speaker: "सेल्सपर्सन", text: "On-grid सबसे सस्ता है sir, वही लगवा लो, बढ़िया चलता है।" },
      { speaker: "कस्टमर", text: "ठीक है, power cut में भी चलेगा ना?" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, धूप में तो चलेगा ही।" },
    ],
    wrongDebrief:
      "'धूप में तो चलेगा ही' — यह तकनीकी रूप से ग़लत है। On-grid power cut में धूप होने पर भी बंद होता है। यह आधा सच installation के बाद पहले power cut में ही trust तोड़ देगा और complaint/refund की माँग आएगी।",
    right: [
      { speaker: "कस्टमर", text: "On-grid और बाकी में क्या फ़र्क़ है? सबसे सस्ता कौन सा है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, On-grid सबसे किफ़ायती है और bill में सबसे ज़्यादा बचत देता है। लेकिन एक ज़रूरी बात पहले बता दूँ — power cut होने पर यह सिस्टम बंद हो जाता है, धूप होने पर भी, क्योंकि ये बिजली विभाग के lineman की safety के लिए ज़रूरी नियम है। आपके area में power cut कितनी बार होता है?",
      },
      { speaker: "कस्टमर", text: "हफ़्ते में 2-3 बार, घंटा-दो घंटा।" },
      {
        speaker: "सेल्सपर्सन",
        text: "समझ गया। तो दो रास्ते हैं: अगर आपके पास पहले से घर का inverter-battery है जो power cut संभाल लेता है, तो On-grid आपके लिए सबसे बढ़िया value है। अगर सोलर से ही backup चाहिए, तो Hybrid देखना होगा — वो महंगा है। आप बताइए आपकी priority क्या है — bill बचाना या backup? उसके हिसाब से टीम exact quotation बनाएगी।",
      },
    ],
    rightDebrief:
      "Limitation पहले ही honestly बताई, customer की situation (power cut frequency, existing inverter) के बारे में पूछा, और decision customer की priority पर छोड़ा — यह consultant approach है, order-taker नहीं।",
  },

  mistakes: [
    {
      mistake: "'धूप में तो चलेगा' कहना — On-grid power cut में धूप में भी बंद होता है",
      fix: "हर On-grid sale में साफ़ बोलो: 'power cut में सिस्टम बंद रहेगा' — यह बात quotation के साथ भी लिखकर दो।",
    },
    {
      mistake: "Anti-islanding को defect या कमज़ोरी की तरह पेश करना",
      fix: "इसे safety feature की तरह समझाओ — lineman की जान बचाने वाला नियम।",
    },
    {
      mistake: "Customer का बिजली कनेक्शन (single/three-phase) पूछे बिना इन्वर्टर type बता देना",
      fix: "हमेशा पूछो या बिल से check करो कि कनेक्शन single-phase है या three-phase, फिर टीम से confirm करो।",
    },
    {
      mistake: "बहुत ज़्यादा power-cut वाले area में भी बिना बताए On-grid push करना",
      fix: "Power cut frequency पूछो; ज़्यादा हो तो Hybrid का option honestly सामने रखो, decision customer का।",
    },
  ],

  bestPractices: [
    "On-grid pitch की शुरुआत में ही 'power cut में बंद' वाली बात बोल दो — बाद में नहीं।",
    "पूछो: 'घर में पहले से inverter-battery है?' — अगर हाँ, तो On-grid + मौजूदा backup एक smart combo है।",
    "बिल से connection type (single/three-phase) और sanctioned load देखो, टीम से sizing confirm करो।",
    "फ़ायदे (कम cost, ज़्यादा बचत, subsidy eligibility) और limitation (no backup) एक साथ बताओ — balanced picture।",
    "Subsidy eligibility और DISCOM size limits के exact rules हमेशा टीम से confirm करो।",
  ],

  takeaways: [
    "On-grid इन्वर्टर सोलर बिजली को grid से sync करके घर और grid दोनों को देता है।",
    "Anti-islanding = power cut में सिस्टम बंद, धूप होने पर भी — यह safety rule है।",
    "Single-phase vs Three-phase का चुनाव customer के बिजली कनेक्शन पर depend करता है।",
    "सबसे कम cost, सबसे ज़्यादा bill बचत — लेकिन कोई backup नहीं।",
    "Ideal: कम power cut वाला area, goal = bill बचाना, budget-conscious customer।",
  ],

  memoryTricks: [
    {
      trick: "On-grid = हाईवे Merge",
      meaning: "Grid की speed से sync होकर ही बिजली जोड़ता है; हाईवे बंद तो गाड़ी बंद।",
    },
    {
      trick: "Grid गया, सोलर गया",
      meaning: "Power cut = On-grid OFF, धूप हो या न हो।",
    },
    {
      trick: "Lineman की जान, Anti-islanding की शान",
      meaning: "Anti-islanding safety feature है, defect नहीं।",
    },
  ],

  glossary: [
    { term: "On-grid / Grid-tie Inverter", meaning: "वो इन्वर्टर जो grid से sync होकर काम करता है, battery के बिना।" },
    { term: "Sync (Synchronization)", meaning: "सोलर AC को grid के voltage, frequency और phase से मिलाना।" },
    { term: "Anti-islanding", meaning: "Grid जाने पर इन्वर्टर का अपने-आप बंद होना — lineman safety के लिए।" },
    { term: "Single-phase", meaning: "छोटे घरों का आम बिजली कनेक्शन — 2 तार (phase + neutral)।" },
    { term: "Three-phase", meaning: "बड़े घर/commercial कनेक्शन — 3 phase तार, load बराबर बँटता है।" },
    { term: "Sanctioned Load", meaning: "DISCOM द्वारा approve किया गया अधिकतम load, बिजली बिल पर लिखा होता है।" },
  ],

  flashcards: [
    { front: "On-grid इन्वर्टर power cut में क्या करता है?", back: "Anti-islanding की वजह से तुरंत बंद हो जाता है, धूप होने पर भी।" },
    { front: "Anti-islanding क्यों ज़रूरी है?", back: "Power cut में लाइन पर काम कर रहे lineman को करंट से बचाने के लिए।" },
    { front: "On-grid का सबसे बड़ा फ़ायदा?", back: "सबसे कम cost, सबसे ज़्यादा bill बचत (net metering के साथ)।" },
    { front: "Single vs Three-phase इन्वर्टर कैसे तय होता है?", back: "Customer के मौजूदा बिजली कनेक्शन और DISCOM rules से।" },
    { front: "On-grid का ideal customer?", back: "कम power cut वाला area, goal = bill बचाना, budget-conscious।" },
  ],

  quiz: [
    {
      question: "दोपहर में तेज़ धूप है और power cut हो गया। On-grid सिस्टम क्या करेगा?",
      options: [
        "पूरी तरह चलता रहेगा",
        "Anti-islanding की वजह से बंद हो जाएगा",
        "सिर्फ़ पंखे चलाएगा",
        "Battery से चलेगा",
      ],
      answer: 1,
      explanation: "On-grid इन्वर्टर grid के बिना काम नहीं करता — anti-islanding safety के लिए यह तुरंत बंद होता है।",
    },
    {
      question: "Anti-islanding का मुख्य उद्देश्य क्या है?",
      options: [
        "इन्वर्टर की efficiency बढ़ाना",
        "बिजली बिल कम करना",
        "Power cut में lineman की safety",
        "Panel को साफ़ रखना",
      ],
      answer: 2,
      explanation: "Power cut के दौरान लाइन पर काम कर रहे lineman को करंट से बचाने के लिए anti-islanding ज़रूरी है।",
    },
    {
      question: "Single-phase या Three-phase इन्वर्टर का चुनाव किस पर depend करता है?",
      options: ["Panel के रंग पर", "Customer के बिजली कनेक्शन पर", "Salesperson की पसंद पर", "मौसम पर"],
      answer: 1,
      explanation: "Customer का मौजूदा कनेक्शन (और DISCOM rules) तय करता है कि कौन सा इन्वर्टर लगेगा।",
    },
    {
      question: "किस customer के लिए On-grid सबसे अच्छा fit है?",
      options: [
        "रोज़ 6 घंटे power cut वाला गाँव, backup चाहिए",
        "शहर में कम power cut, goal = bill कम करना",
        "जहाँ grid connection ही नहीं है",
        "जिसे 24 घंटे backup चाहिए",
      ],
      answer: 1,
      explanation: "On-grid bill बचत के लिए best है, backup नहीं देता — कम power cut वाले area में ideal।",
    },
    {
      question: "Customer पूछे 'power cut में चलेगा?' — On-grid के लिए सही जवाब?",
      options: [
        "'हाँ, धूप में तो चलेगा'",
        "'नहीं, power cut में बंद रहेगा; backup के लिए Hybrid या मौजूदा inverter-battery देखना होगा'",
        "'टीम बताएगी' कहकर बात बदल देना",
        "'हाँ, हमेशा चलेगा'",
      ],
      answer: 1,
      explanation: "Honest जवाब + alternative (Hybrid या existing backup) = trust और सही decision।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "On-grid इन्वर्टर को हाईवे analogy से 30 seconds में समझाओ।",
      hint: "Merge = sync, हाईवे बंद = power cut।",
    },
    {
      type: "roleplay",
      question: "Customer कहता है 'अरे ये तो बेकार है, power cut में भी नहीं चलता!' — anti-islanding को positive तरीके से कैसे समझाओगे?",
      hint: "Lineman safety + मौजूदा inverter-battery combo।",
    },
    {
      type: "verbal",
      question: "किन 3 सवालों से पता करोगे कि customer On-grid के लिए सही fit है?",
      hint: "Power cut frequency, existing backup, priority (bill vs backup)।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ; 'Grid गया, सोलर गया' 5 बार ज़ोर से बोलो।",
    "**कल:** Harish Gupta example का right version 2 बार पढ़ो, फिर अपने शब्दों में record करो।",
    "**3 दिन बाद:** लेसन 33 (इन्वर्टर बेसिक्स), 35 (बैटरी), 36 (नेट मीटरिंग) और 37 के flashcards साथ revise करो।",
    "**7 दिन बाद:** अपने घर/किसी दोस्त का बिजली बिल देखो — connection type (single/three-phase) और sanctioned load ढूँढो।",
  ],

  roleplay: {
    persona: "Ramesh Yadav, Kanpur — retired teacher, पहले से घर में 1 inverter-battery है, bill ₹3,500/महीना आता है।",
    setup:
      "Ramesh जी कहते हैं: 'मेरे पड़ोसी ने सोलर लगवाया और कह रहे थे power cut में बंद हो जाता है। तो फिर सोलर का फ़ायदा क्या? मेरे पास तो पहले से inverter है।'",
    customerOpening:
      "मेरे पड़ोसी ने सोलर लगवाया और कह रहे थे power cut में बंद हो जाता है। तो फिर सोलर का फ़ायदा क्या? मेरे पास तो पहले से inverter है।",
    yourTask: [
      "पड़ोसी की बात को confirm करो — हाँ, On-grid power cut में बंद होता है (honest)।",
      "Anti-islanding का कारण (lineman safety) सरल भाषा में समझाओ।",
      "बताओ कि On-grid का असली फ़ायदा bill बचत है, backup नहीं — और उनका मौजूदा inverter backup का काम कर रहा है।",
      "बचत का exact estimate उनके बिल के आधार पर टीम से बनवाने का offer दो।",
      "Pressure मत डालो — जानकारी दो, decision उनका।",
    ],
    evaluation: [
      "क्या पड़ोसी की बात को deny करने की बजाय honestly confirm किया?",
      "क्या On-grid + मौजूदा inverter का combo clearly समझाया?",
      "क्या बचत के exact numbers guess करने से बचा?",
    ],
  },

  summary: [
    "On-grid इन्वर्टर सोलर बिजली को grid के साथ sync करके घर चलाता है और extra grid में भेजता है।",
    "Power cut में anti-islanding की वजह से यह बंद होता है — धूप होने पर भी। यह lineman safety के लिए ज़रूरी है।",
    "Single/three-phase का चुनाव customer के बिजली कनेक्शन पर depend करता है।",
    "सबसे कम cost और सबसे ज़्यादा bill बचत — लेकिन backup नहीं।",
    "हर On-grid sale में 'power cut में बंद' वाली बात पहले बताओ — यही सबसे बड़ी future complaint को रोकती है।",
  ],

  nextPreview:
    "लेसन 38 — 'Off-grid इन्वर्टर': अब उल्टा सिस्टम — जहाँ grid ही नहीं है या भरोसे लायक नहीं है। Off-grid कैसे battery के साथ काम करता है, charge controller (PWM vs MPPT) का role, load planning क्यों ज़रूरी है, और किस customer के लिए Off-grid सही है। आगे बढ़ने से पहले: लेसन 37 का quiz 80%+ से पास करो और Ramesh Yadav roleplay एक बार practice करो।",
};

export default lesson;
