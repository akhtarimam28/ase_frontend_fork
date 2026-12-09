import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 46,
  title: "जंक्शन बॉक्स (ACDB / DCDB)",
  phase: "3",
  duration: "40 मिनट",

  objectives: [
    "DCDB और ACDB क्या हैं और system में कहाँ लगते हैं — समझाना।",
    "DCDB के मुख्य components (DC fuse, DC isolator/switch, DC SPD) का काम बताना।",
    "ACDB के मुख्य components (MCB, RCCB/RCD, AC SPD, isolator) का काम बताना।",
    "Enclosure की IP rating और quality क्यों मायने रखती है — जानना।",
    "Customer को DB quality का value point honestly समझाना।",
  ],

  whyMatters: [
    "पिछले तीन लेसन में हमने earthing, SPD और connectors सीखे — DCDB/ACDB वो डिब्बे हैं जहाँ ये सब protection एक जगह इकट्ठा होता है।",
    "Maintenance या emergency में system को सुरक्षित तरीके से बंद करने का switch भी यहीं होता है।",
    "सस्ती quotations में DB अक्सर 'basic box' होता है — कम components, कमज़ोर enclosure। Customer को यह फ़र्क़ समझाना आपकी transparency है।",
  ],

  simple: [
    "DCDB/ACDB को सोचो घर के **main switch board (MCB box)** की तरह — बस solar के लिए।",
    "DCDB = DC Distribution Box: panels और इन्वर्टर के बीच — 'छत की बिजली' का control box।",
    "ACDB = AC Distribution Box: इन्वर्टर और घर/grid के बीच — 'घर जाने वाली बिजली' का control box।",
    "दोनों में तीन तरह के काम: (1) Switch — ज़रूरत पड़े तो बिजली काटना, (2) Protection — ज़्यादा current/fault में अपने-आप काटना, (3) Surge protection — SPD।",
    "जैसे घर में fault पर MCB trip होता है, वैसे ही solar में DB के अंदर के devices system को बचाते हैं।",
  ],

  professional: [
    {
      point: "DCDB — कहाँ और क्यों",
      detail:
        "Panels (strings) और इन्वर्टर के DC input के बीच। काम: strings को protect करना, DC side को isolate करना (maintenance/emergency), और DC surge से बचाव। Exact configuration (strings की संख्या, components) design पर depend करता है।",
    },
    {
      point: "DCDB Components",
      detail:
        "DC Fuse: string में overcurrent/fault होने पर circuit तोड़ता है (ज़रूरत design पर)। DC Isolator / DC Switch: DC को load के साथ सुरक्षित रूप से काटने के लिए — DC rated होना ज़रूरी, क्योंकि DC arc AC से ज़्यादा मुश्किल से बुझता है। DC SPD: surge protection (लेसन 44)।",
    },
    {
      point: "ACDB — कहाँ और क्यों",
      detail:
        "इन्वर्टर के AC output और घर के main board/meter के बीच। काम: AC side का overcurrent और earth-leakage protection, isolation, और AC surge protection।",
    },
    {
      point: "ACDB Components",
      detail:
        "MCB (Miniature Circuit Breaker): overload/short-circuit पर trip। RCCB/RCD: earth leakage (करंट का ज़मीन/इंसान में लीक होना) पकड़कर trip — shock protection में अहम। AC SPD: grid-side surge। Isolator/Main switch: AC side बंद करने के लिए। Exact components और ratings design/DISCOM requirements पर।",
    },
    {
      point: "DC Arc — क्यों DC components अलग",
      detail:
        "AC हर second में कई बार zero से गुज़रता है (50Hz), जिससे arc अपने-आप बुझने में मदद मिलती है। DC लगातार एक direction में बहता है — switch खोलने पर बना arc आसानी से नहीं बुझता। इसलिए DC side पर सिर्फ़ DC-rated fuse/switch/SPD; AC वाले devices DC पर लगाना ख़तरनाक है।",
    },
    {
      point: "Enclosure Quality",
      detail:
        "DB box को धूल, पानी, धूप (UV) और गर्मी से बचाना होता है। Outdoor/छत पर लगे DB के लिए उचित IP rating (लेसन 45 याद करो), UV-resistant material, ठीक gland/cable entry, और ventilation। Box के अंदर साफ़ wiring, labeling, और सही ratings वाले branded components quality का सबूत हैं।",
    },
  ],

  visualAnalogy: {
    text: [
      "DCDB/ACDB = solar के 'MCB box' — switch, protection, surge protection एक जगह।",
      "DCDB = छत वाली (DC) बिजली का control; ACDB = घर जाने वाली (AC) बिजली का control।",
      "DC side पर सिर्फ़ DC-rated devices — DC arc मुश्किल से बुझता है।",
    ],
    diagram: `
   ☀ PANELS (strings)
        │ DC
   ┌────▼──────────────────────────┐
   │ DCDB                          │
   │  [DC FUSE] → [DC ISOLATOR]    │
   │  [DC SPD] ──────────► EARTH   │
   └────┬──────────────────────────┘
        │ DC
   ┌────▼────┐
   │INVERTER │
   └────┬────┘
        │ AC
   ┌────▼──────────────────────────┐
   │ ACDB                          │
   │  [MCB] → [RCCB/RCD]           │
   │  [AC SPD] ──────────► EARTH   │
   │  [ISOLATOR / MAIN SWITCH]     │
   └────┬──────────────────────────┘
        │ AC
   घर का MAIN BOARD / NET METER / GRID

   Quality checklist: IP rating ✓  UV material ✓  साफ़ wiring ✓
                      labeling ✓   rated components ✓
    `,
  },

  solarExample: [
    "Panel cleaning या repair से पहले technician DCDB का DC isolator off करता है — DC side safely isolated।",
    "घर के किसी appliance में earth leakage — ACDB का RCCB trip हुआ, shock का ख़तरा टला।",
    "छत पर धूप में रखा सस्ता plastic DB box 2-3 साल में भुरभुरा, अंदर पानी — components ख़राब। सही IP-rated, UV-resistant enclosure इसका बचाव है।",
  ],

  realLifeExample: [
    "घर का MCB box — fault पर trip होता है, repair के लिए main switch बंद करते हैं। DCDB/ACDB वही काम solar के लिए करते हैं।",
    "Car का fuse box — छोटे fuse, बड़े नुकसान से बचाव।",
  ],

  salesExample: {
    context:
      "Customer Kiran Desai (Ahmedabad) दो quotations compare कर रही हैं: 'आपकी quotation में ACDB-DCDB का खर्च ज़्यादा है। दूसरे में भी तो DB लिखा है।'",
    wrong: [
      { speaker: "कस्टमर", text: "आपकी quotation में ACDB-DCDB का खर्च ज़्यादा है।" },
      { speaker: "सेल्सपर्सन", text: "Madam हमारा DB best है, बाकी सब नक़ली माल लगाते हैं।" },
    ],
    wrongDebrief:
      "बिना जानकारी के competitor पर आरोप, और अपनी value के बारे में कोई specific बात नहीं। Customer को compare करने का कोई आधार नहीं मिला।",
    right: [
      { speaker: "कस्टमर", text: "आपकी quotation में ACDB-DCDB का खर्च ज़्यादा है। दूसरे में भी तो DB लिखा है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, अच्छा सवाल है। 'DB' एक डिब्बे का नाम है — असली फ़र्क़ उसके अंदर होता है। हमारे DCDB में DC fuse, DC isolator और DC SPD है; ACDB में MCB, RCCB और AC SPD है — सब अपनी ratings के साथ quotation में लिखे हैं। और box outdoor के लिए सही IP rating वाला है।",
      },
      { speaker: "कस्टमर", text: "दूसरी quotation में बस 'ACDB/DCDB — 1 set' लिखा है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "तो आप उनसे पूछ लीजिए कि DB के अंदर कौन-कौन से components हैं, किस brand के, और box की IP rating क्या है। अगर उनका setup भी इतना ही है तो price compare करना आसान हो जाएगा। मैं आपको एक छोटी list भेज देता हूँ जो आप पूछ सकती हैं।",
      },
    ],
    rightDebrief:
      "Specific components बताकर अपनी value साफ़ की, competitor पर आरोप नहीं लगाया, और customer को apples-to-apples comparison के लिए सवाल दिए।",
  },

  mistakes: [
    {
      mistake: "'DB तो DB है, सब same' कहना या मान लेना",
      fix: "अंदर के components, ratings और enclosure quality का फ़र्क़ समझाओ।",
    },
    {
      mistake: "DC side पर AC-rated components को चलने लायक बताना",
      fix: "DC arc के कारण DC side पर सिर्फ़ DC-rated devices — यह non-negotiable।",
    },
    {
      mistake: "Component ratings (A, V) खुद तय करके बताना",
      fix: "Ratings design engineer तय करता है; quotation में लिखे values बताओ।",
    },
    {
      mistake: "Competitor के DB को 'नक़ली' बोलना",
      fix: "Customer को compare करने के सवाल दो — आरोप नहीं।",
    },
  ],

  bestPractices: [
    "DB को घर के MCB box से समझाओ — customer तुरंत relate करता है।",
    "Quotation में DCDB और ACDB के components ratings/brand के साथ लिखवाओ।",
    "Customer को DC isolator और ACDB main switch दिखाओ (handover के समय) — emergency में कैसे बंद करें।",
    "Enclosure की IP rating और UV-resistance को quality point की तरह बताओ।",
    "Quotation Comparison Checklist में DB components की line ज़रूर रखो।",
  ],

  takeaways: [
    "DCDB: panels और इन्वर्टर के बीच — DC fuse, DC isolator, DC SPD।",
    "ACDB: इन्वर्टर और घर/grid के बीच — MCB, RCCB/RCD, AC SPD, isolator।",
    "DC arc आसानी से नहीं बुझता — DC side पर सिर्फ़ DC-rated components।",
    "Enclosure की IP rating, UV material, साफ़ wiring और labeling quality दिखाते हैं।",
    "'DB — 1 set' के अंदर क्या है, यही असली comparison है।",
  ],

  memoryTricks: [
    {
      trick: "DB = Solar का MCB Box",
      meaning: "Switch + Protection + Surge — एक जगह।",
    },
    {
      trick: "DC Arc = ज़िद्दी आग",
      meaning: "DC side पर सिर्फ़ DC-rated devices।",
    },
    {
      trick: "डिब्बा नहीं, अंदर देखो",
      meaning: "Components, ratings, brand, IP rating — यही quality।",
    },
  ],

  glossary: [
    { term: "DCDB", meaning: "DC Distribution Box — panels और इन्वर्टर के बीच DC protection/isolation box।" },
    { term: "ACDB", meaning: "AC Distribution Box — इन्वर्टर और घर/grid के बीच AC protection/isolation box।" },
    { term: "DC Fuse", meaning: "DC circuit में overcurrent/fault पर टूटकर circuit तोड़ने वाला device।" },
    { term: "DC Isolator", meaning: "DC circuit को सुरक्षित रूप से काटने के लिए DC-rated switch।" },
    { term: "MCB", meaning: "Miniature Circuit Breaker — overload/short-circuit पर trip होने वाला breaker।" },
    { term: "RCCB / RCD", meaning: "Earth leakage पकड़कर trip होने वाला device — shock protection।" },
    { term: "DC Arc", meaning: "DC circuit तोड़ने पर बनने वाली चिंगारी/arc जो AC से ज़्यादा मुश्किल से बुझती है।" },
  ],

  flashcards: [
    { front: "DCDB कहाँ लगता है?", back: "Panels (strings) और इन्वर्टर के बीच।" },
    { front: "ACDB कहाँ लगता है?", back: "इन्वर्टर और घर/main board/grid के बीच।" },
    { front: "DCDB के 3 मुख्य components?", back: "DC fuse, DC isolator, DC SPD।" },
    { front: "RCCB का काम?", back: "Earth leakage पकड़कर trip — shock से बचाव।" },
    { front: "DC side पर AC switch क्यों नहीं?", back: "DC arc आसानी से नहीं बुझता — सिर्फ़ DC-rated devices।" },
  ],

  quiz: [
    {
      question: "DCDB solar system में कहाँ लगता है?",
      options: ["इन्वर्टर और grid के बीच", "Panels और इन्वर्टर के बीच", "Meter के अंदर", "Battery के ऊपर"],
      answer: 1,
      explanation: "DCDB DC side पर — panels और इन्वर्टर के बीच।",
    },
    {
      question: "ACDB में earth leakage से shock protection कौन सा device देता है?",
      options: ["DC Fuse", "RCCB/RCD", "MC4", "Panel"],
      answer: 1,
      explanation: "RCCB/RCD earth leakage current detect करके trip करता है।",
    },
    {
      question: "DC side पर सिर्फ़ DC-rated switch क्यों लगना चाहिए?",
      options: [
        "DC switch सस्ता है",
        "DC arc आसानी से नहीं बुझता",
        "AC switch का रंग अलग है",
        "कोई फ़र्क़ नहीं पड़ता",
      ],
      answer: 1,
      explanation: "DC लगातार बहता है, zero-crossing नहीं — arc बुझाना कठिन, इसलिए DC-rated device ज़रूरी।",
    },
    {
      question: "Panel cleaning/repair से पहले DC side को कैसे isolate करते हैं?",
      options: ["Meter निकालकर", "DCDB का DC isolator off करके", "Panel पर पानी डालकर", "Battery हटाकर"],
      answer: 1,
      explanation: "DC isolator DC side को सुरक्षित रूप से काटता है।",
    },
    {
      question: "दूसरी quotation में सिर्फ़ 'ACDB/DCDB — 1 set' लिखा है। सही approach?",
      options: [
        "'वो नक़ली हैं'",
        "Customer को components, brand, IP rating पूछने के सवाल देना",
        "तुरंत discount देना",
        "कुछ नहीं कहना",
      ],
      answer: 1,
      explanation: "Apples-to-apples comparison के tools दो — आरोप नहीं।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "DCDB और ACDB का फ़र्क़ घर के MCB box analogy से समझाओ।",
      hint: "DC side vs AC side; switch + protection + surge।",
    },
    {
      type: "verbal",
      question: "DC arc क्या है और इससे DB design पर क्या असर पड़ता है?",
      hint: "Zero-crossing नहीं, DC-rated devices।",
    },
    {
      type: "roleplay",
      question: "Customer को handover के समय emergency shutdown कैसे सिखाओगे?",
      hint: "DC isolator + ACDB main switch — टीम की बताई सही sequence के अनुसार।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर का MCB box देखो (बिना खोले) — MCB और RCCB (अगर है, 'test' button वाला) पहचानो।",
    "**3 दिन बाद:** लेसन 42-46 (cables, earthing, SPD, MC4, DB) का एक combined 'Balance of System' diagram बनाओ — Phase 3 cheat-sheet में जोड़ो।",
    "**7 दिन बाद:** Kiran Desai example का right version roleplay करो।",
  ],

  roleplay: {
    persona: "Manoj Tiwari, Varanasi — दुकानदार, सीधे-सादे, quotation में बहुत सारी technical lines देखकर confused।",
    setup:
      "Manoj जी कहते हैं: 'भैया ये ACDB, DCDB, SPD, RCCB... इतना सब क्या है? हमें तो बस panel और इन्वर्टर चाहिए। ये सब extra तो नहीं जोड़ दिया?'",
    customerOpening:
      "भैया ये ACDB, DCDB, SPD, RCCB... इतना सब क्या है? हमें तो बस panel और इन्वर्टर चाहिए।",
    yourTask: [
      "Technical भाषा से बचो — घर के MCB box analogy से समझाओ।",
      "हर item को एक line में उसके काम से जोड़ो (बिजली काटना, fault से बचाना, surge से बचाना)।",
      "उनकी 'extra जोड़ दिया' वाली शंका को respect करो — बताओ कि ये सुरक्षित installation का ज़रूरी हिस्सा हैं।",
      "अगर वो चाहें तो exact items की list और ratings टीम से भेजने का offer दो।",
    ],
    evaluation: [
      "क्या jargon की जगह सरल analogy इस्तेमाल की?",
      "क्या customer की शंका को patiently address किया?",
      "क्या safety items को 'optional' नहीं बताया?",
    ],
  },

  summary: [
    "DCDB panels और इन्वर्टर के बीच, ACDB इन्वर्टर और घर/grid के बीच — दोनों solar के 'MCB box' हैं।",
    "DCDB: DC fuse, DC isolator, DC SPD; ACDB: MCB, RCCB/RCD, AC SPD, isolator।",
    "DC arc की वजह से DC side पर सिर्फ़ DC-rated devices लगते हैं।",
    "Enclosure की IP rating, UV material, साफ़ wiring और labeling quality के सबूत हैं।",
    "Price comparison में 'DB के अंदर क्या है' — यही सवाल customer को दो।",
  ],

  nextPreview:
    "लेसन 47 — 'माउंटिंग स्ट्रक्चर': Panels को 25 साल छत पर मज़बूती से टिकाए रखने वाला ढाँचा — GI (galvanized iron) vs Aluminium, galvanization की मोटाई क्यों मायने रखती है, tilt angle और orientation, wind load, elevated vs flush structure, और RCC छत पर waterproofing का ध्यान। आगे बढ़ने से पहले: लेसन 46 का quiz 80%+ से पास करो और Manoj Tiwari roleplay एक बार practice करो।",
};

export default lesson;
