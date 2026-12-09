import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 76,
  title: "अलग-अलग बायिंग बिहेवियर",
  phase: "5",
  duration: "50 मिनट",

  objectives: [
    "चार आम buying/communication styles पहचानना — Analytical, Driver, Amiable, Expressive।",
    "Phone call के पहले 2 मिनट में customer के style के संकेत (cues) पकड़ना।",
    "हर style के हिसाब से अपनी बात की speed, detail और tone ढालना।",
    "Style-flexing और manipulation का फ़र्क़ समझना — honesty हर style में same।",
    "Mixed styles और group decisions (परिवार, committee) में balance बनाना।",
  ],

  whyMatters: [
    "पिछले लेसनों में customer types (residential, commercial, hospital...) देखे — लेकिन एक ही type में भी लोग अलग तरह से decide करते हैं।",
    "एक customer को 20 pages का data चाहिए, दूसरे को 2 lines में result — अगर आप दोनों से एक ही तरह बात करोगे, तो एक को खो दोगे।",
    "Style पहचानकर बात करना = customer को 'सुना और समझा गया' महसूस होता है — यही trust (लेसन 7) की नींव है।",
    "ये styles रटने के labels नहीं, बल्कि सुनने का एक tool हैं — असली लोग mixed होते हैं।",
  ],

  simple: [
    "सोचो चार दोस्तों को एक ही movie recommend करनी है।",
    "**Analytical दोस्त:** 'Rating कितनी है? Reviews? Duration?' — facts चाहिए।",
    "**Driver दोस्त:** 'सीधे बता, अच्छी है या नहीं? Time waste नहीं करना।' — result चाहिए।",
    "**Amiable दोस्त:** 'तू साथ चलेगा? बाकी सबको पसंद आई?' — भरोसा और साथ चाहिए।",
    "**Expressive दोस्त:** 'Story कैसी है? मज़ा आएगा?' — excitement और कहानी चाहिए।",
    "Movie same है — बताने का तरीका अलग। Solar भी ऐसा ही।",
  ],

  professional: [
    {
      point: "Analytical (विश्लेषक)",
      detail:
        "Cues: बहुत सवाल, numbers/specs/datasheets माँगना, धीरे और सोचकर बोलना, 'प्रमाण' चाहिए, decision धीमा। क्या करें: structured data, calculations के steps (लेसन 50-67), assumptions साफ़, documents, सवालों का धैर्य से जवाब, pressure बिल्कुल नहीं। ग़लती: vague claims, जल्दबाज़ी, emotional pitch।",
    },
    {
      point: "Driver (निर्णायक)",
      detail:
        "Cues: तेज़, सीधा, 'bottom line बताओ', समय की कमी, control में रहना पसंद, जल्दी decide। क्या करें: पहले result (savings, payback, timeline), छोटी बात, 2-3 clear options, उन्हें decide करने दो, punctuality। ग़लती: लंबी कहानी, technical lecture, indecisive रहना। ध्यान: तेज़ी के चक्कर में ज़रूरी caveats (subsidy, fixed charge) skip मत करो — छोटे में बोलो, लेकिन बोलो।",
    },
    {
      point: "Amiable (मिलनसार)",
      detail:
        "Cues: friendly, धीमे, relationship पर ज़ोर, परिवार/दूसरों की राय, risk से बचना, 'सोचकर बताएँगे'। क्या करें: रिश्ता बनाओ, धैर्य, references/testimonials (social proof — permission से), assurance (warranty, after-sales), परिवार को शामिल करो, gentle follow-up। ग़लती: pressure, aggressive closing, जल्दबाज़ी। ध्यान: उनकी 'हाँ' को pressure से मत निकालो — वो बाद में regret करेंगे।",
    },
    {
      point: "Expressive (उत्साही)",
      detail:
        "Cues: बातूनी, उत्साह, बड़ी तस्वीर, कहानियाँ, नई चीज़ें पसंद, details में कम रुचि, जल्दी excite लेकिन जल्दी distract। क्या करें: vision (EV, green home, independence), stories (दूसरे customers के अनुभव — true), visuals/videos, उनकी बात सुनो, फिर gently details और next step पर लाओ। ग़लती: dry data dump। ध्यान: excitement में overpromise मत करो — उत्साह के साथ भी facts सही रखो।",
    },
    {
      point: "Style Flexing vs Manipulation",
      detail:
        "Flexing = customer की भाषा/speed/detail level में बात करना ताकि वो आसानी से समझे। Manipulation = style की कमज़ोरी का फ़ायदा उठाकर ग़लत decision करवाना (जैसे amiable पर pressure, expressive से excitement में overpromise, driver से caveats छुपाना)। नियम: बात करने का तरीका बदलो, facts और honesty कभी नहीं (लेसन 11)।",
    },
    {
      point: "Mixed Styles और Groups",
      detail:
        "ज़्यादातर लोग 1-2 styles का mix होते हैं, और situation से बदलते हैं। Group में (पति-पत्नी, committee — लेसन 68, 70, 72): हर व्यक्ति का style पहचानो और हर एक को उसकी ज़रूरत की चीज़ दो — analytical को data, driver को summary, amiable को assurance, expressive को vision। Label मत लगाओ, सुनते रहो।",
    },
  ],

  visualAnalogy: {
    text: [
      "चार दोस्त, एक movie — बताने का तरीका अलग।",
      "Style = सुनने का tool, label नहीं।",
      "तरीका बदलो, facts नहीं।",
    ],
    diagram: `
                     TASK / FACTS फ़ोकस
                            ▲
           ANALYTICAL       │       DRIVER
        धीमा, data, proof   │   तेज़, result, control
        → details, steps,   │   → bottom line, options,
          documents         │     short & sharp
   धीमा ◄───────────────────┼───────────────────► तेज़
   (ask)                    │                   (tell)
           AMIABLE          │       EXPRESSIVE
        रिश्ता, भरोसा, धैर्य │   उत्साह, story, vision
        → references,       │   → stories, visuals,
          assurance, family │     फिर gently details
                            ▼
                  PEOPLE / RELATIONSHIP फ़ोकस

   SAME FACTS, DIFFERENT DELIVERY:
   Analytical : "4,200 units × ₹7 = ₹29,400; assumptions: PSH 5, PR 0.75"
   Driver     : "साल में ~₹29,000 बचत, ~4 साल payback (subsidy के साथ)"
   Amiable    : "आपके पड़ोस के Sharma जी के यहाँ 2 साल से अच्छा चल रहा है…"
   Expressive : "सोचिए — बिजली का bill लगभग ख़त्म, और आगे EV भी सूरज से!"
                (फिर भी: fixed charge, assumptions — सबको बताना)
    `,
  },

  solarExample: [
    "Retired engineer (analytical): datasheets, PR/CUF calculation, simulation report — 3 meetings, फिर बिना pressure के order।",
    "Busy shop owner (driver): 1-page summary, 3 options (good/better/best), 10 मिनट में decision।",
    "Homemaker + परिवार (amiable): पड़ोस के installation पर visit, warranty और after-sales का भरोसा, 3 हफ़्ते gentle follow-up।",
    "Young entrepreneur (expressive): EV + solar का vision, monitoring app demo, फिर numbers पर लाकर quotation।",
  ],

  realLifeExample: [
    "Teacher अलग-अलग बच्चों को अलग तरीके से पढ़ाता है — कोई diagram से समझता है, कोई कहानी से।",
    "Doctor एक ही diagnosis किसी मरीज़ को detail में, किसी को सरल भाषा में बताता है — लेकिन सच same।",
  ],

  salesExample: {
    context:
      "Telecaller ने दो अलग customers को call किया। Customer A — Mr. Prakash (driver): 'जल्दी बोलो, meeting में जाना है।' Customer B — Mrs. Nair (analytical): 'Generation कैसे निकाला, PR कितना माना?'",
    wrong: [
      { speaker: "कस्टमर", text: "(Driver) जल्दी बोलो, meeting में जाना है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, पहले मैं solar के बारे में बताता हूँ — photovoltaic effect, panel types, inverter types, फिर net metering…",
      },
      { speaker: "कस्टमर", text: "(Analytical) Generation कैसे निकाला, PR कितना माना?" },
      { speaker: "सेल्सपर्सन", text: "Madam, बहुत अच्छा generation होगा, आप tension मत लीजिए।" },
    ],
    wrongDebrief:
      "Driver को lecture (उल्टा), analytical को vague जवाब (उल्टा) — दोनों customers को 'सुना नहीं गया' महसूस हुआ।",
    right: [
      { speaker: "कस्टमर", text: "(Driver) जल्दी बोलो, meeting में जाना है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "जी sir, 30 seconds: आपके bill के हिसाब से 4 kW, साल में लगभग ₹35,000 बचत, payback करीब 4-5 साल (subsidy eligibility पर), fixed charge रहेगा। 1-page summary WhatsApp करूँ? कब 5 मिनट मिलेंगे?",
      },
      { speaker: "कस्टमर", text: "(Analytical) Generation कैसे निकाला, PR कितना माना?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, बढ़िया सवाल। Formula: kWp × PSH × PR × 365 — हमने आपके location के लिए PSH लगभग 5 और PR 0.75 माना, यानी 4 × 5 × 0.75 × 365 ≈ 5,475 units। मैं detailed simulation report और panel datasheet भेज देता हूँ — आप अपने हिसाब से verify कर लीजिए, और जो सवाल हों, मैं हूँ।",
      },
    ],
    rightDebrief:
      "Driver को short result + caveats + next step; analytical को formula, assumptions, documents — same honesty, अलग delivery।",
  },

  mistakes: [
    {
      mistake: "सबसे एक ही script में बात करना",
      fix: "पहले 2 मिनट सुनो, style के cues पकड़ो।",
    },
    {
      mistake: "Driver के साथ तेज़ी में caveats skip करना",
      fix: "छोटे में बोलो, लेकिन ज़रूरी caveats ज़रूर।",
    },
    {
      mistake: "Amiable पर pressure close",
      fix: "धैर्य, assurance, परिवार शामिल।",
    },
    {
      mistake: "Expressive के excitement में overpromise",
      fix: "Vision के साथ facts।",
    },
    {
      mistake: "Customer पर label लगाकर अड़े रहना",
      fix: "लोग mixed होते हैं — सुनते रहो, adjust करते रहो।",
    },
  ],

  bestPractices: [
    "पहले 2 मिनट: ज़्यादा सुनो, कम बोलो — speed, सवाल, tone पर ध्यान।",
    "CRM में customer का style note करो (follow-up के लिए)।",
    "हर style के लिए material तैयार: data pack, 1-page summary, references, vision/visuals।",
    "Group calls में हर व्यक्ति को उसकी ज़रूरत की चीज़।",
    "Delivery बदलो, facts और ethics कभी नहीं।",
  ],

  takeaways: [
    "चार styles: Analytical (data), Driver (result), Amiable (भरोसा), Expressive (vision)।",
    "Cues: speed, सवालों का प्रकार, tone, decision की गति।",
    "हर style के लिए speed, detail और tone adjust करो।",
    "Flexing ≠ manipulation — honesty हर style में same।",
    "लोग mixed होते हैं; groups में हर व्यक्ति को address करो।",
  ],

  memoryTricks: [
    {
      trick: "A-D-A-E = Data, Done, Dost, Dream",
      meaning: "Analytical-data, Driver-done (result), Amiable-dost (रिश्ता), Expressive-dream (vision)।",
    },
    {
      trick: "तरीका बदलो, सच नहीं",
      meaning: "Style flexing का नियम।",
    },
    {
      trick: "पहले 2 मिनट = सुनने के",
      meaning: "Style पहचानने का समय।",
    },
  ],

  glossary: [
    { term: "Buying Style", meaning: "Customer के decide करने और बात करने का स्वाभाविक तरीका।" },
    { term: "Analytical", meaning: "Data, logic, details पर भरोसा करने वाला style।" },
    { term: "Driver", meaning: "तेज़, result-focused, control पसंद करने वाला style।" },
    { term: "Amiable", meaning: "रिश्ते, भरोसे और सहमति को महत्व देने वाला style।" },
    { term: "Expressive", meaning: "उत्साही, vision और कहानी से प्रेरित style।" },
    { term: "Style Flexing", meaning: "Customer के style के हिसाब से अपनी communication ढालना।" },
    { term: "Cues", meaning: "Customer के बोलने/पूछने से मिलने वाले संकेत।" },
  ],

  flashcards: [
    { front: "Analytical customer को क्या दें?", back: "Data, steps, assumptions, documents — धैर्य।" },
    { front: "Driver customer को क्या दें?", back: "Bottom line, options, short — caveats के साथ।" },
    { front: "Amiable customer को क्या दें?", back: "रिश्ता, references, assurance, परिवार — no pressure।" },
    { front: "Expressive customer को क्या दें?", back: "Vision, stories, visuals — फिर facts और next step।" },
    { front: "Flexing vs manipulation?", back: "Delivery बदलना vs कमज़ोरी का फ़ायदा उठाना।" },
  ],

  quiz: [
    {
      question: "Customer कहे 'सीधे bottom line बताओ, time नहीं है' — style?",
      options: ["Analytical", "Driver", "Amiable", "Expressive"],
      answer: 1,
      explanation: "तेज़, result-focused।",
    },
    {
      question: "Customer datasheet और PR assumptions माँगे — style?",
      options: ["Analytical", "Driver", "Amiable", "Expressive"],
      answer: 0,
      explanation: "Data और proof।",
    },
    {
      question: "Customer कहे 'पड़ोसियों से पूछकर, परिवार से बात करके बताएँगे' — style और approach?",
      options: [
        "Driver — pressure close",
        "Amiable — references, assurance, धैर्य",
        "Analytical — data dump",
        "Expressive — story",
      ],
      answer: 1,
      explanation: "भरोसा और सहमति।",
    },
    {
      question: "Driver customer के साथ कौन सी ग़लती आम है?",
      options: [
        "बहुत छोटा बोलना",
        "तेज़ी में ज़रूरी caveats (fixed charge, subsidy conditions) skip करना",
        "Options देना",
        "Punctual रहना",
      ],
      answer: 1,
      explanation: "छोटा बोलो, लेकिन caveats ज़रूर।",
    },
    {
      question: "Style flexing का सही नियम?",
      options: [
        "हर style को अलग facts बताओ",
        "Delivery बदलो, facts और honesty same रखो",
        "Amiable पर pressure",
        "Expressive से overpromise",
      ],
      answer: 1,
      explanation: "Ethics हर style में same।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "चारों styles के 2-2 cues बताओ।",
      hint: "Speed, सवाल, tone, decision गति।",
    },
    {
      type: "roleplay",
      question: "Same savings information चारों styles के लिए अलग-अलग एक-एक line में बोलो।",
      hint: "Data, result, reference, vision — caveats सबमें।",
    },
    {
      type: "verbal",
      question: "Style flexing और manipulation का फ़र्क़ एक उदाहरण से।",
      hint: "Amiable से gentle follow-up vs pressure।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने 4 परिवार/दोस्तों को observe करो — किसका कौन सा style है? क्यों?",
    "**3 दिन बाद:** अपनी पिछली 5 calls (recording/नोट्स) में customers के style पहचानो — क्या आपने सही तरह बात की?",
    "**7 दिन बाद:** Sales example roleplay — colleague बारी-बारी चारों styles निभाए।",
    "**Spaced repetition:** लेसन 4 (customer psychology), 6 (emotional vs logical), 11 (ethics) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mehra दंपति (Delhi) — Mr. Mehra (driver, CA), Mrs. Mehra (amiable, परिवार और पड़ोस की राय पर भरोसा) — speaker phone पर।",
    setup:
      "Mr. Mehra: 'Numbers सीधे बताओ, payback?' Mrs. Mehra: 'हमारे पड़ोस में किसी ने लगवाया है? बाद में कोई problem हुई तो कौन आएगा?'",
    customerOpening:
      "Numbers सीधे बताओ, payback? — और हमारे पड़ोस में किसी ने लगवाया है? बाद में problem हुई तो कौन आएगा?",
    yourTask: [
      "Mr. Mehra को short summary: size, savings, payback, caveats (subsidy conditional, fixed charge)।",
      "Mrs. Mehra को assurance: पड़ोस के references (permission से), warranty, after-sales/AMC process।",
      "दोनों को बराबर सम्मान — किसी एक को ignore मत करो।",
      "Next step दोनों की सहमति से (site visit, reference visit)।",
      "Delivery अलग, facts same।",
    ],
    evaluation: [
      "क्या दोनों के styles पहचानकर adjust किया?",
      "क्या driver के लिए भी caveats बोले?",
      "क्या amiable पर pressure से बचे?",
    ],
  },

  summary: [
    "चार आम styles: Analytical (data), Driver (result), Amiable (भरोसा), Expressive (vision)।",
    "पहले 2 मिनट सुनकर speed, सवाल और tone से style के संकेत पकड़ो।",
    "हर style के लिए speed, detail और tone adjust करो — material पहले से तैयार रखो।",
    "Style flexing कभी manipulation नहीं — facts, caveats और honesty हर style में same।",
    "लोग mixed होते हैं; परिवार/committee में हर व्यक्ति को उसकी ज़रूरत के हिसाब से address करो।",
  ],

  nextPreview:
    "लेसन 77 — 'पेन पॉइंट्स': Customer की असली परेशानी कैसे खोजें — surface pain ('bill ज़्यादा है') बनाम deeper pain ('बच्चों की पढ़ाई के पैसे bill में जा रहे हैं'), सही सवाल (open-ended, follow-up), active listening, और pain को बढ़ा-चढ़ाकर डर बेचने के बजाय honestly solution से जोड़ना। आगे बढ़ने से पहले: लेसन 76 का quiz 80%+ से पास करो और Mehra दंपति roleplay एक बार practice करो।",
};

export default lesson;
