import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 74,
  title: "होटल",
  phase: "5",
  duration: "45 मिनट",

  objectives: [
    "Hotel/resort/restaurant/guest house customer की ज़रूरतें समझना — 24×7 load, AC, kitchen, laundry, hot water।",
    "Seasonal occupancy का solar sizing और ROI पर असर समझना।",
    "Solar PV और solar water heater (hot water) के फ़र्क़ और साथ में उपयोग का basic जानना।",
    "Decision-makers पहचानना — owner, GM, chief engineer/maintenance, finance।",
    "Guest experience और green branding को honestly इस्तेमाल करना — बिना greenwashing के।",
  ],

  whyMatters: [
    "Hotels का बिजली खर्च operating cost का बड़ा हिस्सा हो सकता है — AC, lighting, kitchen, laundry, lifts, pumps।",
    "Hotel business में 'guest experience' सबसे ऊपर — installation या system किसी भी तरह guest को परेशान न करे।",
    "Tourist places में occupancy मौसम के साथ ऊपर-नीचे — sizing और savings पर सीधा असर।",
    "बहुत से guests और travel platforms 'green/sustainable' properties पसंद करते हैं — genuine benefit, लेकिन exaggerate नहीं करना।",
  ],

  simple: [
    "Hotel को सोचो **एक बड़ा घर जिसमें रोज़ नए मेहमान आते हैं**।",
    "AC, गरम पानी, kitchen, कपड़े धोना — सब लगातार।",
    "Solar दिन में बिजली बनाकर bill कम करता है — खासकर दिन में चलने वाले AC, kitchen, laundry के लिए।",
    "गरम पानी के लिए अलग से 'solar water heater' भी होता है — जो सीधे सूरज की गर्मी से पानी गरम करता है।",
    "शर्त एक: मेहमान को कोई परेशानी नहीं — न installation में, न बाद में।",
  ],

  professional: [
    {
      point: "Hotel Load Profile",
      detail:
        "24×7 load: HVAC/AC (अक्सर सबसे बड़ा), hot water (अगर electric geyser/heat pump), kitchen (commercial equipment), laundry, lighting, lifts, water pumps, pool। Load दिन और शाम दोनों — दिन का हिस्सा solar से। Self-consumption आमतौर पर ज़्यादा (लेसन 52)।",
    },
    {
      point: "Seasonal Occupancy",
      detail:
        "Hill stations, beach resorts, pilgrimage towns — peak season में load ज़्यादा, off-season में कम। Off-season में surplus export — savings net metering settlement rules पर (लेसन 64)। Sizing occupancy pattern (12 महीने bills) से — peak season के bill से नहीं (लेसन 52 peak-month trap)।",
    },
    {
      point: "Solar PV vs Solar Water Heater",
      detail:
        "Solar PV: बिजली बनाता है (हमारा main product)। Solar Water Heater (SWH): सूरज की गर्मी से सीधे पानी गरम करता है — hot water की बड़ी ज़रूरत वाले hotels में electric geyser का खर्च कम करने का अलग, अक्सर efficient तरीका। दोनों छत की जगह लेते हैं — roof planning में balance। आपकी company SWH देती है या नहीं — टीम से; नहीं देती तो honestly बताओ कि यह भी एक option है।",
    },
    {
      point: "Decision-Makers",
      detail:
        "Owner/promoter (final, investment), General Manager (operations, guest experience), Chief Engineer/Maintenance (technical, roof, existing systems), Finance/Accounts (ROI), chain hotels में corporate/brand standards team। Brand hotels में sustainability policies/certifications भी factor हो सकते हैं।",
    },
    {
      point: "Guest Experience — Non-negotiable",
      detail:
        "Installation: noisy काम off-peak hours/low occupancy period में, guest areas से material movement नहीं, roof/terrace guest use (rooftop restaurant, pool) का ध्यान, aesthetics (structure साफ़-सुथरा, visible areas में neat)। Power continuity: connection work planned shutdown में, DG backup के साथ।",
    },
    {
      point: "Green Branding — Honestly",
      detail:
        "Solar एक genuine sustainability step है — property website/guest communication में बताया जा सकता है ('हमारी बिजली का एक हिस्सा solar से')। लेकिन '100% green' या 'carbon neutral' जैसे claims तभी जब data support करे — वरना greenwashing। Monitoring data (लेसन 48) से generation और CO₂ avoided के numbers honest reporting में मदद करते हैं।",
    },
  ],

  visualAnalogy: {
    text: [
      "Hotel = बड़ा घर, रोज़ नए मेहमान — AC, गरम पानी, kitchen, laundry सब लगातार।",
      "Solar PV = बिजली; Solar water heater = सीधा गरम पानी।",
      "मेहमान की सुविधा पहले, बचत बाद में।",
    ],
    diagram: `
   HOTEL LOAD SHARE (illustrative)
   AC / HVAC      ████████████████  (सबसे बड़ा)
   Hot water*     ████████          (*electric हो तो)
   Kitchen        ██████
   Laundry        ████
   Lighting       ████
   Lifts / Pumps  ███

   SEASONAL OCCUPANCY (hill station example)
   Apr ███ May ████ Jun ████ (peak)  Jul ▁ Aug ▁ (off)  Oct ███ Dec ████
   → Sizing: 12-month average, peak से नहीं
   → Off-season surplus → net metering rules

   ROOF PLANNING
   ┌──────────────────────────────────────┐
   │ [Solar PV ▦▦▦▦▦▦]   [SWH ◍◍◍]        │
   │ [Guest area / rooftop café — avoid]  │
   └──────────────────────────────────────┘
   PV = बिजली  |  SWH = सीधा गरम पानी  → दोनों का balance
    `,
  },

  solarExample: [
    "40-room hotel (Udaipur), भारी AC load: 50 kWp PV — दिन में लगभग पूरा self-consumption; GM की शर्त पर installation low-occupancy महीने में, roof work सुबह 10 से शाम 5 तक, guest areas से अलग entry।",
    "Hill station resort — off-season में occupancy कम; sizing 12 months average से, peak-season bill से नहीं।",
    "Beach resort — coastal corrosion (लेसन 47) के लिए better structure protection; rooftop पर SWH और PV दोनों का layout।",
    "Restaurant chain outlet — दिन-शाम kitchen और AC; छोटी छत → roof से max size (लेसन 58) तक सीमित।",
  ],

  realLifeExample: [
    "Hotel में renovation — guests disturb न हों इसलिए low season में, एक wing बंद करके।",
    "Hotel का 'green' badge — guests को अच्छा लगता है, लेकिन झूठा निकले तो review में नुकसान।",
  ],

  salesExample: {
    context:
      "Customer Mr. Rajiv Kapoor, owner — Hotel Mountain View (Manali), 35 rooms। Call पर: 'हमारा season सिर्फ़ 6-7 महीने का है, सर्दियों में बर्फ़ और बादल। Solar worth है? और मेरे guests को कोई परेशानी नहीं होनी चाहिए।'",
    wrong: [
      { speaker: "कस्टमर", text: "Season 6-7 महीने का, सर्दी में बर्फ़-बादल। Solar worth है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, बिल्कुल worth है, साल भर full generation होगा, और '100% green hotel' लिखवा लीजिए website पर।",
      },
    ],
    wrongDebrief:
      "Manali जैसी जगह में सर्दी/बर्फ़ में generation काफ़ी कम हो सकता है — 'साल भर full generation' ग़लत। '100% green' claim बिना data के greenwashing — guests और platforms पर credibility का नुकसान।",
    right: [
      { speaker: "कस्टमर", text: "Season 6-7 महीने का, सर्दी में बर्फ़-बादल। Solar worth है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, honest जवाब — सर्दियों में बादल और बर्फ़ से generation काफ़ी कम होगा, और off-season में load भी कम। इसलिए हम आपके 12 महीने के bills और location के generation data से देखेंगे कि payback कितना बनता है — worth है या नहीं, यह numbers बताएँगे, मैं अंदाज़े से नहीं कहूँगा।",
      },
      { speaker: "कस्टमर", text: "और guests?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Installation हम off-season में plan करेंगे, guest areas से अलग रास्ते से material, और connection का काम planned shutdown में DG backup के साथ। Branding में आप honestly लिख सकते हैं कि आपकी बिजली का एक हिस्सा solar से आता है — monitoring data से exact numbers भी मिलेंगे। अगर आपके यहाँ गरम पानी की बड़ी ज़रूरत है, तो solar water heater भी एक option है — उस पर भी टीम से पूछ लेता हूँ।",
      },
    ],
    rightDebrief:
      "Seasonal और climate limitation honestly माना, 'worth' का जवाब data पर छोड़ा, guest experience के लिए concrete plan, honest branding guidance, और hot water का relevant option बताया।",
  },

  mistakes: [
    {
      mistake: "Peak-season bill से sizing",
      fix: "12 months average + occupancy pattern।",
    },
    {
      mistake: "'100% green/carbon neutral' बोलने की सलाह",
      fix: "Honest claims, monitoring data के साथ।",
    },
    {
      mistake: "Installation में guest experience की planning न करना",
      fix: "Low season, अलग access, planned shutdown।",
    },
    {
      mistake: "Hot water need ignore करना",
      fix: "SWH option का ज़िक्र — company दे या न दे।",
    },
    {
      mistake: "पहाड़ी/बर्फ़ीली जगह में generation optimistic बताना",
      fix: "Location data से realistic estimate।",
    },
  ],

  bestPractices: [
    "12 months bills + occupancy data से sizing और ROI।",
    "GM और chief engineer के साथ installation plan।",
    "Roof planning — PV, SWH, guest areas का balance।",
    "Honest green messaging — data-backed।",
    "Coastal/hill climate के हिसाब से structure और generation estimate।",
  ],

  takeaways: [
    "Hotels का 24×7 load — AC, hot water, kitchen, laundry सबसे बड़े।",
    "Seasonal occupancy — sizing 12-month average से, peak से नहीं।",
    "Solar PV = बिजली; Solar water heater = गरम पानी — दोनों का roof balance।",
    "Guest experience non-negotiable — installation planning।",
    "Green branding genuine, लेकिन data-backed — greenwashing नहीं।",
  ],

  memoryTricks: [
    {
      trick: "मेहमान पहले",
      meaning: "Installation और operation में guest experience।",
    },
    {
      trick: "Peak season ≠ पूरा साल",
      meaning: "12-month average।",
    },
    {
      trick: "Green = Data",
      meaning: "Claims सिर्फ़ numbers के साथ।",
    },
  ],

  glossary: [
    { term: "Occupancy", meaning: "Hotel के कितने % कमरे भरे हैं।" },
    { term: "Peak / Off Season", meaning: "ज़्यादा / कम मेहमानों वाला मौसम।" },
    { term: "Solar Water Heater (SWH)", meaning: "सूरज की गर्मी से सीधे पानी गरम करने वाला system।" },
    { term: "HVAC", meaning: "Heating, Ventilation and Air Conditioning।" },
    { term: "Greenwashing", meaning: "पर्यावरण के बारे में बढ़ा-चढ़ाकर या झूठे claims।" },
    { term: "General Manager (GM)", meaning: "Hotel operations का head।" },
  ],

  flashcards: [
    { front: "Hotel में सबसे बड़े loads?", back: "AC/HVAC, hot water, kitchen, laundry।" },
    { front: "Seasonal hotel का sizing?", back: "12-month average + occupancy, peak से नहीं।" },
    { front: "PV vs SWH?", back: "PV = बिजली; SWH = सीधा गरम पानी।" },
    { front: "Hotel installation की शर्त?", back: "Guest experience disturb न हो — low season, अलग access।" },
    { front: "Green claims कैसे?", back: "Honest, monitoring data-backed — greenwashing नहीं।" },
  ],

  quiz: [
    {
      question: "Hill station hotel का sizing किस आधार पर?",
      options: ["Peak season bill", "12-month average + occupancy pattern", "Room count सिर्फ़", "Competitor"],
      answer: 1,
      explanation: "Peak से oversize होगा।",
    },
    {
      question: "Hotel में गरम पानी की बड़ी ज़रूरत — क्या option बताना अच्छा?",
      options: ["कुछ नहीं", "Solar water heater (SWH)", "बड़ी battery", "बड़ा inverter"],
      answer: 1,
      explanation: "SWH सीधे पानी गरम करता है।",
    },
    {
      question: "'100% green hotel' लिखने की सलाह — क्यों ग़लत?",
      options: [
        "Hotel green नहीं होते",
        "Data support के बिना greenwashing — credibility risk",
        "Website पर जगह नहीं",
        "Subsidy नहीं मिलेगी",
      ],
      answer: 1,
      explanation: "Honest, data-backed claims।",
    },
    {
      question: "Hotel installation का सबसे अच्छा समय?",
      options: ["Peak season", "Low/off season", "Festival weekend", "कोई भी"],
      answer: 1,
      explanation: "Guest disturbance कम।",
    },
    {
      question: "Manali जैसी जगह में सर्दी का generation?",
      options: ["साल भर same", "बादल/बर्फ़ से काफ़ी कम हो सकता है", "दोगुना", "Zero हमेशा"],
      answer: 1,
      explanation: "Location data से realistic estimate।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Hotel के 4 decision-makers और उनकी मुख्य चिंता।",
      hint: "Owner-ROI, GM-guests, chief engineer-technical, finance-budget।",
    },
    {
      type: "roleplay",
      question: "GM के लिए guest-friendly installation plan के 4 points।",
      hint: "Low season, अलग access, timing, planned shutdown।",
    },
    {
      type: "verbal",
      question: "Honest green messaging का एक उदाहरण sentence लिखो।",
      hint: "'हमारी बिजली का एक हिस्सा solar से…'।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** अपने इलाक़े के 5 hotels/restaurants — size, season pattern, छत की स्थिति।",
    "**3 दिन बाद:** टीम से पता करो — company solar water heater देती है या partner के ज़रिए? नोट करो।",
    "**7 दिन बाद:** Rajiv Kapoor example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 47 (structure/coastal), 52 (peak-month), 58 (roof area) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Ms. Ananya Sharma, GM — 4-star business hotel (Gurgaon), corporate guests, 24×7 AC, brand standards strict।",
    setup:
      "Ananya जी कहती हैं: 'हमारे corporate clients sustainability report माँगते हैं। Solar से हमें मदद मिलेगी? लेकिन rooftop पर हमारा bar है, और brand standards के बिना कुछ नहीं होगा।'",
    customerOpening:
      "हमारे corporate clients sustainability report माँगते हैं। Solar से मदद मिलेगी? लेकिन rooftop पर bar है।",
    yourTask: [
      "Sustainability reporting में solar की genuine मदद समझाओ — monitoring data, generation, CO₂ avoided (honest numbers)।",
      "Rooftop bar के साथ layout — available area, elevated structure/canopy जैसे options (लेसन 47, 58) टीम से।",
      "Brand standards/corporate approval process पूछो — कौन approve करता है।",
      "24×7 AC load — high self-consumption, लेकिन solar सिर्फ़ दिन का हिस्सा cover करेगा।",
      "Greenwashing से बचने की सलाह — data-backed claims।",
    ],
    evaluation: [
      "क्या sustainability benefit को honestly और data-based रखा?",
      "क्या rooftop bar जैसी constraint के लिए practical options सोचे?",
      "क्या brand/corporate approval process को respect किया?",
    ],
  },

  summary: [
    "Hotels का 24×7 load — AC, hot water, kitchen, laundry — solar से high self-consumption और अच्छी savings संभव।",
    "Seasonal occupancy में sizing 12-month average से, peak season से नहीं।",
    "Hot water की बड़ी ज़रूरत में solar water heater भी एक option — roof planning में PV के साथ balance।",
    "Guest experience non-negotiable — low-season installation, अलग access, planned shutdown।",
    "Green branding genuine है, लेकिन सिर्फ़ data-backed, honest claims — greenwashing नहीं।",
  ],

  nextPreview:
    "लेसन 75 — 'फ़ैक्ट्री': लेसन 70 (industrial) से आगे — छोटी-मझोली factories (MSME) पर फ़ोकस: shift-wise load, बड़े tin/metal shed roofs, machines का load pattern, owner-driven तेज़ decisions बनाम बड़े plants की committee, cash flow और financing, और factory floor की safety। आगे बढ़ने से पहले: लेसन 74 का quiz 80%+ से पास करो और Ananya Sharma roleplay एक बार practice करो।",
};

export default lesson;
