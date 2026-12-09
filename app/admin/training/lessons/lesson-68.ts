import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 68,
  title: "रेज़िडेंशियल कस्टमर",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "Residential (घर वाले) customer की buying behaviour समझना।",
    "घर में decision कौन लेता है — परिवार के अलग-अलग influencers पहचानना।",
    "Residential customer के मुख्य pain points और buying triggers जानना।",
    "आम डर और objections को पहचानना और empathy से handle करना।",
    "Residential customer के साथ भरोसेमंद, परिवार-केंद्रित बातचीत का तरीका सीखना।",
  ],

  whyMatters: [
    "Rooftop solar में सबसे ज़्यादा leads residential होती हैं — ख़ासकर subsidy schemes के बाद।",
    "Residential customer के लिए solar एक बड़ा, अक्सर पहली बार का, परिवार का फ़ैसला है — जैसे car या AC ख़रीदना, लेकिन ज़्यादा महँगा और लंबे समय का।",
    "Phase 1 की customer psychology (लेसन 4-8) और Phase 4 के calculations — यहाँ दोनों एक साथ काम आते हैं।",
    "अगर आप सिर्फ़ technical बात करो और परिवार के emotional concerns miss करो, तो deal 'सोचकर बताएँगे' पर अटक जाती है।",
  ],

  simple: [
    "Residential customer को सोचो **एक परिवार जो नया घर का सामान ले रहा है**।",
    "पैसा अक्सर एक व्यक्ति देता है, लेकिन राय सबकी होती है — पति, पत्नी, बच्चे, माता-पिता, कभी-कभी 'technical' रिश्तेदार या पड़ोसी।",
    "उनका सवाल सिर्फ़ 'कितना सस्ता?' नहीं — बल्कि 'भरोसेमंद है?', 'छत ख़राब तो नहीं होगी?', 'बाद में कोई सुनेगा?'",
    "बिल कम करना (logic) और परिवार की सुरक्षा/सुविधा (emotion) — दोनों साथ चलते हैं।",
    "आपका काम: पूरे परिवार का भरोसा जीतना, सिर्फ़ एक व्यक्ति का नहीं।",
  ],

  professional: [
    {
      point: "Decision-Making Unit (DMU)",
      detail:
        "घर में अक्सर: Economic buyer (पैसा देने वाला), Influencers (spouse, बड़े-बुज़ुर्ग, बच्चे जो online research करते हैं), Technical advisor (कोई इंजीनियर रिश्तेदार/दोस्त), Users (जो रोज़ इस्तेमाल करेंगे)। पूछो: 'इस फ़ैसले में और कौन-कौन शामिल होगा?' — और उन्हें बातचीत में शामिल करो (लेसन 67 roleplay)।",
    },
    {
      point: "मुख्य Pain Points",
      detail:
        "बढ़ता बिजली bill (ख़ासकर गर्मी में — लेसन 52), power cuts (backup की चाहत — लेसन 39), बिजली rate बढ़ने का डर, बच्चों/बुज़ुर्गों की सुविधा (AC, पंखे), पर्यावरण के लिए कुछ करने की इच्छा, पड़ोसी ने लगवाया है (social proof)।",
    },
    {
      point: "Buying Triggers",
      detail:
        "गर्मी का भारी bill, subsidy की जानकारी (लेसन 65), नया घर/renovation, retirement planning (fixed income — लेसन 63 roleplay), EV ख़रीदना, पड़ोसी/रिश्तेदार की सफल installation, power cut की परेशानी।",
    },
    {
      point: "आम डर (Fears)",
      detail:
        "पैसा डूबने का डर (fraud vendors की ख़बरें), छत में leakage (लेसन 47), subsidy न मिलने का डर (लेसन 65), after-sales में कोई न सुने, technology समझ न आना, 'बाद में और सस्ता होगा' वाला इंतज़ार, घर बेचने/बदलने की संभावना।",
    },
    {
      point: "Residential Customer की Communication Style",
      detail:
        "आसान भाषा (jargon नहीं), analogies (लेसन 33, 35, 36...), उनके अपने bill के numbers (लेसन 53), social proof (इलाक़े के installations — customer permission से), पूरे परिवार के सवालों का धैर्य से जवाब, WhatsApp पर photos/videos/documents, और follow-up में धैर्य — decision में हफ़्ते लग सकते हैं।",
    },
    {
      point: "Common System Fit",
      detail:
        "शहर में कम power cut → अक्सर On-grid (लेसन 37); बार-बार power cut → Hybrid पर विचार (लेसन 39); subsidy eligible → DCR panels (लेसन 65); छत shared/छोटी → size limits (लेसन 58)। Recommendation हमेशा उनकी ज़रूरत से — upsell नहीं।",
    },
  ],

  visualAnalogy: {
    text: [
      "Residential customer = परिवार जो नया घर का सामान ले रहा है — पैसा एक का, राय सबकी।",
      "Logic (bill) + Emotion (सुरक्षा, सुविधा, भरोसा) — दोनों साथ।",
      "पूरे परिवार का भरोसा = deal।",
    ],
    diagram: `
   RESIDENTIAL DECISION-MAKING UNIT
                 ┌──────────────────┐
                 │  ECONOMIC BUYER  │  (पैसा — अक्सर घर का मुखिया)
                 └────────┬─────────┘
       ┌──────────────────┼──────────────────┐
   ┌───▼────┐      ┌──────▼──────┐     ┌──────▼──────┐
   │ SPOUSE │      │ बड़े-बुज़ुर्ग │     │ बच्चे        │
   │(safety,│      │(भरोसा, पैसा) │     │(online       │
   │ budget)│      └─────────────┘     │ research)    │
   └────────┘                          └─────────────┘
                 ┌──────────────────┐
                 │ TECHNICAL ADVISOR│ (इंजीनियर रिश्तेदार/पड़ोसी)
                 └──────────────────┘

   PAIN POINTS            TRIGGERS              FEARS
   • बढ़ता bill           • गर्मी का bill        • पैसा डूबना
   • Power cut            • Subsidy news         • छत leakage
   • Rate बढ़ना            • नया घर / EV          • Subsidy न मिलना
   • परिवार की सुविधा       • पड़ोसी ने लगवाया     • After-sales
    `,
  },

  solarExample: [
    "Sharma परिवार: पति ने enquiry की, पत्नी leakage से डरी हुई, बेटा YouTube पर TOPCon देख रहा था। Call में तीनों के सवाल अलग-अलग जवाब दिए — leakage पर waterproofing process (लेसन 47), बेटे को datasheet (लेसन 32) — deal 1 हफ़्ते में।",
    "Retired couple: decision धीरे, भरोसा सबसे ज़रूरी — इलाक़े के 2 installed customers का reference (उनकी permission से) दिया, office visit करवाई।",
    "Young IT couple: सब online — WhatsApp पर quotation PDF, generation simulation, monitoring app demo video; decision तेज़।",
  ],

  realLifeExample: [
    "परिवार का car ख़रीदना: पिता budget, माँ safety, बच्चे features देखते हैं — salesman सबसे बात करता है।",
    "शादी का venue चुनना — कई लोग, कई राय, भरोसा सबसे ज़रूरी।",
  ],

  salesExample: {
    context:
      "Customer Rakesh Sharma (Lucknow) ने enquiry की। Call पर कहते हैं: 'Price ठीक है, लेकिन मेरी पत्नी को डर है कि छत में छेद से पानी टपकेगा, और मेरे पिताजी कहते हैं ये सब fraud कंपनियाँ हैं।'",
    wrong: [
      { speaker: "कस्टमर", text: "पत्नी को leakage का डर है, पिताजी कहते हैं fraud कंपनियाँ हैं।" },
      { speaker: "सेल्सपर्सन", text: "Sir, आप ही decide कर लीजिए, ऐसा कुछ नहीं होता। आज booking करेंगे तो discount मिलेगा।" },
    ],
    wrongDebrief:
      "परिवार के concerns dismiss किए, decision-maker को अलग करने की कोशिश की, और pressure (discount deadline) डाला — परिवार का भरोसा पूरी तरह टूटेगा।",
    right: [
      { speaker: "कस्टमर", text: "पत्नी को leakage का डर है, पिताजी कहते हैं fraud कंपनियाँ हैं।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, दोनों की चिंता बिल्कुल जायज़ है — इतना बड़ा फ़ैसला है, सवाल होने ही चाहिए। क्या मैं madam और पिताजी से भी 10 मिनट बात कर सकता हूँ? या आप चाहें तो हमारा technical person घर आकर छत देखकर दिखा दे कि anchoring और waterproofing कैसे होती है।",
      },
      { speaker: "कस्टमर", text: "ठीक है, शनिवार को सब घर पर होंगे।" },
      {
        speaker: "सेल्सपर्सन",
        text: "बढ़िया। पिताजी के लिए मैं company के registration/documents, हमारे पुराने installations के photos और — उनकी permission से — आपके इलाक़े के 1-2 customers का reference भी लेकर आऊँगा, ताकि वो ख़ुद बात कर सकें। Madam के लिए waterproofing का process और उसकी warranty terms लिखित में।",
      },
    ],
    rightDebrief:
      "परिवार के concerns validate किए, सबको शामिल किया, हर व्यक्ति के डर का specific जवाब (documents, references, waterproofing process) दिया, और pressure नहीं डाला।",
  },

  mistakes: [
    {
      mistake: "सिर्फ़ caller से बात करना, बाकी परिवार को ignore",
      fix: "पूछो 'और कौन decide करेगा?' — सबको शामिल करो।",
    },
    {
      mistake: "डर को dismiss करना ('ऐसा कुछ नहीं होता')",
      fix: "Validate करो, specific proof/process दो।",
    },
    {
      mistake: "Technical jargon",
      fix: "आसान भाषा और analogies।",
    },
    {
      mistake: "Discount deadline से pressure",
      fix: "Residential decisions में समय लगता है — धैर्य से follow-up।",
    },
    {
      mistake: "हर घर में Hybrid/बड़ा system upsell",
      fix: "ज़रूरत से recommendation (power cut, बजट, छत)।",
    },
  ],

  bestPractices: [
    "पहली call में ही decision-makers पूछो।",
    "हर family member का concern note करो और अलग से address करो।",
    "Social proof — local installations, testimonials (permission से)।",
    "WhatsApp पर photos, videos, documents — परिवार के साथ share करने लायक।",
    "Follow-up schedule धैर्य से — हर बार कुछ नया value (जानकारी, reference)।",
  ],

  takeaways: [
    "Residential decision परिवार का होता है — पैसा एक का, राय सबकी।",
    "Pain points: bill, power cut, rate बढ़ना, परिवार की सुविधा।",
    "Triggers: गर्मी का bill, subsidy, नया घर/EV, पड़ोसी का अनुभव।",
    "Fears: पैसा डूबना, leakage, subsidy, after-sales — empathy और proof से।",
    "आसान भाषा, उनके bill के numbers, social proof, और धैर्य।",
  ],

  memoryTricks: [
    {
      trick: "पैसा एक का, राय सबकी",
      meaning: "पूरी family को शामिल करो।",
    },
    {
      trick: "Bill + भरोसा",
      meaning: "Logic और emotion दोनों।",
    },
    {
      trick: "डर = सवाल, बाधा नहीं",
      meaning: "हर डर का specific proof से जवाब।",
    },
  ],

  glossary: [
    { term: "Residential Customer", meaning: "घर (domestic connection) के लिए solar लेने वाला customer।" },
    { term: "Decision-Making Unit (DMU)", meaning: "फ़ैसले में शामिल सभी लोग — buyer, influencers, advisors।" },
    { term: "Economic Buyer", meaning: "जो आख़िर में पैसा देता है।" },
    { term: "Influencer", meaning: "जिसकी राय फ़ैसले को प्रभावित करती है।" },
    { term: "Pain Point", meaning: "Customer की मुख्य परेशानी।" },
    { term: "Buying Trigger", meaning: "वो घटना जो ख़रीदने का फ़ैसला शुरू करवाती है।" },
    { term: "Social Proof", meaning: "दूसरों के अनुभव/installations से बनने वाला भरोसा।" },
  ],

  flashcards: [
    { front: "Residential DMU में कौन-कौन?", back: "Economic buyer, spouse, बड़े-बुज़ुर्ग, बच्चे, technical advisor।" },
    { front: "Residential के 4 pain points?", back: "बढ़ता bill, power cut, rate बढ़ना, परिवार की सुविधा।" },
    { front: "Residential के 4 आम डर?", back: "पैसा डूबना, leakage, subsidy, after-sales।" },
    { front: "पहली call में ज़रूरी सवाल?", back: "'इस फ़ैसले में और कौन शामिल होगा?'" },
    { front: "Social proof कैसे दें?", back: "Local installations, references — customer permission से।" },
  ],

  quiz: [
    {
      question: "Residential solar decision आमतौर पर किसका होता है?",
      options: ["सिर्फ़ caller का", "पूरे परिवार का (DMU)", "Salesperson का", "DISCOM का"],
      answer: 1,
      explanation: "पैसा एक का, राय सबकी।",
    },
    {
      question: "पत्नी को leakage का डर — सबसे सही approach?",
      options: [
        "'ऐसा कुछ नहीं होता'",
        "Concern validate करके waterproofing process और warranty terms दिखाना",
        "पति से अकेले deal करना",
        "Discount देना",
      ],
      answer: 1,
      explanation: "Specific process + लिखित proof।",
    },
    {
      question: "इनमें से buying trigger कौन सा है?",
      options: ["गर्मी का भारी bill", "Panel का रंग", "Salesperson का नाम", "Weekend"],
      answer: 0,
      explanation: "भारी bill decision शुरू करवाता है।",
    },
    {
      question: "पिताजी को लगता है 'solar companies fraud हैं' — क्या दोगे?",
      options: [
        "Argument",
        "Company documents, installation photos, local references (permission से)",
        "Discount",
        "कुछ नहीं",
      ],
      answer: 1,
      explanation: "Proof से trust।",
    },
    {
      question: "Residential customer के साथ follow-up का सही तरीका?",
      options: [
        "रोज़ 3 calls, pressure",
        "धैर्य से, हर बार नई value (जानकारी, reference)",
        "एक बार call, फिर भूल जाओ",
        "सिर्फ़ discount offers",
      ],
      answer: 1,
      explanation: "Residential decisions में समय लगता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Residential DMU के 5 roles और हर एक की मुख्य चिंता बताओ।",
      hint: "Buyer-पैसा, spouse-safety, बुज़ुर्ग-भरोसा, बच्चे-features, advisor-technical।",
    },
    {
      type: "roleplay",
      question: "'और कौन-कौन decide करेगा?' — यह सवाल politely कैसे पूछोगे?",
      hint: "Respectful, परिवार के फ़ैसले का सम्मान।",
    },
    {
      type: "verbal",
      question: "Residential customer के 4 डर और हर एक का proof-based जवाब।",
      hint: "Documents, references, waterproofing, subsidy process, AMC।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने परिवार/दोस्तों में से 3 लोगों से पूछो: 'अगर solar लगवाएँ तो सबसे बड़ा डर क्या होगा?' — नोट करो।",
    "**3 दिन बाद:** Residential के 5 सबसे आम सवालों के आसान, honest जवाब लिखो।",
    "**7 दिन बाद:** Sharma परिवार example का right version roleplay करो — 3 colleagues अलग family members बनें।",
    "**Spaced repetition:** लेसन 4 (customer psychology), 6 (emotional vs logical), 7 (trust) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Gupta परिवार, Agra — पिता (budget), माँ (power cut में fridge/पंखा), बेटी (engineering student, बहुत सवाल), सब एक साथ video call पर।",
    setup:
      "Video call पर तीनों हैं। पिता: 'कितना लगेगा?', माँ: 'Power cut में चलेगा?', बेटी: 'आप कौन से panels दे रहे हो, TOPCon या PERC? और inverter का MPPT range?'",
    customerOpening:
      "कितना लगेगा? Power cut में चलेगा? और आप कौन से panels दे रहे हो — TOPCon या PERC?",
    yourTask: [
      "तीनों के सवालों को बारी-बारी, सम्मान से जवाब दो।",
      "पिता: bill से size और cost range, payback (लेसन 63)।",
      "माँ: On-grid में power cut में बंद (लेसन 37); backup चाहिए तो Hybrid का option और cost (लेसन 39)।",
      "बेटी: technical जवाब + datasheet भेजने का offer (लेसन 32, 56)।",
      "आख़िर में summary दो और अगला step (site survey) सबकी सहमति से तय करो।",
    ],
    evaluation: [
      "क्या तीनों को बराबर सम्मान और attention दिया?",
      "क्या हर व्यक्ति की भाषा/level के हिसाब से जवाब दिया?",
      "क्या on-grid backup के बारे में honest रहे?",
    ],
  },

  summary: [
    "Residential solar परिवार का फ़ैसला है — पैसा एक व्यक्ति का, राय सबकी।",
    "मुख्य pain points: बढ़ता bill, power cut, rate बढ़ने का डर, परिवार की सुविधा।",
    "Triggers: गर्मी का bill, subsidy, नया घर/EV, पड़ोसी की installation।",
    "डर (पैसा, leakage, subsidy, after-sales) को validate करके specific proof से जवाब दो।",
    "आसान भाषा, उनके अपने numbers, social proof और धैर्य — residential selling की चाबी।",
  ],

  nextPreview:
    "लेसन 69 — 'कमर्शियल कस्टमर': दुकान, office, showroom, छोटे business — इनकी buying behaviour घर से अलग कैसे है: ROI और cash flow पर फ़ोकस, दिन में ज़्यादा load (self-consumption), GST/depreciation जैसे business angles (टीम/CA से confirm), decision-makers (owner, partner, accountant), और business language में बात करना। आगे बढ़ने से पहले: लेसन 68 का quiz 80%+ से पास करो और Gupta परिवार roleplay एक बार practice करो।",
};

export default lesson;
