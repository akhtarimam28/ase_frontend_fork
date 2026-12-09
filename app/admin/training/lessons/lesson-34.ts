import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 34,
  title: "इन्वर्टर — Types और Selection",
  phase: "3",
  duration: "55 मिनट",

  objectives: [
    "String Inverter, Microinverter, और Power Optimizer — तीनों का फ़र्क़ समझना।",
    "हर type कब best fit होता है (shading, roof design, budget के हिसाब से) — बताना।",
    "Central inverter किन large installations में use होता है — पहचानना।",
    "Customer की situation सुनकर सही inverter type recommend करने की practice करना।",
    "Cost vs Monitoring granularity vs Shading-tolerance का trade-off समझना।",
  ],

  whyMatters: [
    "लेसन 33 में हमने सीखा इन्वर्टर क्या करता है — अब सीखते हैं कौन सा इन्वर्टर कब लगाना है।",
    "हर customer का roof अलग है — कोई shading-free बड़ी छत, कोई छोटी छत जिसमें आधा हिस्सा shade में रहता है।",
    "अगर आप गलत inverter type recommend करो (जैसे shaded roof पर cheap string inverter), तो customer का generation कम आएगा और वो आपको blame करेगा।",
    "Right type recommend करना आपको 'order लेने वाला' नहीं, एक सही consultant बनाता है।",
  ],

  simple: [
    "सोचो एक class में 30 students हैं और exam है।",
    "**String Inverter** = सबकी combined marks का औसत निकालना। अगर 5 students कमज़ोर हैं (shaded panels), तो पूरी class का average गिर जाता है।",
    "**Microinverter** = हर student का अलग marks record करना। एक कमज़ोर student बाकी 29 को affect नहीं करता।",
    "**Power Optimizer** = हर student की marks अलग track होती हैं, लेकिन result सबका मिलाकर एक जगह जाता है (hybrid approach)।",
    "**Central Inverter** = बहुत बड़ा school, हज़ारों students — एक बहुत बड़ा single system जो सब handle करता है (large commercial/utility plants)।",
  ],

  professional: [
    {
      point: "String Inverter",
      detail:
        "सबसे common और cost-effective। Panels को 'strings' (series में जुड़े panels के groups) में जोड़ा जाता है, हर string एक MPPT चैनल पर जाती है। अगर एक string में shading/fault है, तो पूरी string की output गिरती है (बाकी strings unaffected रहती हैं अगर multiple MPPT inputs हों)। Best for: simple, unshaded roofs, residential और छोटे commercial के लिए standard choice।",
    },
    {
      point: "Microinverter",
      detail:
        "हर individual panel के पीछे एक छोटा inverter लगता है। हर panel independently काम करता है — एक panel shaded/faulty हो तो बाकी सब unaffected। Panel-level monitoring मिलता है (कौन सा exact panel underperform कर रहा है, पता चलता है)। ज़्यादा expensive (per-panel cost), लेकिन complex roofs (multiple angles, partial shading, trees) के लिए ideal।",
    },
    {
      point: "Power Optimizer (DC Optimizer)",
      detail:
        "हर panel के पीछे एक छोटा 'optimizer' box लगता है जो sirf DC voltage/current optimize करता है, फिर एक central string inverter तक भेजता है। Microinverter जैसा panel-level monitoring मिलता है, लेकिन central inverter होने से cost microinverter से कम और string से ज़्यादा — एक middle-ground solution।",
    },
    {
      point: "Central Inverter",
      detail:
        "बहुत बड़े commercial/utility-scale plants (MW-scale) में use होता है। एक बहुत बड़ा inverter हज़ारों panels handle करता है। Residential/small commercial में इसका उपयोग नहीं होता — ये सिर्फ़ context के लिए जानना ज़रूरी है ताकि customer के बड़े industrial queries में आप confidently बात कर सको।",
    },
    {
      point: "Selection Criteria",
      detail:
        "1) Roof shading pattern, 2) Budget, 3) Monitoring की ज़रूरत कितनी detailed चाहिए, 4) Future expansion plan, 5) Roof complexity (multiple angles/orientations)। ये 5 factors पूछकर ही सही recommendation बनती है — guess करके नहीं।",
    },
  ],

  visualAnalogy: {
    text: [
      "String Inverter = Class का combined average — एक कमज़ोर student पूरे group को खींच सकता है।",
      "Microinverter = हर student अलग से graded — किसी एक की वजह से बाकी affected नहीं होते।",
      "Power Optimizer = बीच का रास्ता — individual tracking लेकिन central processing।",
    ],
    diagram: `
  STRING INVERTER:
  Panel1-Panel2-Panel3-Panel4 ──► [1 String Inverter] ──► AC
  (एक shaded panel = पूरी string की output कम)

  MICROINVERTER:
  Panel1──►[Micro1]──┐
  Panel2──►[Micro2]──┼──► AC (सबका अलग-अलग conversion)
  Panel3──►[Micro3]──┤
  Panel4──►[Micro4]──┘
  (एक shaded panel = सिर्फ़ उसकी अपनी output कम, बाकी unaffected)

  POWER OPTIMIZER:
  Panel1──►[Opt1]──┐
  Panel2──►[Opt2]──┼──► [1 Central String Inverter] ──► AC
  Panel3──►[Opt3]──┤
  Panel4──►[Opt4]──┘
  (हर panel की DC optimize होती है, फिर एक जगह convert)
    `,
  },

  solarExample: [
    "Ek 3kW residential roof जिसमें एक कोने में chimney की shadow सुबह 2 घंटे पड़ती है — यहाँ power optimizer या microinverter recommend करोगे ताकि shaded panels बाकी system को ना खींचें।",
    "Ek 10kW flat, shading-free commercial roof — यहाँ standard string inverter सबसे cost-effective choice है, extra cost की ज़रूरत नहीं।",
    "Ek customer जो हर panel का individual performance app में देखना चाहता है (tech-savvy) — microinverter या optimizer उनकी ज़रूरत पूरी करेगा।",
  ],

  realLifeExample: [
    "सोचो traffic signal की तरह: String inverter एक ही signal सबके लिए (सब एक साथ रुकते/चलते हैं)। Microinverter हर lane का अलग signal (हर lane independent)।",
    "Office में Wi-Fi राऊटर की तरह: एक बड़ा राऊटर (string) vs हर room में mesh node (microinverter) — बड़े, complex space में mesh बेहतर काम करता है, छोटे simple space में एक राऊटर काफ़ी है।",
  ],

  salesExample: {
    context:
      "Customer Anita Verma का घर एक tree के पास है — छत के एक हिस्से पर दोपहर 1 बजे तक shadow पड़ती है। वो पूछ रही हैं कि कौन सा inverter सही रहेगा।",
    wrong: [
      { speaker: "कस्टमर", text: "हमारी छत पर एक तरफ़ पेड़ की shadow पड़ती है सुबह के वक्त। कौन सा inverter ठीक रहेगा?" },
      { speaker: "सेल्सपर्सन", text: "Sir, standard inverter ही लगा देंगे, सब ठीक चलेगा।" },
      { speaker: "कस्टमर", text: "पर shadow की वजह से generation कम तो नहीं होगी?" },
      { speaker: "सेल्सपर्सन", text: "नहीं sir, कोई फ़र्क़ नहीं पड़ेगा, आप tension मत लो।" },
    ],
    wrongDebrief:
      "Shading की वजह से string inverter में actually generation पर असर पड़ सकता है — यह सच्चाई को ignore करना है। 'Tension मत लो' कहना गलत reassurance है जो बाद में customer complaint बन सकती है।",
    right: [
      { speaker: "कस्टमर", text: "हमारी छत पर एक तरफ़ पेड़ की shadow पड़ती है सुबह के वक्त। कौन सा inverter ठीक रहेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "अच्छा सवाल है Madam। अगर एक standard string inverter लगाएं और shaded panels उसी string में हों, तो shadow वाले panels पूरी string की output कुछ कम कर सकते हैं। आपके case में, हम power optimizer या microinverter recommend करेंगे — इससे shaded panels बाकी healthy panels को affect नहीं करेंगे, हर panel independently अपनी best output देगा।",
      },
      { speaker: "कस्टमर", text: "क्या यह ज़्यादा expensive होगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "हाँ Madam, थोड़ा ज़्यादा cost आएगा standard string inverter से, लेकिन long-term generation loss से बचने के लिए यह एक अच्छा investment है। मैं exact cost difference टीम से confirm करके आपको बताता हूँ।",
      },
    ],
    rightDebrief:
      "Honest technical explanation, trade-off clearly बताया (cost vs benefit), और exact pricing team पर छोड़ा — यह trust बनाता है।",
  },

  mistakes: [
    {
      mistake: "हर customer को default string inverter बोल देना बिना roof shading पूछे",
      fix: "हमेशा पूछो: 'आपकी छत पर कोई shadow (पेड़, पानी की टंकी, पड़ोसी की बिल्डिंग) पड़ती है?' — फिर recommend करो।",
    },
    {
      mistake: "Microinverter को हमेशा 'best' बोल देना चाहे customer का roof simple और unshaded हो",
      fix: "Simple, shading-free roof के लिए string inverter ही cost-effective और sufficient choice है — unnecessary upsell मत करो।",
    },
    {
      mistake: "Central inverter को residential customer के लिए suggest करना",
      fix: "Central inverter सिर्फ़ MW-scale commercial/utility plants के लिए है — residential में कभी recommend नहीं करना।",
    },
    {
      mistake: "Exact cost difference (string vs microinverter vs optimizer) खुद बता देना बिना confirm किए",
      fix: "Trade-off explain करो, लेकिन exact pricing हमेशा टीम/quotation से confirm करो।",
    },
  ],

  bestPractices: [
    "Roof shading, orientation, और complexity के बारे में पहले पूछो, फिर recommend करो — कभी default assume मत करो।",
    "Simple roof = string inverter (cost-effective)। Complex/shaded roof = microinverter या optimizer (tolerance)।",
    "अगर customer tech-savvy है और per-panel monitoring चाहता है, तो optimizer/microinverter का benefit mention करो।",
    "Cost बढ़ने की honest बात करो, लेकिन long-term generation benefit भी साथ समझाओ — balanced advice दो।",
    "Central inverter की बात सिर्फ़ तब करो जब customer किसी बड़े industrial/commercial project के बारे में पूछे।",
  ],

  takeaways: [
    "String Inverter: cost-effective, simple unshaded roofs के लिए best।",
    "Microinverter: per-panel independence, complex/shaded roofs के लिए best, लेकिन expensive।",
    "Power Optimizer: middle-ground — per-panel optimization + central conversion, cost और benefit का balance।",
    "Central Inverter: सिर्फ़ large-scale commercial/utility plants के लिए — residential में नहीं।",
    "Selection हमेशा roof condition, budget, और monitoring need पर based होना चाहिए — guess नहीं।",
  ],

  memoryTricks: [
    {
      trick: "String = सबकी Collective Average",
      meaning: "एक कमज़ोर panel पूरी string को खींच सकता है — simple unshaded roofs के लिए ठीक।",
    },
    {
      trick: "Micro = हर Panel अपने आप में Independent",
      meaning: "सबसे ज़्यादा shading-tolerant, सबसे expensive।",
    },
    {
      trick: "Optimizer = बीच का रास्ता (Middle Ground)",
      meaning: "Per-panel tracking + central conversion = cost और benefit का balance।",
    },
    {
      trick: "Central = सिर्फ़ Corporate/Utility Giants के लिए",
      meaning: "Residential customer को कभी मत suggest करो।",
    },
  ],

  glossary: [
    { term: "String Inverter", meaning: "Panels की series (string) को एक साथ handle करने वाला common, cost-effective inverter।" },
    { term: "Microinverter", meaning: "हर individual panel के पीछे लगा छोटा inverter — panel-level independence देता है।" },
    { term: "Power Optimizer", meaning: "हर panel की DC output optimize करने वाला device, जो फिर central string inverter को भेजता है।" },
    { term: "Central Inverter", meaning: "बहुत बड़े commercial/utility-scale plants में use होने वाला large-capacity inverter।" },
    { term: "Shading Tolerance", meaning: "Shaded panels का बाकी system पर असर कितना कम होता है — microinverter/optimizer में सबसे ज़्यादा।" },
    { term: "Panel-level Monitoring", meaning: "हर individual panel की performance अलग से track करने की capability।" },
  ],

  flashcards: [
    { front: "String Inverter कब best fit है?", back: "Simple, unshaded roof, cost-sensitive customer के लिए।" },
    { front: "Microinverter का सबसे बड़ा फ़ायदा?", back: "एक panel shaded/faulty हो तो बाकी unaffected रहते हैं — panel-level independence।" },
    { front: "Power Optimizer किसका middle-ground है?", back: "String inverter (cost) और Microinverter (per-panel benefit) के बीच।" },
    { front: "Central Inverter कहाँ use होता है?", back: "सिर्फ़ large-scale commercial/utility MW-plants में, residential में नहीं।" },
    { front: "Inverter type select करने से पहले क्या पूछना चाहिए?", back: "Roof shading pattern, budget, monitoring need, roof complexity।" },
  ],

  quiz: [
    {
      question: "किस inverter type में एक shaded panel बाकी panels को affect नहीं करता?",
      options: ["String Inverter", "Microinverter", "Central Inverter", "कोई नहीं"],
      answer: 1,
      explanation: "Microinverter हर panel को independently convert करता है, इसलिए एक shaded panel बाकी को प्रभावित नहीं करता।",
    },
    {
      question: "Simple, unshaded roof के लिए सबसे cost-effective inverter choice क्या है?",
      options: ["Microinverter", "Central Inverter", "String Inverter", "Power Optimizer हमेशा"],
      answer: 2,
      explanation: "Unshaded, simple roof पर string inverter ही सबसे cost-effective और sufficient choice है।",
    },
    {
      question: "Power Optimizer किसके बीच का balance है?",
      options: [
        "Central और String के बीच",
        "String (cost) और Microinverter (per-panel benefit) के बीच",
        "AC और DC के बीच",
        "On-grid और Off-grid के बीच",
      ],
      answer: 1,
      explanation: "Power optimizer per-panel monitoring (microinverter जैसा) देता है, पर central conversion से cost कम होता है (string जैसा)।",
    },
    {
      question: "Central inverter कहाँ use करना उचित है?",
      options: ["छोटे residential घर में", "MW-scale commercial/utility plants में", "हर customer के लिए default", "सिर्फ़ shaded roofs में"],
      answer: 1,
      explanation: "Central inverter बड़े utility-scale installations के लिए है, residential customers के लिए नहीं।",
    },
    {
      question: "Inverter type recommend करने से पहले क्या ज़रूरी factor है?",
      options: ["Customer की उम्र", "Roof shading pattern और budget", "Panel का रंग", "घर का पता"],
      answer: 1,
      explanation: "Roof shading, budget, monitoring need, और complexity — ये factors recommendation को सही बनाते हैं।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "String और Microinverter में शेडिंग के असर का फ़र्क़ अपने शब्दों में बताओ।",
      hint: "Class average analogy याद करो।",
    },
    {
      type: "roleplay",
      question: "एक customer जिसकी छत पर पानी की टंकी की shadow पड़ती है, उसे कौन सा inverter recommend करोगे और क्यों?",
      hint: "Shading tolerance और cost trade-off दोनों mention करो।",
    },
    {
      type: "verbal",
      question: "Power Optimizer को एक लाइन में explain करो।",
      hint: "Middle-ground, per-panel + central।",
    },
  ],

  homework: [
    "**आज:** चार inverter types (String, Micro, Optimizer, Central) के नाम और एक-एक line summary ज़ोर से बोलकर practice करो।",
    "**कल:** Anita Verma example का right version दो बार पढ़ो, फिर खुद अपने शब्दों में record करो।",
    "**3 दिन बाद:** लेसन 33 और 34 के flashcards साथ revise करो — Inverter basics + types connect करो।",
    "**7 दिन बाद:** किसी colleague को 60 seconds में explain करो: 'String vs Microinverter कब कौन सा चुनोगे?'",
  ],

  roleplay: {
    persona: "Deepak Rao, Bangalore — commercial shop owner, 8kW system चाहता है, 2 अलग-अलग roof sections हैं (एक flat, एक slanted partial-shade)।",
    setup:
      "Deepak का पूछना है: 'मेरी दो छतें अलग हैं — एक पूरी खुली है, एक में थोड़ी shade आती है पड़ोसी की बिल्डिंग से। एक ही inverter चलेगा या अलग-अलग?'",
    customerOpening:
      "मेरी दो छतें अलग हैं — एक पूरी खुली है, एक में थोड़ी shade आती है पड़ोसी की बिल्डिंग से। एक ही inverter चलेगा या अलग-अलग?",
    yourTask: [
      "Deepak की दोनों roof conditions को समझकर अलग recommendation दो।",
      "Shaded section के लिए microinverter/optimizer का benefit explain करो।",
      "Unshaded section के लिए string inverter की cost-effectiveness बताओ।",
      "अगर एक ही inverter से दोनों cover हो सके, वो option भी mention करो (multiple MPPT inputs वाला string inverter)।",
      "Exact design decision टीम/engineer पर छोड़ो — खुद final बोलने से बचो।",
    ],
    evaluation: [
      "क्या दोनों roof sections को अलग समझा और properly address किया?",
      "क्या trade-offs (cost vs tolerance) clearly explain किए?",
      "क्या final technical decision को team पर छोड़ा, overconfident claim नहीं किया?",
    ],
  },

  summary: [
    "String Inverter cost-effective और simple, unshaded roofs के लिए best fit है।",
    "Microinverter हर panel independent रखता है — shading-heavy, complex roofs के लिए ideal, पर expensive।",
    "Power Optimizer दोनों का middle-ground है — per-panel tracking + central conversion।",
    "Central Inverter सिर्फ़ बड़े commercial/utility-scale plants के लिए है, residential में नहीं।",
    "Selection हमेशा roof shading, budget, और monitoring need पूछकर करो — guess कभी मत करो।",
  ],

  nextPreview:
    "लेसन 35 — 'बैटरी — बेसिक्स': अब हम सोलर सिस्टम का तीसरा मुख्य component सीखेंगे — बैटरी। Battery कब ज़रूरी है (off-grid, hybrid systems), Lithium vs Lead-acid का पहला परिचय, और battery की basic terminology (capacity, cycle life, DoD)। आगे बढ़ने से पहले: लेसन 34 का quiz 80%+ से पास करो और Deepak Rao roleplay एक बार practice करो।",
};

export default lesson;
