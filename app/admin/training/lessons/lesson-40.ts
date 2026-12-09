import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 40,
  title: "Lithium बैटरी (LiFePO4)",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "LiFePO4 (Lithium Iron Phosphate) क्या है और solar में इसे क्यों पसंद किया जाता है — समझाना।",
    "BMS (Battery Management System) का role बताना।",
    "Battery datasheet की ज़रूरी specs पढ़ना — nominal voltage, capacity (Ah/kWh), usable capacity, cycle life, DoD, warranty।",
    "Lithium की upfront cost vs long-term value का honest comparison करना।",
    "Customer को Lithium की warranty और 'cycle life' को सही तरीके से समझाना — बिना overpromise।",
  ],

  whyMatters: [
    "लेसन 35 में battery की बुनियाद सीखी — अब Hybrid और Off-grid systems में आजकल सबसे ज़्यादा recommend होने वाली battery को गहराई से समझते हैं।",
    "Customers के मन में 'Lithium' सुनते ही mobile फटने वाली ख़बरें आती हैं — LiFePO4 की safety को सही तरीके से समझाना trust बनाता है।",
    "Lithium महँगी है — अगर आप उसकी value (लंबी life, ज़्यादा usable capacity, कम maintenance) ठीक से नहीं समझा पाए, तो customer सिर्फ़ price देखकर मना कर देगा।",
  ],

  simple: [
    "LiFePO4 को सोचो एक **अच्छी quality का steel का बर्तन** — शुरू में महँगा, लेकिन सालों चलता है।",
    "Lead-acid battery = सस्ता बर्तन जो जल्दी घिस जाता है और बार-बार बदलना पड़ता है।",
    "LiFePO4 हज़ारों बार charge-discharge हो सकती है, और उसकी लगभग पूरी capacity इस्तेमाल हो सकती है।",
    "BMS = battery का 'guard' — हर cell पर नज़र रखता है: ज़्यादा charge, ज़्यादा discharge, ज़्यादा गर्मी — कुछ भी गड़बड़ हो तो battery को बचा लेता है।",
    "Mobile वाली Lithium (NMC आदि) और LiFePO4 दोनों 'Lithium' हैं, लेकिन LiFePO4 की chemistry ज़्यादा stable मानी जाती है — इसलिए घर की बड़ी battery के लिए पसंद की जाती है।",
  ],

  professional: [
    {
      point: "LiFePO4 Chemistry",
      detail:
        "Lithium Iron Phosphate — एक Lithium-ion chemistry जो thermally ज़्यादा stable है (overheating/thermal runaway का risk दूसरी Lithium chemistries जैसे NMC से कम)। Energy density थोड़ी कम लेकिन safety और cycle life बेहतर — stationary storage (घर/commercial solar) के लिए ideal।",
    },
    {
      point: "BMS (Battery Management System)",
      detail:
        "हर Lithium battery pack में एक electronic BMS होता है जो cell voltage, current, temperature monitor करता है; overcharge, over-discharge, short-circuit, over-temperature से बचाता है; cells को balance रखता है। अच्छा BMS = लंबी और safe life। कई BMS इन्वर्टर से communicate भी करते हैं (CAN/RS485) — compatibility टीम से confirm करनी होती है।",
    },
    {
      point: "Datasheet Specs",
      detail:
        "Nominal Voltage (जैसे 12.8V, 25.6V, 51.2V), Capacity (Ah या kWh — kWh = V × Ah ÷ 1000), Usable Capacity / DoD (आमतौर पर 80-100%), Cycle Life (किस DoD और temperature पर, जैसे '6000 cycles @ 80% DoD'), Max charge/discharge current, Operating temperature, Warranty (years और/या cycles/throughput)।",
    },
    {
      point: "Cycle Life को सही पढ़ना",
      detail:
        "'6000 cycles' का मतलब यह नहीं कि battery 6000 cycles के बाद अचानक बंद होगी — आमतौर पर इसका मतलब है उस बिंदु पर capacity original का एक तय % (जैसे 70-80%) रह जाएगी। Cycle life DoD और temperature पर निर्भर करती है — गर्म जगह और 100% DoD पर life कम होती है।",
    },
    {
      point: "Warranty की बारीकी",
      detail:
        "Lithium warranty अक्सर 'X साल या Y cycles/MWh throughput, जो पहले हो' होती है, साथ में end-of-warranty पर minimum capacity guarantee। Customer को सिर्फ़ 'X साल warranty' बोलना अधूरा है — exact terms brand/quotation से confirm करो।",
    },
    {
      point: "Cost vs Value",
      detail:
        "Upfront cost Lead-acid से काफ़ी ज़्यादा। लेकिन ज़्यादा usable capacity (same kWh में ज़्यादा backup), ज़्यादा cycle life (कम replacements), लगभग zero maintenance, compact और हल्की। Long-term 'cost per usable kWh delivered' अक्सर Lithium के पक्ष में जाती है — लेकिन exact comparison specific products और usage पर निर्भर करती है।",
    },
  ],

  visualAnalogy: {
    text: [
      "LiFePO4 = steel का बर्तन (महँगा, सालों चले); Lead-acid = सस्ता बर्तन (जल्दी बदलना पड़े)।",
      "BMS = हर cell का guard।",
      "Usable capacity = बर्तन में कितना सच में भर-निकाल सकते हो।",
    ],
    diagram: `
   ┌──────────────── LiFePO4 BATTERY PACK ────────────────┐
   │                                                      │
   │   [Cell][Cell][Cell][Cell] ... [Cell][Cell]          │
   │      │     │     │     │          │     │            │
   │   ┌──▼─────▼─────▼─────▼──────────▼─────▼──┐         │
   │   │                 BMS                    │         │
   │   │  ✓ Overcharge   ✓ Over-discharge       │         │
   │   │  ✓ Temperature  ✓ Short-circuit        │         │
   │   │  ✓ Cell balance ✓ Inverter से बात     │◄──► INVERTER
   │   └────────────────────────────────────────┘         │
   └──────────────────────────────────────────────────────┘

   USABLE CAPACITY (5 kWh battery):
   LiFePO4  @ 90% DoD : ████████████████████░░  ≈ 4.5 kWh
   Lead-acid @ 50% DoD: ███████████░░░░░░░░░░░  ≈ 2.5 kWh
    `,
  },

  solarExample: [
    "51.2V × 100Ah LiFePO4 = 5.12 kWh total। 90% DoD पर ≈ 4.6 kWh usable — रात में 500W backup load को लगभग 9 घंटे (losses से पहले)।",
    "उतना ही usable backup Lead-acid से चाहिए तो (50% DoD पर) लगभग दोगुनी nominal capacity लगेगी — ज़्यादा जगह, ज़्यादा वज़न।",
    "Rooftop room जहाँ गर्मी में तापमान बहुत ज़्यादा हो — battery को छाया/ventilated जगह पर रखना cycle life के लिए ज़रूरी है; जगह installation टीम तय करे।",
  ],

  realLifeExample: [
    "जैसे LED bulb vs पुराना पीला bulb — LED महँगा, लेकिन बिजली कम, सालों चलता है; कुल मिलाकर सस्ता।",
    "जैसे दो-wheeler का अच्छा tyre — महँगा, लेकिन ज़्यादा km चलता है; 'cost per km' कम।",
  ],

  salesExample: {
    context:
      "Customer Sanjay Mishra (Indore) Hybrid सिस्टम ले रहे हैं। Lithium और Lead-acid का price देखकर कहते हैं: 'Lithium तो बहुत महँगी है, और सुना है फटती भी है।'",
    wrong: [
      { speaker: "कस्टमर", text: "Lithium तो बहुत महँगी है, और सुना है फटती भी है।" },
      { speaker: "सेल्सपर्सन", text: "अरे नहीं sir, कुछ नहीं फटता, Lithium 20 साल चलती है, best है।" },
      { speaker: "कस्टमर", text: "20 साल? पक्का?" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, पक्का।" },
    ],
    wrongDebrief:
      "Safety concern को dismiss किया बिना समझाए, और '20 साल पक्का' — एक unverified lifespan promise। Cycle life DoD, temperature और usage पर depend करती है; warranty terms भी product-specific हैं।",
    right: [
      { speaker: "कस्टमर", text: "Lithium तो बहुत महँगी है, और सुना है फटती भी है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, आपकी concern बिल्कुल सही है — mobile में जो Lithium होती है उसकी ख़बरें हम सबने सुनी हैं। घर की solar battery में ज़्यादातर LiFePO4 chemistry use होती है, जो ज़्यादा stable मानी जाती है, और हर battery में एक BMS होता है जो overcharge, गर्मी, short-circuit से बचाता है। फिर भी सही installation ज़रूरी है — हवादार, छाया वाली जगह।",
      },
      { speaker: "कस्टमर", text: "और price का क्या? Lead-acid आधे में आ रही है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "जी, upfront Lead-acid सस्ती है। लेकिन Lithium से same nominal capacity में लगभग दोगुना usable backup मिलता है, maintenance लगभग नहीं, और replacement बहुत देर से। मैं टीम से दोनों का 'per usable kWh' और expected replacement का एक simple comparison बनवा देता हूँ, warranty terms के साथ — ताकि आप पूरी तस्वीर देखकर तय करें।",
      },
    ],
    rightDebrief:
      "Safety concern को validate किया और LiFePO4/BMS से explain किया; price objection पर usable capacity और long-term value का honest argument दिया; exact warranty और numbers टीम/quotation पर छोड़े।",
  },

  mistakes: [
    {
      mistake: "'Lithium 20 साल चलेगी, पक्का' जैसे lifespan promises",
      fix: "Cycle life और warranty datasheet से बताओ — 'X cycles @ Y% DoD' और warranty terms quotation के अनुसार।",
    },
    {
      mistake: "Safety concern को हँसकर टाल देना",
      fix: "Concern validate करो, फिर LiFePO4 की stability और BMS protection समझाओ, सही installation पर ज़ोर दो।",
    },
    {
      mistake: "Battery की nominal capacity को usable capacity बताना",
      fix: "Usable = Nominal × DoD — हमेशा usable number पर backup estimate करो।",
    },
    {
      mistake: "किसी भी Lithium battery को किसी भी इन्वर्टर के साथ compatible मान लेना",
      fix: "Voltage और BMS communication compatibility टीम से confirm करो।",
    },
  ],

  bestPractices: [
    "Lithium pitch में 'per usable kWh' और 'कम replacements' की value समझाओ, सिर्फ़ upfront price नहीं।",
    "Safety सवाल का जवाब: LiFePO4 chemistry + BMS + सही installation।",
    "Datasheet के cycle life को उसकी conditions (DoD, temperature) के साथ quote करो।",
    "Warranty पूरी पढ़ो — साल, cycles/throughput, end-of-warranty capacity।",
    "Battery-इन्वर्टर compatibility हमेशा टीम से confirm करवाओ।",
  ],

  takeaways: [
    "LiFePO4 = solar storage के लिए पसंदीदा Lithium chemistry — stable, लंबी cycle life।",
    "BMS हर Lithium pack का guard है — protection + cell balancing + इन्वर्टर communication।",
    "kWh = V × Ah ÷ 1000; Usable = Nominal × DoD।",
    "Cycle life 'X cycles @ Y% DoD' पढ़ो — DoD और गर्मी से life बदलती है।",
    "Upfront महँगी, लेकिन usable capacity और lifespan से long-term value अक्सर बेहतर — exact comparison टीम से।",
  ],

  memoryTricks: [
    {
      trick: "LiFePO4 = Life + Po (Power) + 4 (Forever-ish)",
      meaning: "लंबी life, stable chemistry — लेकिन 'forever' नहीं, cycle life datasheet से।",
    },
    {
      trick: "BMS = Battery का Bodyguard",
      meaning: "Overcharge, over-discharge, गर्मी, short — सबसे बचाता है।",
    },
    {
      trick: "Nominal × DoD = असली Backup",
      meaning: "Usable capacity पर ही backup estimate करो।",
    },
  ],

  glossary: [
    { term: "LiFePO4", meaning: "Lithium Iron Phosphate — stable, लंबी cycle life वाली Lithium battery chemistry।" },
    { term: "BMS", meaning: "Battery Management System — cells को monitor/protect/balance करने वाला electronic system।" },
    { term: "Nominal Voltage", meaning: "Battery का standard rated voltage (जैसे 51.2V)।" },
    { term: "Ah (Ampere-hour)", meaning: "Battery की charge capacity; V के साथ गुणा करके Wh बनता है।" },
    { term: "Usable Capacity", meaning: "Nominal capacity × DoD — असल में इस्तेमाल होने वाली energy।" },
    { term: "Cell Balancing", meaning: "सभी cells का voltage बराबर रखना ताकि pack लंबा चले।" },
    { term: "Throughput Warranty", meaning: "कुल कितनी energy (MWh) battery से निकलने तक warranty valid है।" },
  ],

  flashcards: [
    { front: "Solar storage में LiFePO4 क्यों पसंद की जाती है?", back: "Thermally stable chemistry, लंबी cycle life, ज़्यादा usable DoD।" },
    { front: "BMS के 3 मुख्य काम?", back: "Protection (overcharge/discharge/temp/short), cell balancing, इन्वर्टर communication।" },
    { front: "51.2V × 100Ah = ?", back: "5.12 kWh nominal।" },
    { front: "5 kWh LiFePO4 @ 90% DoD usable?", back: "≈ 4.5 kWh।" },
    { front: "'6000 cycles @ 80% DoD' का सही मतलब?", back: "उस condition में ~6000 cycles के बाद capacity एक तय % तक घटेगी — अचानक बंद नहीं होगी।" },
  ],

  quiz: [
    {
      question: "LiFePO4 का full form क्या है?",
      options: ["Lithium Iron Phosphate", "Lithium Power Oxide", "Lead Iron Phosphate", "Lithium Fast Power"],
      answer: 0,
      explanation: "LiFePO4 = Lithium (Li) Iron (Fe) Phosphate (PO4)।",
    },
    {
      question: "BMS का मुख्य काम क्या है?",
      options: [
        "Panel साफ़ करना",
        "Battery cells को monitor और protect करना",
        "Grid से बिजली ख़रीदना",
        "Battery का रंग बदलना",
      ],
      answer: 1,
      explanation: "BMS overcharge, over-discharge, temperature, short-circuit से बचाता है और cells balance करता है।",
    },
    {
      question: "48V nominal (51.2V) × 200Ah LiFePO4 की nominal capacity लगभग कितनी है?",
      options: ["5 kWh", "10 kWh", "20 kWh", "2.5 kWh"],
      answer: 1,
      explanation: "51.2 × 200 ÷ 1000 ≈ 10.24 kWh।",
    },
    {
      question: "Backup estimate किस capacity पर करना चाहिए?",
      options: ["Nominal capacity", "Usable capacity (Nominal × DoD)", "Panel capacity", "Inverter capacity"],
      answer: 1,
      explanation: "Battery की पूरी nominal capacity इस्तेमाल नहीं होती — usable = nominal × DoD।",
    },
    {
      question: "Customer पूछे 'Lithium कितने साल चलेगी?' — सबसे सही जवाब?",
      options: [
        "'20 साल पक्का'",
        "'Datasheet के अनुसार इतने cycles (इस DoD पर), और warranty terms quotation में — usage और temperature से life बदलती है'",
        "'पता नहीं'",
        "'हमेशा चलेगी'",
      ],
      answer: 1,
      explanation: "Cycle life conditions-based होती है; warranty product-specific — honest, data-backed जवाब दो।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Customer के 'Lithium फटती है' वाले डर का जवाब 30 seconds में दो।",
      hint: "LiFePO4 stability + BMS + सही installation।",
    },
    {
      type: "calculation",
      question: "25.6V × 100Ah LiFePO4 battery की nominal और 90% DoD पर usable capacity निकालो।",
      hint: "25.6 × 100 ÷ 1000, फिर × 0.9।",
    },
    {
      type: "verbal",
      question: "Lithium warranty में कौन-कौन सी 3 चीज़ें check करनी चाहिए?",
      hint: "साल, cycles/throughput, end-of-warranty capacity।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ; kWh = V × Ah ÷ 1000 के 3 practice sums करो।",
    "**कल:** Online एक LiFePO4 battery datasheet ढूँढो — nominal voltage, Ah, cycle life (किस DoD पर), operating temperature, warranty note करो।",
    "**3 दिन बाद:** लेसन 35 (बैटरी बेसिक्स), 39 (Hybrid) और 40 के flashcards साथ revise करो।",
    "**7 दिन बाद:** Sanjay Mishra example का right version roleplay करो — colleague safety और price दोनों पर ज़ोर दे।",
  ],

  roleplay: {
    persona: "Farida Sheikh, Hyderabad — homeowner, पहले 2 बार Lead-acid inverter battery बदलवा चुकी हैं, अब Hybrid सोलर देख रही हैं।",
    setup:
      "Farida कहती हैं: 'हर 3-4 साल में battery बदलवाकर थक गई हूँ, पानी भी डालना पड़ता था। Lithium में ये झंझट ख़त्म होगा? और कितने की पड़ेगी?'",
    customerOpening:
      "हर 3-4 साल में battery बदलवाकर थक गई हूँ, पानी भी डालना पड़ता था। Lithium में ये झंझट ख़त्म होगा?",
    yourTask: [
      "उनके पिछले अनुभव (बार-बार replacement, maintenance) को acknowledge करो।",
      "LiFePO4 की लंबी cycle life और लगभग zero maintenance की value समझाओ।",
      "Honest रहो: life usage और temperature पर निर्भर है, 'हमेशा के लिए' नहीं।",
      "Price का exact जवाब टीम/quotation पर छोड़ो, लेकिन long-term comparison का offer दो।",
    ],
    evaluation: [
      "क्या customer के pain point (replacement, maintenance) से जोड़कर value बताई?",
      "क्या lifespan पर overpromise से बचा?",
      "क्या price को टालने की बजाय honest comparison offer किया?",
    ],
  },

  summary: [
    "LiFePO4 solar storage के लिए पसंदीदा Lithium chemistry है — stable, safe, लंबी cycle life।",
    "BMS battery का guard है — protection, cell balancing, इन्वर्टर communication।",
    "Usable capacity = Nominal × DoD; backup इसी पर estimate करो।",
    "Cycle life और warranty हमेशा conditions और exact terms के साथ बताओ — 'पक्का 20 साल' नहीं।",
    "Upfront महँगी लेकिन long-term value अक्सर बेहतर — honest comparison से customer को decide करने दो।",
  ],

  nextPreview:
    "लेसन 41 — 'Lead-acid बैटरी (Tubular)': वो battery जो भारत के लाखों घरों में आज भी है। Tubular Lead-acid कैसे काम करती है, flooded vs sealed (SMF/VRLA), maintenance (distilled पानी), C10/C20 rating का मतलब, और किस customer के लिए Lead-acid अभी भी सही choice है। आगे बढ़ने से पहले: लेसन 40 का quiz 80%+ से पास करो और Farida Sheikh roleplay एक बार practice करो।",
};

export default lesson;
