import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 39,
  title: "Hybrid इन्वर्टर",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "Hybrid इन्वर्टर कैसे On-grid और Off-grid दोनों का काम करता है — समझाना।",
    "Hybrid की energy priority (सोलर → load → battery → grid) बताना।",
    "Power cut में Hybrid क्या चलाता है — 'essential/backup load' का concept समझना।",
    "Changeover time और 'पूरा घर backup पर नहीं चलता' जैसी सच्चाइयाँ honestly बताना।",
    "On-grid vs Off-grid vs Hybrid में से सही choice customer की ज़रूरत के हिसाब से recommend करना।",
  ],

  whyMatters: [
    "Hybrid वो सिस्टम है जिसकी customers सबसे ज़्यादा माँग करते हैं — 'bill भी कम हो, power cut में भी चले'।",
    "लेकिन यही सबसे ज़्यादा ग़लत बिकने वाला सिस्टम भी है — customer सोचता है पूरा घर, AC समेत, power cut में battery पर चलेगा।",
    "अगर आप Hybrid की असली क्षमता और सीमा दोनों साफ़ बताओ, तो customer खुश रहेगा; अगर सिर्फ़ सपना बेचा, तो पहले power cut में ही complaint।",
  ],

  simple: [
    "Hybrid को सोचो एक **smart घर की पानी व्यवस्था** की तरह जिसमें दोनों हैं — नगर-पालिका का कनेक्शन (grid) भी, और छत की टंकी (battery) भी, और साथ में बारिश का पानी जमा करने वाला सिस्टम (सोलर)।",
    "दिन में बारिश (धूप) का पानी पहले घर में इस्तेमाल होता है।",
    "बचा पानी टंकी (battery) में भरता है।",
    "टंकी भी भर गई? बचा पानी नगर-पालिका (grid) को दे दो — credit मिलेगा (अगर net metering है)।",
    "नगर-पालिका का पानी बंद (power cut)? टंकी से ज़रूरी नल (लाइट, पंखे, fridge) चलते रहेंगे।",
    "लेकिन टंकी छोटी है — पूरे घर के सारे नल (AC, गीज़र) उससे नहीं चल सकते।",
  ],

  professional: [
    {
      point: "Hybrid = On-grid + Off-grid",
      detail:
        "Hybrid इन्वर्टर एक ही box में grid-tie इन्वर्टर, battery charger, और backup इन्वर्टर का काम करता है। Grid मौजूद हो तो On-grid की तरह (export/net metering), grid जाए तो battery से backup देता है।",
    },
    {
      point: "Energy Priority (आमतौर पर settable)",
      detail:
        "Typical mode: 1) सोलर पहले घर का load चलाता है, 2) extra से battery charge, 3) battery full तो extra grid में export, 4) रात में पहले battery, फिर grid। कई इन्वर्टर में mode बदले जा सकते हैं (जैसे 'self-consumption' या 'backup priority' — battery हमेशा full रखो)। Exact modes model पर depend करते हैं।",
    },
    {
      point: "Essential / Backup Load",
      detail:
        "Power cut में Hybrid आमतौर पर पूरा घर नहीं, बल्कि एक अलग 'backup/essential load' circuit चलाता है — जैसे लाइट, पंखे, fridge, WiFi, TV। AC, गीज़र, इंडक्शन जैसे भारी load आमतौर पर इस circuit में नहीं रखे जाते, क्योंकि battery और इन्वर्टर की capacity limited है। यह wiring installation के समय तय होती है।",
    },
    {
      point: "Changeover Time",
      detail:
        "Grid जाने पर battery mode में switch होने में कुछ milliseconds का समय लगता है। ज़्यादातर appliances पर असर नहीं पड़ता, लेकिन कुछ sensitive equipment (जैसे desktop PC) के लिए model का changeover spec देखना चाहिए। Exact spec datasheet से confirm करो।",
    },
    {
      point: "फ़ायदे",
      detail:
        "Bill बचत (net metering के साथ) + power cut में backup, दोनों। Battery बाद में भी जोड़ी जा सकती है (कुछ models में) — future-ready। Grid unreliable वाले areas के लिए अच्छा balance।",
    },
    {
      point: "नुकसान / Limitations",
      detail:
        "On-grid से काफ़ी महँगा (battery + महँगा इन्वर्टर), battery replacement का future cost, पूरा घर backup पर नहीं चलता, ज़्यादा complex installation। Subsidy eligibility और battery rules के लिए टीम से confirm करो।",
    },
  ],

  visualAnalogy: {
    text: [
      "Hybrid = नगर-पालिका कनेक्शन (grid) + छत की टंकी (battery) + बारिश का पानी (सोलर) — सब एक smart व्यवस्था में।",
      "Priority: पहले घर → फिर टंकी → फिर बचा grid को।",
      "Power cut में टंकी से सिर्फ़ ज़रूरी नल।",
    ],
    diagram: `
                    ☀ धूप
                      │
               ┌──────▼──────┐
               │   PANELS    │
               └──────┬──────┘
                      │
               ┌──────▼──────┐        ┌───────────┐
               │   HYBRID    │◄──────►│  BATTERY  │
               │  INVERTER   │        └───────────┘
               └──┬───────┬──┘
                  │       │
   ┌──────────────▼┐     ┌▼──────────────────┐
   │ BACKUP LOAD   │     │ NORMAL LOAD       │
   │ लाइट, पंखे,   │     │ AC, गीज़र, इंडक्शन │
   │ fridge, WiFi  │     │ (power cut में ✗)  │
   └───────────────┘     └─────────┬─────────┘
                                   │
                             NET METER ⇄ GRID

   Priority (दिन):  सोलर → घर → battery → grid
   Power cut:       battery → सिर्फ़ BACKUP LOAD
    `,
  },

  solarExample: [
    "दोपहर: 5kW Hybrid सिस्टम 4kW बना रहा है, घर 1.5kW लेता है, 2kW से battery charge, बाकी 0.5kW grid में export।",
    "शाम 7 बजे power cut: backup circuit पर लाइट, 3 पंखे, fridge, WiFi battery से चलते रहते हैं। AC बंद है क्योंकि वो backup circuit पर नहीं।",
    "रात 11 बजे grid वापस: इन्वर्टर फिर grid mode में; battery बची है तो पहले उसी से load, फिर grid।",
  ],

  realLifeExample: [
    "जैसे hybrid car — petrol (grid) भी, battery (battery) भी। शहर के traffic में battery, highway पर petrol — गाड़ी खुद तय करती है।",
    "जैसे घर का पुराना inverter-battery और बिजली कनेक्शन — लेकिन अब battery सोलर से मुफ़्त charge होती है, और extra बिजली grid को भी जा सकती है।",
  ],

  salesExample: {
    context:
      "Customer Neha Kapoor (Delhi NCR) ने Hybrid के बारे में पूछा है। घर में 2 AC हैं, और गर्मियों में शाम को अक्सर 1-2 घंटे power cut होता है।",
    wrong: [
      { speaker: "कस्टमर", text: "Hybrid लगवाने से power cut में पूरा घर चलेगा ना? AC भी?" },
      { speaker: "सेल्सपर्सन", text: "हाँ madam, Hybrid में battery होती है, तो सब चलेगा, AC भी।" },
      { speaker: "कस्टमर", text: "वाह, फिर तो बढ़िया है।" },
    ],
    wrongDebrief:
      "2 AC को battery पर चलाने के लिए बहुत बड़ी battery और इन्वर्टर चाहिए — जो standard Hybrid quotation में होती ही नहीं। Installation के बाद पहली शाम ही AC बंद मिलेगा और customer को लगेगा उसे धोखा दिया गया।",
    right: [
      { speaker: "कस्टमर", text: "Hybrid लगवाने से power cut में पूरा घर चलेगा ना? AC भी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, Hybrid में power cut के वक्त battery से backup मिलता है — लेकिन आमतौर पर पूरा घर नहीं, बल्कि ज़रूरी चीज़ें: लाइट, पंखे, fridge, WiFi, TV। AC बहुत ज़्यादा बिजली लेता है, उसे battery पर चलाने के लिए बहुत बड़ी और महँगी battery लगेगी।",
      },
      { speaker: "कस्टमर", text: "अच्छा... एक AC भी नहीं चल सकता?" },
      {
        speaker: "सेल्सपर्सन",
        text: "चल सकता है madam, लेकिन उसके लिए battery और इन्वर्टर का size बढ़ाना होगा और cost काफ़ी बढ़ेगी। मैं टीम से दोनों options बनवा देता हूँ — एक सिर्फ़ ज़रूरी load के साथ, और एक जिसमें 1 AC भी 1-2 घंटे चले — ताकि आप cost देखकर ख़ुद तय कर सकें।",
      },
    ],
    rightDebrief:
      "Backup load की सच्चाई पहले ही बताई, AC की माँग को ठुकराया नहीं बल्कि उसकी cost implication honestly समझाई, और दो options देकर decision customer को दिया।",
  },

  mistakes: [
    {
      mistake: "'Hybrid में पूरा घर चलेगा' कहना",
      fix: "हमेशा बताओ कि power cut में सिर्फ़ backup/essential load चलता है — और कौन से appliances उसमें होंगे।",
    },
    {
      mistake: "AC, गीज़र जैसे भारी load को बिना size बढ़ाए backup में शामिल बता देना",
      fix: "भारी load backup में चाहिए तो battery/इन्वर्टर size और cost दोनों बढ़ेंगे — यह साफ़ बोलो।",
    },
    {
      mistake: "हर customer को Hybrid push करना क्योंकि ticket size बड़ा है",
      fix: "Power cut कम है और backup ज़रूरी नहीं — तो On-grid ज़्यादा सही value है। Honest recommendation दो।",
    },
    {
      mistake: "Battery का future replacement cost छुपाना",
      fix: "Battery lifespan और replacement की बात शुरू में ही बताओ।",
    },
  ],

  bestPractices: [
    "Hybrid pitch में पूछो: 'Power cut में कौन-कौन सी चीज़ें ज़रूर चलनी चाहिए, और कितने घंटे?'",
    "Backup load list customer के साथ मिलकर बनाओ — यही battery sizing का आधार है।",
    "भारी load के लिए दो quotations (basic backup vs extended backup) बनवाओ — customer को choice दो।",
    "On-grid vs Hybrid cost difference साफ़ दिखाओ, ताकि customer समझे वो backup के लिए कितना extra दे रहा है।",
    "Battery type (Lithium vs Lead-acid), warranty, और subsidy rules टीम से confirm करो।",
  ],

  takeaways: [
    "Hybrid = On-grid (bill बचत) + Off-grid (backup), एक ही इन्वर्टर में।",
    "Typical priority: सोलर → घर → battery → grid।",
    "Power cut में आमतौर पर सिर्फ़ backup/essential load चलता है, पूरा घर नहीं।",
    "भारी load (AC, गीज़र) backup में चाहिए तो battery/इन्वर्टर बड़ा और महँगा।",
    "Ideal: power cut वाला area + bill बचत भी चाहिए + बजट On-grid से ज़्यादा।",
  ],

  memoryTricks: [
    {
      trick: "Hybrid = Hybrid Car",
      meaning: "Grid (petrol) भी, battery भी — सिस्टम खुद तय करता है कब क्या।",
    },
    {
      trick: "घर → टंकी → नगर-पालिका",
      meaning: "सोलर पहले load, फिर battery, फिर grid export।",
    },
    {
      trick: "Backup = ज़रूरी, पूरा घर नहीं",
      meaning: "लाइट-पंखे-fridge हाँ; AC-गीज़र तभी जब size बढ़ाओ।",
    },
  ],

  glossary: [
    { term: "Hybrid Inverter", meaning: "Grid-tie + battery backup दोनों का काम करने वाला इन्वर्टर।" },
    { term: "Backup / Essential Load", meaning: "Power cut में battery से चलने वाले चुने हुए ज़रूरी appliances का circuit।" },
    { term: "Energy Priority", meaning: "सोलर बिजली किस क्रम में इस्तेमाल हो — load, battery, grid।" },
    { term: "Changeover Time", meaning: "Grid से battery mode में switch होने में लगने वाला समय।" },
    { term: "Self-consumption Mode", meaning: "सोलर बिजली ज़्यादा से ज़्यादा घर में ही इस्तेमाल करने वाली setting।" },
    { term: "Backup Priority Mode", meaning: "Battery को हमेशा भरा रखने वाली setting, ताकि power cut के लिए तैयार रहे।" },
  ],

  flashcards: [
    { front: "Hybrid इन्वर्टर किसका combination है?", back: "On-grid (export/bill बचत) + Off-grid (battery backup)।" },
    { front: "Hybrid की typical energy priority?", back: "सोलर → घर का load → battery → grid।" },
    { front: "Power cut में Hybrid क्या चलाता है?", back: "आमतौर पर सिर्फ़ backup/essential load — लाइट, पंखे, fridge, WiFi।" },
    { front: "AC को backup पर चलाना हो तो?", back: "Battery और इन्वर्टर का size बढ़ाना पड़ेगा — cost काफ़ी ज़्यादा।" },
    { front: "Hybrid किसके लिए ideal?", back: "Power cut वाला area, जिसे bill बचत + backup दोनों चाहिए।" },
  ],

  quiz: [
    {
      question: "Hybrid इन्वर्टर किन दो systems का combination है?",
      options: ["On-grid + Off-grid", "Panel + Meter", "AC + DC", "PWM + MPPT"],
      answer: 0,
      explanation: "Hybrid grid-tie (On-grid) और battery backup (Off-grid) दोनों का काम करता है।",
    },
    {
      question: "दोपहर में सोलर बिजली ज़्यादा बन रही है, battery full है। Hybrid आमतौर पर extra बिजली का क्या करेगा?",
      options: ["बेकार जाने देगा", "Grid में export करेगा", "पैनल बंद कर देगा", "Battery overcharge करेगा"],
      answer: 1,
      explanation: "Grid मौजूद है तो battery full होने के बाद extra बिजली export होती है (net metering से credit)।",
    },
    {
      question: "Power cut में standard Hybrid सिस्टम आमतौर पर क्या चलाता है?",
      options: [
        "पूरा घर, AC समेत",
        "कुछ नहीं",
        "Backup/essential load — लाइट, पंखे, fridge",
        "सिर्फ़ AC",
      ],
      answer: 2,
      explanation: "Battery और इन्वर्टर capacity limited होती है, इसलिए सिर्फ़ चुना हुआ essential load चलता है।",
    },
    {
      question: "Customer कहे 'Hybrid में 2 AC भी power cut में चलने चाहिए' — सही जवाब?",
      options: [
        "'हाँ, चल जाएँगे'",
        "'नहीं, कभी नहीं चल सकते'",
        "'चल सकते हैं, लेकिन battery/इन्वर्टर बड़ा और महँगा होगा — टीम दोनों options बनाएगी'",
        "बात टाल देना",
      ],
      answer: 2,
      explanation: "Honest cost implication + options = customer informed decision ले सकता है।",
    },
    {
      question: "किस customer को Hybrid की जगह On-grid ज़्यादा सही value होगा?",
      options: [
        "जिसके area में रोज़ लंबे power cut हैं",
        "जिसके area में power cut बहुत कम हैं और सिर्फ़ bill कम करना है",
        "जिसके पास grid ही नहीं है",
        "जिसे रात में backup चाहिए",
      ],
      answer: 1,
      explanation: "Backup की ज़रूरत नहीं तो Hybrid का extra cost justify नहीं होता — On-grid बेहतर value।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "On-grid, Off-grid, Hybrid — तीनों का फ़र्क़ एक-एक line में बताओ।",
      hint: "Grid है/नहीं, battery है/नहीं।",
    },
    {
      type: "roleplay",
      question: "Customer को backup load का concept 30 seconds में कैसे समझाओगे?",
      hint: "टंकी छोटी है — ज़रूरी नल ही चलेंगे।",
    },
    {
      type: "verbal",
      question: "Hybrid sale से पहले customer से कौन से 3 सवाल पूछोगे?",
      hint: "Power cut frequency, ज़रूरी appliances, कितने घंटे backup।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** On-grid vs Off-grid vs Hybrid की एक तुलना table बनाओ — cost, backup, bill बचत, battery, ideal customer। (यह Phase 3 milestone की 'प्रोडक्ट चीट-शीट' की शुरुआत है।)",
    "**3 दिन बाद:** लेसन 35, 37, 38, 39 के flashcards साथ revise करो।",
    "**7 दिन बाद:** Neha Kapoor example का right version किसी colleague के साथ roleplay करो — colleague customer बनकर AC पर ज़ोर दे।",
  ],

  roleplay: {
    persona: "Arjun Malhotra, Chandigarh — IT professional, work-from-home करते हैं, power cut में laptop, WiFi और मॉनिटर बंद होने से meetings छूट जाती हैं।",
    setup:
      "Arjun कहते हैं: 'मुझे bill की इतनी चिंता नहीं, बस power cut में मेरा work setup नहीं रुकना चाहिए। Hybrid ठीक रहेगा? या कुछ और?'",
    customerOpening:
      "मुझे bill की इतनी चिंता नहीं, बस power cut में मेरा work setup नहीं रुकना चाहिए। Hybrid ठीक रहेगा? या कुछ और?",
    yourTask: [
      "उनकी असली priority (uninterrupted work setup) को पहचानो।",
      "Hybrid का backup load concept समझाओ — laptop, WiFi, monitor, कुछ लाइट-पंखे backup में।",
      "Changeover time का ज़िक्र करो — desktop/sensitive equipment के लिए spec टीम से check करवाना।",
      "Honest रहो: अगर ज़रूरत बहुत छोटी है, तो एक छोटा UPS भी option हो सकता है — लेकिन सोलर + Hybrid bill बचत भी देगा।",
      "Exact sizing टीम पर छोड़ो।",
    ],
    evaluation: [
      "क्या customer की priority (backup > bill) को समझकर बात की?",
      "क्या changeover time जैसी technical detail honestly उठाई?",
      "क्या सस्ते alternatives को छुपाए बिना Hybrid की value समझाई?",
    ],
  },

  summary: [
    "Hybrid इन्वर्टर On-grid और Off-grid दोनों का काम करता है — bill बचत भी, backup भी।",
    "Typical priority: सोलर → घर → battery → grid।",
    "Power cut में आमतौर पर सिर्फ़ backup/essential load चलता है — पूरा घर नहीं।",
    "भारी load backup में चाहिए तो battery और इन्वर्टर बड़े और महँगे होंगे — यह साफ़ बताओ।",
    "On-grid, Off-grid, Hybrid का चुनाव हमेशा customer की ज़रूरत (power cut, backup, बजट) से तय करो।",
  ],

  nextPreview:
    "लेसन 40 — 'Lithium बैटरी (LiFePO4)': अब battery को गहराई से — LiFePO4 क्या है, यह दूसरे Lithium types से safer क्यों मानी जाती है, BMS (Battery Management System) का role, cycle life और warranty को कैसे पढ़ें, और customer को Lithium की value honestly कैसे समझाएँ। आगे बढ़ने से पहले: लेसन 39 का quiz 80%+ से पास करो और Arjun Malhotra roleplay एक बार practice करो।",
};

export default lesson;
