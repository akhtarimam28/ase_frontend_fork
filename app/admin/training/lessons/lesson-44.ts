import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 44,
  title: "SPD (सर्ज प्रोटेक्शन)",
  phase: "3",
  duration: "40 मिनट",

  objectives: [
    "Surge क्या है और यह कहाँ से आता है (lightning, grid switching) — समझाना।",
    "SPD (Surge Protection Device) कैसे काम करता है — सरल analogy से बताना।",
    "DC SPD vs AC SPD — solar system में कहाँ-कहाँ लगते हैं, जानना।",
    "Type 1 / Type 2 SPD का बुनियादी परिचय।",
    "SPD और earthing का रिश्ता, और customer को SPD की value honestly समझाना।",
  ],

  whyMatters: [
    "इन्वर्टर solar system का सबसे महँगा electronic हिस्सा है — और सबसे sensitive भी।",
    "एक बड़ा surge (आसपास बिजली गिरना या grid में झटका) इन्वर्टर को एक पल में ख़राब कर सकता है।",
    "कई warranty claims में surge damage cover होगा या नहीं, यह brand की terms पर depend करता है — इसलिए protection पहले से होना समझदारी है।",
    "SPD एक छोटा, सस्ता device है जो बहुत बड़े नुकसान से बचा सकता है — यह बात customer को समझाना आसान है अगर आप ख़ुद समझते हो।",
  ],

  simple: [
    "SPD को सोचो **pressure cooker की सीटी (safety valve)** की तरह।",
    "Normal में सीटी बंद रहती है, खाना पकता रहता है।",
    "जब अंदर अचानक बहुत ज़्यादा pressure बने, सीटी खुलकर extra भाप बाहर निकाल देती है — cooker फटता नहीं।",
    "SPD भी normal voltage में कुछ नहीं करता। जैसे ही अचानक बहुत ऊँचा voltage spike (surge) आए, वो उस extra energy को earthing के रास्ते ज़मीन में भेज देता है — इन्वर्टर बच जाता है।",
    "इसीलिए SPD बिना अच्छी earthing के ठीक से काम नहीं कर सकता — भाप निकालने का रास्ता ही न हो तो सीटी क्या करेगी?",
  ],

  professional: [
    {
      point: "Surge क्या है",
      detail:
        "बहुत कम समय (microseconds) के लिए आने वाला voltage का अचानक बहुत ऊँचा spike। Sources: आसपास lightning strike (सीधा या induced), grid में बड़ी switching, बड़े motors/transformers का on-off। Solar में लंबी DC cables छत पर खुली होती हैं — इसलिए induced surge का risk रहता है।",
    },
    {
      point: "SPD कैसे काम करता है",
      detail:
        "SPD normal voltage पर high resistance रखता है (कुछ नहीं करता)। Surge आने पर तुरंत low resistance बनकर extra energy को earth की ओर divert करता है और voltage को सुरक्षित level पर 'clamp' करता है। कई SPDs में status indicator होता है (जैसे हरा/लाल window) जो बताता है कि वो काम कर रहा है या बदलना है।",
    },
    {
      point: "DC SPD vs AC SPD",
      detail:
        "DC SPD: DCDB में, panels और इन्वर्टर के बीच — DC side के surge से बचाव; solar DC voltage के लिए rated होना चाहिए। AC SPD: ACDB में, इन्वर्टर और grid/घर के बीच — grid side के surge से बचाव। दोनों अलग devices हैं; AC SPD को DC side पर नहीं लगाया जा सकता।",
    },
    {
      point: "Type 1 / Type 2 (बुनियादी परिचय)",
      detail:
        "Type 1: बहुत बड़ी surge energy (जैसे सीधे lightning से जुड़े risk) संभालने के लिए — आमतौर पर जहाँ LA लगा हो या high risk हो। Type 2: आमतौर पर इस्तेमाल होने वाला, induced/switching surges के लिए — residential solar DCDB/ACDB में common। कौन सा type लगेगा, यह risk assessment और design पर engineer तय करता है।",
    },
    {
      point: "SPD और Earthing का रिश्ता",
      detail:
        "SPD surge को earth में भेजता है — अगर earthing ख़राब है (high resistance), तो SPD ठीक से protect नहीं कर पाएगा। इसलिए SPD और earthing साथ में ही असरदार हैं (लेसन 43 से जोड़ो)।",
    },
    {
      point: "SPD की उम्र",
      detail:
        "हर surge के साथ SPD थोड़ा 'घिसता' है; बड़े surge के बाद उसे बदलना पड़ सकता है। Status indicator check करना maintenance का हिस्सा है। SPD का बदलना इन्वर्टर बदलने के मुक़ाबले बहुत सस्ता है।",
    },
  ],

  visualAnalogy: {
    text: [
      "SPD = pressure cooker की सीटी — normal में बंद, extra pressure में खुलकर बचाए।",
      "Surge energy → SPD → earth → ज़मीन; इन्वर्टर सुरक्षित।",
      "Earthing नहीं तो सीटी के बाहर निकलने का रास्ता नहीं।",
    ],
    diagram: `
   ☀ PANELS
      │ DC
   ┌──▼──────────────┐
   │ DCDB            │
   │  [Fuse][Switch] │
   │  [DC SPD]───────┼──► EARTH
   └──┬──────────────┘
      │
   ┌──▼──────┐
   │INVERTER │  ← बचाना है (सबसे महँगा)
   └──┬──────┘
      │ AC
   ┌──▼──────────────┐
   │ ACDB            │
   │  [MCB][RCCB]    │
   │  [AC SPD]───────┼──► EARTH
   └──┬──────────────┘
      │
    GRID / घर

   VOLTAGE:
   Normal  ───────────────────────────
   Surge   ─────────/\───────────────   (बिना SPD → इन्वर्टर पर)
   With SPD ────────‾‾───────────────   (clamp, extra → earth)
    `,
  },

  solarExample: [
    "बरसात की रात 1 km दूर बिजली गिरी — छत की लंबी DC cables में induced surge आया; DC SPD ने उसे earth में भेजा, इन्वर्टर सुरक्षित। सुबह SPD indicator check किया — ठीक।",
    "Grid में बड़ी switching से AC side पर spike — AC SPD ने clamp किया।",
    "एक बड़े surge के बाद SPD का indicator लाल — technician ने SPD बदला (छोटा खर्च), इन्वर्टर बच गया (बड़ा खर्च बचा)।",
  ],

  realLifeExample: [
    "घर में TV/fridge के लिए लगाया जाने वाला 'spike guard / stabilizer' — छोटा device, महँगे appliance की रक्षा।",
    "Car का airbag — ज़्यादातर दिनों में कोई काम नहीं, लेकिन accident के एक पल में सबसे ज़रूरी।",
  ],

  salesExample: {
    context:
      "Customer Dinesh Rawat (Dehradun, पहाड़ी इलाक़ा, बरसात में बिजली गिरना आम) quotation में SPD देखकर पूछते हैं: 'ये SPD क्या है? ज़रूरी है क्या? इन्वर्टर की warranty तो है ही।'",
    wrong: [
      { speaker: "कस्टमर", text: "SPD ज़रूरी है क्या? इन्वर्टर की warranty तो है ही।" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, warranty में सब cover है, SPD बस extra है, चाहो तो हटा दो।" },
    ],
    wrongDebrief:
      "'Warranty में सब cover है' — यह बिना check किए दिया गया claim है; surge/lightning damage warranty terms में cover होगा या नहीं, यह brand पर depend करता है। और protection device को 'extra' बताकर हटाने की पेशकश ग़लत है, ख़ासकर lightning-prone area में।",
    right: [
      { speaker: "कस्टमर", text: "SPD ज़रूरी है क्या? इन्वर्टर की warranty तो है ही।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, SPD pressure cooker की सीटी जैसा है — normal में कुछ नहीं करता, लेकिन आसपास बिजली गिरे या grid में झटका आए तो वो extra voltage को ज़मीन में भेज देता है, इन्वर्टर तक नहीं पहुँचने देता। आपके इलाक़े में बरसात में बिजली गिरना आम है, तो यह और ज़रूरी हो जाता है।",
      },
      { speaker: "कस्टमर", text: "पर warranty में तो cover होगा ना?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, surge या lightning damage warranty में cover है या नहीं, यह हर brand की terms में अलग होता है — मैं आपको exact warranty terms भेज दूँगा। लेकिन warranty claim होने पर भी सिस्टम कुछ दिन बंद रहता है। SPD एक छोटा खर्च है जो वो नौबत आने से ही रोकता है।",
      },
    ],
    rightDebrief:
      "सरल analogy, customer की location (lightning-prone) से जोड़ा, warranty पर बिना check किए claim नहीं किया, और downtime की practical बात से value समझाई।",
  },

  mistakes: [
    {
      mistake: "'Warranty में surge damage cover है' बिना check किए बोल देना",
      fix: "Warranty terms brand-specific हैं — exact terms quotation/datasheet से भेजो।",
    },
    {
      mistake: "SPD को 'optional extra' बताकर हटाने की पेशकश",
      fix: "SPD protection का हिस्सा है — design में शामिल है तो हटाने की हाँ मत करो।",
    },
    {
      mistake: "SPD को earthing का substitute समझना",
      fix: "SPD earthing के बिना ठीक से काम नहीं करता — दोनों साथ ज़रूरी।",
    },
    {
      mistake: "SPD type (1/2) या rating खुद तय करके बता देना",
      fix: "Risk assessment और design पर engineer तय करता है।",
    },
  ],

  bestPractices: [
    "SPD को pressure cooker की सीटी या spike guard से समझाओ।",
    "Lightning-prone या grid-unstable areas में SPD की value proactively बताओ।",
    "Quotation में DC SPD और AC SPD दोनों साफ़ लिखवाओ।",
    "Customer को SPD indicator check करना सिखाओ (maintenance tip)।",
    "Warranty terms हमेशा document के साथ share करो, मुँह-ज़बानी claim नहीं।",
  ],

  takeaways: [
    "Surge = पल भर का बहुत ऊँचा voltage spike — lightning या grid switching से।",
    "SPD surge energy को earth में भेजकर इन्वर्टर जैसे equipment को बचाता है।",
    "DC SPD (DCDB में) और AC SPD (ACDB में) — दोनों अलग, दोनों ज़रूरी।",
    "Type 1 बड़ी energy के लिए, Type 2 common induced/switching surges के लिए — choice engineer की।",
    "SPD + अच्छी earthing = असली protection; बड़े surge के बाद SPD बदलना पड़ सकता है।",
  ],

  memoryTricks: [
    {
      trick: "SPD = Cooker की सीटी",
      meaning: "Normal में बंद, extra pressure (surge) में खुलकर बचाए।",
    },
    {
      trick: "DC का SPD DCDB में, AC का SPD ACDB में",
      meaning: "दोनों sides की अलग protection।",
    },
    {
      trick: "SPD बिना Earth = सीटी बिना छेद",
      meaning: "Earthing के बिना SPD बेकार।",
    },
  ],

  glossary: [
    { term: "Surge", meaning: "बहुत कम समय के लिए आने वाला अचानक ऊँचा voltage spike।" },
    { term: "SPD", meaning: "Surge Protection Device — surge energy को earth में divert करने वाला device।" },
    { term: "Clamping", meaning: "Voltage को एक सुरक्षित सीमा पर रोक देना।" },
    { term: "DC SPD", meaning: "DCDB में लगने वाला, solar DC voltage के लिए rated SPD।" },
    { term: "AC SPD", meaning: "ACDB में लगने वाला, AC side के surge से बचाने वाला SPD।" },
    { term: "Type 1 / Type 2 SPD", meaning: "Surge energy संभालने की क्षमता के हिसाब से SPD की categories।" },
    { term: "Induced Surge", meaning: "पास में बिजली गिरने से cables में पैदा होने वाला surge, सीधे strike के बिना।" },
  ],

  flashcards: [
    { front: "Surge के 2 मुख्य sources?", back: "Lightning (सीधा/induced) और grid switching।" },
    { front: "SPD क्या करता है?", back: "Surge की extra energy को earth में भेजकर voltage clamp करता है।" },
    { front: "DC SPD कहाँ लगता है?", back: "DCDB में, panels और इन्वर्टर के बीच।" },
    { front: "AC SPD कहाँ लगता है?", back: "ACDB में, इन्वर्टर और grid/घर के बीच।" },
    { front: "SPD बिना earthing?", back: "ठीक से काम नहीं करेगा — surge को जाने का रास्ता ही नहीं।" },
  ],

  quiz: [
    {
      question: "Surge किसे कहते हैं?",
      options: [
        "लंबे समय तक कम voltage",
        "पल भर का बहुत ऊँचा voltage spike",
        "Normal 230V supply",
        "Panel की efficiency",
      ],
      answer: 1,
      explanation: "Surge microseconds के लिए आने वाला अचानक ऊँचा voltage spike है।",
    },
    {
      question: "SPD normal voltage पर क्या करता है?",
      options: ["Current बढ़ाता है", "कुछ नहीं — high resistance रखता है", "Panel बंद करता है", "Battery charge करता है"],
      answer: 1,
      explanation: "SPD सिर्फ़ surge आने पर activate होता है; normal में कुछ नहीं करता।",
    },
    {
      question: "DC SPD solar system में कहाँ लगता है?",
      options: ["ACDB में", "DCDB में", "Meter में", "Battery के ऊपर"],
      answer: 1,
      explanation: "DC SPD DCDB में panels और इन्वर्टर के बीच लगता है।",
    },
    {
      question: "SPD ठीक से काम करे इसके लिए क्या ज़रूरी है?",
      options: ["अच्छी earthing", "बड़ा panel", "Net meter", "Lithium battery"],
      answer: 0,
      explanation: "SPD surge को earth में भेजता है — earthing के बिना protection अधूरा।",
    },
    {
      question: "Customer कहे 'warranty है तो SPD क्यों?' — सही जवाब?",
      options: [
        "'Warranty में सब cover है, SPD हटा दो'",
        "SPD की value समझाना, warranty terms brand-specific हैं यह बताना, downtime की बात करना",
        "'SPD न लगाया तो इन्वर्टर फट जाएगा'",
        "जवाब टाल देना",
      ],
      answer: 1,
      explanation: "Honest, बिना डर और बिना unverified warranty claim के value समझाओ।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "SPD को pressure cooker की सीटी से 30 seconds में समझाओ।",
      hint: "Normal बंद, extra pressure पर खुले, भाप बाहर।",
    },
    {
      type: "verbal",
      question: "SPD और earthing का रिश्ता एक line में बताओ।",
      hint: "SPD surge को earth में भेजता है।",
    },
    {
      type: "roleplay",
      question: "Lightning-prone area के customer को SPD की value कैसे बताओगे, डर बेचे बिना?",
      hint: "Location, छोटा खर्च vs बड़ा नुकसान, downtime।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** लेसन 43 (अर्थिंग) और 44 साथ revise करो — earthing + SPD + LA का एक diagram अपने हाथ से बनाओ।",
    "**3 दिन बाद:** अपनी Quotation Comparison Checklist में 'DC SPD, AC SPD' की lines जोड़ो।",
    "**7 दिन बाद:** Dinesh Rawat example का right version roleplay करो।",
  ],

  roleplay: {
    persona: "Sushma Bhatt, Udupi (coastal Karnataka) — मानसून में तेज़ तूफ़ान और बिजली, पिछले साल TV और router surge से जल गए थे।",
    setup:
      "Sushma जी कहती हैं: 'पिछले साल तूफ़ान में हमारा TV और WiFi router जल गया। अब solar लगा रहे हैं — इसमें भी ऐसा होगा क्या? इतना महँगा इन्वर्टर जल गया तो?'",
    customerOpening:
      "पिछले साल तूफ़ान में हमारा TV और WiFi router जल गया। अब solar में भी ऐसा होगा क्या?",
    yourTask: [
      "उनके पिछले नुकसान के अनुभव को empathy से acknowledge करो।",
      "SPD + earthing + (ज़रूरत हो तो) LA की layered protection सरल भाषा में समझाओ।",
      "Honest रहो: protection risk को काफ़ी कम करता है, लेकिन '100% guarantee' नहीं दे सकते।",
      "Warranty terms (surge damage) document के साथ भेजने का offer दो।",
      "SPD indicator check करने की आदत सिखाओ।",
    ],
    evaluation: [
      "क्या customer के डर को समझा, बढ़ाया नहीं?",
      "क्या '100% safe' जैसा overpromise करने से बचा?",
      "क्या warranty पर बिना document के claim नहीं किया?",
    ],
  },

  summary: [
    "Surge पल भर का बहुत ऊँचा voltage spike है — lightning या grid switching से आता है।",
    "SPD surge की extra energy को earth में भेजकर इन्वर्टर जैसे महँगे equipment को बचाता है।",
    "DC SPD (DCDB) और AC SPD (ACDB) दोनों ज़रूरी हैं; type और rating engineer तय करता है।",
    "SPD अच्छी earthing के साथ ही असरदार है; बड़े surge के बाद बदलना पड़ सकता है।",
    "SPD की value calm analogy से समझाओ — warranty पर कभी unverified claim मत करो।",
  ],

  nextPreview:
    "लेसन 45 — 'MC4 कनेक्टर': Panels को आपस में जोड़ने वाला छोटा लेकिन critical हिस्सा — MC4 connector क्या है, IP rating, ग़लत या mismatched connectors (अलग brands मिलाना) के ख़तरे, ढीले connection से hot-spot और आग का risk, और installation quality को customer को कैसे समझाएँ। आगे बढ़ने से पहले: लेसन 44 का quiz 80%+ से पास करो और Sushma Bhatt roleplay एक बार practice करो।",
};

export default lesson;
