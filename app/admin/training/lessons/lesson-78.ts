import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 78,
  title: "बायिंग ट्रिगर्स",
  phase: "5",
  duration: "45 मिनट",

  objectives: [
    "Buying trigger का मतलब समझना — वो घटना जो customer को 'अभी' सोचने पर मजबूर करती है।",
    "Solar के आम triggers पहचानना — मौसमी, financial, life events, social, policy।",
    "Call में trigger खोजने वाला सवाल पूछना — 'अभी क्यों?'",
    "Triggers के हिसाब से सही timing पर outreach और follow-up planning करना।",
    "Real urgency और fake urgency का फ़र्क़ — triggers को honestly इस्तेमाल करना।",
  ],

  whyMatters: [
    "Pain point (लेसन 77) बताता है 'क्या परेशानी है'; trigger बताता है 'अभी क्यों' — दोनों मिलकर decision बनाते हैं।",
    "बहुत से लोगों को सालों से bill की परेशानी होती है, लेकिन call तब करते हैं जब कोई trigger आता है — जैसे मई का ₹7,000 bill।",
    "Trigger समझने से आपकी timing सही होती है — कब call करें, कब follow-up, किस message के साथ।",
    "लेकिन 'आज ही offer ख़त्म' जैसी fake urgency trust तोड़ती है — real triggers ही काम के हैं।",
  ],

  simple: [
    "Buying trigger को सोचो **छाता ख़रीदने** की तरह।",
    "छाता सब जानते हैं ज़रूरी है — लेकिन ख़रीदते तब हैं जब पहली बारिश आती है।",
    "पहली बारिश = trigger।",
    "Solar में भी: लोग सालों से जानते हैं, लेकिन call तब करते हैं जब — गर्मी का भारी bill आया, नया घर बना, पड़ोसी ने लगवाया, subsidy की ख़बर सुनी।",
    "आपका काम: पूछना 'आपने अभी solar के बारे में क्यों सोचा?' — जवाब ही trigger है।",
  ],

  professional: [
    {
      point: "Trigger Categories",
      detail:
        "1) Seasonal: गर्मी का peak bill (अप्रैल-जून), power cut season, monsoon से पहले roof work। 2) Financial: tariff बढ़ने की ख़बर, bonus/tax planning (business), diesel price बढ़ना। 3) Life events: नया घर/renovation, retirement, बच्चे की पढ़ाई/WFH, नया business/expansion, EV ख़रीदना। 4) Social: पड़ोसी/रिश्तेदार का installation, society में चर्चा। 5) Policy/News: subsidy scheme announcement/changes (लेसन 65), net metering rules। 6) Problem events: बड़ी power cut, inverter battery ख़राब, voltage से appliance जलना।",
    },
    {
      point: "Trigger खोजने वाले सवाल",
      detail:
        "'आपने अभी solar के बारे में सोचना क्यों शुरू किया?', 'कोई ख़ास वजह — bill, power cut, या किसी से सुना?', 'आप कब तक लगवाना चाहेंगे — कोई deadline है?' Trigger से customer की timeline और priority पता चलती है।",
    },
    {
      point: "Trigger → Urgency (Real)",
      detail:
        "Real urgency उदाहरण: 'आप चाहते हैं अगली गर्मी से पहले system चालू हो — installation + net metering में कुछ हफ़्ते लगते हैं, तो planning अभी शुरू करें।' 'नया घर बन रहा है — construction के दौरान conduit/structure planning आसान।' 'Scheme की current deadline/limits टीम से confirm करते हैं।' Real urgency customer के अपने goal से आती है।",
    },
    {
      point: "Fake Urgency — कभी नहीं",
      detail:
        "'Offer सिर्फ़ आज तक', 'कल से price दोगुना', 'subsidy कल बंद हो रही है' (बिना पक्की जानकारी) — ये झूठे/manipulative pressure हैं। Customer बाद में पकड़ लेता है, trust और reputation दोनों जाते हैं (लेसन 11)। अगर company की सच में कोई time-limited offer है, तो exact terms के साथ बताओ — बिना exaggeration।",
    },
    {
      point: "Trigger-based Outreach",
      detail:
        "Marketing/telecalling timing: गर्मी से पहले और दौरान (bill trigger), नए housing projects/colonies (new home trigger), EV dealers के आसपास के customers (EV trigger), installed customers के पड़ोस (social trigger — customer की permission से referral)। Follow-up: 'पिछली बार आपने कहा था गर्मी के bill से पहले सोचेंगे — अब समय है।' CRM में trigger और timeline note करो।",
    },
    {
      point: "No Trigger = No Rush",
      detail:
        "अगर customer के पास कोई trigger नहीं ('बस जानकारी ले रहे थे'), तो pressure मत डालो — जानकारी दो, relationship बनाओ, और follow-up किसी natural trigger (जैसे गर्मी से पहले) के आसपास plan करो।",
    },
  ],

  visualAnalogy: {
    text: [
      "Trigger = पहली बारिश — छाता तभी ख़रीदते हैं।",
      "Pain = क्या परेशानी; Trigger = अभी क्यों।",
      "Real urgency = customer का goal; Fake urgency = झूठा pressure।",
    ],
    diagram: `
   PAIN + TRIGGER = DECISION
   ┌────────────┐     ┌─────────────┐      ┌──────────────┐
   │ PAIN       │  +  │ TRIGGER     │  =   │ ACTION       │
   │ bill ज़्यादा │     │ मई का ₹7k   │      │ "Solar call!"│
   │ (सालों से)   │     │ bill आया    │      │              │
   └────────────┘     └─────────────┘      └──────────────┘

   SOLAR TRIGGER CALENDAR (illustrative)
   Jan Feb Mar │ Apr May Jun │ Jul Aug Sep │ Oct Nov Dec
       ▲           ▲▲▲            ▲              ▲
   tax/bonus    peak bill    power cut/    festival/
   planning     + power cut  monsoon       new home
   (business)   season       प्रश्न         season

   REAL vs FAKE URGENCY
   ✓ "अगली गर्मी से पहले चालू चाहिए → planning अभी"
   ✓ "Construction के दौरान planning आसान"
   ✗ "Offer सिर्फ़ आज!"  ✗ "कल से price दोगुना!"
   ✗ "Subsidy कल बंद!" (बिना पक्की जानकारी)
    `,
  },

  solarExample: [
    "मई में inbound call — customer: 'इस महीने ₹7,500 bill आया!' → trigger: peak bill। Planning timeline बताई: survey, installation, net metering — ताकि अगली गर्मी से पहले system चालू।",
    "नया घर बन रहा है → architect/builder के साथ coordination — conduit routing और structure planning पहले, बाद में तोड़-फोड़ नहीं।",
    "EV ख़रीदा → future load + दिन में charging की planning (लेसन 52, 55)।",
    "पड़ोसी का installation → उनकी permission से reference visit — social trigger को honest proof में बदला।",
  ],

  realLifeExample: [
    "AC ख़रीदना — पहली गर्मी की लहर में showrooms भर जाते हैं।",
    "Health insurance — किसी रिश्तेदार की hospital bill देखकर लोग policy लेते हैं।",
  ],

  salesExample: {
    context:
      "Customer Mr. Gaurav Singh (Lucknow) inbound call — जानकारी ले रहे हैं, कोई जल्दी नहीं दिखाते।",
    wrong: [
      { speaker: "कस्टमर", text: "बस solar के बारे में जानकारी चाहिए थी।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, आज ही book करिए, offer सिर्फ़ आज तक है और कल से subsidy भी बंद हो सकती है!",
      },
    ],
    wrongDebrief:
      "बिना trigger जाने fake urgency — 'offer सिर्फ़ आज', 'subsidy कल बंद' (बिना पक्की जानकारी)। Customer को pressure महसूस होगा और भरोसा ख़त्म।",
    right: [
      { speaker: "कस्टमर", text: "बस solar के बारे में जानकारी चाहिए थी।" },
      {
        speaker: "सेल्सपर्सन",
        text: "ज़रूर sir, पूरी जानकारी देता हूँ। एक बात पूछूँ — अभी solar के बारे में सोचने की कोई ख़ास वजह? Bill, power cut, या किसी से सुना?",
      },
      { speaker: "कस्टमर", text: "पड़ोसी ने पिछले साल लगवाया था, उनका bill बहुत कम आता है। और हमारा अगले महीने renovation शुरू हो रहा है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "बढ़िया — दो अच्छी बातें। पड़ोसी का अनुभव आप ख़ुद उनसे पूछ सकते हैं। और renovation के समय planning करना सबसे अच्छा है — wiring/conduit और structure की तैयारी उसी समय हो जाए तो बाद में तोड़-फोड़ नहीं होगी। क्या मैं इस हफ़्ते site survey रख दूँ, ताकि renovation शुरू होने से पहले design तैयार हो?",
      },
    ],
    rightDebrief:
      "Trigger सवाल से दो real triggers (पड़ोसी, renovation) मिले; renovation से real, customer-goal-based urgency बनी; fake pressure नहीं।",
  },

  mistakes: [
    {
      mistake: "'Offer सिर्फ़ आज तक' जैसी fake urgency",
      fix: "Real urgency — customer के goal/timeline से।",
    },
    {
      mistake: "Trigger पूछे बिना pitch",
      fix: "'अभी क्यों?' — हर call में।",
    },
    {
      mistake: "'Subsidy कल बंद' जैसी unverified बात",
      fix: "Scheme deadlines टीम से confirm करके ही।",
    },
    {
      mistake: "बिना trigger वाले customer पर pressure",
      fix: "जानकारी दो, relationship, natural trigger पर follow-up।",
    },
    {
      mistake: "Trigger CRM में note न करना",
      fix: "Trigger + timeline record — सही समय पर follow-up।",
    },
  ],

  bestPractices: [
    "हर call में trigger सवाल: 'अभी क्यों सोचा?'",
    "Trigger के हिसाब से timeline बनाओ (survey → install → net meter)।",
    "Seasonal outreach plan — गर्मी से पहले।",
    "Social triggers को references में बदलो (permission से)।",
    "CRM में trigger और follow-up date।",
  ],

  takeaways: [
    "Pain = क्या परेशानी; Trigger = अभी क्यों — दोनों से decision बनता है।",
    "Triggers: seasonal, financial, life events, social, policy, problem events।",
    "Trigger खोजने का सवाल: 'अभी solar के बारे में क्यों सोचा?'",
    "Real urgency customer के goal से; fake urgency कभी नहीं।",
    "Trigger-based timing — outreach और follow-up दोनों।",
  ],

  memoryTricks: [
    {
      trick: "पहली बारिश = छाता",
      meaning: "Trigger आने पर ख़रीदारी।",
    },
    {
      trick: "'अभी क्यों?'",
      meaning: "Trigger खोजने का magic सवाल।",
    },
    {
      trick: "Goal से urgency, झूठ से नहीं",
      meaning: "Real vs fake urgency।",
    },
  ],

  glossary: [
    { term: "Buying Trigger", meaning: "वो घटना जो customer को अभी ख़रीदने पर सोचने के लिए प्रेरित करे।" },
    { term: "Seasonal Trigger", meaning: "मौसम से जुड़ा trigger — जैसे गर्मी का bill।" },
    { term: "Life Event Trigger", meaning: "नया घर, retirement, EV जैसे जीवन के बदलाव।" },
    { term: "Social Trigger", meaning: "पड़ोसी/रिश्तेदार के अनुभव से आया प्रेरणा।" },
    { term: "Real Urgency", meaning: "Customer के अपने goal/timeline से आई जल्दी।" },
    { term: "Fake Urgency", meaning: "झूठे deadline/offer से बनाया गया pressure — unethical।" },
  ],

  flashcards: [
    { front: "Pain vs Trigger?", back: "Pain = क्या परेशानी; Trigger = अभी क्यों।" },
    { front: "Trigger खोजने का सवाल?", back: "'अभी solar के बारे में क्यों सोचा?'" },
    { front: "Solar के 5 trigger categories?", back: "Seasonal, financial, life events, social, policy (+ problem events)।" },
    { front: "Real urgency का उदाहरण?", back: "'अगली गर्मी से पहले चालू चाहिए → planning अभी।'" },
    { front: "Fake urgency का उदाहरण?", back: "'Offer सिर्फ़ आज!' — कभी नहीं।" },
  ],

  quiz: [
    {
      question: "Customer मई में call करके कहे 'इस बार ₹7,000 bill आया' — यह क्या है?",
      options: ["Pain point", "Buying trigger", "Objection", "Closing"],
      answer: 1,
      explanation: "Peak bill = अभी सोचने की वजह।",
    },
    {
      question: "Trigger पता करने का सबसे अच्छा सवाल?",
      options: ["'Book करेंगे?'", "'अभी solar के बारे में क्यों सोचा?'", "'Budget कितना?'", "'कौन सा brand?'"],
      answer: 1,
      explanation: "'अभी क्यों' trigger खोलता है।",
    },
    {
      question: "Real urgency कौन सी है?",
      options: [
        "'Offer सिर्फ़ आज'",
        "'Renovation के दौरान planning से बाद में तोड़-फोड़ नहीं'",
        "'कल price दोगुना'",
        "'Subsidy कल बंद' (बिना जानकारी)",
      ],
      answer: 1,
      explanation: "Customer के goal से जुड़ी।",
    },
    {
      question: "Customer के पास कोई trigger नहीं — क्या करें?",
      options: [
        "Fake urgency",
        "जानकारी दो, relationship बनाओ, natural trigger पर follow-up",
        "Call बंद",
        "Discount pressure",
      ],
      answer: 1,
      explanation: "No trigger = no rush।",
    },
    {
      question: "पड़ोसी का installation trigger को कैसे इस्तेमाल करें?",
      options: [
        "पड़ोसी का bill दिखाओ बिना permission",
        "Permission से reference visit/बात",
        "Ignore",
        "Competitor बताओ",
      ],
      answer: 1,
      explanation: "Social trigger → honest proof।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Solar के 6 trigger categories के 1-1 उदाहरण दो।",
      hint: "Seasonal, financial, life, social, policy, problem।",
    },
    {
      type: "roleplay",
      question: "'बस जानकारी चाहिए' वाले customer से trigger निकालने का polite script लिखो।",
      hint: "'अभी क्यों?' + options।",
    },
    {
      type: "verbal",
      question: "Real और fake urgency के 2-2 उदाहरण।",
      hint: "Goal-based vs झूठा deadline।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** अपने area के लिए 12 महीने का 'Solar Trigger Calendar' बनाओ।",
    "**3 दिन बाद:** अपनी 5 calls में trigger पूछो और CRM में note करो।",
    "**7 दिन बाद:** Gaurav Singh example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 11 (ethics), 52 (seasonal consumption), 77 (pain points) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mrs. Kavita Bansal (Jaipur) — पिछले साल enquiry की थी पर decide नहीं किया; अब follow-up call, अप्रैल का महीना।",
    setup:
      "Kavita जी: 'हाँ याद है, पिछले साल बात हुई थी। अभी तो सोचा नहीं, देखते हैं।'",
    customerOpening:
      "हाँ याद है, पिछले साल बात हुई थी। अभी तो सोचा नहीं, देखते हैं।",
    yourTask: [
      "Respectfully पिछली बातचीत याद दिलाओ (CRM notes से)।",
      "Seasonal trigger gently उठाओ — पिछली गर्मी का bill कैसा था? इस बार?",
      "Real timeline बताओ: अगर इस गर्मी में फ़ायदा चाहिए तो installation + net metering का समय।",
      "Fake urgency बिल्कुल नहीं; अगर अभी तैयार नहीं, तो सम्मान से अगला follow-up तय करो।",
      "कोई नई value दो (updated savings estimate, नया reference)।",
    ],
    evaluation: [
      "क्या पिछली बातचीत का context इस्तेमाल किया?",
      "क्या seasonal trigger को honestly उठाया?",
      "क्या pressure के बिना next step तय किया?",
    ],
  },

  summary: [
    "Buying trigger वो घटना है जो customer को 'अभी' सोचने पर मजबूर करती है — pain के साथ मिलकर decision बनाती है।",
    "Solar triggers: seasonal (गर्मी का bill), financial, life events, social, policy, problem events।",
    "हर call में पूछो 'अभी क्यों?' — जवाब से timeline और priority समझो।",
    "Real urgency customer के goal से आती है; fake urgency ('सिर्फ़ आज') कभी नहीं।",
    "Trigger-based outreach और follow-up timing — CRM में trigger और timeline record।",
  ],

  nextPreview:
    "लेसन 79 — 'बजट कंस्ट्रेंट्स': जब customer कहे 'बजट नहीं है' — असली budget constraint बनाम objection, budget के हिसाब से options (छोटा system अभी, बाद में expand; On-grid vs Hybrid; financing/EMI; subsidy अगर eligible), और बिना pressure के affordable रास्ता खोजना। आगे बढ़ने से पहले: लेसन 78 का quiz 80%+ से पास करो और Kavita Bansal roleplay एक बार practice करो।",
};

export default lesson;
