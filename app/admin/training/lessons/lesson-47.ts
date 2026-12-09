import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 47,
  title: "माउंटिंग स्ट्रक्चर",
  phase: "3",
  duration: "45 मिनट",

  objectives: [
    "Mounting structure का काम और 25 साल की मज़बूती क्यों ज़रूरी है — समझाना।",
    "GI (Galvanized Iron) vs Aluminium structure का फ़र्क़ बताना।",
    "Galvanization (HDGI) की मोटाई और जंग (corrosion) का रिश्ता समझना।",
    "Tilt angle, orientation (दक्षिण दिशा), wind load का बुनियादी concept जानना।",
    "Elevated vs flush structure और RCC छत की waterproofing का ध्यान — customer को honestly समझाना।",
  ],

  whyMatters: [
    "Panels 25 साल चलते हैं — structure को भी उतना ही चलना चाहिए। Structure कमज़ोर हुआ तो अच्छे से अच्छे panels भी ख़तरे में।",
    "तेज़ आँधी में ढीला structure panels उड़ा सकता है — यह सिर्फ़ नुकसान नहीं, पड़ोसियों और राहगीरों के लिए भी ख़तरा है।",
    "Structure पर पैसा बचाना सबसे आसान 'cost cut' है — पतली pipes, कम galvanization — और customer को पता तब चलता है जब 3-4 साल में जंग लगने लगती है।",
    "Customer का दूसरा बड़ा डर: 'छत में छेद करोगे तो leakage होगा?' — इसका सही जवाब आपको आना चाहिए।",
  ],

  simple: [
    "Mounting structure को सोचो **घर की नींव और खंभों** की तरह — panels उसकी छत हैं।",
    "नींव कमज़ोर, तो ऊपर कितना भी अच्छा बनाओ, गिरेगा।",
    "Structure को तीन चीज़ें झेलनी हैं: (1) panels का वज़न, (2) तेज़ हवा का धक्का (wind load), (3) 25 साल की धूप-बारिश (जंग)।",
    "Galvanization = लोहे पर zinc की परत, जो जंग से बचाती है — जैसे बारिश में raincoat। परत मोटी = raincoat मज़बूत = लंबी उम्र।",
    "Panels को दक्षिण की तरफ़ (भारत में) थोड़ा झुकाकर (tilt) लगाते हैं ताकि साल भर ज़्यादा धूप मिले।",
  ],

  professional: [
    {
      point: "Structure का काम",
      detail:
        "Panels को सही tilt और orientation पर सुरक्षित रूप से पकड़कर रखना; dead load (वज़न) और wind load झेलना; 25+ साल corrosion से बचना; panels के नीचे हवा (cooling — लेसन 30 temperature effect) और cleaning/maintenance के लिए जगह देना।",
    },
    {
      point: "GI (Hot-Dip Galvanized Iron) vs Aluminium",
      detail:
        "HDGI: मज़बूत, cost-effective, भारत में rooftop के लिए सबसे common; जंग से बचाव galvanization की quality/मोटाई पर निर्भर। Aluminium: हल्का, natural corrosion resistance (coastal areas के लिए अक्सर पसंद), महँगा, design अलग। Pre-galvanized (पतली परत वाली) sheets/pipes कुछ cheap structures में इस्तेमाल होती हैं — कटे किनारों और joints पर जल्दी जंग लग सकती है। Choice location (coastal/industrial), budget, और design पर engineer तय करता है।",
    },
    {
      point: "Galvanization की मोटाई",
      detail:
        "Zinc coating की मोटाई (microns में) जितनी ज़्यादा, जंग से बचाव उतना लंबा। Coastal (नमकीन हवा) और industrial areas में corrosion तेज़ होता है — वहाँ बेहतर protection चाहिए। Exact coating thickness specification टीम/datasheet से confirm करो और quotation में लिखवाओ।",
    },
    {
      point: "Tilt Angle और Orientation",
      detail:
        "भारत (northern hemisphere) में panels आमतौर पर दक्षिण की ओर मुँह करके लगते हैं। Fixed tilt अक्सर location के latitude के आसपास रखा जाता है ताकि साल भर generation अच्छा हो; छत की condition, shading और wind के हिसाब से engineer adjust करता है। ग़लत दिशा या tilt = generation loss।",
    },
    {
      point: "Wind Load",
      detail:
        "तेज़ हवा panels के नीचे से उठाने (uplift) का ज़ोर लगाती है — ऊँची इमारतें, खुले इलाक़े और cyclone-prone coastal areas में ज़्यादा। Structure design, anchoring (fasteners/ballast), और member size इसी के हिसाब से। यह engineering calculation है — salesperson का अनुमान नहीं।",
    },
    {
      point: "Elevated vs Flush + Waterproofing",
      detail:
        "Flush/low-height: छत के पास, कम material, कम wind exposure। Elevated (ऊँचा): नीचे छत इस्तेमाल हो सके (कपड़े सुखाना, बैठना), panels ठंडे रहें; ज़्यादा material और wind design की ज़रूरत। RCC छत पर anchoring के लिए drilling हो तो proper sealing/waterproofing ज़रूरी; कुछ designs में बिना drill के ballast या pedestal तरीके भी होते हैं — site के हिसाब से टीम तय करे।",
    },
  ],

  visualAnalogy: {
    text: [
      "Structure = घर की नींव और खंभे; panels = उसकी छत।",
      "Galvanization = लोहे का raincoat — मोटा raincoat, लंबी उम्र।",
      "दक्षिण की ओर झुका panel = सूरज की तरफ़ चेहरा।",
    ],
    diagram: `
           ☀ (दक्षिण में सूरज — भारत)
            ╲
             ╲  sunlight
              ╲
        ┌──────╲──────────┐  ← PANEL (tilt angle θ)
        │       ╲         │
        └─────────────────┘
       ╱│                 │╲
      ╱ │ LEG / PURLIN    │ ╲   ← HDGI / Aluminium members
     ╱  │                 │  ╲
   ══╧══╧═════════════════╧══╧══  RCC छत
     [Anchor + Sealing]  [Anchor + Sealing]   ← waterproofing ज़रूरी

   हवा (WIND) ──►  ↑↑ uplift ↑↑  → मज़बूत anchoring चाहिए

   GALVANIZATION:
   पतली परत : ░ लोहा ░  → जल्दी जंग (ख़ासकर कटे किनारे)
   मोटी परत : ▓▓ लोहा ▓▓ → लंबी उम्र
    `,
  },

  solarExample: [
    "Coastal Odisha का एक installation — 3 साल में पतले pre-galvanized structure पर जंग; mainland के मुक़ाबले नमकीन हवा में corrosion तेज़। Better galvanization या aluminium शुरू में ही बेहतर option था।",
    "Elevated structure वाली छत पर customer आज भी कपड़े सुखाता है और panels के नीचे छाँव में बैठता है — space का इस्तेमाल बना रहा।",
    "Drilling के बाद sealing ठीक से नहीं हुई — पहली बारिश में नीचे के कमरे में सीलन। सही waterproofing method इससे बचाता है।",
  ],

  realLifeExample: [
    "घर की लोहे की grill — paint/coating उतर जाए तो कुछ ही सालों में जंग। Galvanization उस coating का मज़बूत रूप है।",
    "छत पर लगी dish antenna — आँधी में ढीली हो जाती है अगर ठीक से कसी न हो। Solar panels बहुत बड़े और भारी हैं — ज़्यादा मज़बूत anchoring चाहिए।",
  ],

  salesExample: {
    context:
      "Customer Rajeev Menon (Kochi, coastal) पूछते हैं: 'Structure तो लोहे का ही होगा ना? सब same है। और छत में छेद करोगे तो पानी टपकेगा?'",
    wrong: [
      { speaker: "कस्टमर", text: "Structure तो सब same है ना? और छत में छेद से पानी टपकेगा?" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, structure सब same होता है। और कुछ नहीं टपकेगा, guarantee।" },
    ],
    wrongDebrief:
      "Coastal area में structure material और galvanization बहुत मायने रखते हैं — 'सब same' ग़लत है। और बिना site देखे 'guarantee' देना overpromise है।",
    right: [
      { speaker: "कस्टमर", text: "Structure तो सब same है ना? और छत में छेद से पानी टपकेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, structure सबसे ज़्यादा फ़र्क़ वाली चीज़ों में से एक है — ख़ासकर Kochi जैसे coastal area में, जहाँ नमकीन हवा जंग जल्दी लगाती है। इसलिए material (hot-dip galvanized या aluminium) और galvanization की मोटाई देखना ज़रूरी है। ये specs हम quotation में साफ़ लिखते हैं।",
      },
      { speaker: "कस्टमर", text: "और leakage?" },
      {
        speaker: "सेल्सपर्सन",
        text: "जहाँ anchoring के लिए drilling होती है, वहाँ proper sealing/waterproofing की जाती है। कुछ छतों पर बिना drilling वाले तरीके भी हो सकते हैं। Site survey में हमारी टीम आपकी छत की condition देखकर सही method बताएगी, और waterproofing की ज़िम्मेदारी/warranty क्या है, वो भी लिखकर देंगे।",
      },
    ],
    rightDebrief:
      "Location-specific risk (coastal corrosion) से value जोड़ी, specs quotation में लिखने की transparency दिखाई, और leakage पर blanket guarantee की जगह process + site survey + written terms का भरोसा दिया।",
  },

  mistakes: [
    {
      mistake: "'Structure सब same होता है' कहना",
      fix: "Material, galvanization मोटाई, member size, और design — सब फ़र्क़ डालते हैं; location से जोड़कर समझाओ।",
    },
    {
      mistake: "Leakage पर बिना site देखे 'guarantee'",
      fix: "Process (sealing/non-drill options) बताओ; exact terms site survey और लिखित warranty से।",
    },
    {
      mistake: "Tilt/wind load के numbers खुद बता देना",
      fix: "Engineering design टीम करती है — 'site survey और design के अनुसार' कहो।",
    },
    {
      mistake: "Coastal/industrial area के corrosion risk को नज़रअंदाज़ करना",
      fix: "Location पूछो; ऐसे areas में बेहतर protection की ज़रूरत proactively बताओ।",
    },
  ],

  bestPractices: [
    "Structure को 'घर की नींव' से समझाओ।",
    "Quotation में structure material, galvanization spec, और height (elevated/flush) साफ़ लिखवाओ।",
    "Customer से पूछो: 'छत का इस्तेमाल करते हो (कपड़े, बैठना)?' — elevated structure का option सामने रखो।",
    "Leakage concern पर site survey और लिखित waterproofing terms का भरोसा दो।",
    "Coastal, high-wind और ऊँची इमारतों के लिए design पर ज़्यादा ध्यान की बात proactively करो।",
  ],

  takeaways: [
    "Structure को 25+ साल वज़न, हवा और जंग झेलनी है — यह panels जितना ही ज़रूरी है।",
    "HDGI common और cost-effective; aluminium हल्का और corrosion-resistant लेकिन महँगा।",
    "Galvanization मोटी = लंबी उम्र; coastal/industrial areas में ख़ास ध्यान।",
    "भारत में panels दक्षिण-मुखी, सही tilt पर — design engineer तय करता है।",
    "Drilling हो तो proper waterproofing; elevated structure से छत का इस्तेमाल बना रहता है।",
  ],

  memoryTricks: [
    {
      trick: "Structure = नींव",
      meaning: "नींव कमज़ोर तो सब बेकार।",
    },
    {
      trick: "Zinc = लोहे का Raincoat",
      meaning: "मोटा raincoat, लंबी उम्र — coastal में और ज़रूरी।",
    },
    {
      trick: "भारत में Solar का मुँह दक्षिण",
      meaning: "South-facing + सही tilt = ज़्यादा generation।",
    },
  ],

  glossary: [
    { term: "Mounting Structure", meaning: "Panels को छत/ज़मीन पर पकड़कर रखने वाला ढाँचा।" },
    { term: "HDGI", meaning: "Hot-Dip Galvanized Iron — पिघले zinc में डुबोकर coating किया लोहा।" },
    { term: "Pre-galvanized", meaning: "पहले से coated sheet/pipe — आमतौर पर पतली परत, कटे किनारों पर कमज़ोर।" },
    { term: "Tilt Angle", meaning: "Panel का horizontal से झुकाव का कोण।" },
    { term: "Orientation / Azimuth", meaning: "Panel किस दिशा में मुँह करके लगा है।" },
    { term: "Wind Load / Uplift", meaning: "हवा का panels/structure पर धक्का, ख़ासकर ऊपर उठाने वाला ज़ोर।" },
    { term: "Elevated Structure", meaning: "ऊँचा structure जिसके नीचे छत का इस्तेमाल हो सके।" },
    { term: "Ballast", meaning: "Drilling के बिना structure को वज़न से टिकाने का तरीका।" },
  ],

  flashcards: [
    { front: "Structure को कौन सी 3 चीज़ें झेलनी हैं?", back: "वज़न, wind load, 25 साल का corrosion।" },
    { front: "HDGI vs Aluminium?", back: "HDGI: मज़बूत, सस्ता, common। Aluminium: हल्का, corrosion-resistant, महँगा।" },
    { front: "Coastal area में ख़ास क्या?", back: "नमकीन हवा से तेज़ जंग — बेहतर galvanization या aluminium।" },
    { front: "भारत में panels किस दिशा में?", back: "आमतौर पर दक्षिण-मुखी।" },
    { front: "Leakage concern का जवाब?", back: "Proper sealing/non-drill options; site survey; लिखित terms।" },
  ],

  quiz: [
    {
      question: "Galvanization का मुख्य काम क्या है?",
      options: ["Generation बढ़ाना", "लोहे को जंग से बचाना", "Panel ठंडा करना", "वज़न कम करना"],
      answer: 1,
      explanation: "Zinc coating लोहे को corrosion से बचाती है।",
    },
    {
      question: "भारत में fixed solar panels आमतौर पर किस दिशा में लगाए जाते हैं?",
      options: ["उत्तर", "दक्षिण", "पूर्व", "कोई भी"],
      answer: 1,
      explanation: "Northern hemisphere में सूरज दक्षिण की ओर रहता है — south-facing panels।",
    },
    {
      question: "Coastal area में structure के लिए ख़ास ध्यान क्यों?",
      options: [
        "वहाँ धूप कम है",
        "नमकीन हवा से corrosion तेज़ होता है",
        "वहाँ panels छोटे होते हैं",
        "कोई फ़र्क़ नहीं",
      ],
      answer: 1,
      explanation: "Salt-laden हवा जंग तेज़ करती है — बेहतर protection चाहिए।",
    },
    {
      question: "Elevated structure का एक फ़ायदा?",
      options: [
        "हमेशा सस्ता",
        "नीचे छत का इस्तेमाल बना रहता है और panels को हवा मिलती है",
        "Wind load zero",
        "Galvanization की ज़रूरत नहीं",
      ],
      answer: 1,
      explanation: "छत का space इस्तेमाल हो सकता है, panels ठंडे रहते हैं — लेकिन ज़्यादा material और wind design चाहिए।",
    },
    {
      question: "Customer पूछे 'छत में छेद से leakage होगा?' — सही जवाब?",
      options: [
        "'कभी नहीं, 100% guarantee'",
        "Sealing/waterproofing process और non-drill options बताना, site survey और लिखित terms",
        "'Leakage तो होगा ही'",
        "सवाल टाल देना",
      ],
      answer: 1,
      explanation: "Process + site-specific assessment + written terms = honest भरोसा।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Structure की अहमियत 'नींव' analogy से 30 seconds में समझाओ।",
      hint: "वज़न, हवा, जंग — 25 साल।",
    },
    {
      type: "verbal",
      question: "Galvanization की मोटाई coastal customer के लिए क्यों ज़्यादा मायने रखती है?",
      hint: "Salt → तेज़ corrosion।",
    },
    {
      type: "roleplay",
      question: "Customer कहे 'छत पर कपड़े सुखाते हैं, panel लगे तो जगह ख़त्म' — क्या option बताओगे?",
      hint: "Elevated structure, trade-offs, टीम से design।",
    },
  ],

  homework: [
    "**आज:** 8 glossary terms के flashcards बनाओ।",
    "**कल:** अपने आसपास किसी पुराने लोहे के gate/grill पर जंग देखो — कहाँ ज़्यादा है (कटे किनारे, joints)? यही structure में भी होता है।",
    "**3 दिन बाद:** Quotation Comparison Checklist में 'structure material, galvanization spec, height, waterproofing terms' जोड़ो।",
    "**7 दिन बाद:** Rajeev Menon example का right version roleplay करो।",
  ],

  roleplay: {
    persona: "Sunita Chauhan, Jodhpur — 3 मंज़िला मकान की छत, गर्मियों में आँधी (dust storms) आम, छत पर परिवार शाम को बैठता है।",
    setup:
      "Sunita जी कहती हैं: 'हमारे यहाँ आँधी बहुत तेज़ आती है — panels उड़ तो नहीं जाएँगे? और शाम को हम छत पर बैठते हैं, वो जगह तो बचेगी ना?'",
    customerOpening:
      "हमारे यहाँ आँधी बहुत तेज़ आती है — panels उड़ तो नहीं जाएँगे? और शाम को हम छत पर बैठते हैं।",
    yourTask: [
      "Wind concern को seriously लो — बताओ कि structure wind load के हिसाब से design होता है (exact design टीम)।",
      "Elevated structure का option बताओ ताकि छत का इस्तेमाल बना रहे — और साथ में trade-off (ज़्यादा material, wind design ज़रूरी)।",
      "'कभी नहीं उड़ेगा, guarantee' जैसा overpromise मत करो।",
      "Dust storms के बाद cleaning और periodic structure/fastener check की बात करो।",
    ],
    evaluation: [
      "क्या wind concern को engineering design से जोड़ा, अंदाज़े से नहीं?",
      "क्या customer की lifestyle need (छत पर बैठना) को solution में शामिल किया?",
      "क्या overpromise से बचा?",
    ],
  },

  summary: [
    "Mounting structure panels को 25+ साल वज़न, हवा और जंग से बचाते हुए सही दिशा और tilt पर रखता है।",
    "HDGI common और cost-effective है; aluminium हल्का और corrosion-resistant लेकिन महँगा।",
    "Galvanization की मोटाई corrosion life तय करती है — coastal/industrial areas में ख़ास ध्यान।",
    "Wind load और tilt engineering design का विषय हैं — अंदाज़े नहीं।",
    "Leakage और छत के इस्तेमाल की चिंता को site survey, waterproofing process और elevated options से honestly address करो।",
  ],

  nextPreview:
    "लेसन 48 — 'मॉनिटरिंग सिस्टम': Solar system 'ठीक चल रहा है या नहीं' कैसे पता चले — inverter app/portal, WiFi/GPRS data logger, रोज़/महीने का generation पढ़ना, alerts, generation कम आने के आम कारण, और customer को monitoring app से अपने system पर भरोसा करना कैसे सिखाएँ। आगे बढ़ने से पहले: लेसन 47 का quiz 80%+ से पास करो और Sunita Chauhan roleplay एक बार practice करो।",
};

export default lesson;
