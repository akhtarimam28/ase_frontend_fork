import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 41,
  title: "Lead-acid बैटरी (Tubular)",
  phase: "3",
  duration: "45 मिनट",

  objectives: [
    "Tubular Lead-acid battery कैसे काम करती है — सरल भाषा में समझाना।",
    "Flooded (पानी वाली) vs Sealed (SMF/VRLA) battery का फ़र्क़ बताना।",
    "Maintenance (distilled पानी, सफ़ाई, ventilation) की सही जानकारी देना।",
    "C10 / C20 rating का मतलब समझना और battery capacity सही compare करना।",
    "किस customer के लिए Lead-acid आज भी सही choice है — honestly पहचानना।",
  ],

  whyMatters: [
    "भारत के लाखों घरों में आज भी Tubular inverter battery लगी है — customers इसे जानते हैं और इस पर भरोसा करते हैं।",
    "बहुत से budget-sensitive Off-grid/Hybrid customers के लिए Lead-acid ही affordable रास्ता है।",
    "अगर आप Lead-acid को सिर्फ़ 'पुरानी, बेकार' बोलकर Lithium push करो, तो budget वाला customer हाथ से निकल जाएगा — और यह honest भी नहीं।",
    "सही trade-off समझाना आपको एक भरोसेमंद consultant बनाता है।",
  ],

  simple: [
    "Lead-acid battery को सोचो एक **पुराने भरोसेमंद ट्रैक्टर** की तरह।",
    "भारी है, धीमा है, देखभाल माँगता है (पानी, सफ़ाई) — लेकिन सस्ता है, सब जगह मिलता है, और कोई भी mechanic ठीक कर देता है।",
    "अंदर lead की plates और acid (electrolyte) होता है; charge-discharge में chemical reaction होता है।",
    "'Tubular' का मतलब है positive plate tube के आकार में बनी होती है — जिससे battery deep discharge ज़्यादा झेलती है और flat plate battery से ज़्यादा चलती है।",
    "बड़ा नियम: इसे आधे से ज़्यादा ख़ाली मत करो (लगभग 50% DoD) — वरना जल्दी ख़राब होती है।",
  ],

  professional: [
    {
      point: "Tubular Construction",
      detail:
        "Positive plates tubular gauntlets में होती हैं जो active material को बाँधे रखते हैं — इससे deep cycling बेहतर झेलती है और flat-plate battery से life ज़्यादा होती है। Solar और inverter applications में Tubular सबसे common Lead-acid type है।",
    },
    {
      point: "Flooded vs Sealed (SMF / VRLA)",
      detail:
        "Flooded Tubular: इसमें distilled पानी समय-समय पर डालना पड़ता है, charging में gas निकलती है — ventilation ज़रूरी। SMF/VRLA (Sealed Maintenance Free / Valve Regulated): पानी डालने की ज़रूरत नहीं, कम gas, कहीं भी रख सकते हैं — लेकिन आमतौर पर महँगी और heat के प्रति ज़्यादा sensitive। Exact specs model पर depend करते हैं।",
    },
    {
      point: "C10 / C20 Rating",
      detail:
        "Battery का Ah किस discharge rate पर मापा गया — C10 = 10 घंटे में discharge, C20 = 20 घंटे में। धीरे discharge करने पर ज़्यादा Ah मिलता है, इसलिए C20 पर लिखा Ah, C10 से ज़्यादा दिखता है। दो batteries compare करते वक्त same C-rating पर compare करो — वरना 'बड़ी' दिखने वाली battery असल में छोटी हो सकती है।",
    },
    {
      point: "DoD और Cycle Life",
      detail:
        "Lead-acid में लगभग 50% DoD तक use करना सही माना जाता है; बार-बार deep discharge से life तेज़ी से घटती है। Cycle life typically Lithium से काफ़ी कम — exact numbers datasheet से। Partially charged हालत में लंबे समय रखने से sulfation होता है, जो capacity घटाता है।",
    },
    {
      point: "Maintenance",
      detail:
        "Flooded: हर कुछ हफ़्तों/महीनों में electrolyte level check, सिर्फ़ distilled पानी (नल का पानी नहीं), terminals साफ़ और corrosion-free, हवादार जगह (charging gas), सीधी धूप/बहुत गर्मी से दूर। Exact interval manufacturer से।",
    },
    {
      point: "कब सही Choice है",
      detail:
        "Tight budget, छोटा backup requirement, customer पहले से Tubular battery maintain करने का आदी है, जगह और वज़न की दिक्कत नहीं, local service आसानी से मिलती हो। Trade-off: कम usable capacity, ज़्यादा maintenance, जल्दी replacement।",
    },
  ],

  visualAnalogy: {
    text: [
      "Lead-acid = पुराना भरोसेमंद ट्रैक्टर — सस्ता, हर जगह service, लेकिन भारी और देखभाल माँगे।",
      "Lithium = नई automatic गाड़ी — महँगी, कम देखभाल, ज़्यादा चले।",
      "दोनों का अपना customer है।",
    ],
    diagram: `
   LEAD-ACID (Tubular) vs LITHIUM (LiFePO4) — एक नज़र में

                    │ Lead-acid Tubular  │ LiFePO4
   ─────────────────┼────────────────────┼──────────────────
   Upfront cost     │ ₹  कम              │ ₹₹₹ ज़्यादा
   Safe DoD         │ ~50%               │ ~80-100%
   Cycle life       │ कम                 │ काफ़ी ज़्यादा
   Maintenance      │ पानी, सफ़ाई (flooded)│ लगभग नहीं
   वज़न / साइज़     │ भारी, बड़ी          │ हल्की, compact
   Ventilation      │ ज़रूरी (flooded)    │ कम ज़रूरी
   Local service    │ हर जगह             │ बढ़ रही है

   C-RATING TRAP:
   "150Ah @ C20"  ≠  "150Ah @ C10"   → C10 वाली असल में बड़ी!
    `,
  },

  solarExample: [
    "एक गाँव का Off-grid घर, बजट सीमित, रोज़ 3-4 लाइट और 2 पंखे — 12V या 24V Tubular battery bank एक practical, affordable option।",
    "150Ah 12V Tubular = 1.8 kWh nominal; 50% DoD पर ≈ 0.9 kWh usable — 100W load ~9 घंटे (losses से पहले)।",
    "Customer जो हर महीने battery का पानी check करना भूल जाता है — उसके लिए flooded battery जल्दी ख़राब होगी; या तो SMF या Lithium बेहतर, यह बात honestly बताओ।",
  ],

  realLifeExample: [
    "जैसे घर का पुराना inverter battery — हर कुछ महीने में पानी डालने वाला भैया आता है। Solar Tubular battery भी वैसी ही देखभाल माँगती है।",
    "जैसे गैस cylinder vs piped gas — cylinder सस्ता और हर जगह, लेकिन बदलना और ध्यान रखना पड़ता है।",
  ],

  salesExample: {
    context:
      "Customer Mohan Lal (Rajasthan, गाँव) Off-grid सिस्टम चाहते हैं, बजट tight है। पूछते हैं: 'Lithium वाली बहुत महँगी है, हमारी पुरानी Tubular वाली चलेगी क्या?'",
    wrong: [
      { speaker: "कस्टमर", text: "Lithium वाली बहुत महँगी है, Tubular वाली चलेगी क्या?" },
      { speaker: "सेल्सपर्सन", text: "अरे Tubular पुरानी technology है, बेकार है, Lithium ही लो।" },
      { speaker: "कस्टमर", text: "पर बजट नहीं है इतना..." },
      { speaker: "सेल्सपर्सन", text: "EMI करवा देंगे, Lithium ही best है।" },
    ],
    wrongDebrief:
      "Customer की budget reality को नज़रअंदाज़ किया, एक valid product को 'बेकार' कहा, और pressure डालकर EMI push किया। यह consultant नहीं, pushy salesman का behaviour है — और customer खो जाएगा।",
    right: [
      { speaker: "कस्टमर", text: "Lithium वाली बहुत महँगी है, Tubular वाली चलेगी क्या?" },
      {
        speaker: "सेल्सपर्सन",
        text: "जी बिल्कुल चलेगी, Tubular battery भरोसेमंद है और आपके छोटे load (लाइट-पंखे) के लिए सही option हो सकती है। बस दो बातें ध्यान रखनी होंगी: एक — इसे आधे से ज़्यादा ख़ाली नहीं करना चाहिए, इसलिए size थोड़ा बड़ा रखना पड़ेगा; दो — हर कुछ समय में distilled पानी का level check करना होगा।",
      },
      { speaker: "कस्टमर", text: "पानी तो हम पहले से डालते हैं inverter वाली में।" },
      {
        speaker: "सेल्सपर्सन",
        text: "फिर तो आपको आदत है, बढ़िया। Lithium से पहले ख़र्च कम होगा, बस replacement जल्दी आएगा। मैं टीम से दोनों का quotation बनवा देता हूँ — Tubular और Lithium — ताकि आप आज का ख़र्च और आगे का ख़र्च दोनों देखकर तय कर सकें।",
      },
    ],
    rightDebrief:
      "Customer की पसंद और बजट को respect किया, Tubular के सही इस्तेमाल की शर्तें honestly बताईं, और दोनों options देकर decision customer पर छोड़ा।",
  },

  mistakes: [
    {
      mistake: "Lead-acid को 'बेकार/पुरानी' कहकर नीचा दिखाना",
      fix: "हर technology का सही customer है — trade-offs बताओ, judgement नहीं।",
    },
    {
      mistake: "C20 पर लिखे Ah को C10 वाली battery से सीधे compare करना",
      fix: "हमेशा same C-rating पर compare करो।",
    },
    {
      mistake: "Nominal capacity पर backup बता देना, 50% DoD भूल जाना",
      fix: "Lead-acid usable ≈ nominal × 0.5 — backup इसी पर estimate करो।",
    },
    {
      mistake: "Flooded battery के लिए ventilation और maintenance न बताना",
      fix: "पानी, सफ़ाई, हवादार जगह — installation से पहले साफ़ बताओ।",
    },
  ],

  bestPractices: [
    "Budget-sensitive customer को Tubular और Lithium दोनों के quotations दो — आज का ख़र्च vs आगे का ख़र्च।",
    "Customer की maintenance की आदत पूछो — भूलने वाला customer flooded battery के लिए सही नहीं।",
    "C-rating और usable capacity साफ़ समझाओ।",
    "Battery की जगह (हवादार, धूप से दूर) installation टीम से तय करवाओ।",
    "Warranty terms (full replacement vs pro-rata) quotation से confirm करो।",
  ],

  takeaways: [
    "Tubular Lead-acid = सस्ती, भरोसेमंद, हर जगह service — लेकिन भारी और maintenance वाली।",
    "Flooded में distilled पानी और ventilation ज़रूरी; SMF/VRLA maintenance-free लेकिन महँगी।",
    "Safe DoD ~50% — usable capacity nominal की लगभग आधी।",
    "C10 vs C20 — same rating पर compare करो।",
    "Tight बजट + छोटा load + maintenance की आदत = Lead-acid अभी भी सही choice।",
  ],

  memoryTricks: [
    {
      trick: "Tubular = ट्रैक्टर",
      meaning: "सस्ता, भरोसेमंद, देखभाल माँगे।",
    },
    {
      trick: "आधा भरा, आधा ख़ाली — Lead-acid का नियम",
      meaning: "50% DoD से नीचे मत ले जाओ।",
    },
    {
      trick: "C20 ज़्यादा दिखाए, C10 सच बताए",
      meaning: "Same C-rating पर ही capacity compare करो।",
    },
    {
      trick: "नल का पानी = battery की मौत",
      meaning: "सिर्फ़ distilled पानी।",
    },
  ],

  glossary: [
    { term: "Tubular Battery", meaning: "Tube के आकार की positive plates वाली Lead-acid battery — deep cycle के लिए बेहतर।" },
    { term: "Flooded Battery", meaning: "जिसमें distilled पानी डालना पड़ता है।" },
    { term: "SMF / VRLA", meaning: "Sealed Maintenance Free / Valve Regulated Lead-acid — पानी नहीं डालना पड़ता।" },
    { term: "Electrolyte", meaning: "Battery के अंदर का acid-पानी का घोल।" },
    { term: "C10 / C20 Rating", meaning: "10 या 20 घंटे में discharge पर मापा गया Ah।" },
    { term: "Sulfation", meaning: "लंबे समय partially charged रहने से plates पर जमने वाली परत — capacity घटाती है।" },
    { term: "Pro-rata Warranty", meaning: "Warranty जिसमें समय बीतने के साथ replacement पर discount घटता जाता है।" },
  ],

  flashcards: [
    { front: "Tubular Lead-acid का safe DoD?", back: "लगभग 50%।" },
    { front: "Flooded vs SMF?", back: "Flooded में distilled पानी डालना पड़ता है; SMF sealed और maintenance-free।" },
    { front: "C10 vs C20 — कौन सा Ah ज़्यादा दिखाता है?", back: "C20 — धीमे discharge पर ज़्यादा Ah मिलता है।" },
    { front: "150Ah 12V Tubular का usable?", back: "1.8 kWh × 50% ≈ 0.9 kWh।" },
    { front: "Lead-acid का ideal customer?", back: "Tight बजट, छोटा load, maintenance की आदत, जगह की दिक्कत नहीं।" },
  ],

  quiz: [
    {
      question: "Tubular battery में 'Tubular' किसे कहते हैं?",
      options: [
        "Battery का गोल डिब्बा",
        "Tube के आकार की positive plates",
        "पानी डालने की नली",
        "Battery का तार",
      ],
      answer: 1,
      explanation: "Positive plates tubular gauntlets में होती हैं — deep cycling के लिए बेहतर।",
    },
    {
      question: "Flooded Lead-acid battery में कौन सा पानी डालना चाहिए?",
      options: ["नल का पानी", "RO पानी", "Distilled पानी", "कोई भी पानी"],
      answer: 2,
      explanation: "सिर्फ़ distilled पानी — नल के पानी के minerals battery को नुकसान पहुँचाते हैं।",
    },
    {
      question: "दो batteries: A = 150Ah @ C20, B = 150Ah @ C10। असल में किसकी capacity ज़्यादा है?",
      options: ["A", "B", "दोनों बराबर", "पता नहीं चल सकता"],
      answer: 1,
      explanation: "C10 तेज़ discharge rate है; उस पर भी 150Ah देने वाली battery (B) असल में बड़ी है।",
    },
    {
      question: "12V 200Ah Tubular battery की usable capacity (50% DoD) लगभग?",
      options: ["2.4 kWh", "1.2 kWh", "0.6 kWh", "4.8 kWh"],
      answer: 1,
      explanation: "12 × 200 ÷ 1000 = 2.4 kWh nominal × 50% = 1.2 kWh usable।",
    },
    {
      question: "Budget-tight customer Tubular चाहता है। सही approach?",
      options: [
        "'Tubular बेकार है, Lithium लो'",
        "Tubular की शर्तें (DoD, maintenance) बताकर, दोनों options के quotations देना",
        "बिना कुछ बताए Tubular बेच देना",
        "Customer को मना कर देना",
      ],
      answer: 1,
      explanation: "Honest trade-off + दोनों options = customer का informed decision।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Lead-acid और Lithium का फ़र्क़ ट्रैक्टर-गाड़ी analogy से समझाओ।",
      hint: "Cost, maintenance, life।",
    },
    {
      type: "calculation",
      question: "24V 150Ah Tubular bank की nominal और usable capacity निकालो।",
      hint: "24 × 150 ÷ 1000, फिर × 0.5।",
    },
    {
      type: "verbal",
      question: "किस customer को flooded Tubular recommend नहीं करोगे, और क्यों?",
      hint: "जो maintenance भूल जाए, या ventilation की जगह न हो।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर या पड़ोस की inverter battery का label पढ़ो — voltage, Ah, C-rating, type (flooded/SMF) note करो।",
    "**3 दिन बाद:** लेसन 35, 40, 41 के flashcards साथ revise करो; Lead-acid vs Lithium की अपनी table बनाओ (Phase 3 cheat-sheet में जोड़ो)।",
    "**7 दिन बाद:** Mohan Lal example का right version roleplay करो।",
  ],

  roleplay: {
    persona: "Geeta Devi, Bihar — छोटे शहर में घर, बेटा बाहर नौकरी करता है, घर में अकेली रहती हैं, पड़ोसी के यहाँ Tubular battery देखी है।",
    setup:
      "Geeta जी कहती हैं: 'मेरे पड़ोसी के यहाँ वो पानी वाली battery है, सस्ती है। मुझे भी वही लगवा दो। बेटा पैसे भेजेगा, ज़्यादा ख़र्च नहीं करना।'",
    customerOpening:
      "मेरे पड़ोसी के यहाँ वो पानी वाली battery है, सस्ती है। मुझे भी वही लगवा दो।",
    yourTask: [
      "उनके बजट और पसंद को respect करो।",
      "Maintenance (पानी डालना, check करना) के बारे में पूछो — क्या वो या कोई और ये नियमित कर पाएगा?",
      "अगर maintenance मुश्किल लगे, तो SMF या Lithium का option honestly बताओ, बिना pressure।",
      "बेटे को भी quotation और जानकारी भेजने का offer दो — decision में परिवार शामिल।",
    ],
    evaluation: [
      "क्या customer की life situation (अकेली, maintenance) को समझकर बात की?",
      "क्या बिना pressure के alternatives बताए?",
      "क्या बजट को respect किया?",
    ],
  },

  summary: [
    "Tubular Lead-acid battery सस्ती, भरोसेमंद और हर जगह service वाली है — लेकिन भारी और maintenance माँगती है।",
    "Flooded में distilled पानी और ventilation ज़रूरी; SMF/VRLA maintenance-free लेकिन महँगी।",
    "Safe DoD ~50%, इसलिए usable capacity nominal की लगभग आधी।",
    "Capacity compare करते वक्त C-rating (C10/C20) ज़रूर देखो।",
    "Lead-acid को नीचा मत दिखाओ — tight बजट वाले सही customer के लिए यह आज भी सही choice है।",
  ],

  nextPreview:
    "लेसन 42 — 'केबल्स (DC / AC)': अब system को जोड़ने वाली नसें — DC solar cable vs AC cable, cable size (sq mm) क्यों मायने रखता है, voltage drop, copper vs aluminium, UV-resistant cable क्यों ज़रूरी है, और customer को 'सस्ती cable' के ख़तरे कैसे समझाएँ। आगे बढ़ने से पहले: लेसन 41 का quiz 80%+ से पास करो और Geeta Devi roleplay एक बार practice करो।",
};

export default lesson;
