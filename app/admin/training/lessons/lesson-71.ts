import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 71,
  title: "फ़ार्म / किसान (PM-KUSUM)",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "किसान customer की ज़रूरतें समझना — सिंचाई, diesel/बिजली पर निर्भरता, मौसम और फ़सल का चक्र।",
    "Solar water pump का basic concept — panels, pump controller (VFD), pump; AC vs DC pump।",
    "PM-KUSUM जैसी schemes का basic परिचय — components, eligibility और process (rules official sources/टीम से)।",
    "Pump HP, पानी की ज़रूरत, borewell depth और solar size का मोटा रिश्ता समझना।",
    "ग्रामीण customer के साथ सम्मान, धैर्य और भरोसे से बात करना — भाषा और संस्कृति का ध्यान।",
  ],

  whyMatters: [
    "भारत में बहुत से किसान सिंचाई के लिए diesel pump या अविश्वसनीय grid पर निर्भर हैं — solar pump उनका खर्च और परेशानी दोनों कम कर सकता है।",
    "किसान के लिए यह सिर्फ़ बिजली नहीं, फ़सल और रोज़ी-रोटी का सवाल है — ग़लत sizing या झूठा वादा सीधे उनकी आमदनी पर चोट करता है।",
    "Schemes के नाम पर fraud की ख़बरें आम हैं — इसलिए honest, transparent salesperson की यहाँ बहुत value है।",
    "Scheme rules, subsidy share और process राज्य-दर-राज्य और समय के साथ बदलते हैं — आपका काम सही जानकारी तक पहुँचाना है, rules गढ़ना नहीं।",
  ],

  simple: [
    "Solar pump को सोचो **diesel engine की जगह सूरज से चलने वाला engine**।",
    "दिन में धूप → panels बिजली बनाते हैं → controller pump चलाता है → पानी खेत में।",
    "Diesel नहीं ख़रीदना, बिजली bill नहीं — लेकिन pump तभी चलता है जब धूप हो (बादल में कम, रात में नहीं — जब तक battery या grid न हो)।",
    "किसान के लिए दिन में सिंचाई अक्सर ठीक बैठती है — बस planning बदलनी होती है।",
    "सरकार की PM-KUSUM जैसी schemes में किसान को cost में मदद मिल सकती है — शर्तों के साथ, सही process से।",
  ],

  professional: [
    {
      point: "Solar Pump System",
      detail:
        "Components: Solar panels (array), Pump controller/VFD (variable frequency drive — धूप के हिसाब से speed adjust, MPPT के साथ), Pump (submersible — borewell के लिए; surface — कुएँ/तालाब/नहर के लिए), structure (अक्सर ground-mounted, कुछ में tracking), cabling, earthing/LA (खुले खेत में lightning risk — लेसन 43-44)। AC pumps और DC pumps दोनों मिलते हैं — choice size, application और availability पर।",
    },
    {
      point: "Sizing की मोटी समझ",
      detail:
        "Pump size HP में (1 HP ≈ 0.746 kW)। Pump की ज़रूरत तय होती है: पानी कितना चाहिए (फ़सल, खेत का area), total head (borewell depth + water level + pipe losses)। Solar array आमतौर पर pump rating से कुछ ज़्यादा रखा जाता है ताकि सुबह-शाम भी pump चले — exact ratio, pump model और design technical टीम/manufacturer से। रोज़ का पानी output धूप, head और मौसम से बदलता है।",
    },
    {
      point: "PM-KUSUM — Basic परिचय",
      detail:
        "PM-KUSUM किसानों के लिए solar से जुड़ी central government scheme है जिसके अलग-अलग components हैं — जैसे standalone solar pumps (off-grid), मौजूदा grid-connected pumps का solarisation, और किसान की ज़मीन पर छोटे solar plants लगाकर बिजली DISCOM को बेचना। Subsidy/financial support का share (central, state, किसान का हिस्सा), eligibility, pump size limits, empanelled vendors और application process राज्य की implementing agency पर depend करते हैं। हमेशा current official rules और agency/टीम से confirm करो।",
    },
    {
      point: "Eligibility और Process (generic)",
      detail:
        "आम तौर पर: किसान का पहचान/ज़मीन के documents, पानी का स्रोत (borewell/कुआँ), state agency के portal/office पर application, selection/allotment (कई राज्यों में limited targets या lottery/first-come), किसान का हिस्सा जमा, empanelled vendor द्वारा installation, inspection। Vendor के रूप में आपकी company empanelled है या नहीं — यह पहले टीम से confirm करो।",
    },
    {
      point: "किसान के Pain Points और Triggers",
      detail:
        "Pain: diesel का बढ़ता खर्च, diesel लाने की परेशानी, grid की बिजली रात में/कम घंटे, बार-बार motor जलना (voltage issues), फ़सल के ज़रूरी समय पर पानी न मिलना। Triggers: diesel price बढ़ना, scheme announcement, गाँव में किसी का solar pump, नई borewell।",
    },
    {
      point: "ग्रामीण Communication",
      detail:
        "स्थानीय भाषा/बोली, आसान शब्द, खेत और फ़सल से जुड़े उदाहरण, diesel खर्च से तुलना (लीटर × rate × दिन), गाँव के मौजूदा installations का reference (permission से), धैर्य — परिवार/पंचायत/बुज़ुर्गों से सलाह होती है। Documents और process को step-by-step समझाओ। Agents/बिचौलियों के नाम पर पैसे माँगने वालों से सावधान रहने की सलाह दो।",
    },
  ],

  visualAnalogy: {
    text: [
      "Solar pump = सूरज से चलने वाला engine — diesel नहीं, bill नहीं।",
      "धूप = पानी; बादल = कम पानी; रात = बंद (battery/grid के बिना)।",
      "Scheme = शर्तों वाली मदद — सही process, empanelled vendor।",
    ],
    diagram: `
   SOLAR PUMP SYSTEM
        ☀ धूप
          │
   ┌──────▼──────┐
   │ SOLAR ARRAY │  (pump rating से थोड़ा बड़ा — design पर)
   └──────┬──────┘
          │ DC
   ┌──────▼──────────┐
   │ PUMP CONTROLLER │  VFD + MPPT — धूप के हिसाब से speed
   │   (+ earthing,  │
   │     LA, SPD)    │
   └──────┬──────────┘
          │
   ┌──────▼──────┐        TOTAL HEAD = depth + water level + pipe loss
   │    PUMP     │ ──────►  💧 खेत
   │(submersible/│
   │  surface)   │
   └─────────────┘

   DIESEL vs SOLAR (रोज़ का सोच)
   Diesel: लीटर/घंटा × घंटे × ₹/लीटर = रोज़ का खर्च + लाने की परेशानी
   Solar : fuel खर्च ~0, लेकिन सिर्फ़ धूप में; maintenance/cleaning ज़रूरी

   PM-KUSUM (basic) → components: standalone pumps • grid pump solarisation
                                 • farmland solar plants
   → share, eligibility, process: STATE AGENCY / OFFICIAL RULES से confirm
    `,
  },

  solarExample: [
    "Rajasthan का किसान, 5 HP diesel pump, रोज़ कई लीटर diesel — solar pump के बाद diesel खर्च बचा; सिंचाई का समय सुबह 9 से दोपहर 4 के बीच shift किया।",
    "Maharashtra — grid pump रात में ही बिजली मिलती थी; scheme के ज़रिए solarisation के बाद दिन में सिंचाई (exact component और process state agency से)।",
    "गहरी borewell (ज़्यादा head) — same HP pump कम पानी देगा; technical टीम ने head के हिसाब से pump model और array design किया।",
    "खुले खेत में lightning risk — LA और proper earthing पर ज़ोर (लेसन 43-44)।",
  ],

  realLifeExample: [
    "Tractor ख़रीदना — किसान HP, खेत का size, diesel खर्च, service center सब सोचता है। Solar pump भी वैसा ही बड़ा फ़ैसला।",
    "बारिश के पानी पर निर्भर खेती — जितनी बारिश, उतना पानी; solar pump में जितनी धूप, उतना पानी।",
  ],

  salesExample: {
    context:
      "किसान Ramprasad Meena (Dausa, Rajasthan) — 5 HP diesel pump, call पर: 'सुना है सरकार solar pump लगभग मुफ़्त दे रही है। हमारे गाँव में एक आदमी आया था, ₹10,000 advance माँग रहा था form भरने के लिए।'",
    wrong: [
      { speaker: "कस्टमर", text: "सुना है सरकार solar pump लगभग मुफ़्त दे रही है?" },
      { speaker: "सेल्सपर्सन", text: "हाँ जी, हम दिलवा देंगे। आप हमें ₹10,000 दे दो, हम सब करवा देंगे।" },
    ],
    wrongDebrief:
      "'मुफ़्त' का ग़लत promise, और बिना official process के advance माँगना — यह ठीक वही pattern है जिससे किसान fraud का शिकार होते हैं। Unethical और company के लिए गंभीर reputational/legal risk।",
    right: [
      { speaker: "कस्टमर", text: "सुना है सरकार solar pump लगभग मुफ़्त दे रही है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Ramprasad जी, सरकार की PM-KUSUM जैसी scheme में किसान को solar pump के लिए अच्छी मदद मिल सकती है — लेकिन आमतौर पर किसान का भी कुछ हिस्सा होता है, और यह राज्य के नियमों पर depend करता है। Application राज्य की official agency/portal पर होती है।",
      },
      { speaker: "कस्टमर", text: "और वो ₹10,000 वाला आदमी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "जी, सावधान रहिए — किसी को भी official process के बाहर cash advance मत दीजिए। सही तरीका: official portal/agency, और किसान का हिस्सा भी तय process से। मैं हमारी टीम से पता करके आपको बताता हूँ कि आपके राज्य में अभी application चल रही है या नहीं, क्या documents चाहिए, और हमारी company वहाँ empanelled है या नहीं। अगर scheme में अभी जगह नहीं है, तो बिना scheme के cost और diesel की बचत का हिसाब भी दिखा दूँगा, ताकि आप ख़ुद तय कर सकें।",
      },
    ],
    rightDebrief:
      "'मुफ़्त' की ग़लतफ़हमी honestly दूर की, fraud से सावधान किया, official process बताया, company की empanelment status confirm करने का वादा किया, और scheme के बिना भी informed decision का रास्ता दिया।",
  },

  mistakes: [
    {
      mistake: "'सरकार मुफ़्त दे रही है' का promise",
      fix: "Scheme support + किसान का हिस्सा + state rules — honestly।",
    },
    {
      mistake: "Official process के बाहर advance/cash माँगना",
      fix: "कभी नहीं — official portal/agency और company policy।",
    },
    {
      mistake: "Head/borewell depth पूछे बिना pump size बताना",
      fix: "Depth, water level, पानी की ज़रूरत — technical टीम।",
    },
    {
      mistake: "'रात में भी चलेगा' कहना",
      fix: "Standalone solar pump धूप में चलता है — honestly बताओ।",
    },
    {
      mistake: "Empanelment confirm किए बिना scheme का काम लेना",
      fix: "Company की status पहले टीम से।",
    },
  ],

  bestPractices: [
    "Diesel खर्च से तुलना — किसान की भाषा में (लीटर × rate × दिन)।",
    "Borewell depth, water level, पानी का स्रोत, खेत का area, फ़सल — पहले पूछो।",
    "Scheme की current जानकारी हमेशा टीम/official source से।",
    "Fraud से सावधान रहने की सलाह — trust बनता है।",
    "गाँव के installations का reference (permission से), धैर्य, स्थानीय भाषा।",
  ],

  takeaways: [
    "Solar pump = panels + controller (VFD/MPPT) + pump — diesel/bill की बचत, धूप पर निर्भर।",
    "Pump sizing: पानी की ज़रूरत + total head; design technical टीम से।",
    "PM-KUSUM के अलग components; share, eligibility, process state agency से confirm।",
    "'मुफ़्त' या off-process advance — कभी नहीं।",
    "ग्रामीण customer: सम्मान, आसान भाषा, diesel तुलना, धैर्य, fraud awareness।",
  ],

  memoryTricks: [
    {
      trick: "सूरज = नया Engine",
      meaning: "Diesel की जगह धूप।",
    },
    {
      trick: "Depth + Water + Pipe = Head",
      meaning: "Pump sizing का आधार।",
    },
    {
      trick: "Official रास्ता, Cash नहीं",
      meaning: "Scheme सिर्फ़ official process से।",
    },
  ],

  glossary: [
    { term: "Solar Water Pump", meaning: "Solar panels से चलने वाला सिंचाई pump।" },
    { term: "Pump Controller / VFD", meaning: "Solar power के हिसाब से pump की speed control करने वाला device।" },
    { term: "Submersible Pump", meaning: "Borewell के अंदर पानी में डूबा रहने वाला pump।" },
    { term: "Surface Pump", meaning: "ज़मीन पर रखकर कुएँ/तालाब/नहर से पानी खींचने वाला pump।" },
    { term: "Total Head", meaning: "पानी को कितनी ऊँचाई तक उठाना है — depth + water level + pipe losses।" },
    { term: "PM-KUSUM", meaning: "किसानों के लिए solar pumps और farm solar से जुड़ी central government scheme (details official sources से)।" },
    { term: "Empanelled Vendor", meaning: "Scheme के तहत काम करने के लिए agency द्वारा approved vendor।" },
    { term: "Solarisation", meaning: "मौजूदा grid-connected pump को solar से जोड़ना।" },
  ],

  flashcards: [
    { front: "Solar pump के 3 मुख्य हिस्से?", back: "Panels, controller (VFD/MPPT), pump।" },
    { front: "1 HP ≈ ?", back: "0.746 kW।" },
    { front: "Pump sizing किस पर depend?", back: "पानी की ज़रूरत और total head।" },
    { front: "PM-KUSUM के बारे में सही जानकारी कहाँ से?", back: "State implementing agency/official rules/टीम।" },
    { front: "कोई off-process advance माँगे तो?", back: "किसान को सावधान करो — official process ही।" },
  ],

  quiz: [
    {
      question: "Standalone solar pump कब चलता है?",
      options: ["24 घंटे", "धूप में (battery/grid के बिना)", "सिर्फ़ रात में", "सिर्फ़ बारिश में"],
      answer: 1,
      explanation: "Solar generation के समय।",
    },
    {
      question: "Total head किससे बनता है?",
      options: [
        "Panel का size",
        "Borewell depth/water level + pipe losses",
        "Pump का रंग",
        "खेत का नाम",
      ],
      answer: 1,
      explanation: "पानी उठाने की कुल ऊँचाई।",
    },
    {
      question: "किसान पूछे 'सरकार मुफ़्त pump दे रही है?' — सही जवाब?",
      options: [
        "'हाँ, पूरी तरह मुफ़्त'",
        "'Scheme में मदद मिल सकती है, किसान का भी हिस्सा होता है, rules राज्य पर — official process से'",
        "'कोई scheme नहीं'",
        "'हमें advance दो'",
      ],
      answer: 1,
      explanation: "Honest और process-based।",
    },
    {
      question: "कोई व्यक्ति form भरने के नाम पर cash advance माँग रहा है — क्या सलाह?",
      options: ["दे दो", "Official process के बाहर पैसे मत दो, सावधान रहो", "आधा दो", "Ignore"],
      answer: 1,
      explanation: "Fraud से बचाव।",
    },
    {
      question: "गहरी borewell में same HP pump —",
      options: ["ज़्यादा पानी", "कम पानी (ज़्यादा head)", "Same पानी", "पानी नहीं"],
      answer: 1,
      explanation: "Head बढ़ने से flow घटता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "Diesel pump रोज़ 6 घंटे, 1.5 लीटर/घंटा, ₹90/लीटर, साल में 150 दिन — सालाना diesel खर्च?",
      hint: "6 × 1.5 × 90 × 150।",
    },
    {
      type: "verbal",
      question: "Solar pump को किसान को 30 seconds में उसकी भाषा में समझाओ।",
      hint: "सूरज से चलने वाला engine, diesel नहीं।",
    },
    {
      type: "roleplay",
      question: "Scheme fraud से सावधान करने वाला सम्मानजनक script लिखो।",
      hint: "Official portal/agency, cash advance नहीं, documents।",
    },
  ],

  homework: [
    "**आज:** 8 glossary terms के flashcards बनाओ।",
    "**कल:** टीम से अपने राज्य में PM-KUSUM की current स्थिति — कौन से components, agency, process, company empanelment — नोट करो (तारीख़ के साथ)।",
    "**3 दिन बाद:** Diesel vs solar pump का 1-page तुलना chart बनाओ (किसान की भाषा में)।",
    "**7 दिन बाद:** Ramprasad Meena example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 38 (Off-grid), 43-44 (earthing, SPD/LA), 65 (subsidy) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Baldev Singh, Punjab — 10 एकड़, grid pump (रात में बिजली), बेटा city में नौकरी करता है और phone पर सलाह देता है।",
    setup:
      "Baldev जी कहते हैं: 'हमें रात-रात भर जागकर पानी लगाना पड़ता है। Solar लगाएँ तो दिन में चलेगा? और scheme का क्या? बेटे से भी बात करवाओ।'",
    customerOpening:
      "हमें रात-रात भर जागकर पानी लगाना पड़ता है। Solar लगाएँ तो दिन में चलेगा? और scheme का क्या?",
    yourTask: [
      "उनकी परेशानी (रात की सिंचाई) को empathy से समझो।",
      "Solarisation/standalone के basic options बताओ — दिन में सिंचाई का फ़ायदा।",
      "Scheme की बात conditional रखो — state agency की current स्थिति टीम से confirm।",
      "Borewell depth, pump HP, पानी की ज़रूरत पूछो — technical टीम के लिए।",
      "बेटे के साथ conference call/WhatsApp पर जानकारी share करने का offer — परिवार को decision में शामिल करो।",
    ],
    evaluation: [
      "क्या किसान की असली परेशानी को समझकर बात की?",
      "क्या scheme के बारे में overpromise से बचे?",
      "क्या परिवार (बेटे) को सम्मान के साथ शामिल किया?",
    ],
  },

  summary: [
    "Solar pump (panels + controller + pump) diesel और बिजली खर्च बचाता है, लेकिन धूप में ही चलता है (battery/grid के बिना)।",
    "Pump sizing पानी की ज़रूरत और total head पर — design technical टीम/manufacturer से।",
    "PM-KUSUM जैसी schemes में अलग components और support होता है — share, eligibility और process state agency से confirm।",
    "'मुफ़्त' के promise और off-process cash advance कभी नहीं — किसानों को fraud से सावधान करना भी आपकी ज़िम्मेदारी।",
    "ग्रामीण customer के साथ सम्मान, आसान भाषा, diesel खर्च की तुलना, गाँव के references और धैर्य से भरोसा बनता है।",
  ],

  nextPreview:
    "लेसन 72 — 'स्कूल': Schools की buying behaviour — management/trustees का decision, principal की safety चिंता, दिन का load और छुट्टियों का pattern, budget cycles, और educational value को honestly इस्तेमाल करना। आगे बढ़ने से पहले: लेसन 71 का quiz 80%+ से पास करो और Baldev Singh roleplay एक बार practice करो।",
};

export default lesson;
