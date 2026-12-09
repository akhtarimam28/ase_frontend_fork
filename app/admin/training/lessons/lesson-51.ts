import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 51,
  title: "लोड कैलकुलेशन",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "'Load' का मतलब समझना — appliance कितनी power (W) लेता है।",
    "Appliance का wattage कैसे पता करें — label/nameplate, manual, typical values।",
    "Connected load vs actual running load (सब साथ नहीं चलते) — फ़र्क़ समझना।",
    "रोज़ की energy निकालना: Watt × घंटे = Wh, फिर kWh।",
    "Customer से phone पर load list बनवाना — सही सवालों के साथ।",
  ],

  whyMatters: [
    "On-grid sizing में अक्सर bill के units काफ़ी होते हैं, लेकिन Off-grid, Hybrid backup और battery sizing में load calculation ही नींव है (लेसन 38-39 याद करो)।",
    "Customer अक्सर पूछता है: 'मेरा AC/fridge/motor चलेगा?' — इसका जवाब load समझे बिना नहीं दे सकते।",
    "नए घर या नए connection में पुराना bill होता ही नहीं — वहाँ load list ही एकमात्र रास्ता है।",
    "Load calculation से customer को यह भी दिखता है कि बिजली कहाँ ज़्यादा ख़र्च होती है — यह consultant वाली value है।",
  ],

  simple: [
    "Load को सोचो **गाड़ियों का पेट्रोल ख़र्च** की तरह।",
    "हर appliance की अपनी 'भूख' है — कितने Watt लेता है। LED bulb छोटी भूख (~9 W), AC बड़ी भूख (~1000-2000 W)।",
    "रोज़ का ख़र्च = भूख × कितने घंटे चला। 10 W का bulb 5 घंटे = 50 Wh।",
    "सारे appliances का रोज़ का ख़र्च जोड़ दो = घर की रोज़ की energy ज़रूरत।",
    "1000 Wh = 1 kWh = 1 unit — वही जो बिजली बिल में आता है।",
  ],

  professional: [
    {
      point: "Wattage कहाँ से पता करें",
      detail:
        "1) Appliance का label/nameplate (rated power W में, या V और A दिए हों तो W ≈ V × A), 2) User manual / box, 3) Star rating label (कुछ पर annual units भी लिखे होते हैं), 4) Typical values — जब exact न मिले (नीचे table)। Typical values सिर्फ़ अंदाज़े के लिए हैं; अलग models में काफ़ी फ़र्क़ होता है।",
    },
    {
      point: "Typical Wattage (अंदाज़ा — model पर depend)",
      detail:
        "LED bulb: 7-12 W | Tube light (LED): 18-22 W | Ceiling fan: 50-75 W (BLDC: ~30 W) | TV (LED): 50-150 W | WiFi router: 10-15 W | Fridge (single door): 100-200 W running | Washing machine: 300-500 W | Mixer: 500-750 W | Iron: 750-1000 W | 1.5 टन AC: लगभग 1200-2000 W (inverter AC में घटता-बढ़ता) | Geyser: 2000-3000 W | 1 HP motor: ~750 W running।",
    },
    {
      point: "Energy = Power × Time",
      detail:
        "रोज़ की energy (Wh) = Watt × घंटे/दिन × संख्या। उदाहरण: 4 पंखे × 60 W × 10 घंटे = 2400 Wh = 2.4 kWh। सभी appliances का जोड़ = कुल daily Wh। महीने के लिए × 30।",
    },
    {
      point: "Duty Cycle — Fridge और AC",
      detail:
        "Fridge और AC का compressor लगातार नहीं चलता — on-off होता रहता है। इसलिए 'running watt × 24 घंटे' ज़्यादा अंदाज़ा देगा। Fridge के लिए star label के annual units ÷ 365 बेहतर है; AC के लिए usage और model देखकर (inverter AC अलग behave करता है)। यह अंदाज़ा है — exact टीम।",
    },
    {
      point: "Connected Load vs Running Load",
      detail:
        "Connected load = सभी appliances का कुल wattage (अगर सब एक साथ चलें)। असल में सब साथ नहीं चलते — geyser सुबह, AC रात, iron कभी-कभी। Peak running load (एक समय पर सबसे ज़्यादा) inverter sizing के लिए अहम है (Off-grid/Hybrid backup में), और daily energy (kWh) panel/battery sizing के लिए। Sanctioned load (bill पर लिखा) DISCOM का approve किया हुआ limit है — तीनों अलग चीज़ें।",
    },
    {
      point: "Surge Load याद रखो",
      detail:
        "Motor, fridge, AC जैसे appliances start होते वक्त कुछ पलों के लिए running से कई गुना power लेते हैं (लेसन 38)। Load list में इन्हें अलग से mark करो — Off-grid/Hybrid inverter sizing में ज़रूरी।",
    },
  ],

  visualAnalogy: {
    text: [
      "Load = appliance की 'भूख' (W); Energy = भूख × घंटे (Wh)।",
      "सब appliances का जोड़ = घर की रोज़ की ख़ुराक।",
      "Connected load = सब एक साथ खाएँ तो; Running load = असल में एक समय पर कितने खा रहे।",
    ],
    diagram: `
   LOAD LIST (example — छोटा घर)
   ┌───────────────┬─────┬──────┬────────┬──────────────┐
   │ Appliance     │ Qty │ Watt │ घंटे/दिन │ Wh/दिन        │
   ├───────────────┼─────┼──────┼────────┼──────────────┤
   │ LED bulb      │  6  │  10  │   6    │ 6×10×6 = 360 │
   │ Ceiling fan   │  4  │  60  │  10    │      2400    │
   │ TV            │  1  │ 100  │   5    │       500    │
   │ WiFi router   │  1  │  12  │  24    │       288    │
   │ Fridge*       │  1  │  —   │  —     │  ~1000 (label)│
   │ Mixer         │  1  │ 600  │  0.5   │       300    │
   ├───────────────┴─────┴──────┴────────┼──────────────┤
   │ कुल                                  │ ≈ 4848 Wh    │
   │                                      │ ≈ 4.8 kWh/दिन │
   │                                      │ ≈ 145 units/महीना│
   └──────────────────────────────────────┴──────────────┘
   * Fridge: compressor on-off — star label के annual units ÷ 365
   ⚡ Surge items: Fridge, Mixer (motor) — inverter sizing में ध्यान

   Connected load ≈ 60+240+100+12+150+600 ≈ 1.16 kW
   (लेकिन सब एक साथ बहुत कम चलते हैं)
    `,
  },

  solarExample: [
    "Off-grid farmhouse: ऊपर जैसी list से ≈ 4.8 kWh/दिन — battery और panel sizing इसी number से शुरू होगी (अगले लेसन में)।",
    "Hybrid customer को सिर्फ़ backup load चाहिए: लाइट, पंखे, WiFi, fridge — इन्हीं की list से battery size; AC को अलग से discuss (लेसन 39)।",
    "नया घर, कोई पुराना bill नहीं: load list से अंदाज़ा ~5 kWh/दिन → On-grid sizing का शुरुआती आधार; बाद में actual bills से verify।",
  ],

  realLifeExample: [
    "महीने का किराना बजट — हर चीज़ की मात्रा × कीमत, फिर जोड़। Load list भी बिजली का 'किराना बजट' है।",
    "Mobile का battery usage screen — कौन सा app कितनी battery खा रहा है। Load list वही दिखाती है घर के लिए।",
  ],

  salesExample: {
    context:
      "Customer Prakash Rawal (Udaipur) नया farmhouse बना रहे हैं, grid नहीं है, Off-grid चाहिए। पूछते हैं: 'हमारे पास 8 लाइट, 4 पंखे, एक fridge, TV और 1 HP motor होगी। कितना बड़ा system लगेगा?'",
    wrong: [
      { speaker: "कस्टमर", text: "8 लाइट, 4 पंखे, fridge, TV, 1 HP motor — कितना system?" },
      { speaker: "सेल्सपर्सन", text: "Sir, इतने के लिए 5 kW काफ़ी है, सब चलेगा।" },
    ],
    wrongDebrief:
      "घंटे पूछे ही नहीं — wattage के बिना 'घंटे' और घंटे के बिना 'energy' नहीं निकलती। Motor का surge भी नहीं पूछा। 'सब चलेगा' — Off-grid में सबसे ख़तरनाक promise (लेसन 38)।",
    right: [
      { speaker: "कस्टमर", text: "8 लाइट, 4 पंखे, fridge, TV, 1 HP motor — कितना system?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, बढ़िया list है। सही size के लिए मुझे हर चीज़ के रोज़ के घंटे चाहिए। लाइट रोज़ कितने घंटे जलेंगी? पंखे? TV? और motor रोज़ कितनी देर चलेगी — दिन में या रात में?",
      },
      { speaker: "कस्टमर", text: "लाइट 6 घंटे, पंखे 10 घंटे, TV 4 घंटे, motor सुबह 1 घंटा।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Calculator पर मोटा हिसाब: लाइट 8 × 10 W × 6 = 480 Wh, पंखे 4 × 60 × 10 = 2400, TV ~100 × 4 = 400, motor ~750 × 1 = 750, fridge मोटा ~1000 Wh — कुल लगभग 5 kWh रोज़। Motor start होते वक्त ज़्यादा power लेती है, तो inverter उस हिसाब से चाहिए। मैं यह list हमारी technical टीम को भेजता हूँ — वो panel, battery और inverter का सही size और quotation बनाएँगे। Motor दिन में चले तो battery पर बोझ कम रहेगा — यह भी ध्यान रखेंगे।",
      },
    ],
    rightDebrief:
      "Quantity के साथ घंटे पूछे, calculator पर साफ़ हिसाब दिखाया, surge flag किया, practical tip दी (motor दिन में), और final sizing टीम पर छोड़ी।",
  },

  mistakes: [
    {
      mistake: "Appliances की list ली लेकिन रोज़ के घंटे नहीं पूछे",
      fix: "हमेशा Qty × Watt × घंटे — तीनों।",
    },
    {
      mistake: "Fridge/AC को running watt × 24 घंटे गिनना",
      fix: "Compressor on-off होता है — star label units या टीम का अंदाज़ा।",
    },
    {
      mistake: "Connected load को daily energy समझना",
      fix: "Connected load = W (power); daily energy = Wh/kWh — अलग चीज़ें।",
    },
    {
      mistake: "Motor/fridge का surge भूल जाना",
      fix: "Load list में surge items अलग mark करो।",
    },
    {
      mistake: "Typical wattage को exact मान लेना",
      fix: "Label देखने को कहो; typical values सिर्फ़ अंदाज़ा।",
    },
  ],

  bestPractices: [
    "Load list का एक simple format (Appliance | Qty | Watt | घंटे | Wh) तैयार रखो — WhatsApp पर भी भेज सकते हो।",
    "Customer से appliances के label की photo माँगो — सबसे सही wattage।",
    "घंटों के लिए 'गर्मी और सर्दी अलग' पूछो — पंखे/AC का usage बदलता है।",
    "Surge items (motor, fridge, AC, mixer) अलग mark करो।",
    "Load calculation के बाद customer को दिखाओ कि सबसे ज़्यादा energy कहाँ जाती है — energy saving tips भी दे सकते हो (जैसे BLDC पंखे)।",
  ],

  takeaways: [
    "Load = appliance की power (W); daily energy = W × घंटे × संख्या (Wh)।",
    "1000 Wh = 1 kWh = 1 unit।",
    "Wattage: label → manual → typical values (अंदाज़ा)।",
    "Fridge/AC compressor on-off — 24 घंटे से गुणा मत करो।",
    "Connected load, running/peak load, daily energy, sanctioned load — चारों अलग।",
  ],

  memoryTricks: [
    {
      trick: "Q × W × H",
      meaning: "Quantity × Watt × Hours = रोज़ के Wh।",
    },
    {
      trick: "Load = भूख, Energy = खाना",
      meaning: "भूख (W) × समय = कुल खाना (Wh)।",
    },
    {
      trick: "Fridge 24 घंटे नहीं खाता",
      meaning: "Compressor on-off — label के units इस्तेमाल करो।",
    },
  ],

  glossary: [
    { term: "Load", meaning: "Appliance द्वारा ली जाने वाली power (W)।" },
    { term: "Nameplate / Rating Label", meaning: "Appliance पर लिखी technical जानकारी (W, V, A)।" },
    { term: "Connected Load", meaning: "सभी appliances का कुल wattage, अगर सब साथ चलें।" },
    { term: "Peak / Running Load", meaning: "एक समय पर असल में चल रहे appliances की कुल power।" },
    { term: "Daily Energy", meaning: "रोज़ ख़र्च होने वाली कुल energy (Wh/kWh)।" },
    { term: "Duty Cycle", meaning: "Appliance का कितना समय असल में ON रहता है (जैसे fridge compressor)।" },
    { term: "Sanctioned Load", meaning: "DISCOM द्वारा approve किया गया अधिकतम load, bill पर लिखा।" },
  ],

  flashcards: [
    { front: "Daily energy formula?", back: "Qty × Watt × घंटे/दिन = Wh/दिन।" },
    { front: "5 पंखे × 60 W × 8 घंटे = ?", back: "2400 Wh = 2.4 kWh।" },
    { front: "Fridge को W × 24 क्यों नहीं?", back: "Compressor on-off होता है — ज़्यादा अंदाज़ा आएगा।" },
    { front: "Connected vs running load?", back: "Connected = सब साथ चलें तो; running = असल में एक समय पर।" },
    { front: "Wattage सबसे सही कहाँ से?", back: "Appliance का label/nameplate।" },
  ],

  quiz: [
    {
      question: "10 LED bulbs × 9 W × 5 घंटे = रोज़ कितनी energy?",
      options: ["450 Wh", "45 Wh", "4500 Wh", "90 Wh"],
      answer: 0,
      explanation: "10 × 9 × 5 = 450 Wh = 0.45 kWh।",
    },
    {
      question: "Daily energy निकालने के लिए क्या-क्या चाहिए?",
      options: ["सिर्फ़ wattage", "Quantity, wattage, और रोज़ के घंटे", "सिर्फ़ bill", "सिर्फ़ appliance का brand"],
      answer: 1,
      explanation: "Qty × W × घंटे = Wh।",
    },
    {
      question: "Fridge की daily energy का बेहतर अंदाज़ा?",
      options: [
        "Running watt × 24 घंटे",
        "Star label के annual units ÷ 365 (या टीम का अंदाज़ा)",
        "हमेशा zero",
        "AC जितना",
      ],
      answer: 1,
      explanation: "Compressor on-off — label के units ज़्यादा realistic।",
    },
    {
      question: "Connected load और daily energy में क्या फ़र्क़ है?",
      options: [
        "कोई फ़र्क़ नहीं",
        "Connected load = power (W/kW); daily energy = Wh/kWh",
        "दोनों units में हैं",
        "Connected load हमेशा ज़्यादा units होता है",
      ],
      answer: 1,
      explanation: "Power vs energy — लेसन 50 का kW vs kWh।",
    },
    {
      question: "Off-grid load list में motor को ख़ास mark क्यों करें?",
      options: ["वो सस्ती है", "Starting surge — inverter sizing के लिए", "वो रात में चलती है", "Motor को solar नहीं चाहिए"],
      answer: 1,
      explanation: "Motor start होते वक्त कई गुना power लेती है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "6 LED × 10 W × 6 घंटे, 3 पंखे × 60 W × 12 घंटे, 1 TV × 80 W × 4 घंटे — कुल daily kWh?",
      hint: "360 + 2160 + 320 = ? Wh, फिर ÷ 1000।",
    },
    {
      type: "roleplay",
      question: "Customer सिर्फ़ appliances गिनाए — तुम कौन से follow-up सवाल पूछोगे?",
      hint: "घंटे, wattage (label photo), surge items, गर्मी/सर्दी।",
    },
    {
      type: "verbal",
      question: "Connected load, running load, daily energy, sanctioned load — एक-एक line में फ़र्क़।",
      hint: "W vs Wh, सब साथ vs असल, DISCOM limit।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर की पूरी load list बनाओ — हर appliance का label देखकर wattage, रोज़ के घंटे, Wh/दिन।",
    "**3 दिन बाद:** अपनी load list का monthly total (× 30) अपने बिजली bill से compare करो — कितना मेल खाता है? फ़र्क़ क्यों?",
    "**7 दिन बाद:** Prakash Rawal example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 38 (Off-grid) और 50 (arithmetic) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Kamla Bai, Chhattisgarh — गाँव में नया पक्का घर, अभी बिजली connection नहीं, बेटे ने solar की सलाह दी है।",
    setup:
      "Kamla जी कहती हैं: 'हमें बस बल्ब, पंखा, TV और एक छोटा fridge चलाना है। बेटा कहता है solar लगवाओ। कितना लगेगा? मुझे यह watt-shatt समझ नहीं आता।'",
    customerOpening:
      "हमें बस बल्ब, पंखा, TV और एक छोटा fridge चलाना है। कितना लगेगा? मुझे यह watt-shatt समझ नहीं आता।",
    yourTask: [
      "Technical भाषा से बचो — 'भूख × घंटे' जैसी आसान भाषा।",
      "धैर्य से हर चीज़ की संख्या और रोज़ के घंटे पूछो।",
      "Wattage के लिए typical values इस्तेमाल करो, और बेटे से labels की photo भेजने को कहो।",
      "Rough daily energy बताओ (range में), exact sizing टीम पर छोड़ो।",
      "बेटे को load list और जानकारी WhatsApp करने का offer दो।",
    ],
    evaluation: [
      "क्या jargon के बिना समझाया?",
      "क्या Qty × Watt × घंटे — तीनों जानकारी ली?",
      "क्या परिवार (बेटे) को decision में शामिल किया?",
    ],
  },

  summary: [
    "Load calculation Off-grid, Hybrid backup, battery sizing और बिना bill वाले नए घरों की नींव है।",
    "Daily energy = Quantity × Watt × घंटे/दिन (Wh); 1000 Wh = 1 kWh = 1 unit।",
    "Wattage label/nameplate से सबसे सही; typical values सिर्फ़ अंदाज़ा।",
    "Fridge/AC compressor on-off होता है — 24 घंटे से गुणा मत करो; surge items mark करो।",
    "Connected load, running load, daily energy और sanctioned load — चारों अलग concepts हैं।",
  ],

  nextPreview:
    "लेसन 52 — 'एनर्जी कंज़म्पशन': Load list से आगे — घर की energy consumption को समझना: मौसम के हिसाब से खपत (गर्मी में AC, सर्दी में geyser), दिन बनाम रात की खपत (solar self-consumption के लिए अहम), सबसे ज़्यादा बिजली खाने वाले appliances, और customer को energy saving के आसान सुझाव। आगे बढ़ने से पहले: लेसन 51 का quiz 80%+ से पास करो और Kamla Bai roleplay एक बार practice करो।",
};

export default lesson;
