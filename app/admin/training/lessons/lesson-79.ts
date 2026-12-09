import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 79,
  title: "बजट कंस्ट्रेंट्स",
  phase: "5",
  duration: "45 मिनट",

  objectives: [
    "असली budget constraint और 'बजट नहीं है' वाले objection का फ़र्क़ पहचानना।",
    "Budget को respectfully समझने वाले सवाल पूछना।",
    "Budget के हिसाब से honest options देना — छोटा system/phase-wise, On-grid vs Hybrid, financing, subsidy (अगर eligible)।",
    "Quality से समझौता किए बिना cost कम करने के valid तरीके और invalid तरीके पहचानना।",
    "Budget-tight customer के साथ बिना pressure, सम्मान से relationship बनाए रखना।",
  ],

  whyMatters: [
    "'बजट नहीं है' सबसे आम बातों में से एक है — कभी यह सच में limited पैसा होता है, कभी value साफ़ न होने का संकेत।",
    "अगर आप हर 'बजट नहीं' को objection मानकर push करो, तो सच्चे budget वाले customer को ठेस पहुँचेगी।",
    "अगर आप हर बार हार मान लो, तो वो customers खो दोगे जिन्हें बस सही option या financing चाहिए थी।",
    "सबसे बड़ा ख़तरा: budget में फिट करने के लिए safety या quality काटना (earthing, SPD, structure, DCR) — यह कभी नहीं।",
  ],

  simple: [
    "Budget constraint को सोचो **घर के लिए fridge ख़रीदने** की तरह।",
    "किसी के पास ₹40,000 हैं, किसी के पास ₹20,000। अच्छा दुकानदार ₹20,000 वाले को ₹40,000 वाला fridge force नहीं करता।",
    "वो पूछता है: 'कितने लोग हैं? क्या ज़रूरी है?' — फिर उस budget में सबसे सही fridge, या EMI का option बताता है।",
    "लेकिन वो ख़राब compressor वाला सस्ता fridge भी नहीं बेचता जो 6 महीने में ख़राब हो।",
    "Solar भी: budget के अंदर सबसे सही और सुरक्षित solution — या phase-wise plan।",
  ],

  professional: [
    {
      point: "Real Constraint vs Objection",
      detail:
        "Real constraint: पैसे सच में limited — retired, छोटा business, अभी दूसरे बड़े खर्च (शादी, पढ़ाई)। संकेत: specific बातें बताते हैं, रुचि बनी रहती है, options पूछते हैं। Objection ('बजट नहीं' as a soft no): value साफ़ नहीं, भरोसा कम, या कोई और चिंता। संकेत: vague, follow-up से बचना। फ़र्क़ के लिए सवाल पूछो (नीचे)। Objection handling Phase 7 में detail में।",
    },
    {
      point: "Budget समझने वाले सवाल",
      detail:
        "'आपने इसके लिए मन में कोई range सोची है?', 'एक साथ payment बेहतर रहेगा या monthly?', 'सबसे ज़रूरी क्या है — bill कम करना या backup?', 'अगर पैसे की बात अलग रखें, तो क्या solar आपको सही लगता है?' (आख़िरी सवाल से पता चलता है असली concern budget है या कुछ और)।",
    },
    {
      point: "Valid Options — Budget के हिसाब से",
      detail:
        "1) Right-size: oversize नहीं, consumption के हिसाब से (लेसन 55) — कई बार 'बड़ा' system ज़रूरी ही नहीं। 2) On-grid vs Hybrid: backup की सच में ज़रूरत न हो तो On-grid काफ़ी सस्ता (लेसन 37, 39)। 3) Phase-wise: अभी छोटा, बाद में expand — inverter/design expansion-ready (टीम से confirm)। 4) Battery choice: Lead-acid vs Lithium trade-off (लेसन 40-41)। 5) Financing/EMI/OPEX (company policy/lender terms)। 6) Subsidy — अगर eligible (लेसन 65)।",
    },
    {
      point: "Invalid तरीके — कभी नहीं",
      detail:
        "Earthing/SPD/LA हटाना (लेसन 43-44), कमज़ोर structure (लेसन 47), घटिया/ग़लत cable (लेसन 42), mismatched connectors (लेसन 45), subsidy के लिए ज़रूरी DCR/ALMM की जगह non-compliant panels चुपचाप (लेसन 65), unrealistic payback दिखाकर budget 'justify' करना। Scope घटाओ तो साफ़ बताओ क्या घटा।",
    },
    {
      point: "Financing को सही तरीके से पेश करना",
      detail:
        "Monthly savings vs EMI तुलना (लेसन 75) — लेकिन interest, tenure, processing fees सहित पूरी cost बताओ; terms lender/company से। 'EMI bill से कम है' तभी कहो जब numbers सच में support करें, और savings estimate की uncertainty भी बताओ।",
    },
    {
      point: "Not Now = Respect",
      detail:
        "अगर सच में अभी budget नहीं, तो सम्मान से स्वीकार करो। Information दो, CRM में note, और future trigger (bonus, गर्मी, नया साल) के आसपास follow-up। आज का 'नहीं' कल का customer या referral बन सकता है।",
    },
  ],

  visualAnalogy: {
    text: [
      "Budget = fridge ख़रीदना — ज़रूरत के हिसाब से सही model, या EMI; घटिया नहीं।",
      "Scope घटाओ, safety नहीं।",
      "'अभी नहीं' का सम्मान = कल का भरोसा।",
    ],
    diagram: `
   "बजट नहीं है" → पहले समझो
            │
   ┌────────▼─────────┐
   │ Clarifying सवाल   │ range? one-time vs monthly? priority?
   └────────┬─────────┘ "पैसे अलग रखें तो solar सही लगता है?"
       ┌────┴─────┐
   REAL CONSTRAINT     SOFT OBJECTION
   (पैसा limited)      (value/trust/other)
       │                    │
   Budget options        Value/trust address
                         (Phase 7)

   VALID OPTIONS                       ✗ NEVER
   ✓ Right-size (no oversize)          ✗ Earthing/SPD/LA हटाना
   ✓ On-grid (अगर backup ज़रूरी नहीं)   ✗ कमज़ोर structure/cable
   ✓ Phase-wise (expansion-ready)      ✗ Non-compliant panels चुपचाप
   ✓ Battery type trade-off            ✗ Fake payback
   ✓ Financing/EMI (full terms)
   ✓ Subsidy (if eligible)
    `,
  },

  solarExample: [
    "Retired couple, ₹1.2 लाख range: consumption के हिसाब से 3 kW काफ़ी निकला (5 kW नहीं) — On-grid + subsidy (eligible) से budget में।",
    "छोटा दुकानदार: Hybrid चाहिए था, लेकिन power cut कम — On-grid अभी, बाद में battery जोड़ने लायक inverter (टीम से confirm) — phase-wise।",
    "Customer ने कहा 'earthing हटाकर सस्ता कर दो' — सम्मान से मना किया, बदले में structure को elevated से flush करने का option दिया (trade-off बताकर)।",
    "Customer जिसके पास अभी सच में पैसे नहीं (बेटी की शादी) — सम्मान से स्वीकार, 6 महीने बाद follow-up; बाद में order आया।",
  ],

  realLifeExample: [
    "Mobile ख़रीदना — budget में best phone, या EMI; लेकिन नक़ली charger नहीं।",
    "घर बनाना — पहले ground floor, बाद में ऊपर की मंज़िल (phase-wise), लेकिन नींव पूरी मज़बूत।",
  ],

  salesExample: {
    context:
      "Customer Mr. Ramesh Tiwari (Kanpur), retired clerk, 5 kW quotation देखकर: 'बहुत महँगा है, इतना बजट नहीं है।'",
    wrong: [
      { speaker: "कस्टमर", text: "बहुत महँगा है, इतना बजट नहीं है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, earthing और structure थोड़ा simple कर देते हैं, ₹20,000 कम हो जाएगा। या फिर आज book करो तो special discount।",
      },
    ],
    wrongDebrief:
      "Safety/quality काटकर budget में फिट किया, और discount pressure डाला — बिना यह समझे कि 5 kW ज़रूरी भी है या नहीं।",
    right: [
      { speaker: "कस्टमर", text: "बहुत महँगा है, इतना बजट नहीं है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "समझ सकता हूँ sir, यह बड़ा खर्च है। क्या आप बताएँगे आपने मन में कोई range सोची है? और एक साथ payment बेहतर रहेगा या monthly?",
      },
      { speaker: "कस्टमर", text: "एक-सवा लाख तक, एक साथ। Pension से जोड़ा है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "ठीक है। मैंने आपके bill दोबारा देखे — आपका average consumption 3 kW के हिसाब से ज़्यादा मेल खाता है; 5 kW शायद ज़रूरत से बड़ा था। 3 kW On-grid, और अगर आप subsidy के लिए eligible हैं (टीम confirm करेगी), तो net cost आपकी range के आसपास आ सकती है। Safety items — earthing, surge protection, अच्छा structure — वही रहेंगे, उनमें कोई कटौती नहीं। मैं revised quotation भेजता हूँ, आप आराम से देखिए।",
      },
    ],
    rightDebrief:
      "Budget respectfully समझा, right-sizing से valid cost reduction, subsidy conditional, safety पर कोई समझौता नहीं, और pressure नहीं।",
  },

  mistakes: [
    {
      mistake: "हर 'बजट नहीं' को push करना",
      fix: "पहले clarifying सवाल — real constraint या objection?",
    },
    {
      mistake: "Safety/quality काटकर price कम करना",
      fix: "Scope घटाओ (size, type, phase), safety कभी नहीं।",
    },
    {
      mistake: "EMI की सिर्फ़ monthly amount बताना",
      fix: "Interest, tenure, fees सहित full terms।",
    },
    {
      mistake: "Budget fit करने के लिए unrealistic payback",
      fix: "Honest numbers (लेसन 63)।",
    },
    {
      mistake: "'अभी नहीं' पर relationship तोड़ देना",
      fix: "सम्मान, CRM note, future follow-up।",
    },
  ],

  bestPractices: [
    "Clarifying सवाल: range, payment mode, priority, 'पैसे अलग रखें तो…'।",
    "Right-size पहले — oversize हटाना सबसे honest cost cut।",
    "Options menu: On-grid/Hybrid, phase-wise, battery type, financing, subsidy।",
    "Scope बदलाव quotation में साफ़ लिखो।",
    "'Not now' customers का CRM follow-up plan।",
  ],

  takeaways: [
    "'बजट नहीं' = real constraint या soft objection — सवालों से पहचानो।",
    "Valid cost options: right-size, On-grid vs Hybrid, phase-wise, battery choice, financing, subsidy।",
    "Safety/quality items कभी नहीं काटने — scope घटाओ, साफ़ बताओ।",
    "Financing की full terms बताओ — सिर्फ़ EMI नहीं।",
    "'अभी नहीं' का सम्मान — future follow-up और referrals।",
  ],

  memoryTricks: [
    {
      trick: "Scope घटाओ, Safety नहीं",
      meaning: "Budget fit का golden rule।",
    },
    {
      trick: "पहले नींव, बाद में मंज़िल",
      meaning: "Phase-wise — लेकिन मज़बूत शुरुआत।",
    },
    {
      trick: "'पैसे अलग रखें तो?'",
      meaning: "Real constraint vs objection पहचानने का सवाल।",
    },
  ],

  glossary: [
    { term: "Budget Constraint", meaning: "Customer के पास पैसे की वास्तविक सीमा।" },
    { term: "Soft Objection", meaning: "'बजट नहीं' जैसी बात जिसके पीछे असली कारण कुछ और हो।" },
    { term: "Right-sizing", meaning: "System को ज़रूरत के हिसाब से सही size पर रखना — oversize नहीं।" },
    { term: "Phase-wise Installation", meaning: "अभी छोटा system, बाद में expand।" },
    { term: "Expansion-ready Design", meaning: "Inverter/design जिसमें बाद में panels/battery जोड़ना आसान हो।" },
    { term: "Tenure", meaning: "Loan/EMI की अवधि।" },
  ],

  flashcards: [
    { front: "Real constraint पहचानने का सवाल?", back: "'पैसे की बात अलग रखें, तो solar सही लगता है?'" },
    { front: "Budget के 6 valid options?", back: "Right-size, On-grid vs Hybrid, phase-wise, battery choice, financing, subsidy।" },
    { front: "Budget के लिए कभी क्या नहीं काटना?", back: "Earthing, SPD/LA, structure, cable quality, compliance।" },
    { front: "Financing बताते वक्त क्या ज़रूरी?", back: "Interest, tenure, fees — full terms।" },
    { front: "'अभी नहीं' पर क्या करें?", back: "सम्मान, CRM note, future follow-up।" },
  ],

  quiz: [
    {
      question: "Customer 'बजट नहीं' कहे — पहला कदम?",
      options: ["Discount", "Clarifying सवाल — range, payment mode, priority", "Call ख़त्म", "Safety items हटाओ"],
      answer: 1,
      explanation: "पहले समझो।",
    },
    {
      question: "सबसे honest cost reduction तरीका अक्सर?",
      options: ["Earthing हटाना", "Right-sizing (oversize हटाना)", "Cheap cable", "Fake payback"],
      answer: 1,
      explanation: "ज़रूरत से बड़ा system हटाना।",
    },
    {
      question: "Backup की सच में ज़रूरत नहीं — budget के लिए?",
      options: ["Hybrid force", "On-grid (काफ़ी सस्ता)", "Off-grid", "दो systems"],
      answer: 1,
      explanation: "Hybrid की battery cost बचती है।",
    },
    {
      question: "Customer कहे 'earthing हटाकर सस्ता कर दो' — सही जवाब?",
      options: [
        "हटा दो",
        "Safety item नहीं हटेगा — दूसरे valid options (size/structure type) trade-off के साथ",
        "Call ख़त्म",
        "डराओ",
      ],
      answer: 1,
      explanation: "Scope घटाओ, safety नहीं।",
    },
    {
      question: "EMI बताते वक्त क्या ग़लत है?",
      options: [
        "Full terms बताना",
        "सिर्फ़ monthly amount बताकर interest/fees छुपाना",
        "Savings vs EMI तुलना",
        "Lender terms confirm करना",
      ],
      answer: 1,
      explanation: "Transparency ज़रूरी।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Real budget constraint और soft objection के 2-2 संकेत बताओ।",
      hint: "Specific बातें/रुचि vs vague/बचना।",
    },
    {
      type: "roleplay",
      question: "'बजट नहीं' पर 4 clarifying सवालों का script लिखो।",
      hint: "Range, payment mode, priority, 'पैसे अलग रखें तो'।",
    },
    {
      type: "verbal",
      question: "Budget fit के 5 valid और 5 invalid तरीके।",
      hint: "Scope vs safety।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** 3 अलग budgets (₹1 लाख, ₹2 लाख, ₹4 लाख) के लिए residential options की list बनाओ — size/type/phase (illustrative)।",
    "**3 दिन बाद:** टीम से company के financing/EMI options और terms समझो — नोट करो।",
    "**7 दिन बाद:** Ramesh Tiwari example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 37, 39 (On-grid/Hybrid), 55 (sizing), 63 (ROI), 65 (subsidy) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mr. Imran Qureshi (Bhopal) — छोटा garment workshop, cash flow tight, कहते हैं 'अभी पैसे नहीं, 6 महीने बाद देखेंगे'।",
    setup:
      "Imran जी: 'Idea अच्छा है, लेकिन अभी cash नहीं है। Season के बाद देखेंगे।'",
    customerOpening:
      "Idea अच्छा है, लेकिन अभी cash नहीं है। Season के बाद देखेंगे।",
    yourTask: [
      "Respectfully पूछो — एक साथ cash की दिक्कत है या कुल cost की?",
      "अगर monthly payment संभव हो, तो financing option (full terms, company/lender policy) और savings vs EMI तुलना।",
      "Right-size और phase-wise option।",
      "अगर अभी सच में नहीं — सम्मान से स्वीकार, season के बाद follow-up date तय, CRM note।",
      "Pressure बिल्कुल नहीं।",
    ],
    evaluation: [
      "क्या constraint का असली nature समझा?",
      "क्या financing को full terms के साथ honestly पेश किया?",
      "क्या 'अभी नहीं' का सम्मान करते हुए follow-up plan बनाया?",
    ],
  },

  summary: [
    "'बजट नहीं' real constraint भी हो सकता है और soft objection भी — clarifying सवालों से पहचानो।",
    "Valid options: right-size, On-grid vs Hybrid, phase-wise, battery choice, financing (full terms), subsidy (अगर eligible)।",
    "Safety और quality items कभी नहीं काटने — scope घटाओ और साफ़ बताओ।",
    "Unrealistic payback या छुपी financing terms से budget 'justify' मत करो।",
    "'अभी नहीं' का सम्मान करो — CRM follow-up से आज का 'नहीं' कल का customer बन सकता है।",
  ],

  nextPreview:
    "लेसन 80 — 'डिसीज़न मेकर्स (कौन “हाँ” बोलेगा?)': Phase 5 का आख़िरी लेसन — हर customer type में असली decision-maker, influencer, gatekeeper और user पहचानना, सही व्यक्ति तक respectfully पहुँचना, सबको शामिल करना, और 'मैं पूछकर बताऊँगा' वाली situation को handle करना। आगे बढ़ने से पहले: लेसन 79 का quiz 80%+ से पास करो और Imran Qureshi roleplay एक बार practice करो।",
};

export default lesson;
