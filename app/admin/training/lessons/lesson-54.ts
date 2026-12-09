import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 54,
  title: "बैटरी बैकअप",
  phase: "4",
  duration: "45 मिनट",

  objectives: [
    "Backup hours का basic formula समझना — usable kWh ÷ backup load (kW)।",
    "Usable capacity (DoD) और inverter efficiency का backup पर असर जानना।",
    "Backup load को सही तरीके से निकालना (लेसन 51 की load list से)।",
    "Lithium vs Lead-acid के साथ backup का practical फ़र्क़ calculate करना।",
    "Customer की 'कितने घंटे चलेगा?' expectation honestly set करना।",
  ],

  whyMatters: [
    "Hybrid और Off-grid customer का पहला सवाल: 'Power cut में कितने घंटे backup मिलेगा?'",
    "ग़लत जवाब (ज़्यादा घंटे बता देना) = installation के बाद पहली लंबी power cut में complaint।",
    "यह calculation आपको यह भी समझाने देती है कि 'AC भी चलाना है' माँगने पर battery कितनी बड़ी और महँगी होगी (लेसन 39)।",
    "Exact battery sizing अगले लेसनों में आएगी — यहाँ हम 'दी हुई battery से कितना backup' का हिसाब सीखते हैं।",
  ],

  simple: [
    "Battery backup को सोचो **गाड़ी की fuel tank** की तरह।",
    "Tank में कितना fuel (battery की usable kWh) ÷ गाड़ी कितना fuel प्रति घंटा खाती है (load kW) = कितने घंटे चलेगी।",
    "Tank पूरी ख़ाली नहीं कर सकते — कुछ reserve रखना पड़ता है (DoD)।",
    "और रास्ते में कुछ fuel 'लीक' होता है (inverter losses)।",
    "हल्की गाड़ी (कम load) = ज़्यादा घंटे; भारी गाड़ी (AC जैसा load) = कम घंटे।",
  ],

  professional: [
    {
      point: "Basic Formula",
      detail:
        "Backup Hours ≈ (Battery Nominal kWh × DoD × Inverter Efficiency) ÷ Backup Load (kW)। Battery kWh = V × Ah ÷ 1000 (लेसन 40)। DoD: LiFePO4 ~0.8-0.9+, Lead-acid ~0.5 (लेसन 40-41)। Inverter efficiency: rough ~0.85-0.9 (model/load पर depend)।",
    },
    {
      point: "Worked Example — Lithium",
      detail:
        "5.12 kWh LiFePO4, DoD 0.9, inverter efficiency 0.9 → usable ≈ 5.12 × 0.9 × 0.9 ≈ 4.15 kWh। Backup load 500 W (0.5 kW) → 4.15 ÷ 0.5 ≈ 8.3 घंटे। Load 1 kW → ≈ 4.1 घंटे।",
    },
    {
      point: "Worked Example — Lead-acid",
      detail:
        "2 × 12V 150Ah Tubular (24V system) = 24 × 150 ÷ 1000 = 3.6 kWh nominal। DoD 0.5, efficiency 0.85 → usable ≈ 3.6 × 0.5 × 0.85 ≈ 1.53 kWh। 500 W load → ≈ 3 घंटे। Lead-acid का capacity भी discharge rate पर depend करता है (C10/C20 — लेसन 41), तो भारी load पर backup और कम हो सकता है।",
    },
    {
      point: "Backup Load कैसे निकालें",
      detail:
        "लेसन 51 की तरह: power cut में जो appliances एक साथ चलने चाहिए, उनके watts का जोड़। उदाहरण: 4 LED (40 W) + 3 पंखे (180 W) + fridge average (~100 W) + WiFi (12 W) + TV (100 W) ≈ 430 W। Fridge का average (compressor on-off) इस्तेमाल करो, peak नहीं — लेकिन inverter को surge संभालना होगा।",
    },
    {
      point: "Real-world फ़र्क़",
      detail:
        "असल backup formula से कम हो सकता है: battery पूरी charged नहीं थी (बादल वाला दिन), पुरानी battery (capacity घटी), गर्मी/ठंड, load ज़्यादा चल गया। इसलिए customer को हमेशा 'लगभग, इतने load पर' range बताओ, और थोड़ा margin रखकर।",
    },
    {
      point: "Solar Recharge",
      detail:
        "दिन में power cut हो तो solar भी load चलाता है और battery charge करता है — backup लंबा खिंच सकता है। रात की power cut में सिर्फ़ battery। यह फ़र्क़ customer को बताओ।",
    },
  ],

  visualAnalogy: {
    text: [
      "Battery = fuel tank; load = गाड़ी का fuel खर्च/घंटा।",
      "DoD = reserve जो इस्तेमाल नहीं करते; inverter loss = रास्ते का leak।",
      "कम load = लंबा backup।",
    ],
    diagram: `
   BACKUP HOURS ≈ ( Nominal kWh × DoD × Inv. Eff. ) ÷ Load kW

   ┌───────────────────────────── BATTERY (5.12 kWh LiFePO4) ─┐
   │███████████████████████████████████████████████░░░░░│
   │◄──────────── usable (×0.9 DoD) ──────────────►│reserve│
   └──────────────────────────────────────────────────────┘
          │  × 0.9 inverter efficiency
          ▼
     ≈ 4.15 kWh पहुँचेगी appliances तक

   LOAD vs BACKUP (same battery):
   200 W (लाइट+पंखे)      ████████████████████  ≈ 20 घंटे
   500 W (+TV+fridge)     ████████              ≈ 8 घंटे
   1 kW  (+mixer/iron)    ████                  ≈ 4 घंटे
   1.5 kW (+1 AC)         ██▌                   ≈ 2.7 घंटे

   ⚠ Formula = अंदाज़ा; real-world में कम हो सकता है → margin रखो
    `,
  },

  solarExample: [
    "Hybrid customer, 5 kWh Lithium, backup load ~430 W → ≈ 9 घंटे (formula); customer को 'लगभग 7-9 घंटे, इसी load पर' बताया — margin के साथ।",
    "उसी customer ने 1.5 टन AC जोड़ने को कहा (~1.5 kW) → कुल ~1.9 kW → backup ~2 घंटे; उन्हें यह trade-off दिखाया।",
    "Off-grid customer की battery पुरानी हो गई (capacity ~70%) — backup भी लगभग उसी अनुपात में घटा; यह normal ageing है।",
  ],

  realLifeExample: [
    "Mobile battery: 4000 mAh — game खेलो तो 4 घंटे, सिर्फ़ WhatsApp तो पूरा दिन। Load तय करता है backup।",
    "Car: AC चलाओ तो mileage कम — battery backup भी भारी load पर कम।",
  ],

  salesExample: {
    context:
      "Customer Sunil Bansal (Agra) 5 kWh Lithium के साथ Hybrid देख रहे हैं: 'इस battery से कितने घंटे backup मिलेगा?'",
    wrong: [
      { speaker: "कस्टमर", text: "इस battery से कितने घंटे backup मिलेगा?" },
      { speaker: "सेल्सपर्सन", text: "Sir, 10-12 घंटे आराम से, पूरी रात।" },
    ],
    wrongDebrief:
      "Load पूछा ही नहीं — backup load पर depend करता है। 'पूरी रात' promise: अगर customer AC या भारी load चलाएगा तो 2-3 घंटे में battery ख़त्म, और वो धोखा महसूस करेगा।",
    right: [
      { speaker: "कस्टमर", text: "इस battery से कितने घंटे backup मिलेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, यह इस पर depend करता है कि power cut में क्या-क्या चलाएँगे — जैसे fuel tank से गाड़ी कितनी चलेगी, यह speed पर depend करता है। Power cut में आप क्या चलाना चाहेंगे?",
      },
      { speaker: "कस्टमर", text: "4 लाइट, 3 पंखे, fridge, WiFi और TV।" },
      {
        speaker: "सेल्सपर्सन",
        text: "यह लगभग 400-450 W का load है। 5 kWh Lithium में से usable और inverter losses निकालकर करीब 4 kWh मिलती है — तो लगभग 8-9 घंटे formula से, असल में थोड़ा कम-ज़्यादा हो सकता है। अगर AC भी जोड़ें तो backup 2 घंटे के आसपास रह जाएगा। Exact numbers टीम आपके appliances देखकर confirm करेगी।",
      },
    ],
    rightDebrief:
      "Load पहले पूछा, analogy से समझाया, calculation दिखाई, range दी, AC का trade-off proactively बताया, और exact confirmation टीम पर छोड़ा।",
  },

  mistakes: [
    {
      mistake: "Load पूछे बिना backup घंटे बता देना",
      fix: "Backup = usable kWh ÷ load — load पहले।",
    },
    {
      mistake: "Nominal kWh से सीधे backup निकालना (DoD/efficiency भूलना)",
      fix: "हमेशा × DoD × inverter efficiency।",
    },
    {
      mistake: "Fridge को peak watt पर गिनना",
      fix: "Backup energy के लिए average; inverter के लिए surge।",
    },
    {
      mistake: "Formula वाला number 'पक्का' बताना",
      fix: "Range + margin; real-world factors बताओ।",
    },
  ],

  bestPractices: [
    "Backup सवाल का पहला जवाब: 'Power cut में क्या-क्या चलाना है?'",
    "Calculation customer के सामने calculator पर — transparency।",
    "हमेशा 2-3 load scenarios दिखाओ (basic, medium, AC के साथ)।",
    "Range और margin के साथ बताओ: 'लगभग 7-9 घंटे, इस load पर'।",
    "Battery ageing और बादल वाले दिन के असर की बात पहले ही कर दो।",
  ],

  takeaways: [
    "Backup Hours ≈ (Nominal kWh × DoD × Inverter Eff.) ÷ Load kW।",
    "Lithium DoD ~0.9, Lead-acid ~0.5; inverter eff. ~0.85-0.9 (rough)।",
    "Backup load = power cut में साथ चलने वाले appliances का watts जोड़।",
    "Load दोगुना = backup लगभग आधा।",
    "Formula अंदाज़ा है — range, margin और honest caveats।",
  ],

  memoryTricks: [
    {
      trick: "Tank ÷ खर्च = घंटे",
      meaning: "Usable kWh ÷ load kW = backup hours।",
    },
    {
      trick: "N × D × E ÷ L",
      meaning: "Nominal × DoD × Efficiency ÷ Load।",
    },
    {
      trick: "Load पूछो, फिर घंटे बोलो",
      meaning: "बिना load के backup का कोई मतलब नहीं।",
    },
  ],

  glossary: [
    { term: "Backup Hours", meaning: "Power cut में battery कितने घंटे load चला सकती है।" },
    { term: "Backup Load", meaning: "Power cut में एक साथ चलने वाले appliances की कुल power।" },
    { term: "Usable Energy", meaning: "Nominal × DoD × inverter efficiency — असल में appliances तक पहुँचने वाली energy।" },
    { term: "Inverter Efficiency", meaning: "DC को AC में बदलते वक्त कितनी energy बचती है (बाकी loss)।" },
    { term: "Battery Ageing", meaning: "समय/cycles के साथ battery की capacity घटना।" },
    { term: "Margin", meaning: "Calculation में safety के लिए रखा गया extra/कम अंदाज़ा।" },
  ],

  flashcards: [
    { front: "Backup hours formula?", back: "(Nominal kWh × DoD × Inv. Eff.) ÷ Load kW।" },
    { front: "5 kWh Li, 0.9 DoD, 0.9 eff., 0.5 kW load?", back: "5 × 0.9 × 0.9 ÷ 0.5 ≈ 8.1 घंटे।" },
    { front: "3.6 kWh Lead-acid, 0.5 DoD, 0.85 eff., 0.5 kW?", back: "≈ 3 घंटे।" },
    { front: "Load दोगुना तो backup?", back: "लगभग आधा।" },
    { front: "Backup सवाल का पहला counter-question?", back: "'Power cut में क्या-क्या चलाना है?'" },
  ],

  quiz: [
    {
      question: "10 kWh LiFePO4, DoD 0.9, inverter eff. 0.9, load 1 kW। Backup लगभग?",
      options: ["10 घंटे", "8.1 घंटे", "5 घंटे", "20 घंटे"],
      answer: 1,
      explanation: "10 × 0.9 × 0.9 = 8.1 kWh ÷ 1 kW = 8.1 घंटे।",
    },
    {
      question: "Same battery (usable 4 kWh) — 400 W load पर 10 घंटे। 800 W पर?",
      options: ["20 घंटे", "10 घंटे", "5 घंटे", "2 घंटे"],
      answer: 2,
      explanation: "Load दोगुना → backup आधा: 4 ÷ 0.8 = 5 घंटे।",
    },
    {
      question: "Same nominal kWh पर Lead-acid का backup Lithium से कम क्यों?",
      options: ["रंग अलग है", "Safe DoD कम (~50%)", "वज़न ज़्यादा", "कोई फ़र्क़ नहीं"],
      answer: 1,
      explanation: "Lead-acid usable capacity लगभग आधी।",
    },
    {
      question: "Customer पूछे 'कितने घंटे backup?' — सबसे पहले क्या?",
      options: ["'10 घंटे' बोल दो", "Power cut में क्या-क्या चलाना है, पूछो", "Battery brand बताओ", "Price बताओ"],
      answer: 1,
      explanation: "Backup load पर depend करता है।",
    },
    {
      question: "Formula से 8 घंटे निकले। Customer को कैसे बताओगे?",
      options: [
        "'पक्का 8 घंटे'",
        "'लगभग 7-8 घंटे, इसी load पर; battery charge/मौसम/ageing से थोड़ा बदल सकता है'",
        "'12 घंटे'",
        "'पता नहीं'",
      ],
      answer: 1,
      explanation: "Range + conditions = honest expectation।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "51.2V 200Ah LiFePO4, DoD 0.9, eff. 0.9, load 600 W — backup?",
      hint: "51.2 × 200 ÷ 1000 = 10.24 kWh; × 0.81; ÷ 0.6।",
    },
    {
      type: "calculation",
      question: "4 LED 10W, 2 पंखे 60W, WiFi 12W — load? 3 kWh usable से backup?",
      hint: "40 + 120 + 12 = 172 W; 3 ÷ 0.172।",
    },
    {
      type: "roleplay",
      question: "Customer AC भी backup पर चाहता है — trade-off कैसे समझाओगे?",
      hint: "3 scenarios: basic, medium, AC के साथ।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards; formula N × D × E ÷ L याद करो।",
    "**कल:** 10 practice sums — 5 Lithium, 5 Lead-acid, अलग-अलग loads।",
    "**3 दिन बाद:** अपने घर का backup load (power cut में ज़रूरी चीज़ें) निकालो — 5 kWh Lithium से कितने घंटे?",
    "**7 दिन बाद:** Sunil Bansal example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 39, 40, 41 के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Meera Pillai, Thiruvananthapuram — घर में बुज़ुर्ग पिता, रात में oxygen concentrator (~300 W) और पंखा ज़रूरी।",
    setup:
      "Meera जी कहती हैं: 'पापा के लिए रात में concentrator बिल्कुल बंद नहीं होना चाहिए। Power cut कभी-कभी 4-5 घंटे का होता है। कितनी battery चाहिए?'",
    customerOpening:
      "पापा के लिए रात में concentrator बिल्कुल बंद नहीं होना चाहिए। Power cut कभी-कभी 4-5 घंटे का होता है।",
    yourTask: [
      "Situation की गंभीरता को समझो — empathy से बात करो।",
      "Load निकालो: concentrator ~300 W + पंखा ~60 W + 1-2 LED ≈ 380 W (exact wattage label से)।",
      "5 घंटे × 0.38 kW ≈ 1.9 kWh usable चाहिए; DoD और efficiency से nominal ज़्यादा — और margin ज़रूर।",
      "Honest रहो: medical equipment के लिए अतिरिक्त margin रखो और changeover time (लेसन 39) का ध्यान — device manufacturer/डॉक्टर की सलाह भी लें।",
      "Exact sizing टीम से, और ज़रूरत हो तो dedicated UPS का option भी mention करो।",
    ],
    evaluation: [
      "क्या critical load की गंभीरता समझी और extra margin रखा?",
      "क्या changeover time और medical device सलाह जैसी बातें उठाईं?",
      "क्या 'पक्का कभी बंद नहीं होगा' जैसा overpromise करने से बचा?",
    ],
  },

  summary: [
    "Backup hours ≈ (Nominal kWh × DoD × Inverter Efficiency) ÷ Backup Load (kW)।",
    "Lithium की usable capacity Lead-acid से काफ़ी ज़्यादा — same kWh पर ज़्यादा backup।",
    "Backup load = power cut में साथ चलने वाले appliances; load दोगुना तो backup लगभग आधा।",
    "Formula अंदाज़ा है — battery charge, ageing, मौसम से real backup बदलता है।",
    "Customer को हमेशा load पूछकर, range और margin के साथ backup बताओ।",
  ],

  nextPreview:
    "लेसन 55 — 'पैनल साइज़िंग': अब solar का सबसे ज़रूरी calculation — customer की daily units से कितने kW panels चाहिए। Peak sun hours, system losses, formula (daily kWh ÷ (sun hours × PR)), और kW से panels की संख्या निकालना। आगे बढ़ने से पहले: लेसन 54 का quiz 80%+ से पास करो और Meera Pillai roleplay एक बार practice करो।",
};

export default lesson;
