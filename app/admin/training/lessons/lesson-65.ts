import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 65,
  title: "सब्सिडी इम्पैक्ट",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "Rooftop solar subsidy (जैसे PM Surya Ghar जैसी central scheme, और state schemes) का basic concept समझना।",
    "Eligibility की आम शर्तें पहचानना — category, system type, panels (DCR/ALMM), vendor/process requirements।",
    "Subsidy का net cost और payback पर असर calculate करना — with vs without।",
    "Subsidy credit का आम process और timeline का basic समझना — 'upfront discount' vs 'बाद में account में'।",
    "Subsidy की बात बिना overpromise किए करना — हमेशा current rules टीम से।",
  ],

  whyMatters: [
    "बहुत से residential customers के लिए subsidy decision का सबसे बड़ा factor है — payback को काफ़ी छोटा कर सकती है (लेसन 63)।",
    "Subsidy के बारे में ग़लत जानकारी सबसे ज़्यादा complaints और disputes का कारण बनती है — 'आपने कहा था subsidy मिलेगी!'",
    "Scheme rules, amounts, eligibility और process समय-समय पर बदलते हैं — इसलिए आपका काम rules रटना नहीं, बल्कि सही सवाल पूछना और टीम से confirm करना है।",
    "सस्ता non-compliant panel (non-DCR/non-ALMM) subsidy reject करवा सकता है — लेसन 32 और 49 का सबक यहीं काम आता है।",
  ],

  simple: [
    "Subsidy को सोचो **सरकार की तरफ़ से एक 'cashback'** की तरह — लेकिन शर्तों के साथ।",
    "Shopping app का cashback: सिर्फ़ कुछ products पर, कुछ customers के लिए, और कभी-कभी कुछ दिन बाद account में आता है।",
    "Solar subsidy भी: आमतौर पर कुछ categories (जैसे residential) के लिए, कुछ तरह के systems और panels पर, सही process फ़ॉलो करने पर — और अक्सर installation के बाद credit होती है।",
    "शर्त पूरी नहीं हुई = cashback नहीं।",
    "इसलिए: 'Subsidy मिलेगी' नहीं, बल्कि 'अगर आप eligible हैं और सारी शर्तें पूरी हों, तो subsidy मिल सकती है' — और exact amount टीम से।",
  ],

  professional: [
    {
      point: "Subsidy क्या है",
      detail:
        "Government (central और/या state) द्वारा rooftop solar की लागत का एक हिस्सा वहन करना — आमतौर पर 'Central Financial Assistance (CFA)' जैसे नामों से। भारत में residential rooftop के लिए PM Surya Ghar जैसी central scheme है; कुछ states अलग से अतिरिक्त support देते हैं। Amount अक्सर system size (kW) के slabs से जुड़ा और एक ऊपरी सीमा तक होता है। Exact amounts, slabs और validity — हमेशा current official rules/टीम से।",
    },
    {
      point: "Eligibility की आम शर्तें (rules बदल सकते हैं)",
      detail:
        "1) Category — अक्सर residential/domestic connection (commercial/industrial आमतौर पर अलग), 2) System type — अक्सर grid-connected rooftop, 3) Panels — domestic content (DCR) और approved list (ALMM) जैसी requirements (लेसन 32), 4) Registered/empanelled vendor और official portal पर application, 5) DISCOM की technical feasibility और net metering, 6) Inspection/commissioning। हर condition टीम से confirm करो।",
    },
    {
      point: "Process और Timeline (generic)",
      detail:
        "आम flow: Portal registration → Application → DISCOM feasibility → Installation (eligible components के साथ) → Net meter + inspection/commissioning → Documents upload → Subsidy release (अक्सर customer के bank account में)। Timeline हफ़्तों से महीनों तक हो सकती है। इसलिए customer को आमतौर पर पहले पूरा/बड़ा हिस्सा भुगतान करना पड़ सकता है — financing/payment structure टीम से।",
    },
    {
      point: "Net Cost और Payback पर असर",
      detail:
        "Net Cost = System Cost − Subsidy। Payback = Net Cost ÷ Annual Savings (लेसन 63)। उदाहरण (illustrative): ₹2,00,000 system, ₹78,000 subsidy (मान लो), savings ₹30,000/yr → with: 1,22,000 ÷ 30,000 ≈ 4.1 साल; without: 2,00,000 ÷ 30,000 ≈ 6.7 साल। Customer को दोनों scenarios दिखाओ जब तक eligibility confirm न हो।",
    },
    {
      point: "DCR Panels का Cost Trade-off",
      detail:
        "Subsidy के लिए ज़रूरी DCR panels non-DCR से महँगे हो सकते हैं। फिर भी subsidy अक्सर उस अंतर से ज़्यादा होती है — लेकिन calculation हर case में करो: (DCR system cost − subsidy) vs (non-DCR system cost, no subsidy)। Honest comparison।",
    },
    {
      point: "Subsidy और System Size",
      detail:
        "Subsidy अक्सर एक तय kW तक ही (या slabs में) मिलती है — उससे बड़े system का extra हिस्सा subsidy के बिना। इसलिए 'subsidy के लिए बड़ा लगाओ' logic हमेशा सही नहीं; sizing consumption के हिसाब से (लेसन 55, 64)।",
    },
  ],

  visualAnalogy: {
    text: [
      "Subsidy = शर्तों वाला सरकारी cashback।",
      "शर्त पूरी नहीं = cashback नहीं।",
      "Cashback अक्सर बाद में account में — पहले भुगतान।",
    ],
    diagram: `
   SUBSIDY IMPACT (illustrative numbers — असली rules टीम से)
   ┌──────────────────────────────┬────────────┬────────────┐
   │                              │ WITH       │ WITHOUT    │
   ├──────────────────────────────┼────────────┼────────────┤
   │ System cost                  │ ₹2,00,000  │ ₹2,00,000  │
   │ Subsidy (if eligible)        │ −₹78,000   │      —     │
   │ Net cost                     │ ₹1,22,000  │ ₹2,00,000  │
   │ Annual savings               │ ₹30,000    │ ₹30,000    │
   │ Payback                      │ ~4.1 yr    │ ~6.7 yr    │
   └──────────────────────────────┴────────────┴────────────┘

   ELIGIBILITY CHECKLIST (confirm with team)
   [ ] Category (residential?)      [ ] Grid-connected rooftop?
   [ ] DCR / ALMM panels?           [ ] Registered vendor + portal?
   [ ] DISCOM feasibility + net meter   [ ] Size within scheme limits?

   GENERIC FLOW
   Register → Apply → Feasibility → Install → Net meter + Inspect
   → Documents → 💰 Subsidy credit (हफ़्तों–महीनों में)
    `,
  },

  solarExample: [
    "Residential customer, 3 kWp, DCR panels, सारा process portal पर — subsidy credit हुई; customer को पहले से timeline बताई थी, तो कोई complaint नहीं।",
    "Customer ने सस्ते non-DCR panels माँगे — calculation दिखाया कि DCR + subsidy का net cost कम पड़ रहा है; customer ने DCR चुना।",
    "Commercial दुकान ने residential scheme की subsidy माँगी — टीम से confirm कराया कि category eligible नहीं; honest जवाब देकर without-subsidy ROI दिखाया।",
    "Customer ने subsidy के लिए 10 kW लगाना चाहा, जबकि consumption ~3 kW का — बताया कि subsidy की ऊपरी सीमा के बाद extra हिस्सा पूरा अपने पैसे से और net metering credit का सीमित फ़ायदा।",
  ],

  realLifeExample: [
    "Shopping app का bank-card cashback — सिर्फ़ eligible card, minimum order, और 30-90 दिन में credit।",
    "Scholarship — शर्तें (marks, income) पूरी हों, सही form, सही समय पर — तभी मिलती है।",
  ],

  salesExample: {
    context:
      "Customer Seema Yadav (Lucknow), residential, 3 kWp: 'मेरे भाई ने बताया सरकार solar पर बहुत सारी subsidy देती है। आप subsidy काटकर ही price बताओ।'",
    wrong: [
      { speaker: "कस्टमर", text: "Subsidy काटकर ही price बताओ।" },
      { speaker: "सेल्सपर्सन", text: "जी madam, subsidy पक्का मिलेगी, बस इतना ही देना है।" },
    ],
    wrongDebrief:
      "Eligibility check किए बिना 'पक्का' कहा, और subsidy-minus price बताया — customer सोचेगी उसे सिर्फ़ उतना ही देना है, जबकि subsidy अक्सर बाद में credit होती है। Reject हुई तो पूरा dispute।",
    right: [
      { speaker: "कस्टमर", text: "Subsidy काटकर ही price बताओ।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, बिल्कुल — residential rooftop के लिए सरकार की subsidy scheme है, और आपका घर residential connection पर है, तो अच्छी संभावना है। बस कुछ शर्तें होती हैं: approved DCR panels, official portal पर application, DISCOM approval और inspection। हमारी टीम आपकी eligibility और current subsidy amount confirm करेगी।",
      },
      { speaker: "कस्टमर", text: "और payment कैसे?" },
      {
        speaker: "सेल्सपर्सन",
        text: "आमतौर पर subsidy installation और inspection के बाद सीधे आपके bank account में आती है — कुछ हफ़्ते या महीने लग सकते हैं। इसलिए मैं quotation में दोनों दिखाऊँगा: पूरी system cost, expected subsidy, और net cost — साथ में payment schedule। Payback भी with और without subsidy दोनों दिखाऊँगा ताकि कोई surprise न हो।",
      },
    ],
    rightDebrief:
      "Positive लेकिन conditional, शर्तें साफ़ बताईं, credit timing और payment flow honestly समझाया, quotation में gross/subsidy/net अलग-अलग, और दोनों payback scenarios।",
  },

  mistakes: [
    {
      mistake: "'Subsidy पक्का मिलेगी' — बिना eligibility check",
      fix: "'Eligible होने पर, शर्तें पूरी होने पर' — टीम से confirm।",
    },
    {
      mistake: "Subsidy amount याद से बताना",
      fix: "Current official rules/टीम से — amounts और slabs बदलते हैं।",
    },
    {
      mistake: "सिर्फ़ net price quote करना",
      fix: "Gross cost, expected subsidy, net cost — तीनों अलग, payment schedule के साथ।",
    },
    {
      mistake: "Subsidy के लिए non-DCR/non-approved panels बेच देना",
      fix: "Compliance पहले check (लेसन 32, 49)।",
    },
    {
      mistake: "Subsidy के लालच में oversize",
      fix: "Subsidy limits + consumption-based sizing।",
    },
  ],

  bestPractices: [
    "Subsidy की बात 'शर्तों वाला cashback' analogy से।",
    "Eligibility checklist हर residential lead पर — category, panels, vendor, DISCOM।",
    "Quotation में gross/subsidy/net और payment schedule अलग-अलग।",
    "With/without subsidy payback दोनों।",
    "Timeline (credit में लगने वाला समय) पहले ही बताओ।",
  ],

  takeaways: [
    "Subsidy = शर्तों के साथ government support — rules, amounts, process बदल सकते हैं।",
    "आम शर्तें: residential category, grid-connected, DCR/ALMM panels, registered vendor/portal, DISCOM approval।",
    "Net Cost = System Cost − Subsidy; payback with/without दोनों दिखाओ।",
    "Subsidy अक्सर बाद में credit — payment flow साफ़ बताओ।",
    "Subsidy limits के बाद extra size का फ़ायदा कम — sizing consumption से।",
  ],

  memoryTricks: [
    {
      trick: "Subsidy = शर्तों वाला Cashback",
      meaning: "Eligible + सही process = मिलेगा।",
    },
    {
      trick: "'पक्का' नहीं, 'अगर'",
      meaning: "Eligibility confirm होने तक conditional भाषा।",
    },
    {
      trick: "Gross – Subsidy = Net",
      meaning: "Quotation में तीनों अलग।",
    },
  ],

  glossary: [
    { term: "Subsidy / CFA", meaning: "Government द्वारा system cost का कुछ हिस्सा वहन — Central Financial Assistance।" },
    { term: "PM Surya Ghar", meaning: "Residential rooftop solar के लिए central government scheme (details टीम से)।" },
    { term: "DCR Panels", meaning: "Domestic Content Requirement पूरे करने वाले (भारत में बने cells/modules) panels।" },
    { term: "ALMM", meaning: "Approved List of Models and Manufacturers — approved panel models की सूची।" },
    { term: "Empanelled / Registered Vendor", meaning: "Scheme के तहत installation के लिए registered vendor।" },
    { term: "National Portal", meaning: "Subsidy application और tracking का official online portal।" },
    { term: "Gross vs Net Cost", meaning: "Subsidy से पहले और बाद की cost।" },
  ],

  flashcards: [
    { front: "Subsidy की 5 आम शर्तें?", back: "Residential, grid-connected, DCR/ALMM panels, registered vendor/portal, DISCOM approval।" },
    { front: "₹1,90,000 − ₹78,000 = ?", back: "₹1,12,000 net (illustrative)।" },
    { front: "Subsidy आमतौर पर कब credit?", back: "Installation, net meter और inspection के बाद — हफ़्तों/महीनों में।" },
    { front: "Quotation में subsidy कैसे दिखाएँ?", back: "Gross cost, expected subsidy, net cost — अलग-अलग।" },
    { front: "Non-DCR panel से subsidy?", back: "Requirement हो तो reject हो सकती है — पहले check।" },
  ],

  quiz: [
    {
      question: "System ₹2,10,000, subsidy (मान लो) ₹78,000, savings ₹33,000 — payback with subsidy?",
      options: ["~4 साल", "~6.4 साल", "~2 साल", "~10 साल"],
      answer: 0,
      explanation: "1,32,000 ÷ 33,000 = 4 साल।",
    },
    {
      question: "ऊपर वाले case में without subsidy payback?",
      options: ["~4 साल", "~6.4 साल", "~3 साल", "~12 साल"],
      answer: 1,
      explanation: "2,10,000 ÷ 33,000 ≈ 6.4 साल।",
    },
    {
      question: "Subsidy amount बताने का सही तरीका?",
      options: ["याद से", "Current official rules/टीम से confirm करके", "Competitor से पूछकर", "Guess"],
      answer: 1,
      explanation: "Amounts और rules बदलते रहते हैं।",
    },
    {
      question: "Customer subsidy काटकर price चाहता है — क्या ध्यान रखें?",
      options: [
        "सिर्फ़ net price बताओ",
        "Gross, subsidy, net अलग और credit timing/payment flow साफ़",
        "Subsidy की बात मत करो",
        "Subsidy पक्का बोलो",
      ],
      answer: 1,
      explanation: "Customer को पता हो कि subsidy बाद में आ सकती है।",
    },
    {
      question: "Commercial shop residential subsidy माँगे — सही approach?",
      options: [
        "हाँ बोल दो",
        "टीम से category eligibility confirm; eligible न हो तो honestly बताकर without-subsidy ROI",
        "Residential बताकर apply करो",
        "Call ख़त्म",
      ],
      answer: 1,
      explanation: "ग़लत category दिखाना unethical और risky है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "DCR system ₹2,10,000 (subsidy मान लो ₹78,000) vs non-DCR ₹1,85,000 (subsidy नहीं) — कौन सा net सस्ता? Difference?",
      hint: "1,32,000 vs 1,85,000।",
    },
    {
      type: "verbal",
      question: "Subsidy को 'cashback' analogy से 30 seconds में समझाओ — शर्तें और timing के साथ।",
      hint: "Eligible, process, बाद में credit।",
    },
    {
      type: "roleplay",
      question: "Customer कहे 'subsidy नहीं मिली तो?' — कैसे जवाब दोगे?",
      hint: "Without-subsidy payback पहले से दिखाया; eligibility pre-check; टीम सहायता।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** टीम से current subsidy scheme का official summary (eligibility, slabs, process, timeline) लो — अपनी नोटबुक में लिखो, तारीख़ के साथ।",
    "**3 दिन बाद:** लेसन 63 के अपने practice cases में with/without subsidy table जोड़ो।",
    "**7 दिन बाद:** Seema Yadav example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 32 (DCR/ALMM) और 49 (brand comparison) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Ramesh Gupta, Kanpur — residential, पिछले साल किसी दूसरे vendor के ज़रिए subsidy apply की थी, 8 महीने से नहीं आई, अब आपसे नया system ले रहे हैं (दूसरी छत)।",
    setup:
      "Ramesh जी कहते हैं: 'पिछली बार subsidy का वादा किया था, आज तक नहीं आई। आप कैसे guarantee दोगे कि इस बार मिलेगी?'",
    customerOpening:
      "पिछली बार subsidy का वादा किया था, आज तक नहीं आई। आप कैसे guarantee दोगे कि इस बार मिलेगी?",
    yourTask: [
      "उनकी frustration को empathy से acknowledge करो — पिछले vendor को बुरा मत बोलो।",
      "Honest रहो: subsidy release government process है — guarantee देना आपके हाथ में नहीं।",
      "जो आप कर सकते हो: eligibility pre-check, compliant components, सही documentation, portal status tracking में मदद — टीम से confirm करके।",
      "पिछली application की status check करने में मदद का offer (अगर संभव)।",
      "With और without subsidy दोनों payback दिखाओ ताकि decision subsidy पर पूरी तरह निर्भर न हो।",
    ],
    evaluation: [
      "क्या 'guarantee' देने से बचे?",
      "क्या पिछले vendor को बुरा कहे बिना trust बनाया?",
      "क्या concrete process support (documents, tracking) offer किया?",
    ],
  },

  summary: [
    "Subsidy शर्तों के साथ government support है — amounts, slabs, eligibility और process समय-समय पर बदल सकते हैं।",
    "आम शर्तें: residential category, grid-connected, DCR/ALMM panels, registered vendor/portal, DISCOM approval और inspection।",
    "Net cost और payback पर बड़ा असर — with/without दोनों scenarios दिखाओ।",
    "Subsidy अक्सर installation के बाद credit होती है — gross/subsidy/net और payment flow quotation में साफ़।",
    "कभी 'पक्का' या 'guarantee' नहीं — eligibility और current rules हमेशा टीम से confirm।",
  ],

  nextPreview:
    "लेसन 66 — 'कॉस्ट एस्टिमेशन': Quotation बनने से पहले system की cost कैसे बनती है — panels, inverter, structure, BOS (cables, DB, earthing, SPD), installation, net metering/liaison, transport, GST — per-kW cost का concept, और customer को cost breakup transparent तरीके से समझाना। आगे बढ़ने से पहले: लेसन 65 का quiz 80%+ से पास करो और Ramesh Gupta roleplay एक बार practice करो।",
};

export default lesson;
