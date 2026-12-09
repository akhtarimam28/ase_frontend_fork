import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 38,
  title: "Off-grid इन्वर्टर",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "Off-grid सिस्टम कैसे काम करता है — panel → charge controller → battery → इन्वर्टर — step-by-step समझाना।",
    "Charge controller का role और PWM vs MPPT का फ़र्क़ बताना।",
    "Load planning क्यों Off-grid की जान है — समझना।",
    "Off-grid के फ़ायदे-नुकसान balanced तरीके से explain करना।",
    "कौन सा customer Off-grid के लिए सही fit है — पहचानना।",
  ],

  whyMatters: [
    "On-grid सिस्टम grid के बिना काम नहीं करता — लेकिन भारत में आज भी बहुत से farmhouses, गाँव, दूर-दराज़ की दुकानें, और खेतों के ट्यूबवेल हैं जहाँ grid या तो नहीं है या भरोसे लायक नहीं।",
    "ऐसे customers के लिए Off-grid ही समाधान है — और यहाँ ग़लत sizing का मतलब है customer रात में अंधेरे में बैठा है।",
    "Off-grid बेचना On-grid से ज़्यादा ज़िम्मेदारी का काम है: बिल बचत नहीं, customer की पूरी बिजली की ज़रूरत आपके सिस्टम पर टिकी है।",
  ],

  simple: [
    "Off-grid को सोचो एक **गाँव के कुएँ और घर की टंकी** की तरह, जहाँ नगर-पालिका का पानी (grid) आता ही नहीं।",
    "धूप = कुएँ से पानी खींचना। Panels दिन में बिजली बनाते हैं।",
    "Battery = घर की टंकी। दिन में भरी, रात में इस्तेमाल।",
    "Charge controller = टंकी का float valve — टंकी ओवरफ़्लो न हो, और ज़रूरत से ज़्यादा ख़ाली भी न हो।",
    "इन्वर्टर = नल, जो टंकी के पानी को घर तक पहुँचाता है (DC → AC)।",
    "सबसे ज़रूरी बात: टंकी जितनी है, उतना ही पानी मिलेगा। ज़्यादा खर्च किया तो रात में टंकी ख़ाली — इसलिए load planning ज़रूरी है।",
  ],

  professional: [
    {
      point: "System Flow",
      detail:
        "Panels (DC) → Charge Controller → Battery bank → Off-grid इन्वर्टर (DC → AC) → घर का load। Grid से कोई connection नहीं। पूरी energy battery से होकर गुज़रती है, इसलिए battery सिस्टम का दिल है।",
    },
    {
      point: "Charge Controller — PWM vs MPPT",
      detail:
        "Charge controller battery को overcharge और over-discharge से बचाता है। PWM: सस्ता, simple, लेकिन panel की पूरी power नहीं निकाल पाता — छोटे systems के लिए। MPPT: महँगा, लेकिन panel से ज़्यादा energy निकालता है (ख़ासकर ठंड और बादल में) — बड़े systems के लिए बेहतर। कई आधुनिक Off-grid इन्वर्टर में charge controller पहले से built-in होता है।",
    },
    {
      point: "Load Planning — Off-grid की जान",
      detail:
        "हर appliance का wattage × रोज़ के घंटे = रोज़ की energy ज़रूरत (Wh)। Battery और panel इसी हिसाब से size होते हैं, साथ में बादल वाले दिनों के लिए 'autonomy' (कितने दिन बिना धूप के चले)। Customer के load का अंदाज़ा ग़लत = सिस्टम fail। इसकी पूरी calculation Phase 4 में सीखेंगे।",
    },
    {
      point: "Surge / Peak Load",
      detail:
        "मोटर वाले appliances (पंप, फ्रिज, AC, मिक्सर) start होते वक्त normal से 3-6 गुना ज़्यादा power खींचते हैं। Off-grid इन्वर्टर की surge capacity इस झटके को संभालने लायक होनी चाहिए, वरना इन्वर्टर trip होगा।",
    },
    {
      point: "फ़ायदे",
      detail:
        "Grid पर कोई निर्भरता नहीं, जहाँ grid नहीं वहाँ बिजली, power cut का कोई मतलब नहीं, कोई DISCOM approval या net meter नहीं चाहिए।",
    },
    {
      point: "नुकसान / Limitations",
      detail:
        "Battery की वजह से cost ज़्यादा, battery हर कुछ साल में बदलनी पड़ती है (type पर depend), extra बिजली का कोई export/credit नहीं — बेकार जाती है, लगातार बादल वाले दिनों में backup ख़त्म हो सकता है, आमतौर पर on-grid subsidy schemes के लिए eligible नहीं (exact rules टीम से confirm करो)।",
    },
  ],

  visualAnalogy: {
    text: [
      "Off-grid = कुआँ (panel) + float valve (charge controller) + टंकी (battery) + नल (इन्वर्टर)।",
      "नगर-पालिका का कनेक्शन (grid) नहीं — जो बना, जो बचाया, वही इस्तेमाल।",
      "टंकी ख़ाली = अंधेरा। Load planning = पानी का बजट।",
    ],
    diagram: `
          ☀ धूप
            │
     ┌──────▼──────┐
     │   PANELS    │ (DC)
     └──────┬──────┘
            │
     ┌──────▼──────┐
     │   CHARGE    │  ← overcharge / deep-discharge से बचाव
     │ CONTROLLER  │    (PWM या MPPT)
     └──────┬──────┘
            │
     ┌──────▼──────┐
     │  BATTERY    │  ← पूरे सिस्टम का दिल
     │   BANK      │
     └──────┬──────┘
            │ DC
     ┌──────▼──────┐
     │  OFF-GRID   │  (DC → AC, surge संभालना)
     │  INVERTER   │
     └──────┬──────┘
            │ AC
       घर का Load

     ✗ कोई GRID नहीं   ✗ कोई NET METER नहीं
    `,
  },

  solarExample: [
    "एक farmhouse जहाँ grid नहीं: 4 LED, 2 पंखे, 1 छोटा TV, 1 mobile charger — रोज़ की ज़रूरत छोटी है, छोटा Off-grid सिस्टम काफ़ी।",
    "उसी farmhouse वाला अगर कहे 'और 1.5 टन AC भी चलाना है रात भर' — battery bank बहुत बड़ा और महँगा हो जाएगा; यहाँ honestly बताना ज़रूरी है कि यह economically सही नहीं हो सकता।",
    "तीन दिन लगातार बादल: battery धीरे-धीरे ख़ाली होगी; autonomy planning नहीं की तो तीसरी रात अंधेरा।",
  ],

  realLifeExample: [
    "जैसे जंगल में camping के लिए पानी की bottle — जितना लेकर गए, उतना ही है। पहले दिन सब पी लिया तो दूसरे दिन प्यासे।",
    "जैसे prepaid mobile plan बिना auto-recharge के — balance ख़त्म, call बंद। Grid वाला 'postpaid' backup यहाँ नहीं है।",
  ],

  salesExample: {
    context:
      "Customer Balwinder Singh (Punjab) का खेत पर एक farmhouse है जहाँ grid नहीं पहुँचा। वो पूछते हैं: 'वहाँ सोलर से सब कुछ चल जाएगा ना — पंखे, लाइट, फ्रिज, और मोटर भी?'",
    wrong: [
      { speaker: "कस्टमर", text: "वहाँ सोलर से सब कुछ चल जाएगा ना — पंखे, लाइट, फ्रिज, और मोटर भी?" },
      { speaker: "सेल्सपर्सन", text: "हाँ जी, सब चलेगा। 3kW लगा देते हैं, बढ़िया रहेगा।" },
      { speaker: "कस्टमर", text: "रात में भी?" },
      { speaker: "सेल्सपर्सन", text: "हाँ जी, battery लगी होगी ना, सब चलेगा।" },
    ],
    wrongDebrief:
      "Load पूछे बिना size बता दिया, मोटर के surge का ज़िक्र नहीं, और 'सब चलेगा' का blanket promise। Off-grid में यह सबसे ख़तरनाक गलती है — मोटर start होते ही इन्वर्टर trip होगा या battery रात से पहले ख़त्म।",
    right: [
      { speaker: "कस्टमर", text: "वहाँ सोलर से सब कुछ चल जाएगा ना — पंखे, लाइट, फ्रिज, और मोटर भी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sardar ji, Off-grid सिस्टम से ये सब चल सकता है, लेकिन size आपके load पर depend करेगा — क्योंकि वहाँ grid का backup नहीं होगा, तो सब कुछ battery पर टिका है। क्या आप बता सकते हैं कितने पंखे-लाइट हैं, और मोटर कितने HP की है, रोज़ कितने घंटे चलती है?",
      },
      { speaker: "कस्टमर", text: "6 लाइट, 3 पंखे, एक फ्रिज, और 1 HP की मोटर — सुबह 1 घंटा।" },
      {
        speaker: "सेल्सपर्सन",
        text: "बढ़िया। मोटर और फ्रिज start होते वक्त ज़्यादा power खींचते हैं, तो इन्वर्टर उस हिसाब से चुनना होगा। रात के load के लिए battery भी उतनी चाहिए। मैं ये details हमारी technical टीम को देता हूँ — वो सही size और quotation बनाएँगे, ताकि सिस्टम रात में बीच में बंद न हो।",
      },
    ],
    rightDebrief:
      "पहले load पूछा, मोटर का surge flag किया, battery की अहमियत समझाई, और exact sizing technical टीम पर छोड़ी — Off-grid में यही professional तरीका है।",
  },

  mistakes: [
    {
      mistake: "Load पूछे बिना Off-grid का size बता देना",
      fix: "हर appliance, उसका wattage और रोज़ के घंटे लिखो — फिर टीम से sizing करवाओ।",
    },
    {
      mistake: "मोटर/फ्रिज/AC के starting surge को ignore करना",
      fix: "मोटर वाले हर appliance को अलग से flag करो — इन्वर्टर की surge capacity उसी हिसाब से चाहिए।",
    },
    {
      mistake: "Grid वाली जगह पर भी बिना सोचे Off-grid बेच देना",
      fix: "Grid है और भरोसेमंद है तो On-grid या Hybrid ज़्यादा सही हो सकता है — honestly options रखो।",
    },
    {
      mistake: "बादल वाले दिनों में भी पूरा backup मिलेगा — यह promise करना",
      fix: "बताओ कि लगातार बादल में backup कम होगा; autonomy का planning टीम करेगी।",
    },
  ],

  bestPractices: [
    "Off-grid conversation हमेशा load list से शुरू करो — appliance, wattage, घंटे।",
    "मोटर, फ्रिज, AC जैसे surge वाले appliances पहले पूछो।",
    "Battery replacement cost और lifespan की बात शुरू में ही बता दो — बाद का surprise नहीं।",
    "Customer को 'energy budget' की आदत समझाओ — रात में भारी appliances कम।",
    "Subsidy eligibility, exact sizing और cost हमेशा टीम से confirm करो।",
  ],

  takeaways: [
    "Off-grid = Panel → Charge Controller → Battery → इन्वर्टर, grid से कोई connection नहीं।",
    "Charge controller battery की रक्षा करता है; MPPT, PWM से ज़्यादा energy निकालता है।",
    "Load planning ग़लत = सिस्टम fail — यह Off-grid की सबसे ज़रूरी चीज़ है।",
    "मोटर वाले appliances का surge संभालने लायक इन्वर्टर चाहिए।",
    "Ideal: जहाँ grid नहीं या बहुत अविश्वसनीय; लेकिन cost ज़्यादा और extra बिजली का कोई credit नहीं।",
  ],

  memoryTricks: [
    {
      trick: "कुआँ → Valve → टंकी → नल",
      meaning: "Panel → Charge Controller → Battery → इन्वर्टर।",
    },
    {
      trick: "Load नहीं पूछा, तो Off-grid मत बेचो",
      meaning: "Load list के बिना sizing = अंधेरे की guarantee।",
    },
    {
      trick: "मोटर = झटका",
      meaning: "Start होते वक्त 3-6 गुना power — surge capacity check करो।",
    },
  ],

  glossary: [
    { term: "Off-grid System", meaning: "Grid से पूरी तरह अलग सोलर सिस्टम, battery पर आधारित।" },
    { term: "Charge Controller", meaning: "Panel से battery charging को control करने वाला device — overcharge/deep-discharge से बचाव।" },
    { term: "PWM Controller", meaning: "सस्ता, simple charge controller — कम efficient।" },
    { term: "MPPT Controller", meaning: "Panel से maximum energy निकालने वाला, ज़्यादा efficient charge controller।" },
    { term: "Surge / Peak Load", meaning: "मोटर वाले appliance के start होते वक्त का अचानक ज़्यादा power demand।" },
    { term: "Autonomy", meaning: "Battery बिना धूप के कितने दिन सिस्टम चला सके।" },
    { term: "Load List", meaning: "हर appliance का wattage और रोज़ के इस्तेमाल के घंटे की सूची।" },
  ],

  flashcards: [
    { front: "Off-grid सिस्टम का flow?", back: "Panel → Charge Controller → Battery → इन्वर्टर → Load।" },
    { front: "Charge controller का काम?", back: "Battery को overcharge और over-discharge से बचाना।" },
    { front: "PWM vs MPPT?", back: "PWM सस्ता, कम efficient। MPPT महँगा, panel से ज़्यादा energy निकालता है।" },
    { front: "Off-grid में सबसे ज़रूरी चीज़?", back: "सही load planning — हर appliance का wattage × घंटे।" },
    { front: "Surge क्यों ज़रूरी है?", back: "मोटर/फ्रिज start होते वक्त 3-6 गुना power लेते हैं — इन्वर्टर को संभालना होगा।" },
  ],

  quiz: [
    {
      question: "Off-grid सिस्टम में battery और panel के बीच कौन सा device लगता है?",
      options: ["Net meter", "Charge controller", "Bidirectional meter", "Transformer"],
      answer: 1,
      explanation: "Charge controller panel से battery की charging को नियंत्रित करता है।",
    },
    {
      question: "MPPT charge controller, PWM से बेहतर क्यों है?",
      options: [
        "वो सस्ता है",
        "Panel से ज़्यादा energy निकालता है",
        "उसे battery नहीं चाहिए",
        "वो grid से जुड़ता है",
      ],
      answer: 1,
      explanation: "MPPT panel का maximum power point track करके ज़्यादा energy निकालता है।",
    },
    {
      question: "Off-grid customer से पहला सवाल क्या होना चाहिए?",
      options: [
        "'आपका बजट कितना है?'",
        "'कौन से appliances, कितने watt, कितने घंटे चलाते हैं?'",
        "'Panel का रंग कौन सा चाहिए?'",
        "'कब install करें?'",
      ],
      answer: 1,
      explanation: "Off-grid sizing पूरी तरह load पर depend करती है — load list सबसे पहले।",
    },
    {
      question: "1 HP मोटर वाले customer के Off-grid इन्वर्टर में क्या ख़ास check करना होगा?",
      options: ["Panel का brand", "Surge capacity", "Net metering", "Wi-Fi"],
      answer: 1,
      explanation: "मोटर start होते वक्त कई गुना power खींचती है — इन्वर्टर की surge capacity पर्याप्त होनी चाहिए।",
    },
    {
      question: "Off-grid सिस्टम में दिन की extra बिजली का क्या होता है?",
      options: [
        "Grid में export होकर credit मिलता है",
        "Battery भर जाने के बाद वो इस्तेमाल न हो तो बेकार जाती है",
        "अगले महीने के bill में adjust होती है",
        "DISCOM ख़रीद लेता है",
      ],
      answer: 1,
      explanation: "Off-grid में grid connection नहीं, इसलिए export/credit नहीं — battery full होने के बाद extra बिजली बेकार।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Off-grid को कुआँ-टंकी analogy से 30 seconds में समझाओ।",
      hint: "कुआँ = panel, valve = charge controller, टंकी = battery, नल = इन्वर्टर।",
    },
    {
      type: "roleplay",
      question: "Customer कहता है 'बस 3kW लगा दो, सब चल जाएगा' — उसे load list की ज़रूरत कैसे समझाओगे?",
      hint: "Grid का backup नहीं, सब battery पर टिका है।",
    },
    {
      type: "verbal",
      question: "किस customer को Off-grid की जगह On-grid या Hybrid recommend करोगे?",
      hint: "जहाँ grid मौजूद और भरोसेमंद हो।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर की load list बनाओ — हर appliance, उसका watt (label पर लिखा होता है), और रोज़ के घंटे।",
    "**3 दिन बाद:** लेसन 35 (बैटरी), 37 (On-grid) और 38 के flashcards साथ revise करो — On-grid vs Off-grid का फ़र्क़ एक table में लिखो।",
    "**7 दिन बाद:** Balwinder Singh example का right version किसी colleague के साथ roleplay करो।",
  ],

  roleplay: {
    persona: "Lakshmi Reddy, Telangana — गाँव में एक छोटी किराना दुकान, grid है लेकिन रोज़ 6-8 घंटे गायब रहता है।",
    setup:
      "Lakshmi जी कहती हैं: 'हमारे गाँव में बिजली का कोई भरोसा नहीं। मुझे बिल्कुल अलग सिस्टम चाहिए, grid से कोई मतलब नहीं। दुकान में 4 लाइट, 2 पंखे, 1 छोटा fridge (कोल्ड ड्रिंक्स के लिए) है।'",
    customerOpening:
      "हमारे गाँव में बिजली का कोई भरोसा नहीं। मुझे बिल्कुल अलग सिस्टम चाहिए, grid से कोई मतलब नहीं।",
    yourTask: [
      "उनकी frustration को acknowledge करो।",
      "Load list confirm करो और fridge के surge का ज़िक्र करो।",
      "Off-grid और Hybrid दोनों honestly सामने रखो — grid कभी-कभी आता है, तो Hybrid battery को charge करने में मदद कर सकता है।",
      "Battery replacement और cost की बात पहले ही बताओ।",
      "Exact sizing टीम पर छोड़ो, decision उनका।",
    ],
    evaluation: [
      "क्या load list और surge को properly पूछा?",
      "क्या सिर्फ़ customer की माँग (Off-grid) मानने की बजाय Hybrid का honest option भी रखा?",
      "क्या battery replacement/cost के बारे में transparent रहा?",
    ],
  },

  summary: [
    "Off-grid सिस्टम grid से पूरी तरह अलग है — Panel → Charge Controller → Battery → इन्वर्टर।",
    "Charge controller battery की रक्षा करता है; MPPT ज़्यादा efficient है।",
    "Load planning और surge capacity Off-grid की success की चाबी है।",
    "Grid न होने वाली जगहों के लिए best, लेकिन battery की वजह से महँगा और extra बिजली का credit नहीं।",
    "Off-grid में 'सब चलेगा' का blanket promise कभी मत करो — load पूछो, टीम से size करवाओ।",
  ],

  nextPreview:
    "लेसन 39 — 'Hybrid इन्वर्टर': On-grid और Off-grid दोनों का combination — grid भी, battery भी। Hybrid कैसे priority तय करता है (सोलर → battery → grid), power cut में क्या चलता है, backup load (essential loads) का concept, और किस customer के लिए Hybrid सही value है। आगे बढ़ने से पहले: लेसन 38 का quiz 80%+ से पास करो और Lakshmi Reddy roleplay एक बार practice करो।",
};

export default lesson;
