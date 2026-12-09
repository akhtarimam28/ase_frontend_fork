import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 66,
  title: "कॉस्ट एस्टिमेशन",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "Solar system की cost किन हिस्सों से बनती है — panels, inverter, battery, structure, BOS, installation, liaison, transport, taxes।",
    "हर हिस्से का cost में मोटा-मोटा share समझना (illustrative)।",
    "Per-kW (₹/kW या ₹/Wp) cost का concept और उसकी सीमाएँ जानना।",
    "System size, type (On-grid/Hybrid), site conditions से cost कैसे बदलती है — समझना।",
    "Customer को cost breakup transparent तरीके से समझाना — और price के सवाल honestly handle करना।",
  ],

  whyMatters: [
    "Customer का सबसे पहला सवाल अक्सर: 'Per kW कितना लगेगा?' — इसका सही जवाब cost components समझे बिना नहीं दे सकते।",
    "Price objection ('दूसरा सस्ता दे रहा है') का सबसे अच्छा जवाब cost breakup है — कहाँ फ़र्क़ है, वो दिखता है (लेसन 42-47, 49)।",
    "Quotation (अगला लेसन) बनाने से पहले cost logic समझना ज़रूरी है।",
    "Actual prices market, brand, location और company policy से बदलते हैं — इसलिए यहाँ हम structure सीखते हैं, exact prices हमेशा company की price list/टीम से।",
  ],

  simple: [
    "Solar system की cost को सोचो **घर बनाने** की तरह।",
    "ईंट-सीमेंट (panels), बिजली का main panel (inverter), नींव-खंभे (structure), wiring-plumbing (cables, DB, earthing), मिस्त्री की मज़दूरी (installation), नक़्शा पास करवाना (net metering/liaison), सामान लाना (transport), और tax।",
    "सबका जोड़ = कुल cost।",
    "'Per kW कितना?' = कुल cost ÷ kW — एक आसान तुलना, लेकिन पूरी कहानी नहीं।",
    "जैसे घर का 'per sq ft rate' — finishing, material quality, location से बहुत बदलता है।",
  ],

  professional: [
    {
      point: "Cost Components",
      detail:
        "1) PV modules (panels), 2) Inverter (On-grid/Hybrid/Off-grid), 3) Battery (Hybrid/Off-grid में), 4) Mounting structure (लेसन 47), 5) BOS — DC/AC cables, MC4, ACDB/DCDB, earthing, LA, SPD, conduits (लेसन 42-46), 6) Installation और commissioning labour, 7) Net metering/liaison/documentation (DISCOM fees अलग हो सकती है), 8) Transport/logistics, 9) Monitoring (अक्सर inverter के साथ), 10) Taxes (GST — rates और applicability टीम/accounts से), 11) Warranty/AMC (अगर शामिल)।",
    },
    {
      point: "मोटा-मोटा Share (On-grid, illustrative)",
      detail:
        "Panels अक्सर सबसे बड़ा हिस्सा, फिर inverter, फिर structure और BOS, फिर installation/liaison/other। Hybrid में battery एक बड़ा हिस्सा जुड़ जाता है। Exact percentages brand, size, market और site पर बहुत depend करते हैं — company की costing sheet देखो।",
    },
    {
      point: "Per-kW Cost — और उसकी सीमाएँ",
      detail:
        "₹/kW = Total cost ÷ System kW। तुलना के लिए आसान, लेकिन: छोटे systems का per-kW cost अक्सर ज़्यादा (fixed खर्च जैसे liaison, transport, labour छोटे kW पर बँटते हैं), बड़े systems में कम। Elevated structure, लंबी cable run, ऊँची building, premium brands, battery — सब per-kW बढ़ाते हैं। इसलिए 'per kW' को final price की तरह मत बोलो।",
    },
    {
      point: "Site-specific Cost Factors",
      detail:
        "Elevated/special structure (लेसन 47), coastal corrosion protection, लंबी cable distance (panels से inverter/DB), ऊँची building (crane/लिफ़्टिंग), tin-shed mounting, shading solutions (optimizers — लेसन 34, 60), three-phase setup, extra earthing pits। Site survey के बिना final cost नहीं।",
    },
    {
      point: "Cost vs Value",
      detail:
        "सस्ती quotation अक्सर इन जगहों पर बचत करती है: panel/inverter brand, structure material/galvanization, cable quality/size, DB components, earthing/LA/SPD, installation quality, after-sales/AMC। Cost breakup से customer को यह फ़र्क़ दिखाओ — competitor को बुरा कहे बिना (लेसन 42, 46, 49)।",
    },
    {
      point: "Salesperson की सीमा",
      detail:
        "Price, discount और payment terms company policy से — salesperson ख़ुद discount या price commit न करे (जब तक authority न हो)। आपका काम: सही requirement, transparent breakup, और value समझाना।",
    },
  ],

  visualAnalogy: {
    text: [
      "Solar cost = घर बनाना — ईंट, main panel, नींव, wiring, मज़दूरी, नक़्शा, transport, tax।",
      "Per kW = per sq ft rate — तुलना आसान, लेकिन finishing और site से बदलता है।",
      "सस्ता = कहीं न कहीं कम quality या कम scope — breakup से पता चलता है।",
    ],
    diagram: `
   ON-GRID COST BREAKUP (illustrative shares — actual company sheet से)
   Panels             ██████████████████  (सबसे बड़ा)
   Inverter           ████████
   Structure          ██████
   BOS (cable, DB,    ██████
   earthing, SPD, LA)
   Installation       ████
   Liaison/Net meter  ██
   Transport/Other    ██
   Taxes (GST)        → rules के अनुसार

   HYBRID: + BATTERY ████████████  (बड़ा addition)

   PER-kW COST vs SIZE
   ₹/kW │█
        │██
        │███▄
        │█████▄▄
        │████████▄▄▄▄▄▄
        └──────────────────── System kW
          1  2  3  5  10  20
   (छोटे system में fixed खर्च ज़्यादा भारी → per-kW ज़्यादा)
    `,
  },

  solarExample: [
    "दो 3 kW quotations — per-kW में ₹8,000 का फ़र्क़। Breakup से पता चला: एक में elevated structure + better galvanization + 2 earthing pits + LA; दूसरे में flush structure, 1 pit, LA नहीं। Customer ने फ़र्क़ समझकर फ़ैसला किया।",
    "1 kW का छोटा system — per-kW cost 5 kW system से ज़्यादा; customer को बताया कि liaison, transport, labour जैसे fixed खर्च छोटे size पर ज़्यादा भारी पड़ते हैं।",
    "Hybrid quotation On-grid से काफ़ी महँगा — breakup में battery और hybrid inverter का हिस्सा दिखाया (लेसन 39)।",
  ],

  realLifeExample: [
    "Car की on-road price: ex-showroom + insurance + registration + accessories — सिर्फ़ ex-showroom देखकर तुलना ग़लत।",
    "Wedding catering 'per plate' rate — menu, service, location से बहुत बदलता है।",
  ],

  salesExample: {
    context:
      "Customer Alok Verma (Bhopal) call पर: 'बस बताओ per kW कितना लगेगा? मैं 3-4 companies से rate ले रहा हूँ।'",
    wrong: [
      { speaker: "कस्टमर", text: "Per kW कितना लगेगा?" },
      { speaker: "सेल्सपर्सन", text: "Sir, सबसे सस्ता देंगे, बाकी जो भी बोलें उससे कम कर देंगे।" },
    ],
    wrongDebrief:
      "बिना requirement समझे price war में कूद गए, unauthorized 'सबसे कम' promise किया, और value की कोई बात नहीं। Customer सिर्फ़ price पर compare करेगा और आप margin और credibility दोनों खोओगे।",
    right: [
      { speaker: "कस्टमर", text: "Per kW कितना लगेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, अच्छा है आप compare कर रहे हैं। Per-kW rate system size, On-grid या Hybrid, panel-inverter brand, structure type और छत की condition से काफ़ी बदलता है। आप मोटा-मोटा कितने kW और कौन सा system सोच रहे हैं? और छत RCC है?",
      },
      { speaker: "कस्टमर", text: "3-4 kW, On-grid, RCC छत।" },
      {
        speaker: "सेल्सपर्सन",
        text: "ठीक है। आपके bill से सही size निकालकर मैं quotation भेजता हूँ जिसमें हर item का brand और spec अलग लिखा होगा — panels, inverter, structure, cables, earthing, SPD, installation, net metering। तब आप सारी quotations line-by-line compare कर पाएँगे, सिर्फ़ per-kW नहीं। Comparison checklist भी साथ भेज दूँगा।",
      },
    ],
    rightDebrief:
      "Price war में नहीं कूदे, requirement समझी, per-kW की सीमा समझाई, transparent itemized quotation और comparison checklist का offer — value-based selling।",
  },

  mistakes: [
    {
      mistake: "बिना requirement जाने per-kW price बोल देना",
      fix: "Size, type, brand, site — पहले समझो।",
    },
    {
      mistake: "'सबसे सस्ता देंगे' / unauthorized discount",
      fix: "Price और discount company policy से।",
    },
    {
      mistake: "Per-kW को final price की तरह बताना",
      fix: "Site survey के बाद final; per-kW सिर्फ़ indicative।",
    },
    {
      mistake: "Quotation में items/brands साफ़ न लिखना",
      fix: "Itemized breakup — transparency।",
    },
    {
      mistake: "Taxes/liaison/DISCOM fees छुपाना",
      fix: "क्या शामिल, क्या अलग — साफ़ लिखो।",
    },
  ],

  bestPractices: [
    "Price से पहले requirement: size, type, roof, phase।",
    "Itemized quotation — हर component का brand/spec।",
    "Per-kW की सीमाएँ समझाओ — घर के per sq ft rate analogy।",
    "'क्या शामिल है, क्या नहीं' का साफ़ list।",
    "Comparison checklist (लेसन 42 से बनी) हर quotation के साथ।",
  ],

  takeaways: [
    "Cost = panels + inverter (+ battery) + structure + BOS + installation + liaison + transport + taxes।",
    "Panels अक्सर सबसे बड़ा हिस्सा; Hybrid में battery बड़ा addition।",
    "Per-kW cost छोटे systems में ज़्यादा; site factors से बदलता है।",
    "सस्ती quotation का फ़र्क़ breakup से दिखता है।",
    "Exact prices और discounts company policy से।",
  ],

  memoryTricks: [
    {
      trick: "घर बनाना = Solar बनाना",
      meaning: "ईंट, नींव, wiring, मज़दूरी, नक़्शा, tax।",
    },
    {
      trick: "Per kW = Per sq ft",
      meaning: "तुलना आसान, पूरी कहानी नहीं।",
    },
    {
      trick: "Breakup = Trust",
      meaning: "Itemized quotation price objection का जवाब।",
    },
  ],

  glossary: [
    { term: "BOS (Balance of System)", meaning: "Panels/inverter के अलावा बाकी components — cables, DB, earthing, SPD, structure आदि।" },
    { term: "Per-kW Cost", meaning: "Total cost ÷ system kW — तुलना का indicative माप।" },
    { term: "Liaison", meaning: "DISCOM/authorities के साथ approvals और documentation का काम।" },
    { term: "Itemized Quotation", meaning: "हर item का brand, spec, quantity और price अलग-अलग।" },
    { term: "Costing Sheet", meaning: "Company का internal cost calculation format।" },
    { term: "Scope of Work", meaning: "Quotation में क्या-क्या शामिल है और क्या नहीं।" },
  ],

  flashcards: [
    { front: "Solar cost के 8 मुख्य हिस्से?", back: "Panels, inverter, (battery), structure, BOS, installation, liaison, transport, taxes।" },
    { front: "Per-kW cost छोटे system में ज़्यादा क्यों?", back: "Fixed खर्च (liaison, transport, labour) कम kW पर बँटते हैं।" },
    { front: "₹2,10,000 ÷ 3.24 kW = ?", back: "≈ ₹64,800/kW (illustrative)।" },
    { front: "Price objection का सबसे अच्छा tool?", back: "Itemized breakup + comparison checklist।" },
    { front: "Discount कौन तय करता है?", back: "Company policy/authorized person।" },
  ],

  quiz: [
    {
      question: "आमतौर पर On-grid system cost का सबसे बड़ा हिस्सा?",
      options: ["Cables", "Panels", "Transport", "MC4"],
      answer: 1,
      explanation: "Panels अक्सर सबसे बड़ा component cost होते हैं।",
    },
    {
      question: "1 kW system का per-kW cost 5 kW से ज़्यादा क्यों हो सकता है?",
      options: [
        "Panels महँगे",
        "Fixed खर्च कम kW पर बँटते हैं",
        "Subsidy नहीं",
        "Inverter बड़ा",
      ],
      answer: 1,
      explanation: "Liaison, transport, labour जैसे fixed खर्च।",
    },
    {
      question: "Total ₹3,00,000, system 4.32 kW — per-kW?",
      options: ["≈ ₹69,400", "≈ ₹30,000", "≈ ₹4,32,000", "≈ ₹6,940"],
      answer: 0,
      explanation: "3,00,000 ÷ 4.32 ≈ ₹69,444/kW।",
    },
    {
      question: "Customer सिर्फ़ per-kW rate माँगे — सबसे अच्छा approach?",
      options: [
        "सबसे कम rate बोल दो",
        "Requirement समझकर itemized quotation + comparison checklist",
        "Rate बताने से मना",
        "Competitor का rate पूछकर कम कर दो",
      ],
      answer: 1,
      explanation: "Value-based, transparent comparison।",
    },
    {
      question: "Hybrid quotation On-grid से महँगा क्यों?",
      options: ["Panels अलग", "Battery + hybrid inverter", "Transport", "GST"],
      answer: 1,
      explanation: "Battery एक बड़ा cost addition है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Per-kW rate की सीमाएँ घर के per sq ft analogy से समझाओ।",
      hint: "Finishing, material, location।",
    },
    {
      type: "roleplay",
      question: "Customer कहे 'दूसरा ₹10,000 कम में दे रहा है' — cost breakup से कैसे जवाब दोगे?",
      hint: "Line-by-line comparison; competitor की बुराई नहीं।",
    },
    {
      type: "verbal",
      question: "Site-specific 5 factors बताओ जो cost बढ़ा सकते हैं।",
      hint: "Elevated structure, लंबी cable, ऊँची building, coastal, shading solutions।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** टीम से company की costing sheet/price list का structure समझो (कौन से items, कैसे जुड़ते हैं)।",
    "**3 दिन बाद:** अपनी Quotation Comparison Checklist (लेसन 42-49) को final करो — इसे हर quotation के साथ भेजने लायक बनाओ।",
    "**7 दिन बाद:** Alok Verma example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 42-47 (BOS components) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mahesh Agarwal, Indore — business owner, हर चीज़ में bargain, 3 quotations हाथ में, सबसे सस्ते से भी ₹15,000 कम माँग रहे हैं।",
    setup:
      "Mahesh जी कहते हैं: 'तीनों quotation देख लिए। सबसे सस्ती से भी ₹15,000 कम करो तो आज ही advance दे दूँगा।'",
    customerOpening:
      "तीनों quotation देख लिए। सबसे सस्ती से भी ₹15,000 कम करो तो आज ही advance दे दूँगा।",
    yourTask: [
      "Calm रहो, defensive मत बनो — उनकी negotiation style को respect करो।",
      "तीनों quotations line-by-line compare करने का offer — brands, structure, BOS, earthing, scope।",
      "Value points बताओ (जहाँ आप अलग हो) — competitor को बुरा कहे बिना।",
      "Discount ख़ुद commit मत करो — 'मैं manager से बात करके बताता हूँ' (policy के अनुसार)।",
      "अगर price match के लिए scope घटाना पड़े, तो साफ़ बताओ क्या घटेगा — quality से समझौता छुपाकर नहीं।",
    ],
    evaluation: [
      "क्या unauthorized discount देने से बचे?",
      "क्या comparison को value और scope पर ले गए?",
      "क्या scope घटाने के trade-off honestly बताए?",
    ],
  },

  summary: [
    "System cost panels, inverter, (battery), structure, BOS, installation, liaison, transport और taxes से बनती है।",
    "Panels अक्सर सबसे बड़ा हिस्सा; Hybrid में battery बड़ा addition।",
    "Per-kW cost indicative है — size, type, brand और site से बदलता है; छोटे systems में ज़्यादा।",
    "Itemized breakup और comparison checklist price objection का सबसे अच्छा जवाब हैं।",
    "Exact prices, discounts और terms हमेशा company policy से — salesperson unauthorized commitment न करे।",
  ],

  nextPreview:
    "लेसन 67 — 'कोटेशन कैलकुलेशन': Phase 4 का आख़िरी लेसन — पूरी quotation बनाना: bill से size, components और brands, itemized pricing, taxes, subsidy (अगर eligible), net cost, generation estimate, savings, payback, payment terms, warranty और scope of work — एक professional, transparent quotation का पूरा format। आगे बढ़ने से पहले: लेसन 66 का quiz 80%+ से पास करो और Mahesh Agarwal roleplay एक बार practice करो।",
};

export default lesson;
