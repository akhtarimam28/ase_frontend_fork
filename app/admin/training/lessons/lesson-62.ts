import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 62,
  title: "CUF",
  phase: "4",
  duration: "40 मिनट",

  objectives: [
    "CUF (Capacity Utilization Factor) का मतलब समझना।",
    "CUF का formula लगाना — Annual kWh ÷ (kWp × 8760) × 100।",
    "Typical rooftop solar CUF range जानना और उसका logic समझना।",
    "PR और CUF का फ़र्क़ साफ़ करना — कब कौन सा इस्तेमाल होता है।",
    "Commercial/industrial और numbers-oriented customers के साथ CUF की बात honestly करना।",
  ],

  whyMatters: [
    "बड़े commercial/industrial customers, investors और tenders अक्सर CUF की भाषा में बात करते हैं — 'आपके system का CUF कितना है?'",
    "CUF सुनकर बहुत से नए salespeople घबरा जाते हैं — लेकिन यह लेसन 59 के yearly generation का ही दूसरा रूप है।",
    "Customer सोचता है 'solar 24 घंटे क्यों नहीं बनाता?' — CUF से समझाना आसान है कि रात और कम धूप भी गिनती में हैं।",
    "Competitor के बहुत ऊँचे CUF claims (जैसे 25%+ rooftop के लिए) पकड़ना आसान हो जाता है।",
  ],

  simple: [
    "CUF को सोचो **एक taxi की 'utilization'** की तरह।",
    "अगर taxi साल के सारे 8760 घंटे (24 × 365) full speed पर चलती, तो 100% utilization।",
    "असल में रात को खड़ी रहती है, traffic में धीमी चलती है — तो utilization शायद 15-20%।",
    "Solar भी: रात को कुछ नहीं, सुबह-शाम कम — इसलिए अगर साल भर full capacity पर बनाता तो जितना बनता, उसका एक हिस्सा ही बनता है।",
    "वो हिस्सा = CUF।",
  ],

  professional: [
    {
      point: "Definition और Formula",
      detail:
        "CUF (%) = Annual Energy Generated (kWh) ÷ (Installed Capacity kWp × 8760 घंटे) × 100। 8760 = 24 × 365। उदाहरण: 5 kWp, yearly 6,800 kWh → 6,800 ÷ (5 × 8760) × 100 = 6,800 ÷ 43,800 × 100 ≈ 15.5%।",
    },
    {
      point: "Typical CUF Range",
      detail:
        "भारत में fixed-tilt rooftop systems का CUF अक्सर ~14-19% के आसपास बताया जाता है — location (धूप), shading, PR, orientation पर depend। Ground-mounted या tracker वाले बड़े plants का CUF कुछ ज़्यादा हो सकता है। Rooftop के लिए 22-25%+ जैसे claims पर assumptions ज़रूर पूछो।",
    },
    {
      point: "CUF और Specific Yield / PSH का रिश्ता",
      detail:
        "CUF ≈ Specific Yield (kWh/kWp/year) ÷ 8760 × 100। अगर 1 kWp साल में 1,400 units बनाता है → 1,400 ÷ 8760 ≈ 16%। और daily: kWp × PSH × PR ÷ (kWp × 24) → CUF ≈ PSH × PR ÷ 24 → 5 × 0.75 ÷ 24 ≈ 15.6%। सब एक ही बात के अलग रूप हैं।",
    },
    {
      point: "PR vs CUF — फ़र्क़",
      detail:
        "PR: 'उपलब्ध धूप के हिसाब से system कितना अच्छा चला' — system quality (मौसम normalize)। CUF: 'पूरे साल 24×7 full capacity के मुक़ाबले कितना बना' — location + quality दोनों का असर। कम धूप वाली जगह पर बढ़िया system का PR अच्छा लेकिन CUF कम हो सकता है। PR system health के लिए; CUF generation/financial comparison के लिए ज़्यादा इस्तेमाल।",
    },
    {
      point: "CUF कहाँ इस्तेमाल होता है",
      detail:
        "बड़े projects/tenders, financing और investors, PPA/OPEX models, और commercial customers जो अलग-अलग projects compare करते हैं। Residential customers के साथ आमतौर पर 'units/साल' ज़्यादा समझ में आता है — CUF तभी जब customer ख़ुद पूछे या numbers-oriented हो।",
    },
  ],

  visualAnalogy: {
    text: [
      "CUF = taxi utilization — साल के 8760 घंटों में से 'full speed equivalent' कितना चली।",
      "रात और कम धूप भी गिनती में — इसलिए solar CUF कम दिखता है।",
      "PR = कितनी अच्छी चली; CUF = कितनी चली।",
    ],
    diagram: `
   CUF (%) = Annual kWh ÷ (kWp × 8760) × 100

   एक साल = 8760 घंटे
   ┌─────────────────────────────────────────────────────────────┐
   │████████▏░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
   └─────────────────────────────────────────────────────────────┘
    ≈ 15-17%           बाकी: रात, सुबह-शाम कम धूप, बादल, losses
   (full-capacity equivalent hours ≈ 1,300-1,500)

   SAME FORMULA, अलग रूप:
   Specific Yield 1,400 kWh/kWp/yr  →  1,400 ÷ 8760    ≈ 16%
   PSH 5 × PR 0.75                  →  3.75 ÷ 24        ≈ 15.6%

   PR vs CUF
   ┌──────────────┬─────────────────────────┬──────────────────────┐
   │              │ PR                      │ CUF                  │
   ├──────────────┼─────────────────────────┼──────────────────────┤
   │ सवाल         │ कितनी अच्छी तरह चला?     │ कितना चला (24×7 से)?  │
   │ मौसम/location│ Normalize               │ शामिल                │
   │ Typical      │ ~0.75-0.85              │ ~14-19% (rooftop)    │
   │ उपयोग        │ Health check            │ Projects/financial   │
   └──────────────┴─────────────────────────┴──────────────────────┘
    `,
  },

  solarExample: [
    "50 kWp factory rooftop, yearly 70,000 kWh → 70,000 ÷ (50 × 8760) ≈ 16% CUF — commercial customer को यह number उनकी finance team के लिए दिया।",
    "दो sites: Rajasthan (ज़्यादा धूप) और Assam (कम धूप) — same quality design, PR लगभग बराबर, लेकिन Rajasthan का CUF ज़्यादा।",
    "Competitor ने 30 kWp rooftop के लिए '24% CUF' बताया → 30 × 8760 × 0.24 ≈ 63,000 kWh/yr — यानी 2,100 kWh/kWp — typical rooftop से काफ़ी ज़्यादा; customer को assumptions पूछने की सलाह दी।",
  ],

  realLifeExample: [
    "Hotel occupancy: 100 कमरे, साल भर सब भरे = 100%; असल में 60-70%। CUF भी occupancy जैसा।",
    "Factory machine: 24×7 चल सकती है, लेकिन shift सिर्फ़ 8 घंटे — utilization ~33%।",
  ],

  salesExample: {
    context:
      "Commercial customer Mr. Anand Rathi (Surat textile unit, 100 kWp plan) पूछते हैं: 'आपके system का CUF कितना होगा? एक vendor ने 22% बोला है।'",
    wrong: [
      { speaker: "कस्टमर", text: "आपका CUF कितना होगा? एक vendor ने 22% बोला।" },
      { speaker: "सेल्सपर्सन", text: "Sir, हम 25% देंगे, उनसे बेहतर।" },
    ],
    wrongDebrief:
      "बिना calculation competitor से ऊँचा number — commercial customer की finance team इसे verify करेगी, और unrealistic number credibility और deal दोनों ख़त्म कर सकता है।",
    right: [
      { speaker: "कस्टमर", text: "आपका CUF कितना होगा? एक vendor ने 22% बोला।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, CUF = साल की कुल units ÷ (kWp × 8760)। Surat जैसी location में fixed-tilt rooftop के लिए typical range लगभग 15-18% के आसपास रहती है — exact आपकी छत, tilt, shading पर। 22% का मतलब होगा 100 kWp से साल में लगभग 1.9 लाख units — यानी per kWp ~1,900, जो rooftop के लिए काफ़ी ऊँचा assumption है।",
      },
      { speaker: "कस्टमर", text: "तो आप क्या number देंगे?" },
      {
        speaker: "सेल्सपर्सन",
        text: "हमारी design टीम आपकी site के लिए simulation करके monthly generation, PR और CUF के साथ report देगी — assumptions भी साफ़ लिखे होंगे, ताकि आपकी finance team दोनों vendors को एक ही आधार पर compare कर सके।",
      },
    ],
    rightDebrief:
      "Formula बताया, typical range दी, competitor का number units में बदलकर दिखाया (बिना आरोप), और assumptions के साथ simulation report का offer दिया — commercial customer के लिए सही approach।",
  },

  mistakes: [
    {
      mistake: "Competitor से ऊँचा CUF बोलने की होड़",
      fix: "Formula और typical range; site-based simulation।",
    },
    {
      mistake: "CUF और PR को same समझना",
      fix: "PR = quality (मौसम normalize); CUF = 24×7 के मुक़ाबले utilization।",
    },
    {
      mistake: "8760 की जगह सिर्फ़ धूप के घंटों से भाग",
      fix: "CUF हमेशा पूरे साल के 8760 घंटों पर।",
    },
    {
      mistake: "Residential customer पर CUF jargon",
      fix: "Units/साल में बात करो; CUF तभी जब पूछें।",
    },
  ],

  bestPractices: [
    "CUF formula याद रखो और calculator पर दिखाओ।",
    "Competitor का CUF claim units/साल और kWh/kWp में बदलकर customer को दिखाओ।",
    "Commercial customers को PR + CUF + monthly generation के साथ assumptions वाली report दो।",
    "Location के हिसाब से typical CUF टीम से confirm करके याद रखो।",
    "Residential में 'units/साल' और 'coverage %' (लेसन 59) ज़्यादा काम के।",
  ],

  takeaways: [
    "CUF = Annual kWh ÷ (kWp × 8760) × 100।",
    "Rooftop fixed-tilt का typical CUF ~14-19% (location पर)।",
    "CUF ≈ PSH × PR ÷ 24 ≈ Specific Yield ÷ 8760।",
    "PR = कितनी अच्छी तरह; CUF = कितना (24×7 के मुक़ाबले)।",
    "ऊँचे CUF claims को units/kWp में बदलकर verify करो।",
  ],

  memoryTricks: [
    {
      trick: "8760 = 24 × 365",
      meaning: "CUF का denominator — पूरा साल।",
    },
    {
      trick: "CUF = Taxi Utilization",
      meaning: "रात और traffic भी गिनती में।",
    },
    {
      trick: "PR = Quality, CUF = Quantity",
      meaning: "दोनों का फ़र्क़।",
    },
  ],

  glossary: [
    { term: "CUF", meaning: "Capacity Utilization Factor — साल भर full capacity के मुक़ाबले असल generation का %।" },
    { term: "8760 Hours", meaning: "एक साल के कुल घंटे (24 × 365)।" },
    { term: "Specific Yield", meaning: "kWh per kWp per year।" },
    { term: "Full-load Equivalent Hours", meaning: "Annual kWh ÷ kWp — साल में कितने घंटे full capacity के बराबर।" },
    { term: "Simulation Report", meaning: "Design software से बनी generation/PR/CUF की detailed report।" },
    { term: "PPA / OPEX Model", meaning: "Solar का ऐसा model जहाँ customer system की जगह बिजली (per unit) ख़रीदता है।" },
  ],

  flashcards: [
    { front: "CUF formula?", back: "Annual kWh ÷ (kWp × 8760) × 100।" },
    { front: "10 kWp, 14,000 kWh/yr — CUF?", back: "14,000 ÷ 87,600 × 100 ≈ 16%।" },
    { front: "Typical rooftop CUF?", back: "~14-19% (location पर)।" },
    { front: "PSH 5, PR 0.75 → CUF?", back: "3.75 ÷ 24 ≈ 15.6%।" },
    { front: "PR vs CUF?", back: "PR = quality (normalized); CUF = 24×7 के मुक़ाबले utilization।" },
  ],

  quiz: [
    {
      question: "20 kWp, yearly 28,000 kWh — CUF?",
      options: ["~16%", "~28%", "~8%", "~1.4%"],
      answer: 0,
      explanation: "28,000 ÷ (20 × 8760 = 1,75,200) × 100 ≈ 16%।",
    },
    {
      question: "CUF formula में 8760 क्या है?",
      options: ["धूप के घंटे", "साल के कुल घंटे (24 × 365)", "Panels की संख्या", "Inverter rating"],
      answer: 1,
      explanation: "CUF पूरे साल के घंटों पर निकाला जाता है।",
    },
    {
      question: "Specific yield 1,500 kWh/kWp/yr — CUF लगभग?",
      options: ["~17%", "~50%", "~5%", "~100%"],
      answer: 0,
      explanation: "1,500 ÷ 8760 ≈ 17%।",
    },
    {
      question: "कम धूप वाली जगह पर बढ़िया system — क्या हो सकता है?",
      options: ["PR और CUF दोनों कम", "PR अच्छा, CUF कम", "PR कम, CUF ज़्यादा", "दोनों 100%"],
      answer: 1,
      explanation: "PR मौसम normalize करता है; CUF में location का असर।",
    },
    {
      question: "Rooftop के लिए '25% CUF' का claim — सही प्रतिक्रिया?",
      options: [
        "मान लो",
        "Units/kWp में बदलकर assumptions पूछो — typical से काफ़ी ऊँचा",
        "उससे ऊँचा बोलो",
        "Ignore करो",
      ],
      answer: 1,
      explanation: "25% ≈ 2,190 kWh/kWp — typical rooftop से बहुत ज़्यादा।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "100 kWp, CUF 16% — साल की units?",
      hint: "100 × 8760 × 0.16।",
    },
    {
      type: "verbal",
      question: "Customer पूछे 'solar का CUF सिर्फ़ 16% क्यों?' — taxi analogy से समझाओ।",
      hint: "रात, सुबह-शाम, बादल भी गिनती में।",
    },
    {
      type: "verbal",
      question: "PR और CUF का फ़र्क़ एक-एक line में।",
      hint: "Quality vs quantity।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** लेसन 59 के अपने practice systems का CUF निकालो।",
    "**3 दिन बाद:** PR vs CUF table अपने हाथ से बनाओ — Phase 4 cheat-sheet में जोड़ो।",
    "**7 दिन बाद:** Anand Rathi example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 59, 61 के formulas दोहराओ।",
  ],

  roleplay: {
    persona: "Ms. Kavya Reddy, Hyderabad — investment analyst, अपने parents के घर के लिए 6 kWp देख रही हैं, CUF और IRR जैसे terms में बात करती हैं।",
    setup:
      "Kavya जी कहती हैं: 'मुझे expected CUF, first-year generation और degradation assumptions चाहिए — मैं ख़ुद model बनाऊँगी।'",
    customerOpening:
      "मुझे expected CUF, first-year generation और degradation assumptions चाहिए — मैं ख़ुद model बनाऊँगी।",
    yourTask: [
      "उनकी analytical approach की तारीफ़ करो — defensive मत बनो।",
      "Rough numbers दो: 6 kWp × ~1,400 kWh/kWp ≈ 8,400 kWh first year → CUF ≈ 16% (range, location assumptions साथ)।",
      "Degradation rates datasheet/warranty से भेजने का वादा।",
      "Design simulation report (monthly gen, PR, CUF, assumptions) टीम से दिलवाओ।",
      "ROI/IRR पर अगले लेसन का preview — exact financial numbers quotation के साथ।",
    ],
    evaluation: [
      "क्या numbers transparent assumptions के साथ दिए?",
      "क्या data-oriented customer को documents (datasheet, simulation) offer किए?",
      "क्या overconfident claims से बचे?",
    ],
  },

  summary: [
    "CUF = Annual kWh ÷ (kWp × 8760) × 100 — साल भर full capacity के मुक़ाबले utilization।",
    "Fixed-tilt rooftop का typical CUF ~14-19% (location, shading, PR पर)।",
    "CUF ≈ PSH × PR ÷ 24 ≈ Specific Yield ÷ 8760 — सब एक ही बात के रूप।",
    "PR = system quality (मौसम normalize); CUF = quantity (location शामिल)।",
    "ऊँचे CUF claims को units/kWp में बदलकर verify करो; commercial customers को assumptions वाली report दो।",
  ],

  nextPreview:
    "लेसन 63 — 'ROI और पेबैक पीरियड': अब सबसे ज़रूरी सवाल — 'पैसा कितने साल में वापस आएगा?' Annual savings निकालना (units × effective rate − fixed charges), net cost (subsidy के बाद), simple payback formula, ROI %, बिजली rate बढ़ने और degradation का असर, और customer को financial numbers honestly कैसे बताएँ। आगे बढ़ने से पहले: लेसन 62 का quiz 80%+ से पास करो और Kavya Reddy roleplay एक बार practice करो।",
};

export default lesson;
