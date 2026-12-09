import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 77,
  title: "पेन पॉइंट्स",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "Pain point का मतलब समझना — surface pain बनाम deeper (असली) pain।",
    "Open-ended और follow-up सवालों से असली परेशानी खोजना।",
    "Active listening — सुनना, दोहराना (paraphrase), confirm करना।",
    "Solar customers के आम pain points को पहचानना — financial, practical, emotional।",
    "Pain को honestly solution से जोड़ना — डर बेचने या बढ़ा-चढ़ाकर बताने के बिना।",
  ],

  whyMatters: [
    "Customer अक्सर पहली बात surface पर कहता है: 'bill ज़्यादा है'। लेकिन असली परेशानी गहरी हो सकती है — 'retirement के बाद fixed income में bill बोझ है' या 'power cut में बच्चे पढ़ नहीं पाते'।",
    "जब आप असली pain समझते हो, तो सही solution (On-grid vs Hybrid, size, financing) recommend कर पाते हो — और customer को लगता है 'इसने मुझे समझा'।",
    "Pain समझे बिना pitch = generic brochure; pain समझकर बात = consultant (लेसन 3)।",
    "लेकिन pain को manipulate करके डर बेचना unethical है — हमारा काम परेशानी का सही हल देना है।",
  ],

  simple: [
    "Pain point को सोचो **doctor के पास जाने** की तरह।",
    "मरीज़ कहता है: 'सिर दर्द है' (surface)।",
    "अच्छा doctor पूछता है: 'कब से? कब होता है? नींद कैसी है? screen कितनी देखते हो?' — और असली कारण खोजता है।",
    "फिर इलाज उस कारण का करता है, सिर्फ़ दर्द की गोली नहीं देता।",
    "Solar salesperson भी: 'bill ज़्यादा है' सुनकर सीधे quotation नहीं — पहले सवाल, फिर समझ, फिर सही solution।",
  ],

  professional: [
    {
      point: "Surface vs Deeper Pain",
      detail:
        "Surface: customer जो पहले कहता है ('bill ज़्यादा', 'power cut होता है')। Deeper: उसका असर और मायने ('गर्मी में ₹6,000 bill से घर का budget बिगड़ता है', 'power cut में मम्मी का BP machine/पापा का oxygen', 'दुकान में power cut से customers चले जाते हैं')। Deeper pain decision का असली motivation होता है।",
    },
    {
      point: "Pain Point Categories (Solar)",
      detail:
        "Financial: बढ़ता bill, बढ़ते rates का डर, diesel खर्च (लेसन 71, 75), business margin। Practical: power cuts, voltage fluctuation, रात में सिंचाई (लेसन 71), generator का शोर/झंझट। Emotional: परिवार की सुविधा/सुरक्षा, बुज़ुर्ग/बच्चे, पर्यावरण की चिंता, 'पड़ोसी आगे निकल गए'। Risk-related: पैसा डूबने का डर, ग़लत vendor (लेसन 68)।",
    },
    {
      point: "सवाल पूछने की तकनीक",
      detail:
        "Open-ended (क्या, कैसे, क्यों, बताइए): 'Bill की सबसे बड़ी परेशानी क्या लगती है?', 'Power cut होने पर क्या-क्या दिक्कत आती है?'। Follow-up (गहराई): 'उससे क्या असर पड़ता है?', 'ऐसा कब-कब होता है?', 'अगर यह हल हो जाए तो क्या फ़र्क़ पड़ेगा?'। Closed (confirm के लिए): 'तो मुख्य चिंता गर्मी का bill और शाम की power cut है — सही?'",
    },
    {
      point: "Active Listening",
      detail:
        "1) पूरा सुनो, बीच में मत काटो, 2) Notes बनाओ, 3) Paraphrase: 'मतलब आपको सबसे ज़्यादा परेशानी … से है', 4) Emotion acknowledge: 'यह सच में परेशान करने वाली बात है', 5) Confirm करो। 70% सुनो, 30% बोलो — ख़ासकर discovery stage में।",
    },
    {
      point: "Pain → Solution (Honestly)",
      detail:
        "हर pain को सही solution से जोड़ो: high bill → On-grid sizing + savings (लेसन 55, 63); power cut → Hybrid/backup (लेसन 39) — cost trade-off के साथ; diesel → solar pump/Hybrid (लेसन 71); fraud fear → documents, references (लेसन 68)। अगर solar उस pain को हल नहीं करता (जैसे On-grid से power cut), तो साफ़ बताओ।",
    },
    {
      point: "Ethics — Pain को Manipulate मत करो",
      detail:
        "Pain बढ़ा-चढ़ाकर डर बेचना ('बिजली rate दोगुने हो जाएँगे अगले साल!', 'अभी नहीं लिया तो बहुत पछताओगे') — unethical। Pain को समझो, सच्चाई से असर बताओ, और customer को decide करने दो। Honest discovery ही long-term trust और referrals लाती है।",
    },
  ],

  visualAnalogy: {
    text: [
      "Pain discovery = अच्छा doctor — लक्षण नहीं, असली कारण।",
      "Surface pain → follow-up सवाल → deeper pain → सही solution।",
      "सुनो 70%, बोलो 30%।",
    ],
    diagram: `
   PAIN DISCOVERY FUNNEL
   ┌──────────────────────────────────────────────┐
   │ SURFACE: "Bill बहुत ज़्यादा आता है"            │  ← customer की पहली बात
   └───────────────────┬──────────────────────────┘
                       │ Open-ended: "सबसे ज़्यादा कब?"
   ┌───────────────────▼──────────────────────┐
   │ DETAIL: "गर्मी में ₹6,000, AC की वजह से"   │
   └───────────────────┬──────────────────────┘
                       │ Follow-up: "इसका क्या असर पड़ता है?"
   ┌───────────────────▼──────────────────┐
   │ DEEPER: "Retired हूँ, pension fixed —  │
   │ गर्मी में budget बिगड़ जाता है"        │  ← असली motivation
   └───────────────────┬──────────────────┘
                       │ Confirm: "मतलब predictable खर्च चाहिए?"
   ┌───────────────────▼──────────────┐
   │ SOLUTION: On-grid sizing,         │
   │ payback, कम upfront options       │  ← honest match
   └──────────────────────────────────┘

   PAIN CATEGORIES
   💰 Financial   ⚡ Practical   ❤ Emotional   ⚠ Risk/Trust
    `,
  },

  solarExample: [
    "Customer: 'bill ज़्यादा है' → सवालों से पता चला: बेटी की board exams, शाम को power cut — असली pain backup। Hybrid का option (cost के साथ) दिया; customer ने छोटे backup के साथ Hybrid चुना।",
    "दुकानदार: 'bill ज़्यादा' → असली pain: power cut में card machine/lights बंद, customers चले जाते हैं। Solution discussion में backup + On-grid का mix।",
    "Retired teacher: 'bill ज़्यादा' → असली pain: fixed pension, predictability। Honest payback और बिना pressure के financing comparison।",
    "Customer: 'power cut' → On-grid चाहते थे (सस्ता) — honestly बताया कि On-grid power cut में बंद होगा (लेसन 37); उनके pain के लिए यह solution नहीं।",
  ],

  realLifeExample: [
    "Mechanic: 'गाड़ी आवाज़ करती है' — अच्छा mechanic पूछता है कब, कहाँ से, कितनी speed पर — फिर सही part ठीक करता है।",
    "Friend की परेशानी सुनते वक्त — बीच में advice नहीं, पहले पूरा सुनना।",
  ],

  salesExample: {
    context:
      "Customer Mr. Suresh Pandey (Varanasi) inbound call: 'मेरा bill बहुत ज़्यादा आता है, solar का rate बताओ।'",
    wrong: [
      { speaker: "कस्टमर", text: "Bill बहुत ज़्यादा आता है, solar का rate बताओ।" },
      { speaker: "सेल्सपर्सन", text: "Sir, 3 kW का system लगेगा, बढ़िया offer चल रहा है, आज ही book कर लीजिए।" },
    ],
    wrongDebrief:
      "बिना discovery के price और pressure। Customer की असली ज़रूरत (शायद backup, शायद budget) पता ही नहीं चली — ग़लत system बिकने या deal खोने का risk।",
    right: [
      { speaker: "कस्टमर", text: "Bill बहुत ज़्यादा आता है, solar का rate बताओ।" },
      {
        speaker: "सेल्सपर्सन",
        text: "ज़रूर sir, सही rate बताने के लिए 2-3 छोटे सवाल — ताकि मैं आपको सही system बताऊँ। Bill लगभग कितना आता है, और सबसे ज़्यादा परेशानी कब होती है?",
      },
      { speaker: "कस्टमर", text: "गर्मी में ₹5,000-6,000। और power cut भी होता है शाम को, 2-3 घंटे।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Power cut में सबसे ज़्यादा क्या दिक्कत आती है?",
      },
      { speaker: "कस्टमर", text: "माँ बीमार रहती हैं, गर्मी में पंखा बंद हो जाए तो बहुत परेशानी।" },
      {
        speaker: "सेल्सपर्सन",
        text: "समझ गया sir — यह सच में परेशानी की बात है। तो मुख्य दो चीज़ें हैं: गर्मी का bill कम करना, और शाम की power cut में माँ के कमरे का पंखा-लाइट चलता रहे — सही? अगर हाँ, तो सिर्फ़ On-grid से power cut का हल नहीं होगा, क्योंकि वो grid जाने पर बंद होता है। आपके लिए Hybrid जिसमें छोटा backup हो, सही रहेगा — थोड़ा महँगा, लेकिन दोनों परेशानियाँ हल। मैं आपके bill से दोनों options की quotation भेजता हूँ, आप compare कर लीजिए।",
      },
    ],
    rightDebrief:
      "Open-ended और follow-up सवालों से deeper pain (बीमार माँ, शाम का power cut) मिला, empathy दिखाई, paraphrase से confirm किया, honest technical बात (On-grid limitation), और दोनों options देकर decision customer पर।",
  },

  mistakes: [
    {
      mistake: "पहली बात सुनकर सीधे price/pitch",
      fix: "पहले 2-3 discovery सवाल।",
    },
    {
      mistake: "सिर्फ़ closed (हाँ/ना) सवाल",
      fix: "Open-ended + follow-up।",
    },
    {
      mistake: "बीच में काटना, अपनी बात थोपना",
      fix: "Active listening — 70% सुनो।",
    },
    {
      mistake: "Pain को बढ़ा-चढ़ाकर डर बेचना",
      fix: "सच्चाई से असर, decision customer का।",
    },
    {
      mistake: "Pain और solution का mismatch छुपाना",
      fix: "अगर solution उस pain को हल नहीं करता — साफ़ बताओ।",
    },
  ],

  bestPractices: [
    "हर call में 3 discovery सवाल तैयार: 'सबसे बड़ी परेशानी?', 'उसका असर?', 'हल हो जाए तो क्या फ़र्क़?'",
    "Notes बनाओ और CRM में pain points record करो।",
    "Paraphrase करके confirm करो।",
    "Emotion acknowledge करो — 'समझ सकता हूँ'।",
    "हर pain के लिए honest solution match — mismatch हो तो बताओ।",
  ],

  takeaways: [
    "Surface pain पहली बात है; deeper pain असली motivation।",
    "Open-ended + follow-up सवाल + active listening = असली pain।",
    "Pain categories: financial, practical, emotional, risk/trust।",
    "हर pain को सही solution से honestly जोड़ो — mismatch छुपाओ मत।",
    "Pain manipulate करके डर बेचना unethical — discovery का मक़सद सही हल।",
  ],

  memoryTricks: [
    {
      trick: "Doctor पहले पूछता है, फिर दवा देता है",
      meaning: "Discovery पहले, pitch बाद।",
    },
    {
      trick: "क्या → क्यों → क्या असर",
      meaning: "Follow-up सवालों का क्रम।",
    },
    {
      trick: "70-30",
      meaning: "70% सुनो, 30% बोलो।",
    },
  ],

  glossary: [
    { term: "Pain Point", meaning: "Customer की वो परेशानी जिसे वो हल करना चाहता है।" },
    { term: "Surface Pain", meaning: "Customer की पहली, ऊपरी शिकायत।" },
    { term: "Deeper Pain", meaning: "परेशानी का असली असर/मायने — decision का असली motivation।" },
    { term: "Open-ended Question", meaning: "ऐसा सवाल जिसका जवाब हाँ/ना में नहीं, विस्तार में आता है।" },
    { term: "Follow-up Question", meaning: "जवाब के आधार पर गहराई में जाने वाला सवाल।" },
    { term: "Active Listening", meaning: "ध्यान से सुनना, समझना, दोहराना और confirm करना।" },
    { term: "Paraphrase", meaning: "Customer की बात अपने शब्दों में दोहराना।" },
  ],

  flashcards: [
    { front: "Surface vs deeper pain?", back: "पहली शिकायत vs उसका असली असर/motivation।" },
    { front: "3 discovery सवाल?", back: "सबसे बड़ी परेशानी? उसका असर? हल हो तो क्या फ़र्क़?" },
    { front: "Active listening के 5 steps?", back: "सुनो, notes, paraphrase, emotion acknowledge, confirm।" },
    { front: "Pain categories?", back: "Financial, practical, emotional, risk/trust।" },
    { front: "Pain manipulation क्या है?", back: "डर बढ़ा-चढ़ाकर बेचना — unethical।" },
  ],

  quiz: [
    {
      question: "Customer कहे 'bill ज़्यादा है' — अगला सबसे अच्छा कदम?",
      options: ["Price बताओ", "Open-ended discovery सवाल पूछो", "Brochure भेजो", "Offer बताओ"],
      answer: 1,
      explanation: "पहले असली pain समझो।",
    },
    {
      question: "इनमें open-ended सवाल कौन सा है?",
      options: [
        "'Bill ज़्यादा है ना?'",
        "'Power cut होने पर क्या-क्या दिक्कत आती है?'",
        "'3 kW चाहिए?'",
        "'आज book करेंगे?'",
      ],
      answer: 1,
      explanation: "विस्तार से जवाब निकलता है।",
    },
    {
      question: "Customer का असली pain power cut है, लेकिन बजट के लिए On-grid चाहते हैं — सही approach?",
      options: [
        "On-grid बेच दो, कुछ मत बताओ",
        "Honestly बताओ कि On-grid power cut में बंद होगा; Hybrid का option cost के साथ",
        "Hybrid force करो",
        "Call ख़त्म",
      ],
      answer: 1,
      explanation: "Pain-solution mismatch छुपाना नहीं।",
    },
    {
      question: "Paraphrase का मक़सद?",
      options: [
        "Customer को चुप कराना",
        "समझ confirm करना और customer को 'सुना गया' महसूस कराना",
        "Time pass",
        "Pitch लंबा करना",
      ],
      answer: 1,
      explanation: "Trust और clarity।",
    },
    {
      question: "'अगले साल rate दोगुने होंगे, अभी नहीं लिया तो पछताओगे' — यह?",
      options: ["अच्छी closing", "Unethical डर बेचना", "Fact", "Required"],
      answer: 1,
      explanation: "Pain manipulation।",
    },
  ],

  knowledgeCheck: [
    {
      type: "roleplay",
      question: "'Bill ज़्यादा है' से शुरू करके 3 follow-up सवालों का chain लिखो जो deeper pain तक पहुँचे।",
      hint: "कब? असर? हल हो तो क्या?",
    },
    {
      type: "verbal",
      question: "4 pain categories के solar से जुड़े 1-1 उदाहरण दो।",
      hint: "Bill, power cut, परिवार, fraud fear।",
    },
    {
      type: "verbal",
      question: "Pain discovery और pain manipulation का फ़र्क़ एक उदाहरण से।",
      hint: "समझना vs डर बढ़ाना।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** 10 open-ended discovery सवालों की list बनाओ (residential, commercial, किसान के लिए)।",
    "**3 दिन बाद:** अपनी 5 calls में surface vs deeper pain note करो — CRM में record।",
    "**7 दिन बाद:** Suresh Pandey example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 3 (consultant selling), 4 (customer psychology), 37 (On-grid limitation) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mrs. Deepa Joshi (Pune) — working mother, inbound enquiry, शुरुआत में सिर्फ़ कहती हैं 'मुझे solar का price चाहिए'।",
    setup:
      "Deepa जी: 'मुझे बस price चाहिए 3 kW का, ज़्यादा time नहीं है।' (Discovery से पता चलना चाहिए: work-from-home, दिन में load, बेटे के online classes, कभी-कभी power cut।)",
    customerOpening:
      "मुझे बस price चाहिए 3 kW का, ज़्यादा time नहीं है।",
    yourTask: [
      "Time का सम्मान करते हुए 2-3 sharp discovery सवाल पूछो।",
      "Deeper pain खोजो — work-from-home और बेटे की classes में power cut।",
      "Paraphrase और confirm।",
      "Solution honestly match करो — दिन का load (self-consumption) + backup की ज़रूरत (Hybrid option, cost trade-off)।",
      "Price range दो, लेकिन requirement के हिसाब से — और next step।",
    ],
    evaluation: [
      "क्या जल्दबाज़ customer के साथ भी discovery की?",
      "क्या deeper pain तक पहुँचे?",
      "क्या pain और solution honestly match किए?",
    ],
  },

  summary: [
    "Pain points customer की परेशानियाँ हैं — surface (पहली बात) और deeper (असली motivation)।",
    "Open-ended और follow-up सवाल, फिर active listening (paraphrase, confirm) से असली pain मिलता है।",
    "Solar में pain के प्रकार: financial, practical, emotional, risk/trust।",
    "हर pain को सही solution से honestly जोड़ो — अगर solution pain हल नहीं करता, साफ़ बताओ।",
    "Pain को manipulate करके डर बेचना कभी नहीं — discovery का मक़सद सही हल देना है।",
  ],

  nextPreview:
    "लेसन 78 — 'बायिंग ट्रिगर्स': Customer 'आज' क्यों ख़रीदने के बारे में सोच रहा है — trigger events (गर्मी का bill, subsidy news, नया घर, EV, पड़ोसी की installation, power cut season), triggers कैसे पहचानें, सही timing पर outreach, और triggers को honestly इस्तेमाल करना (fake urgency के बिना)। आगे बढ़ने से पहले: लेसन 77 का quiz 80%+ से पास करो और Deepa Joshi roleplay एक बार practice करो।",
};

export default lesson;
