import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 43,
  title: "अर्थिंग",
  phase: "3",
  duration: "45 मिनट",

  objectives: [
    "Earthing क्या है और यह क्यों ज़रूरी है — सरल भाषा में समझाना।",
    "Solar system में किन चीज़ों की earthing होती है (structure/panel frame, DC side, AC side/इन्वर्टर) — बताना।",
    "Earth pit क्या होता है और उसकी देखभाल क्यों ज़रूरी है — जानना।",
    "Lightning arrester (LA) का पहला परिचय — यह earthing से कैसे जुड़ा है।",
    "Customer को 'earthing पर पैसा क्यों' — डर बेचे बिना, honestly समझाना।",
  ],

  whyMatters: [
    "Earthing दिखती नहीं — इसलिए सस्ती quotations में सबसे पहले यही कटती है।",
    "लेकिन यही वो चीज़ है जो fault या बिजली गिरने (lightning) के वक्त इंसान और equipment दोनों को बचाती है।",
    "छत पर लगा metal structure और panels खुले आसमान के नीचे हैं — सही earthing के बिना fault current को सुरक्षित रास्ता नहीं मिलता।",
    "Customer अक्सर पूछता है 'ये earthing का अलग charge क्यों?' — आपको इसका साफ़, भरोसेमंद जवाब आना चाहिए।",
  ],

  simple: [
    "Earthing को सोचो **बाढ़ के पानी की निकासी (drain)** की तरह।",
    "Normal दिनों में drain का कोई काम नहीं दिखता।",
    "लेकिन जब अचानक बाढ़ आए (fault/lightning), तो पानी को निकलने का सुरक्षित रास्ता चाहिए — वरना घर में घुस जाएगा।",
    "Earthing = बिजली के लिए वो सुरक्षित रास्ता, सीधे ज़मीन में।",
    "अगर earthing नहीं है, तो fault की बिजली इंसान के शरीर या equipment से होकर ज़मीन तक जाने की कोशिश करती है — यही shock और नुकसान है।",
  ],

  professional: [
    {
      point: "Earthing का मूल सिद्धांत",
      detail:
        "Earthing (grounding) metal parts को एक low-resistance रास्ते से ज़मीन से जोड़ना है, ताकि fault current सुरक्षित रूप से ज़मीन में चला जाए और protection devices (MCB/RCCB/fuse) सही समय पर trip कर सकें। इससे shock का ख़तरा और equipment का नुकसान दोनों कम होते हैं।",
    },
    {
      point: "Solar में क्या-क्या Earth होता है",
      detail:
        "1) Mounting structure और panel frames (equipment earthing), 2) DC side protection (DC SPD आदि), 3) AC side — इन्वर्टर body, ACDB, AC SPD। Lightning arrester के लिए आमतौर पर अलग dedicated earth रखा जाता है। कितने earth pits और कैसे — design और local standards/DISCOM requirements पर depend करता है; टीम/engineer तय करते हैं।",
    },
    {
      point: "Earth Pit",
      detail:
        "ज़मीन में गाड़ा गया earth electrode (rod/pipe/plate) जिसके चारों ओर conductivity बढ़ाने वाला material होता है। ऊपर एक inspection chamber/cover होता है। Earth resistance कम होना चाहिए — इसे meter से मापा जाता है; acceptable value design/standard के हिसाब से engineer तय करता है।",
    },
    {
      point: "Earth Pit की देखभाल",
      detail:
        "समय के साथ (ख़ासकर सूखी मिट्टी और गर्मी में) earth resistance बढ़ सकता है। Periodic check (resistance test), connections की सफ़ाई और tightness, और कुछ types में पानी डालना ज़रूरी हो सकता है। Maintenance-free chemical earthing भी आती है — exact type टीम से।",
    },
    {
      point: "Lightning Arrester (LA) — पहला परिचय",
      detail:
        "छत पर सबसे ऊँचा लगा एक metal rod/device जो आसपास बिजली गिरने पर उसे पकड़कर अपनी dedicated earthing से ज़मीन में भेज देता है, ताकि panels/structure/घर पर सीधा strike न हो। ज़रूरत location, building height और risk assessment पर depend करती है — टीम तय करे। (SPD, जो surge से equipment बचाता है, अगले लेसन में।)",
    },
  ],

  visualAnalogy: {
    text: [
      "Earthing = बाढ़ की drain — normal दिनों में दिखती नहीं, fault में जान बचाती है।",
      "Fault current को सबसे आसान रास्ता चाहिए — earthing उसे ज़मीन तक ले जाती है, इंसान के शरीर से नहीं।",
      "LA = छत का 'बिजली पकड़ने वाला' — अलग earth से सीधा ज़मीन में।",
    ],
    diagram: `
                    ⚡ (lightning)
                     │
                 ┌───▼───┐
                 │  LA   │  ← छत पर सबसे ऊँचा
                 └───┬───┘
   ☀ PANELS + STRUCTURE │
   ════════════════     │
         │ frame earth  │ dedicated LA earth
         │              │
   [DCDB/SPD]──┐        │
   [INVERTER]──┤        │
   [ACDB/SPD]──┤        │
               │        │
   ════════════▼════════▼═══════  ज़मीन
           ┌──────┐  ┌──────┐
           │EARTH │  │EARTH │
           │ PIT  │  │ PIT  │   (low resistance रास्ता)
           └──────┘  └──────┘

   बिना earthing:  fault ⚡ → metal body → इंसान → ज़मीन  ✗ SHOCK
   सही earthing:   fault ⚡ → earth wire → earth pit → ज़मीन ✓ SAFE
    `,
  },

  solarExample: [
    "Panel की wiring में insulation fault — structure में करंट आ गया। सही earthing है तो fault current earth pit में जाएगा और protection trip होगा; नहीं है तो structure छूने वाले को shock लग सकता है।",
    "बरसात में आसपास बिजली गिरी — LA और earthing से energy ज़मीन में चली गई, सिस्टम सुरक्षित।",
    "4 साल पुराना installation, earth pit कभी check नहीं हुआ — resistance बढ़ गया; annual maintenance में test करके ठीक किया गया।",
  ],

  realLifeExample: [
    "घर के 3-pin plug का तीसरा (मोटा) pin — वही earth है। Washing machine या geyser में fault हो तो यह आपको shock से बचाता है।",
    "ऊँची इमारतों पर लगी नुकीली rod — lightning arrester, जो बिजली को इमारत की जगह ज़मीन में भेजती है।",
  ],

  salesExample: {
    context:
      "Customer Ritu Saxena (Bhopal) quotation देख रही हैं: 'ये earthing और lightning arrester का अलग charge क्यों है? दूसरी quotation में तो नहीं है। हटा दो, पैसे बचेंगे।'",
    wrong: [
      { speaker: "कस्टमर", text: "Earthing और lightning arrester का अलग charge क्यों है? हटा दो।" },
      { speaker: "सेल्सपर्सन", text: "ठीक है madam, हटा देते हैं, वैसे भी कुछ ख़ास नहीं होता उससे।" },
    ],
    wrongDebrief:
      "Sale बचाने के लिए safety से समझौता किया और ग़लत जानकारी दी ('कुछ ख़ास नहीं होता')। अगर बाद में fault या lightning से नुकसान हुआ, तो ज़िम्मेदारी और reputation दोनों का नुकसान। Earthing हटाने का फ़ैसला salesperson का नहीं होता।",
    right: [
      { speaker: "कस्टमर", text: "Earthing और lightning arrester का अलग charge क्यों है? हटा दो।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, मैं समझता हूँ आप पैसे बचाना चाहती हैं। Earthing वैसी ही है जैसे घर के plug का तीसरा pin — रोज़ दिखती नहीं, लेकिन कोई fault हो तो छत के metal structure को छूने वाले को shock से बचाती है, और equipment को भी। Lightning arrester आसपास बिजली गिरने पर सिस्टम और घर को बचाता है।",
      },
      { speaker: "कस्टमर", text: "पर दूसरी quotation में ये लिखा ही नहीं है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "हो सकता है वो इसे किसी और line में शामिल करते हों — आप उनसे पूछ लीजिए कि earthing कितने pits की है और LA शामिल है या नहीं। Safety items हम हटा नहीं सकते क्योंकि यह सही और सुरक्षित installation का हिस्सा है। हाँ, अगर बजट की बात है तो मैं टीम से पूछता हूँ कि किसी और जगह कोई option है क्या।",
      },
    ],
    rightDebrief:
      "Customer की concern समझी, सरल analogy से safety value बताई, competitor को बुरा नहीं कहा बल्कि पूछने का सवाल दिया, safety पर firm रहे और बजट के लिए दूसरा रास्ता खोजने की पेशकश की।",
  },

  mistakes: [
    {
      mistake: "Sale बचाने के लिए earthing/LA हटाने को हाँ कह देना",
      fix: "Safety items non-negotiable हैं — बजट के लिए दूसरे options टीम से पूछो।",
    },
    {
      mistake: "डर बेचना ('बिना earthing आग लग जाएगी, मर जाओगे')",
      fix: "Calm, factual तरीके से 3-pin plug analogy से समझाओ।",
    },
    {
      mistake: "Earth pits की संख्या या resistance value खुद तय करके बता देना",
      fix: "Design engineer और local standards तय करते हैं — टीम से confirm करो।",
    },
    {
      mistake: "Earth pit की maintenance का ज़िक्र न करना",
      fix: "Periodic testing और देखभाल की ज़रूरत बताओ (AMC हो तो उसका हिस्सा)।",
    },
  ],

  bestPractices: [
    "Earthing को 3-pin plug के तीसरे pin से जोड़कर समझाओ — हर customer तुरंत समझता है।",
    "Quotation में earthing (pits की संख्या/type) और LA साफ़ लिखवाओ।",
    "Competitor quotation compare करते वक्त 'earthing कितने pits, LA है या नहीं' — यह सवाल customer को दो।",
    "Safety पर firm रहो, लेकिन बजट concern के लिए empathy दिखाओ।",
    "Maintenance (resistance test) की बात installation से पहले बताओ।",
  ],

  takeaways: [
    "Earthing = fault current का सुरक्षित रास्ता ज़मीन तक — इंसान और equipment दोनों की सुरक्षा।",
    "Solar में structure/panel frames, DC side, AC side/इन्वर्टर — सबकी earthing।",
    "Earth pit में कम resistance ज़रूरी; समय के साथ check और maintenance।",
    "Lightning arrester अपनी dedicated earthing से बिजली गिरने का असर ज़मीन में भेजता है।",
    "Earthing/LA safety items हैं — sale के लिए कभी हटाने की हाँ मत करो।",
  ],

  memoryTricks: [
    {
      trick: "Earthing = तीसरा Pin",
      meaning: "घर के plug का earth pin — वही काम solar system के लिए।",
    },
    {
      trick: "दिखे नहीं, पर बचाए वही",
      meaning: "Earthing invisible है, लेकिन fault में सबसे ज़रूरी।",
    },
    {
      trick: "Safety ≠ Discount Item",
      meaning: "Earthing/LA हटाकर पैसा बचाने की हाँ कभी नहीं।",
    },
  ],

  glossary: [
    { term: "Earthing / Grounding", meaning: "Metal parts को low-resistance रास्ते से ज़मीन से जोड़ना।" },
    { term: "Fault Current", meaning: "Insulation ख़राब होने आदि से ग़लत रास्ते में बहने वाला current।" },
    { term: "Earth Pit", meaning: "ज़मीन में गाड़ा गया electrode और उसका chamber — earthing का आधार।" },
    { term: "Earth Resistance", meaning: "Earth pit से ज़मीन तक के रास्ते का resistance — कम होना चाहिए।" },
    { term: "Equipment Earthing", meaning: "Structure, panel frame, इन्वर्टर body आदि metal parts की earthing।" },
    { term: "Lightning Arrester (LA)", meaning: "बिजली गिरने पर उसे पकड़कर dedicated earth से ज़मीन में भेजने वाला device।" },
    { term: "Chemical Earthing", meaning: "Maintenance कम करने वाली earthing type जिसमें special compound इस्तेमाल होता है।" },
  ],

  flashcards: [
    { front: "Earthing का मुख्य काम?", back: "Fault current को सुरक्षित रूप से ज़मीन में भेजना — shock और equipment नुकसान से बचाव।" },
    { front: "Solar में किन चीज़ों की earthing होती है?", back: "Structure/panel frames, DC side, AC side/इन्वर्टर/ACDB; LA की अलग dedicated earth।" },
    { front: "Earth pit की maintenance क्यों?", back: "समय और सूखी मिट्टी से resistance बढ़ सकता है — periodic test ज़रूरी।" },
    { front: "Lightning arrester क्या करता है?", back: "आसपास बिजली गिरने पर उसे पकड़कर ज़मीन में भेजता है।" },
    { front: "Customer earthing हटाने को कहे तो?", back: "Safety non-negotiable; analogy से समझाओ; बजट के लिए दूसरे options टीम से पूछो।" },
  ],

  quiz: [
    {
      question: "Earthing का मुख्य उद्देश्य क्या है?",
      options: [
        "Generation बढ़ाना",
        "Fault current को सुरक्षित रूप से ज़मीन में भेजना",
        "बिजली bill कम करना",
        "Panel साफ़ रखना",
      ],
      answer: 1,
      explanation: "Earthing safety के लिए है — fault current को सुरक्षित रास्ता देना।",
    },
    {
      question: "घर में earthing का सबसे आम उदाहरण क्या है?",
      options: ["Switch board का रंग", "3-pin plug का तीसरा pin", "Bulb holder", "Ceiling fan"],
      answer: 1,
      explanation: "3-pin plug का मोटा तीसरा pin earth connection है।",
    },
    {
      question: "Earth pit का resistance समय के साथ क्यों बढ़ सकता है?",
      options: [
        "Panel पुराने होने से",
        "सूखी मिट्टी, corrosion, ढीले connections से",
        "Bill ज़्यादा आने से",
        "इन्वर्टर बदलने से",
      ],
      answer: 1,
      explanation: "मिट्टी की नमी, corrosion और connections की हालत earth resistance पर असर डालते हैं।",
    },
    {
      question: "Lightning arrester की earthing आमतौर पर कैसी रखी जाती है?",
      options: ["कोई earthing नहीं", "Dedicated (अलग) earth", "Neutral wire से", "Panel के DC wire से"],
      answer: 1,
      explanation: "LA के लिए आमतौर पर dedicated earth रखा जाता है — exact design टीम तय करती है।",
    },
    {
      question: "Customer कहे 'Earthing हटा दो, पैसे बचेंगे' — सही approach?",
      options: [
        "तुरंत हटा देना",
        "डराना कि मर जाओगे",
        "Safety value analogy से समझाना, safety items न हटाना, बजट के दूसरे options टीम से पूछना",
        "Customer को मना करके call काट देना",
      ],
      answer: 2,
      explanation: "Calm explanation + safety पर firm + बजट के लिए alternative = professional approach।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Earthing को बाढ़ की drain या 3-pin plug analogy से 30 seconds में समझाओ।",
      hint: "Normal में दिखती नहीं, fault में बचाती है।",
    },
    {
      type: "roleplay",
      question: "Customer पूछे 'दूसरी quotation में earthing नहीं है' — competitor को बुरा कहे बिना कैसे जवाब दोगे?",
      hint: "उन्हें पूछने का सवाल दो: कितने pits, LA शामिल है?",
    },
    {
      type: "verbal",
      question: "Earthing और Lightning Arrester में फ़र्क़ एक-एक line में बताओ।",
      hint: "Fault current vs lightning strike।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर का एक 3-pin plug और (अगर दिखे) earth pit/chamber ढूँढो — परिवार को 1 मिनट में earthing समझाओ।",
    "**3 दिन बाद:** अपनी 'Quotation Comparison Checklist' (लेसन 42) में earthing pits और LA की lines जोड़ो।",
    "**7 दिन बाद:** Ritu Saxena example का right version roleplay करो।",
  ],

  roleplay: {
    persona: "Hemant Patil, Nashik — civil contractor, ख़ुद को technical समझते हैं, कहते हैं उनकी building में पहले से earthing है।",
    setup:
      "Hemant जी कहते हैं: 'मेरी building में पहले से earthing है, तो solar के लिए अलग earthing की क्या ज़रूरत? उसी में जोड़ दो, पैसे बचाओ।'",
    customerOpening:
      "मेरी building में पहले से earthing है, तो solar के लिए अलग earthing की क्या ज़रूरत? उसी में जोड़ दो।",
    yourTask: [
      "उनकी technical knowledge को respect करो।",
      "Honest रहो: existing earthing इस्तेमाल हो सकती है या नहीं, यह उसकी condition, resistance और design requirement पर depend करता है — site survey में engineer तय करेगा।",
      "LA के लिए dedicated earth की ज़रूरत का ज़िक्र करो (design के अनुसार)।",
      "Overclaim या overpromise मत करो — 'टीम existing earthing test करके बताएगी'।",
    ],
    evaluation: [
      "क्या customer की expertise को respect किया, बहस नहीं की?",
      "क्या technical decision को engineer/site survey पर छोड़ा?",
      "क्या safety पर समझौते की हाँ नहीं की?",
    ],
  },

  summary: [
    "Earthing fault current को सुरक्षित रूप से ज़मीन में भेजती है — इंसान और equipment दोनों की सुरक्षा।",
    "Solar में structure/panel frames, DC side और AC side की earthing होती है; LA की अलग earth।",
    "Earth pit में कम resistance ज़रूरी है और समय-समय पर check होना चाहिए।",
    "Lightning arrester बिजली गिरने का असर ज़मीन में भेजता है — ज़रूरत टीम तय करती है।",
    "Earthing/LA safety items हैं — sale के लिए कभी हटाने की हाँ मत करो; calm analogy से समझाओ।",
  ],

  nextPreview:
    "लेसन 44 — 'SPD (सर्ज प्रोटेक्शन)': Earthing के साथ काम करने वाला दूसरा safety हीरो — SPD क्या है, surge कहाँ से आता है (lightning, grid switching), DC SPD vs AC SPD, Type 1/2 का पहला परिचय, और SPD इन्वर्टर जैसे महँगे equipment को कैसे बचाता है। आगे बढ़ने से पहले: लेसन 43 का quiz 80%+ से पास करो और Hemant Patil roleplay एक बार practice करो।",
};

export default lesson;
