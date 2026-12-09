import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 60,
  title: "शैडो लॉस",
  phase: "4",
  duration: "45 मिनट",

  objectives: [
    "Shadow loss को numbers में समझना — shadow का समय, जगह, और कितने panels।",
    "सुबह, दोपहर और शाम की shadow का generation पर अलग-अलग असर जानना।",
    "String में एक panel की shadow का असर और उसका समाधान (bypass diode, MPPT, optimizer) दोहराना।",
    "Shadow loss का rough estimate निकालना और generation estimate में शामिल करना।",
    "Customer को shadow loss honestly बताना और practical solutions सुझाना।",
  ],

  whyMatters: [
    "लेसन 31 में हमने shadow का concept सीखा — अब उसे generation और savings के numbers में बदलना है।",
    "Shadow अक्सर generation कम आने की सबसे बड़ी 'छुपी' वजह होती है — install के बाद customer complaint करता है, जबकि shadow पहले से थी।",
    "Shadow loss को estimate में पहले ही शामिल करना = honest quotation, सही expectations, कम complaints।",
    "कुछ shadow (जैसे टंकी, पेड़ की डाल) को layout बदलकर या पेड़ की छँटाई से कम किया जा सकता है — यह consultant की value है।",
  ],

  simple: [
    "Shadow loss को सोचो **धूप सेंकने वाली चारपाई पर अचानक बादल** की तरह — लेकिन बादल रोज़, एक ही समय, एक ही जगह आता है।",
    "Shadow कब पड़ती है, कितनी देर, और कितने panels पर — यही तीन बातें loss तय करती हैं।",
    "दोपहर (10-3 बजे) की shadow सबसे महँगी — क्योंकि उसी समय सबसे ज़्यादा बिजली बनती है।",
    "सुबह-शाम की shadow का असर कम, क्योंकि तब धूप वैसे भी कमज़ोर होती है।",
    "और याद रखो (लेसन 31): string में एक panel की shadow पूरी string को खींच सकती है।",
  ],

  professional: [
    {
      point: "Shadow Loss के तीन Factors",
      detail:
        "1) Timing — दिन के किस समय (peak hours में सबसे ज़्यादा loss), 2) Duration — कितने घंटे और साल के कितने महीने (सर्दी में सूरज नीचा = shadow लंबी), 3) Extent — कितने panels/cells shaded, और वो किस string/MPPT में हैं।",
    },
    {
      point: "Time-of-day का असर",
      detail:
        "Solar generation का ज़्यादातर हिस्सा दोपहर के आसपास (लगभग 10-3 बजे) बनता है। सुबह 8-9 या शाम 4-5 की shadow का energy loss उसी अवधि की दोपहर वाली shadow से काफ़ी कम होता है। इसलिए 'दिन में 2 घंटे shadow' का loss इस पर निर्भर है कि वो 2 घंटे कौन से हैं।",
    },
    {
      point: "Seasonal Shadow",
      detail:
        "सर्दी में सूरज दक्षिण की ओर नीचा रहता है — टंकी, parapet, पड़ोसी building की shadow लंबी पड़ती है। गर्मी में सूरज ऊपर — shadow छोटी। Site survey गर्मी में हुआ तो सर्दी की shadow miss हो सकती है — इसलिए shadow analysis tools/sun path ज़रूरी।",
    },
    {
      point: "String Effect और Solutions",
      detail:
        "Series string में एक shaded panel current को सीमित कर सकता है; bypass diodes shaded हिस्से को bypass करके नुकसान कम करते हैं (लेसन 31)। Shaded panels को अलग string/MPPT पर रखना (लेसन 56), या panel-level electronics — optimizers/microinverters (लेसन 34) — loss और कम कर सकते हैं, extra cost के साथ।",
    },
    {
      point: "Rough Estimation",
      detail:
        "Design software (sun path, 3D shading) सबसे सही estimate देता है। Rough सोच: shaded panels का हिस्सा × peak generation में shadow वाले घंटों का हिस्सा × string effect। उदाहरण: 10 में से 2 panels, दोपहर 2-4 बजे shadow (उस समय रोज़ की generation का ~15-20%) — string design के हिसाब से system loss कुछ % (single-digit से low-double-digit)। Exact number टीम/software से।",
    },
    {
      point: "Shadow कम करने के Practical तरीके",
      detail:
        "Layout बदलना (shadow वाले हिस्से में panels नहीं), elevated structure से parapet/टंकी के ऊपर जाना (लेसन 47), पेड़ की छँटाई (customer/मालिक की मर्ज़ी और local rules), shaded panels को अलग MPPT, optimizers। कभी-कभी कम panels लगाना ज़्यादा panels shadow में लगाने से बेहतर होता है।",
    },
  ],

  visualAnalogy: {
    text: [
      "Shadow loss = रोज़ एक ही समय, एक ही जगह आने वाला बादल।",
      "दोपहर की shadow सबसे महँगी; सुबह-शाम की सस्ती।",
      "String = पाइप — एक जगह दबाओ तो पूरा flow कम।",
    ],
    diagram: `
   GENERATION CURVE + SHADOW TIMING
   kW
   │            ▄▆██▆▄
   │         ▄██████████▄
   │      ▂▄██████████████▄▂
   │   ▁▂▄██████████████████▄▂▁
   └──6───8───10───12───2───4───6── बजे
       [A]          [B]          [C]
   A = सुबह shadow  → कम loss (कमज़ोर धूप)
   B = दोपहर shadow → ज़्यादा loss (peak generation) ⚠
   C = शाम shadow   → कम loss

   SEASONAL SHADOW (टंकी की)
   गर्मी (सूरज ऊपर):  [TANK]▒        छोटी shadow
   सर्दी (सूरज नीचा): [TANK]▒▒▒▒▒▒▒  लंबी shadow → panels तक!

   STRING EFFECT
   [☀][☀][▒][☀][☀]  → एक shaded panel → पूरी string प्रभावित
   Solutions: bypass diode • अलग MPPT • optimizer/micro • layout बदलो
    `,
  },

  solarExample: [
    "पूर्व की ओर ऊँची building — सुबह 7-9 बजे तक shadow: rough loss कुछ % ही; customer को बताया, layout नहीं बदला।",
    "Water tank की shadow दोपहर 12-2 बजे 2 panels पर — layout बदलकर उन 2 panels को दूसरी जगह shift किया; loss बहुत कम हुआ।",
    "Site survey जून में हुआ, दिसंबर में parapet की लंबी shadow से generation कम — सबक: sun path/seasonal analysis हमेशा।",
    "आम का पेड़ दोपहर बाद shadow डालता है — customer ने ऊपर की डालियाँ छँटवाईं (अपनी मर्ज़ी से); बाकी के लिए optimizer पर विचार।",
  ],

  realLifeExample: [
    "Cricket match: बारिश सुबह के warm-up में आए तो कम नुकसान; final overs में आए तो पूरा match बदल जाए। दोपहर की shadow = final overs।",
    "Garden hose पर पैर रख दो — पूरा पानी का flow कम। String में shaded panel वैसा।",
  ],

  salesExample: {
    context:
      "Customer Sudha Krishnan (Chennai) — छत के दक्षिण-पश्चिम कोने पर नारियल का पेड़, दोपहर 2 बजे के बाद shadow। पूछती हैं: 'पेड़ की shadow से कोई फ़र्क़ पड़ेगा क्या?'",
    wrong: [
      { speaker: "कस्टमर", text: "पेड़ की shadow से कोई फ़र्क़ पड़ेगा क्या?" },
      { speaker: "सेल्सपर्सन", text: "नहीं madam, थोड़ी shadow से कुछ नहीं होता, सब ठीक चलेगा।" },
    ],
    wrongDebrief:
      "Shadow का असर (ख़ासकर string effect) नकार दिया। Install के बाद monitoring में कम generation दिखेगा और customer को लगेगा उसे गुमराह किया गया।",
    right: [
      { speaker: "कस्टमर", text: "पेड़ की shadow से कोई फ़र्क़ पड़ेगा क्या?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, पड़ेगा — कितना, यह इस पर depend करता है कि shadow कितने panels पर, कितनी देर और किस समय पड़ती है। दोपहर 2 बजे के बाद की shadow, peak समय के बाद की है, तो असर दोपहर वाली shadow से कम होगा — लेकिन ignore नहीं कर सकते।",
      },
      { speaker: "कस्टमर", text: "तो क्या करें?" },
      {
        speaker: "सेल्सपर्सन",
        text: "कुछ options हैं: shadow वाले कोने में panels न लगाना, उन panels को अलग MPPT पर रखना, या ज़रूरत हो तो optimizers। हमारी टीम site survey में shadow analysis करके estimate में यह loss पहले से शामिल करेगी — ताकि आपको सही number मिले। पेड़ की छँटाई का फ़ैसला पूरी तरह आपका है।",
      },
    ],
    rightDebrief:
      "Shadow के असर को honestly माना, time-of-day का logic समझाया, practical solutions दिए, loss को estimate में पहले से शामिल करने का भरोसा दिया, और पेड़ के बारे में फ़ैसला customer पर छोड़ा।",
  },

  mistakes: [
    {
      mistake: "'थोड़ी shadow से कुछ नहीं होता' कहना",
      fix: "Timing, duration, extent और string effect समझाओ।",
    },
    {
      mistake: "Shadow loss को generation estimate में शामिल न करना",
      fix: "Design/shadow analysis के साथ estimate।",
    },
    {
      mistake: "सिर्फ़ उस दिन की shadow देखना (seasonal भूलना)",
      fix: "Sun path — सर्दी की लंबी shadow ज़रूर check।",
    },
    {
      mistake: "हर shadow पर optimizer/micro push करना",
      fix: "पहले layout बदलने जैसे सस्ते उपाय; extra cost honestly।",
    },
    {
      mistake: "पेड़ काटने की सलाह देना/दबाव डालना",
      fix: "Options बताओ; फ़ैसला customer/मालिक का, local rules के अनुसार।",
    },
  ],

  bestPractices: [
    "हर lead से पूछो: 'छत पर किस समय, किस तरफ़ से shadow पड़ती है?'",
    "सुबह, दोपहर, शाम की photos माँगो (हो सके तो)।",
    "Shadow loss को % range में estimate में शामिल करो — टीम/software से।",
    "Solutions का क्रम: layout → अलग MPPT → optimizer/micro (cost के साथ)।",
    "Seasonal shadow का ज़िक्र proactively करो।",
  ],

  takeaways: [
    "Shadow loss = timing × duration × extent (+ string effect)।",
    "दोपहर की shadow सबसे महँगी; सुबह-शाम की कम।",
    "सर्दी में shadow लंबी — seasonal analysis ज़रूरी।",
    "Solutions: layout, अलग MPPT, bypass diodes, optimizers/micro।",
    "Shadow loss estimate में पहले से शामिल — honest expectations।",
  ],

  memoryTricks: [
    {
      trick: "कब, कितनी देर, कहाँ",
      meaning: "Timing, duration, extent — shadow loss के 3 factors।",
    },
    {
      trick: "दोपहर की shadow = Final Overs की बारिश",
      meaning: "सबसे ज़्यादा नुकसान।",
    },
    {
      trick: "सर्दी में shadow लंबी",
      meaning: "Sun path हमेशा check।",
    },
  ],

  glossary: [
    { term: "Shadow Loss", meaning: "Shadow की वजह से generation में होने वाली कमी।" },
    { term: "Sun Path", meaning: "साल भर में सूरज के आसमान में रास्ते का diagram।" },
    { term: "Shadow Analysis", meaning: "Tools/software से shadow का समय और असर निकालना।" },
    { term: "Bypass Diode", meaning: "Panel का वो हिस्सा जो shaded cells को bypass करके नुकसान कम करता है।" },
    { term: "Near Shading", meaning: "पास की चीज़ों (टंकी, parapet, पेड़) की shadow।" },
    { term: "Far Shading / Horizon", meaning: "दूर की पहाड़ियों/ऊँची buildings से सुबह-शाम की shadow।" },
  ],

  flashcards: [
    { front: "Shadow loss के 3 factors?", back: "Timing, duration, extent।" },
    { front: "सबसे महँगी shadow कब?", back: "दोपहर (~10-3 बजे) — peak generation।" },
    { front: "सर्दी में shadow लंबी क्यों?", back: "सूरज नीचा रहता है।" },
    { front: "Shadow के solutions (क्रम)?", back: "Layout → अलग MPPT → optimizer/micro।" },
    { front: "String में 1 shaded panel?", back: "पूरी string प्रभावित हो सकती है; bypass diode मदद करता है।" },
  ],

  quiz: [
    {
      question: "किस समय की shadow सबसे ज़्यादा energy loss करती है?",
      options: ["सुबह 7 बजे", "दोपहर 12 बजे", "शाम 5:30 बजे", "रात"],
      answer: 1,
      explanation: "दोपहर peak generation का समय है।",
    },
    {
      question: "Site survey जून में हुआ — कौन सी shadow miss हो सकती है?",
      options: ["गर्मी की", "सर्दी की लंबी shadow", "रात की", "बारिश की"],
      answer: 1,
      explanation: "सर्दी में सूरज नीचा — shadow लंबी।",
    },
    {
      question: "Shaded panels के असर को कम करने का सबसे सस्ता पहला उपाय?",
      options: ["Microinverter हर panel पर", "Layout बदलकर shadow वाली जगह से बचना", "Battery लगाना", "बड़ा inverter"],
      answer: 1,
      explanation: "Layout change अक्सर बिना extra cost के।",
    },
    {
      question: "Customer पूछे 'पेड़ की shadow से फ़र्क़ पड़ेगा?' — सही जवाब?",
      options: [
        "'नहीं, कुछ नहीं होगा'",
        "'पड़ेगा — कितना, timing/duration/panels पर; solutions हैं; estimate में शामिल करेंगे'",
        "'पेड़ कटवा दो'",
        "'Solar मत लगवाओ'",
      ],
      answer: 1,
      explanation: "Honest + solutions + estimate में शामिल।",
    },
    {
      question: "Optimizers/microinverters का trade-off?",
      options: ["कोई नहीं", "Shadow loss कम, लेकिन extra cost", "Generation zero", "Battery ज़रूरी"],
      answer: 1,
      explanation: "Panel-level benefit, extra cost।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "दोपहर की shadow सुबह की shadow से ज़्यादा नुकसान क्यों करती है — cricket analogy से।",
      hint: "Final overs।",
    },
    {
      type: "roleplay",
      question: "Shadow वाले customer को 3 solutions cost के क्रम में बताओ।",
      hint: "Layout → MPPT → optimizer।",
    },
    {
      type: "verbal",
      question: "Seasonal shadow क्या है और site survey में इसका ध्यान क्यों?",
      hint: "सर्दी में लंबी shadow।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** अपनी छत/building की सुबह 9, दोपहर 12, शाम 3 बजे की shadows देखो/photo लो — कहाँ पड़ती हैं?",
    "**3 दिन बाद:** लेसन 31 (शैडो इफ़ेक्ट), 34 (inverter types) और 60 साथ revise करो।",
    "**7 दिन बाद:** Sudha Krishnan example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 56 (MPPT/strings) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Vikas Choudhary, Gurgaon — high-rise society में penthouse, छत पर बड़ी lift machine room और पड़ोसी tower की सर्दियों में दोपहर बाद shadow।",
    setup:
      "Vikas जी कहते हैं: 'मेरे पास 1500 sq ft छत है, लेकिन बगल का tower सर्दियों में shadow डालता है। फिर भी solar लगवाना worth है क्या?'",
    customerOpening:
      "मेरे पास 1500 sq ft छत है, लेकिन बगल का tower सर्दियों में shadow डालता है। फिर भी solar worth है क्या?",
    yourTask: [
      "Seasonal shadow की स्थिति समझो — कितने महीने, कौन से घंटे।",
      "Honest रहो: सर्दियों में कुछ loss होगा; साल भर का असर shadow analysis से पता चलेगा।",
      "Options: shadow-free हिस्से में panels, अलग MPPT, ज़रूरत हो तो optimizers।",
      "'Worth' का जवाब estimate और ROI (लेसन 63) से — टीम detailed analysis देगी; overpromise नहीं।",
      "Society permission का मुद्दा sensitively उठाओ।",
    ],
    evaluation: [
      "क्या seasonal shadow को seriously लिया?",
      "क्या 'worth है' का जवाब data/analysis पर छोड़ा, अंदाज़े से नहीं?",
      "क्या practical solutions दिए?",
    ],
  },

  summary: [
    "Shadow loss timing, duration और extent पर depend करता है — string effect से बढ़ सकता है।",
    "दोपहर की shadow सबसे ज़्यादा loss करती है; सुबह-शाम की कम।",
    "सर्दी में shadow लंबी होती है — seasonal/sun path analysis ज़रूरी।",
    "Solutions: layout बदलना, अलग MPPT, bypass diodes, optimizers/microinverters।",
    "Shadow loss को estimate में पहले से शामिल करो — honest expectations, कम complaints।",
  ],

  nextPreview:
    "लेसन 61 — 'परफ़ॉर्मेंस रेशियो (PR)': अब तक हमने PR ~0.75-0.8 मानकर चलाया — अब समझेंगे PR असल में क्या है, कौन-कौन से losses इसमें आते हैं (temperature, dust, cable, inverter, mismatch, shadow), PR कैसे निकालते हैं, और अच्छा PR क्या माना जाता है। आगे बढ़ने से पहले: लेसन 60 का quiz 80%+ से पास करो और Vikas Choudhary roleplay एक बार practice करो।",
};

export default lesson;
