import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 55,
  title: "पैनल साइज़िंग",
  phase: "4",
  duration: "55 मिनट",

  objectives: [
    "Peak Sun Hours (PSH) का मतलब समझना।",
    "System losses और Performance Ratio (PR) का sizing पर असर जानना।",
    "Formula से system size निकालना: kWp = Daily kWh ÷ (PSH × PR)।",
    "kWp से panels की संख्या निकालना (panel wattage से)।",
    "Customer को call पर size की honest range बताना — और कब टीम पर छोड़ना है।",
  ],

  whyMatters: [
    "पिछले लेसनों में हमने units निकालना सीखा (51-53) — अब उन units को 'कितने kW का system' में बदलना है। यही हर quotation का दिल है।",
    "अब तक हमने '1 kW ≈ 4 units/दिन' rough rule इस्तेमाल किया (लेसन 48, 50) — यह लेसन बताता है वो rule आता कहाँ से है और कब बदलता है।",
    "सही sizing = customer की ज़रूरत पूरी, पैसा बर्बाद नहीं। Undersize = bill कम नहीं हुआ, complaint; Oversize = ज़्यादा खर्च, net metering rules में excess का कम फ़ायदा।",
  ],

  simple: [
    "Panel sizing को सोचो **खेत में बारिश के पानी** की तरह।",
    "आपको रोज़ इतना पानी (units) चाहिए। आसमान से रोज़ औसतन इतने घंटे की 'पूरी बारिश' (peak sun hours) होती है।",
    "पानी इकट्ठा करते वक्त कुछ बह जाता है, कुछ भाप बनता है (losses)।",
    "तो छत पर कितना बड़ा 'collector' (panels) चाहिए? = रोज़ की ज़रूरत ÷ (बारिश के घंटे × बचने वाला हिस्सा)।",
    "बस यही panel sizing का पूरा formula है।",
  ],

  professional: [
    {
      point: "Peak Sun Hours (PSH)",
      detail:
        "दिन भर की पूरी solar energy को अगर 1000 W/m² (standard 'पूरी धूप') के घंटों में बदलें, तो वो PSH है। उदाहरण: किसी जगह PSH 5 का मतलब — दिन भर की धूप उतनी है जितनी 5 घंटे पूरी तेज़ धूप। भारत के कई हिस्सों में typical average लगभग 4.5-5.5 के आसपास, लेकिन location और season के हिसाब से काफ़ी बदलता है। आपके area का value टीम/design software से लो।",
    },
    {
      point: "System Losses और PR",
      detail:
        "Panels का पूरा rated output घर तक नहीं पहुँचता: गर्मी (लेसन 30), धूल, cable losses (लेसन 42), inverter efficiency (लेसन 33), mismatch, shading (लेसन 31)। इन सबको मिलाकर Performance Ratio (PR) — rough typical range ~0.75-0.8। PR को लेसन 61 में detail में सीखेंगे।",
    },
    {
      point: "Main Formula",
      detail:
        "System Size (kWp) = Daily Energy Need (kWh) ÷ (PSH × PR)। उदाहरण: 12 kWh/दिन, PSH 5, PR 0.75 → 12 ÷ (5 × 0.75) = 12 ÷ 3.75 = 3.2 kWp। यही से '1 kW ≈ 4 units' rule आता है: 1 × 5 × 0.75 ≈ 3.75-4 units/दिन (location पर depend)।",
    },
    {
      point: "Panels की संख्या",
      detail:
        "Number of Panels = System kWp × 1000 ÷ Panel Wattage, फिर ऊपर round करो। 3.2 kWp, 540 W panels → 3200 ÷ 540 ≈ 5.9 → 6 panels = 6 × 540 = 3.24 kWp। Inverter और string design (लेसन 56) के हिसाब से final संख्या थोड़ी adjust हो सकती है।",
    },
    {
      point: "Monthly Units से सीधे",
      detail:
        "Monthly units ÷ 30 = daily kWh, फिर formula। 360 units/महीना → 12/दिन → ≈ 3.2 kWp (PSH 5, PR 0.75 पर)। Quick check: 1 kW ≈ 110-120 units/महीना (rough) → 360 ÷ 120 = 3 kW range।",
    },
    {
      point: "Practical Limits",
      detail:
        "Final size इन सबसे भी तय होती है: छत का area (लेसन 58), sanctioned load और DISCOM/net metering size limits (लेसन 53), subsidy scheme की slabs, budget, और future load (EV, AC)। Formula ज़रूरत बताता है; design इन limits के साथ final size तय करता है।",
    },
  ],

  visualAnalogy: {
    text: [
      "Panel sizing = बारिश का पानी जमा करना: ज़रूरत ÷ (बारिश के घंटे × बचने वाला हिस्सा)।",
      "PSH = दिन की धूप को 'पूरी तेज़ धूप के घंटों' में गिनना।",
      "PR = रास्ते के losses के बाद बचने वाला हिस्सा।",
    ],
    diagram: `
   ┌──────────────────── PANEL SIZING — 4 STEPS ────────────────────┐
   │                                                                 │
   │ STEP 1: Daily need     = Monthly units ÷ 30                     │
   │         360 ÷ 30       = 12 kWh/दिन                             │
   │                                                                 │
   │ STEP 2: Daily output   = PSH × PR   (per kWp)                   │
   │         5 × 0.75       = 3.75 kWh/दिन per kWp                   │
   │                                                                 │
   │ STEP 3: System size    = Need ÷ Output per kWp                  │
   │         12 ÷ 3.75      = 3.2 kWp                                │
   │                                                                 │
   │ STEP 4: Panels         = kWp × 1000 ÷ Panel W  (round UP)       │
   │         3200 ÷ 540     = 5.9  →  6 panels  (= 3.24 kWp)         │
   │                                                                 │
   └─────────────────────────────────────────────────────────────────┘

   PSH (धूप का सरल रूप):
   असली धूप:     ▁▂▄▆███▆▄▂▁   (सुबह से शाम)
   बराबर energy: ░░░█████░░░   = 5 घंटे पूरी तेज़ धूप = PSH 5

   ✓ Formula = ज़रूरत   |   Final = roof + sanctioned load + rules + budget
    `,
  },

  solarExample: [
    "Customer: 12 महीने average 450 units/महीना → 15 kWh/दिन ÷ 3.75 = 4 kWp → 540 W panels: 4000 ÷ 540 ≈ 7.4 → 8 panels ≈ 4.32 kWp।",
    "उसी customer की छत पर सिर्फ़ 6 panels की जगह है → 3.24 kWp ही लग सकते हैं; customer को बताया कि यह ज़रूरत का लगभग 80% cover करेगा — honest trade-off।",
    "कम धूप वाले area (मान लो PSH 4.2) में same 12 kWh/दिन: 12 ÷ (4.2 × 0.75) ≈ 3.8 kWp — location से size बदलता है।",
  ],

  realLifeExample: [
    "Rainwater harvesting tank — जितनी बारिश, जितनी छत, उतना पानी। Solar भी: जितनी धूप, जितने panels, उतनी बिजली।",
    "Car की mileage: 15 km/L — रोज़ 60 km चलना है तो 4 L रोज़। Solar: 1 kWp ≈ 3.75 units/दिन — रोज़ 12 units चाहिए तो ≈ 3.2 kWp।",
  ],

  salesExample: {
    context:
      "Customer Vandana Iyer (Pune) ने 12 महीनों के bills भेजे — average 420 units/महीना। पूछती हैं: 'मुझे कितना बड़ा system चाहिए और कितने panels?'",
    wrong: [
      { speaker: "कस्टमर", text: "420 units महीना — कितना बड़ा system?" },
      { speaker: "सेल्सपर्सन", text: "Madam, safe side के लिए 6-7 kW लगवा लो, ज़्यादा बिजली बनेगी तो अच्छा ही है।" },
    ],
    wrongDebrief:
      "बिना calculation के oversize — customer ज़्यादा पैसा देगा, और net metering rules में extra generation का फ़ायदा कम या सीमित हो सकता है। 'ज़्यादा ही अच्छा' consultant की सोच नहीं।",
    right: [
      { speaker: "कस्टमर", text: "420 units महीना — कितना बड़ा system?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, हिसाब दिखाता हूँ: 420 ÷ 30 = 14 units रोज़। Pune में 1 kW लगभग 3.75-4 units/दिन बनाता है (losses के बाद, rough)। तो 14 ÷ 3.75 ≈ 3.7 kW। 540 W panels से 3700 ÷ 540 ≈ 7 panels — यानी लगभग 3.8 kW।",
      },
      { speaker: "कस्टमर", text: "तो 3.8 kW final?" },
      {
        speaker: "सेल्सपर्सन",
        text: "यह आपकी ज़रूरत के हिसाब से मोटा size है। Final size के लिए टीम छत का area और shading, आपका sanctioned load, और DISCOM/subsidy की size limits भी देखेगी। अगर आगे EV या AC लेने का plan है तो वो भी बताइए — उसके हिसाब से थोड़ा adjust कर सकते हैं।",
      },
    ],
    rightDebrief:
      "Step-by-step calculation दिखाया, local rough rule को 'approximate' बताया, panels की संख्या निकाली, और final size को practical limits + future load से जोड़ा। Oversell नहीं किया।",
  },

  mistakes: [
    {
      mistake: "'Safe side के लिए बड़ा लगवा लो' — बिना calculation oversize",
      fix: "Formula से ज़रूरत निकालो; future load हो तो उसे openly जोड़ो।",
    },
    {
      mistake: "Panel की संख्या round DOWN करना",
      fix: "हमेशा round UP — फिर design adjust करे।",
    },
    {
      mistake: "PSH हर जगह same मानना",
      fix: "Location के हिसाब से PSH बदलता है — टीम/software से local value।",
    },
    {
      mistake: "Losses (PR) भूलकर सीधे kWh ÷ PSH",
      fix: "हमेशा PSH × PR से भाग करो — वरना undersize।",
    },
    {
      mistake: "Formula वाले size को final quotation size बताना",
      fix: "Roof, sanctioned load, rules, budget के बाद final — टीम।",
    },
  ],

  bestPractices: [
    "Call पर 4-step calculation ज़ोर से बोलो — customer को logic दिखे।",
    "अपने area का typical PSH और '1 kW ≈ X units/दिन' टीम से confirm करके याद रखो।",
    "Size हमेशा range में बताओ ('लगभग 3.5-4 kW')।",
    "Future load (EV, AC, नया कमरा) पूछो — sizing conversation में।",
    "Roof area और sanctioned load जल्दी पूछो — बाद का surprise नहीं।",
  ],

  takeaways: [
    "kWp = Daily kWh ÷ (PSH × PR)।",
    "PSH = दिन की धूप 'पूरी तेज़ धूप के घंटों' में; location से बदलता है।",
    "PR ~0.75-0.8 (rough) — losses के बाद बचने वाला हिस्सा।",
    "Panels = kWp × 1000 ÷ panel W, round UP।",
    "Formula = ज़रूरत; final size = roof + sanctioned load + rules + budget + future load।",
  ],

  memoryTricks: [
    {
      trick: "ज़रूरत ÷ (धूप × बचत)",
      meaning: "Daily kWh ÷ (PSH × PR) = kWp।",
    },
    {
      trick: "5 × 0.75 ≈ 4",
      meaning: "1 kW ≈ 3.75-4 units/दिन (typical rough)।",
    },
    {
      trick: "Panels हमेशा ऊपर",
      meaning: "Panel count round UP।",
    },
  ],

  glossary: [
    { term: "kWp (kilowatt-peak)", meaning: "Standard test conditions पर panels की कुल rated capacity।" },
    { term: "Peak Sun Hours (PSH)", meaning: "दिन की कुल solar energy, 1000 W/m² के बराबर घंटों में।" },
    { term: "Irradiance", meaning: "किसी समय पर surface पर पड़ने वाली solar power (W/m²)।" },
    { term: "Performance Ratio (PR)", meaning: "सभी losses के बाद असल output का rated output से अनुपात।" },
    { term: "System Losses", meaning: "गर्मी, धूल, cable, inverter, shading आदि से होने वाला energy loss।" },
    { term: "Oversizing / Undersizing", meaning: "ज़रूरत से बड़ा / छोटा system।" },
  ],

  flashcards: [
    { front: "System size formula?", back: "kWp = Daily kWh ÷ (PSH × PR)।" },
    { front: "PSH 5 का मतलब?", back: "दिन भर की धूप = 5 घंटे पूरी तेज़ (1000 W/m²) धूप।" },
    { front: "15 kWh/दिन, PSH 5, PR 0.75 = ?", back: "15 ÷ 3.75 = 4 kWp।" },
    { front: "4 kWp, 540 W panels = ?", back: "4000 ÷ 540 ≈ 7.4 → 8 panels।" },
    { front: "'1 kW ≈ 4 units/दिन' कहाँ से?", back: "1 × PSH (~5) × PR (~0.75) ≈ 3.75-4।" },
  ],

  quiz: [
    {
      question: "Daily need 9 kWh, PSH 5, PR 0.75। System size?",
      options: ["1.8 kWp", "2.4 kWp", "3 kWp", "9 kWp"],
      answer: 1,
      explanation: "9 ÷ (5 × 0.75) = 9 ÷ 3.75 = 2.4 kWp।",
    },
    {
      question: "3 kWp system, 550 W panels — कितने panels?",
      options: ["5", "5.45 → 6", "4", "3"],
      answer: 1,
      explanation: "3000 ÷ 550 ≈ 5.45 → round UP = 6 panels।",
    },
    {
      question: "PR (losses) को formula से हटा दें तो क्या होगा?",
      options: ["Oversize", "Undersize — system ज़रूरत पूरी नहीं करेगा", "कोई फ़र्क़ नहीं", "Panels सस्ते"],
      answer: 1,
      explanation: "Losses ignore करने से छोटा size निकलता है।",
    },
    {
      question: "कम PSH वाले area में same daily need के लिए system —",
      options: ["छोटा होगा", "बड़ा होगा", "Same", "Battery चाहिए"],
      answer: 1,
      explanation: "कम धूप = per kWp कम output = ज़्यादा kWp चाहिए।",
    },
    {
      question: "Formula ने 4 kWp निकाला, लेकिन छत पर 3 kWp की जगह है। सही approach?",
      options: [
        "Customer को बताओ नहीं",
        "3 kWp लगाओ और honestly बताओ कि यह ज़रूरत का ~75% cover करेगा",
        "Panels छत से बाहर लटकाओ",
        "Sale cancel करो",
      ],
      answer: 1,
      explanation: "Practical limit + honest trade-off।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "540 units/महीना, PSH 5, PR 0.75, 545 W panels — system size और panels?",
      hint: "540 ÷ 30 = 18; ÷ 3.75; × 1000 ÷ 545, round UP।",
    },
    {
      type: "verbal",
      question: "PSH को बारिश/धूप analogy से 30 seconds में समझाओ।",
      hint: "दिन की धूप = कितने घंटे पूरी तेज़ धूप।",
    },
    {
      type: "verbal",
      question: "Formula वाले size और final size में फ़र्क़ के 4 कारण बताओ।",
      hint: "Roof, sanctioned load, DISCOM/subsidy rules, budget, future load।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards; 4-step sizing card नोटबुक में बनाओ।",
    "**कल:** 10 practice sums — monthly units से kWp और panels (540/545/550 W)।",
    "**3 दिन बाद:** टीम से अपने area का typical PSH/'1 kW = X units' confirm करो, और अपने घर (लेसन 53 का average) का system size निकालो।",
    "**7 दिन बाद:** Vandana Iyer example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 29 (efficiency), 30 (temperature), 31 (shadow) के flashcards — ये सब PR में आते हैं।",
  ],

  roleplay: {
    persona: "Arvind Saxena, Kanpur — दुकान और ऊपर घर एक ही meter पर, average 650 units/महीना, अगले साल EV लेने वाले हैं।",
    setup:
      "Arvind जी कहते हैं: 'मेरा 650 units आता है, अगले साल EV भी ले रहा हूँ। कितना लगाऊँ? मैं दो बार काम नहीं करवाना चाहता।'",
    customerOpening:
      "मेरा 650 units आता है, अगले साल EV भी ले रहा हूँ। कितना लगाऊँ? दो बार काम नहीं करवाना चाहता।",
    yourTask: [
      "Current need निकालो: 650 ÷ 30 ≈ 21.7 kWh/दिन ÷ 3.75 ≈ 5.8 kWp।",
      "EV future load को openly discuss करो — exact EV usage पता न हो तो range में; टीम से estimate।",
      "Practical limits पूछो: छत का area, sanctioned load, phase (three-phase?)।",
      "Option दो: अभी थोड़ा बड़ा, या inverter ऐसा चुनें जिसमें बाद में panels जोड़ना आसान हो — टीम से confirm।",
      "Oversell नहीं — logic transparent रखो।",
    ],
    evaluation: [
      "क्या calculation सही और transparent थी?",
      "क्या future load को honestly और range में handle किया?",
      "क्या practical limits (roof, sanctioned load) पूछे?",
    ],
  },

  summary: [
    "Panel sizing formula: kWp = Daily kWh ÷ (PSH × PR)।",
    "PSH location और season से बदलता है; PR (~0.75-0.8) सभी losses को cover करता है।",
    "Panels की संख्या = kWp × 1000 ÷ panel W — हमेशा round UP।",
    "'1 kW ≈ 4 units/दिन' इसी formula से आता है — लेकिन location पर depend।",
    "Formula ज़रूरत बताता है; final size roof, sanctioned load, rules, budget और future load से तय होती है।",
  ],

  nextPreview:
    "लेसन 56 — 'इन्वर्टर साइज़िंग': Panels तय हो गए — अब इन्वर्टर कितने kW का? DC/AC ratio (लेसन 33 याद करो), single vs three-phase, string और MPPT का basic concept, Hybrid/Off-grid में backup load और surge के हिसाब से sizing। आगे बढ़ने से पहले: लेसन 55 का quiz 80%+ से पास करो और Arvind Saxena roleplay एक बार practice करो।",
};

export default lesson;
