import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 81,
  title: "ग्रीटिंग और इंट्रोडक्शन",
  phase: "6",
  duration: "45 मिनट",

  objectives: [
    "Call के पहले 10-15 seconds का महत्व समझना — first impression।",
    "Professional greeting का structure सीखना — अभिवादन, नाम, company, purpose।",
    "Inbound और outbound calls के greeting का फ़र्क़ जानना।",
    "Tone, energy, speed, smile और नाम के सही उच्चारण पर काम करना।",
    "Honest introduction — call का असली purpose छुपाए बिना।",
  ],

  whyMatters: [
    "Phone पर customer आपको देख नहीं सकता — सिर्फ़ आवाज़ से तय करता है कि बात करनी है या नहीं।",
    "पहले 10 seconds में ही customer अक्सर मन बना लेता है — 'professional है' या 'फिर से कोई spam call'।",
    "अच्छा greeting = customer सुनने को तैयार; ख़राब greeting = 'busy हूँ' और call ख़त्म।",
    "Phase 6 में हम पूरी call step-by-step बनाएँगे — greeting उसकी पहली ईंट है।",
  ],

  simple: [
    "Greeting को सोचो **किसी के घर का दरवाज़ा खटखटाने** की तरह।",
    "दरवाज़ा खुलते ही आप मुस्कुराकर नमस्ते करते हो, अपना नाम बताते हो, और क्यों आए हो — यह साफ़ बताते हो।",
    "अगर आप चुपचाप खड़े रहो, या गोल-मोल बात करो, या सीधे सामान बेचने लगो — दरवाज़ा बंद।",
    "Phone पर भी: नमस्ते → मैं कौन → किस company से → किस बारे में → क्या आप 1 मिनट बात कर सकते हैं?",
    "आवाज़ में मुस्कान सुनाई देती है — सच में!",
  ],

  professional: [
    {
      point: "Outbound Greeting Structure",
      detail:
        "1) अभिवादन + customer का नाम: 'नमस्ते, क्या मेरी बात Sharma जी से हो रही है?' 2) अपना परिचय: 'मैं Priya बोल रही हूँ, Astral Solar and Engineering से।' 3) Purpose (एक line, honest): 'आपने हमारी website पर solar के लिए enquiry की थी, उसी के बारे में call किया है।' 4) Permission (अगले लेसन में detail): 'क्या अभी 2 मिनट बात करना ठीक रहेगा?'",
    },
    {
      point: "Inbound Greeting Structure",
      detail:
        "Customer ने ख़ुद call किया है: 'नमस्ते, Astral Solar and Engineering, मैं Rahul बोल रहा हूँ — बताइए, मैं आपकी कैसे मदद कर सकता हूँ?' फिर उनका नाम पूछो और note करो: 'क्या मैं आपका नाम जान सकता हूँ?' Inbound में customer पहले से interested है — warm, helpful tone।",
    },
    {
      point: "Tone, Energy, Speed",
      detail:
        "Tone: friendly लेकिन professional — न बहुत casual, न robotic। Energy: alert और positive, लेकिन over-excited नहीं। Speed: normal से थोड़ा धीमा, साफ़ उच्चारण — customer को पहली बार में समझ आए। Smile: बोलते समय मुस्कुराओ — आवाज़ warm होती है। Posture: बैठकर slouch नहीं, सीधे बैठो या खड़े होकर बात करो — energy आवाज़ में आती है।",
    },
    {
      point: "नाम और भाषा",
      detail:
        "Customer का नाम सही उच्चारण करो — शक हो तो पूछो: 'मैंने सही बोला ना?' 'जी', 'Sir/Madam' जैसे सम्मानजनक शब्द। भाषा customer की comfort के हिसाब से — Hindi, English, Hinglish, या local language (company policy/आपकी क्षमता)। Customer किसी और भाषा में comfortable हो तो पूछो या colleague से connect करो।",
    },
    {
      point: "Honest Purpose — कोई छल नहीं",
      detail:
        "Purpose छुपाकर ('मैं survey कर रहा हूँ', 'आपका bill check करना है' जब असल में sales call है) या ग़लत पहचान ('बिजली विभाग से बोल रहा हूँ') बताना unethical और कई जगह illegal हो सकता है। साफ़ बताओ आप कौन हो और क्यों call किया। Do-Not-Call preferences और company की calling policy का पालन।",
    },
    {
      point: "Greeting की आम ग़लतियाँ",
      detail:
        "'Hello… hello… सुनाई दे रहा है?' (तैयार न होना), बहुत तेज़ बोलना, script पढ़ने जैसी robotic आवाज़, नाम ग़लत बोलना, background noise, पहली line में ही 'offer चल रहा है', बहुत लंबा intro। तैयारी: call से पहले CRM देखो — नाम, enquiry source, पिछली बातचीत।",
    },
  ],

  visualAnalogy: {
    text: [
      "Greeting = दरवाज़ा खटखटाना — मुस्कान, नाम, purpose।",
      "पहले 10 seconds = पहली impression।",
      "आवाज़ में मुस्कान सुनाई देती है।",
    ],
    diagram: `
   OUTBOUND GREETING — 4 STEPS (~10-15 seconds)
   ┌────────────────────────────────────────────────────────────┐
   │ 1. अभिवादन + नाम   "नमस्ते, क्या मेरी बात Sharma जी से…?"     │
   │ 2. अपना परिचय       "मैं Priya, Astral Solar and Engineering से" │
   │ 3. Purpose (honest) "आपकी solar enquiry के बारे में call किया" │
   │ 4. Permission       "क्या अभी 2 मिनट बात करना ठीक रहेगा?"      │
   └────────────────────────────────────────────────────────────┘

   INBOUND GREETING
   "नमस्ते, Astral Solar and Engineering, मैं Rahul — बताइए, कैसे मदद करूँ?"
   → नाम पूछो → note करो

   VOICE CHECKLIST
   😊 Smile   🎚 Tone: friendly-professional   🐢 Speed: थोड़ा धीमा
   ⚡ Energy: alert, not hyper   🪑 Posture: सीधे   🔇 Background: शांत

   CALL से पहले (30 sec)
   [ ] CRM: नाम, source, पिछली बात   [ ] Pen + notes   [ ] Water
    `,
  },

  solarExample: [
    "Website enquiry पर outbound: 'नमस्ते, क्या मेरी बात Anil Gupta जी से हो रही है? … मैं Neha बोल रही हूँ, Astral Solar and Engineering से। आपने कल हमारी website पर rooftop solar के लिए enquiry की थी, उसी बारे में call किया है। क्या अभी 2 मिनट ठीक रहेंगे?'",
    "Inbound call: 'नमस्ते, Astral Solar and Engineering, मैं Arjun बोल रहा हूँ — बताइए, कैसे मदद करूँ?' Customer: 'Solar लगवाना है।' 'ज़रूर! क्या मैं आपका शुभ नाम जान सकता हूँ?'",
    "Follow-up call: 'नमस्ते Kavita जी, मैं Rohan, Astral Solar से — पिछले हफ़्ते हमने आपके 3 kW quotation के बारे में बात की थी, आपने कहा था गुरुवार को call करूँ।'",
  ],

  realLifeExample: [
    "Restaurant में अच्छा waiter: 'नमस्ते, Welcome! मैं Ravi, आज आपकी table देखूँगा।' — तुरंत comfortable।",
    "Bank का अच्छा relationship manager — नाम से बुलाता है, purpose साफ़ बताता है।",
  ],

  salesExample: {
    context: "Outbound call — customer Mr. Deepak Joshi ने 2 दिन पहले website पर enquiry की थी।",
    wrong: [
      { speaker: "सेल्सपर्सन", text: "Hello… hello… हाँ sir, solar लगवाना है? बहुत बढ़िया offer चल रहा है, 3 kW सिर्फ़…" },
      { speaker: "कस्टमर", text: "कौन बोल रहा है? कहाँ से?" },
      { speaker: "सेल्सपर्सन", text: "Sir, solar company से। तो offer सुनिए…" },
      { speaker: "कस्टमर", text: "Busy हूँ।" },
    ],
    wrongDebrief:
      "तैयार नहीं ('hello… hello'), नाम नहीं लिया, अपना और company का नाम नहीं बताया, purpose (उनकी enquiry) नहीं जोड़ा, सीधे offer — spam जैसा लगा।",
    right: [
      {
        speaker: "सेल्सपर्सन",
        text: "नमस्ते, क्या मेरी बात Deepak Joshi जी से हो रही है?",
      },
      { speaker: "कस्टमर", text: "हाँ, बोलिए।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Deepak जी, मैं Sneha बोल रही हूँ, Astral Solar and Engineering से। आपने परसों हमारी website पर अपने घर के लिए solar की enquiry की थी — उसी के बारे में call किया है। क्या अभी 2 मिनट बात करना ठीक रहेगा, या कोई और समय बेहतर होगा?",
      },
      { speaker: "कस्टमर", text: "हाँ, 5 मिनट हैं, बताइए।" },
    ],
    rightDebrief:
      "नाम से confirm, अपना + company का परिचय, enquiry से जोड़कर honest purpose, permission और alternative समय का option — customer ने ख़ुद 5 मिनट दिए।",
  },

  mistakes: [
    {
      mistake: "'Hello… hello…' — तैयार न होना",
      fix: "Call से पहले CRM देखो, पहली line तैयार रखो।",
    },
    {
      mistake: "अपना/company का नाम न बताना",
      fix: "पहले 10 seconds में साफ़ परिचय।",
    },
    {
      mistake: "पहली line में offer/price",
      fix: "Greeting → purpose → permission, फिर बात।",
    },
    {
      mistake: "Purpose छुपाना या ग़लत पहचान",
      fix: "Honest purpose — हमेशा।",
    },
    {
      mistake: "बहुत तेज़/robotic आवाज़",
      fix: "Smile, थोड़ा धीमा, natural tone।",
    },
  ],

  bestPractices: [
    "Call से पहले 30-second तैयारी: नाम, source, पिछली बात।",
    "4-step greeting: अभिवादन+नाम, परिचय, purpose, permission।",
    "Smile और सीधा posture।",
    "नाम का सही उच्चारण; शक हो तो पूछो।",
    "अपनी calls record करके (company policy और consent के अनुसार) greeting सुनो और सुधारो।",
  ],

  takeaways: [
    "पहले 10-15 seconds first impression बनाते हैं।",
    "Outbound: नाम → परिचय → honest purpose → permission।",
    "Inbound: company + नाम + 'कैसे मदद करूँ?' → customer का नाम।",
    "Tone friendly-professional, speed थोड़ी धीमी, smile, energy।",
    "Purpose कभी छुपाओ मत; ग़लत पहचान कभी नहीं।",
  ],

  memoryTricks: [
    {
      trick: "न-प-प-प = नमस्ते, परिचय, Purpose, Permission",
      meaning: "Outbound greeting के 4 steps।",
    },
    {
      trick: "Smile सुनाई देती है",
      meaning: "मुस्कुराकर बोलो।",
    },
    {
      trick: "30 sec तैयारी = 30 min की बात",
      meaning: "CRM देखकर call करो।",
    },
  ],

  glossary: [
    { term: "Greeting", meaning: "Call की शुरुआत का अभिवादन और परिचय।" },
    { term: "Outbound Call", meaning: "Salesperson द्वारा customer को किया गया call।" },
    { term: "Inbound Call", meaning: "Customer द्वारा company को किया गया call।" },
    { term: "First Impression", meaning: "पहले कुछ seconds में बनने वाली छवि।" },
    { term: "Tone", meaning: "आवाज़ का भाव — friendly, professional, warm।" },
    { term: "Enquiry Source", meaning: "Lead कहाँ से आई — website, ad, referral आदि।" },
  ],

  flashcards: [
    { front: "Outbound greeting के 4 steps?", back: "नमस्ते+नाम, परिचय, honest purpose, permission।" },
    { front: "Inbound greeting?", back: "Company + अपना नाम + 'कैसे मदद करूँ?' → customer का नाम।" },
    { front: "Call से पहले क्या देखें?", back: "CRM — नाम, source, पिछली बातचीत।" },
    { front: "आवाज़ warm कैसे?", back: "Smile, सीधा posture, थोड़ा धीमा।" },
    { front: "Purpose छुपाना?", back: "Unethical — हमेशा honest परिचय।" },
  ],

  quiz: [
    {
      question: "Outbound call की पहली line क्या होनी चाहिए?",
      options: [
        "'Offer चल रहा है!'",
        "'नमस्ते, क्या मेरी बात [नाम] जी से हो रही है?'",
        "'Hello hello?'",
        "'Price सुनिए'",
      ],
      answer: 1,
      explanation: "नाम से confirm।",
    },
    {
      question: "Inbound call में सबसे पहले?",
      options: [
        "Price बताना",
        "Company, अपना नाम, 'कैसे मदद करूँ?'",
        "Customer को hold पर डालना",
        "Offer",
      ],
      answer: 1,
      explanation: "Warm, helpful शुरुआत।",
    },
    {
      question: "'मैं बिजली विभाग से बोल रहा हूँ' (जब sales call है) — यह?",
      options: ["Smart trick", "Unethical, misleading — कभी नहीं", "Normal", "Required"],
      answer: 1,
      explanation: "ग़लत पहचान।",
    },
    {
      question: "आवाज़ में warmth लाने का आसान तरीका?",
      options: ["तेज़ बोलना", "बोलते समय smile", "ज़ोर से बोलना", "Script पढ़ना"],
      answer: 1,
      explanation: "Smile सुनाई देती है।",
    },
    {
      question: "Customer का नाम उच्चारण पर शक हो तो?",
      options: ["Guess करो", "Politely पूछ लो", "नाम मत लो", "Sir बोलो सिर्फ़"],
      answer: 1,
      explanation: "सम्मान दिखता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "roleplay",
      question: "Website enquiry के लिए अपना outbound greeting (15 seconds) लिखो और ज़ोर से बोलो।",
      hint: "नमस्ते-परिचय-purpose-permission।",
    },
    {
      type: "roleplay",
      question: "Inbound greeting लिखो और customer का नाम पूछने की line जोड़ो।",
      hint: "Warm, helpful।",
    },
    {
      type: "verbal",
      question: "Greeting की 5 आम ग़लतियाँ बताओ।",
      hint: "Hello hello, नाम नहीं, offer पहले, तेज़, purpose छुपाना।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards; outbound और inbound greeting scripts लिखो।",
    "**कल:** Greeting 10 बार ज़ोर से बोलो — mirror के सामने smile के साथ; एक बार record करके सुनो।",
    "**3 दिन बाद:** 3 अलग sources (website, referral, follow-up) के लिए greeting variations लिखो।",
    "**7 दिन बाद:** Colleague के साथ 5 greeting roleplays — feedback लो (tone, speed, clarity)।",
    "**Spaced repetition:** लेसन 8 (credibility), 9 (behaviour), 10 (confidence) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mr. Rakesh Agarwal (Jaipur) — referral lead (उनके दोस्त Sharma जी ने नंबर दिया), आपको नहीं जानते, थोड़े सावधान।",
    setup:
      "आप outbound call कर रहे हो। Rakesh जी: 'हाँ, कौन?'",
    customerOpening: "हाँ, कौन?",
    yourTask: [
      "नाम से confirm करो।",
      "अपना और company का परिचय।",
      "Referral source साफ़ बताओ — 'Sharma जी ने आपका नंबर दिया, उन्होंने कहा आप solar के बारे में सोच रहे थे' (Sharma जी की permission से)।",
      "Permission माँगो, अगर busy हों तो अलग समय।",
      "Tone warm, speed साफ़।",
    ],
    evaluation: [
      "क्या पहले 15 seconds में साफ़ परिचय और purpose दिया?",
      "क्या referral को honestly और सम्मान से mention किया?",
      "क्या permission माँगी?",
    ],
  },

  summary: [
    "Call के पहले 10-15 seconds first impression बनाते हैं — आवाज़ ही आपकी पहचान है।",
    "Outbound: नमस्ते + नाम, परिचय, honest purpose, permission; Inbound: company + नाम + 'कैसे मदद करूँ?'",
    "Tone friendly-professional, थोड़ा धीमा, smile और सही posture।",
    "Call से पहले CRM देखो — नाम, source, पिछली बात; नाम सही उच्चारण।",
    "Purpose कभी छुपाओ मत, ग़लत पहचान कभी नहीं — honesty से ही भरोसे की शुरुआत।",
  ],

  nextPreview:
    "लेसन 82 — 'ओपनिंग और परमिशन-बेस्ड बातचीत': Greeting के बाद अगले 30 seconds — permission माँगने के तरीके, 'busy हूँ' पर सम्मान से callback लेना, opening statement जो customer को सुनने का कारण दे, और customer के समय और मर्ज़ी का सम्मान। आगे बढ़ने से पहले: लेसन 81 का quiz 80%+ से पास करो और Rakesh Agarwal roleplay एक बार practice करो।",
};

export default lesson;
