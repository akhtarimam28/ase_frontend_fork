import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 49,
  title: "ब्रांड कम्पैरिज़न (ऑब्जेक्टिव)",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "Panels, inverters और batteries के brands को objective criteria से compare करना सीखना।",
    "Tier-1/bankability, certifications (BIS, ALMM आदि), warranty terms, local service network — इन factors का मतलब समझना।",
    "Datasheet के specs को side-by-side पढ़कर honest तुलना करना।",
    "Customer के 'Brand X बेहतर है या Y?' सवाल का जवाब बिना किसी brand की बुराई किए देना।",
    "Phase 3 का पूरा product knowledge एक 'decision framework' में जोड़ना।",
  ],

  whyMatters: [
    "Customer अक्सर YouTube, पड़ोसी, या दूसरी कंपनी से कोई brand name सुनकर आता है: 'मुझे तो वही brand चाहिए' या 'आपका brand तो छोटा है'।",
    "अगर आप brand को सिर्फ़ 'अच्छा/बुरा' बोलते हो, तो आप एक opinion बेच रहे हो। अगर आप criteria से compare करते हो, तो आप भरोसा बेच रहे हो।",
    "Competitor brand की बुराई करना unprofessional है, अक्सर ग़लत भी होता है, और customer की नज़र में आपकी credibility गिराता है।",
    "Brands, models और उनके terms समय के साथ बदलते रहते हैं — इसलिए इस लेसन में हम किसी brand को 'best' नहीं बताएँगे, बल्कि compare करने का तरीका सिखाएँगे।",
  ],

  simple: [
    "Brand comparison को सोचो **नया mobile phone ख़रीदने** की तरह।",
    "समझदार ख़रीदार सिर्फ़ नाम नहीं देखता — camera, battery, warranty, service center पास में है या नहीं, और कीमत — सब देखता है।",
    "कोई phone 'सबसे अच्छा' नहीं होता — किसी के लिए camera ज़रूरी, किसी के लिए battery, किसी के लिए बजट।",
    "Solar में भी: panel, inverter, battery — हर brand की अपनी ताक़त है। आपका काम है customer की ज़रूरत के हिसाब से सही तुलना दिखाना।",
    "और सबसे ज़रूरी: दूसरे phone की बुराई करके अपना phone नहीं बेचते — अपनी बात facts से रखते हैं।",
  ],

  professional: [
    {
      point: "Panel Brand — Comparison Criteria",
      detail:
        "1) Technology और efficiency (Mono PERC/TOPCon/Bifacial — लेसन 32), 2) Temperature coefficient (लेसन 30), 3) Product warranty और performance/degradation warranty (साल और guaranteed %), 4) Certifications — BIS, और subsidy schemes के लिए ALMM listing/DCR जैसी requirements (लेसन 32), 5) Manufacturer की financial stability/track record — 25 साल warranty तभी काम की जब company 25 साल रहे, 6) Local availability और service।",
    },
    {
      point: "'Tier-1' का सही मतलब",
      detail:
        "Industry में 'Tier-1' शब्द अक्सर manufacturer की bankability (financial institutions का भरोसा) से जुड़ी lists के लिए इस्तेमाल होता है — यह सीधे product quality rating नहीं है। Customer को 'Tier-1 = हर हाल में best' कहना oversimplification है। इसे एक factor की तरह बताओ, guarantee की तरह नहीं, और किसी brand के Tier status का claim करने से पहले current जानकारी टीम से confirm करो।",
    },
    {
      point: "Inverter Brand — Comparison Criteria",
      detail:
        "1) Efficiency (max और European/weighted — लेसन 33), 2) MPPT की संख्या और voltage range, 3) Warranty (साल, extendable?), 4) Local service network और replacement turnaround — inverter सबसे ज़्यादा service माँगने वाला component है, 5) Monitoring app की quality (लेसन 48), 6) Grid/DISCOM compliance और certifications, 7) Battery compatibility (Hybrid में — लेसन 39-40)।",
    },
    {
      point: "Battery Brand — Comparison Criteria",
      detail:
        "1) Chemistry (LiFePO4 vs Lead-acid — लेसन 40-41), 2) Usable capacity (nominal × DoD), 3) Cycle life (किस DoD/temperature पर), 4) Warranty terms (साल/cycles/throughput, end-of-warranty capacity; Lead-acid में full replacement vs pro-rata), 5) BMS quality और inverter compatibility, 6) Local service।",
    },
    {
      point: "Apples-to-Apples Rule",
      detail:
        "Compare हमेशा same category में करो: same technology panels, same capacity/type inverter, same C-rating/DoD पर battery। 'Brand A का 550W TOPCon vs Brand B का 540W PERC' सीधी तुलना नहीं — पहले category बराबर करो, फिर specs, warranty, service और price।",
    },
    {
      point: "Ethics — Competitor Brands",
      detail:
        "Competitor brand के बारे में सिर्फ़ verified, specific facts (datasheet, warranty document) की बात करो — अफ़वाह, 'सुना है' या 'चाइना माल' जैसी बातें नहीं। अगर customer का चुना brand भी अच्छा है, तो ईमानदारी से मानो — फिर अपनी value (installation quality, service, transparency) से अलग दिखो।",
    },
  ],

  visualAnalogy: {
    text: [
      "Brand comparison = mobile phone ख़रीदना — नाम नहीं, specs + warranty + service + कीमत।",
      "कोई 'सबसे best' नहीं — customer की ज़रूरत के हिसाब से best।",
      "दूसरे की बुराई नहीं, अपने facts।",
    ],
    diagram: `
   OBJECTIVE COMPARISON SHEET (example format — Brand A / Brand B)

   PANEL                │ Brand A        │ Brand B
   ─────────────────────┼────────────────┼────────────────
   Technology           │ ______         │ ______
   Wattage / Efficiency │ ______         │ ______
   Temp. Coefficient    │ ______         │ ______
   Product Warranty     │ ___ साल        │ ___ साल
   Performance Warranty │ ___% @ ___ साल │ ___% @ ___ साल
   BIS / ALMM / DCR     │ ✓/✗ (confirm)  │ ✓/✗ (confirm)
   Local Service        │ ______         │ ______

   INVERTER             │ Efficiency │ MPPT │ Warranty │ Service │ App
   BATTERY              │ Chemistry  │ Usable kWh │ Cycles@DoD │ Warranty

   STEP 1: Same category?  →  STEP 2: Specs  →  STEP 3: Warranty
   →  STEP 4: Service  →  STEP 5: Price  →  Customer decides ✓
    `,
  },

  solarExample: [
    "Customer दो quotations लाया — एक में higher wattage panel, दूसरे में बेहतर performance warranty। Sheet पर side-by-side रखा: दोनों के trade-off साफ़ दिखे, customer ने खुद तय किया।",
    "Customer को एक बड़े brand का inverter चाहिए था, लेकिन उसके छोटे शहर में उस brand का service center नहीं था — यह fact बताया; customer ने local service वाले brand को चुना। (अगर उसने बड़ा brand ही चुना होता, तो वो भी उसका सही decision होता।)",
    "Subsidy के लिए customer ने एक सस्ता panel माँगा — confirm करने पर पता चला वो उस scheme की requirements (ALMM/DCR) में नहीं था; यह बात पहले ही बताकर future subsidy rejection से बचाया।",
  ],

  realLifeExample: [
    "Car showroom में अच्छा salesman दूसरी company की car को बुरा नहीं कहता — वो mileage, features, service network की तुलना दिखाता है।",
    "Doctor दवा के brand पर नहीं, salt और dosage पर बात करता है — specs पर फ़ोकस।",
  ],

  salesExample: {
    context:
      "Customer Nitin Kulkarni (Pune) कहते हैं: 'दूसरी कंपनी Brand X का panel दे रही है, उन्होंने कहा वो Tier-1 है और आपका brand उससे घटिया है। सच क्या है?'",
    wrong: [
      { speaker: "कस्टमर", text: "उन्होंने कहा Brand X Tier-1 है और आपका brand घटिया है।" },
      { speaker: "सेल्सपर्सन", text: "Sir, Brand X तो पूरा चाइना माल है, 2 साल में ख़राब हो जाएगा। हमारा ही best है।" },
    ],
    wrongDebrief:
      "बिना सबूत competitor brand पर आरोप, generalization ('चाइना माल'), unverifiable prediction ('2 साल में ख़राब'), और अपने brand का कोई fact नहीं। यह बिल्कुल वही गलती है जिसकी वो competitor ने की — और customer दोनों पर भरोसा खो देगा।",
    right: [
      { speaker: "कस्टमर", text: "उन्होंने कहा Brand X Tier-1 है और आपका brand घटिया है। सच क्या है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, अच्छा किया आपने पूछा। मैं किसी brand को बुरा नहीं कहूँगा — Brand X भी एक जाना-माना नाम है। 'Tier-1' ज़्यादातर manufacturer की financial bankability से जुड़ा शब्द है, सीधे product quality rating नहीं। असली तुलना specs और warranty से होती है।",
      },
      { speaker: "कस्टमर", text: "तो कैसे compare करूँ?" },
      {
        speaker: "सेल्सपर्सन",
        text: "मैं आपको एक simple comparison sheet भेजता हूँ — technology, wattage, temperature coefficient, product और performance warranty, BIS/ALMM status (अगर subsidy लेनी है तो ज़रूरी), और local service। दोनों quotations के datasheets उसमें भर लीजिए। जो आपको बेहतर value लगे, वही चुनिए — और अगर कोई सवाल हो तो मैं साथ बैठकर देख लूँगा।",
      },
    ],
    rightDebrief:
      "Competitor brand का सम्मान किया, 'Tier-1' का सही मतलब समझाया, customer को objective tool (comparison sheet) दिया, और decision customer पर छोड़ा। यह 'brand बेचना' नहीं, 'भरोसा बेचना' है।",
  },

  mistakes: [
    {
      mistake: "Competitor brand को 'चाइना माल', 'घटिया', 'नक़ली' कहना",
      fix: "सिर्फ़ verified specs/warranty facts की तुलना करो।",
    },
    {
      mistake: "'Tier-1 = सबसे best quality' बताना",
      fix: "Tier-1 को bankability factor की तरह समझाओ; current status टीम से confirm करो।",
    },
    {
      mistake: "अलग category के products की सीधी तुलना (PERC vs TOPCon, अलग capacity)",
      fix: "Apples-to-apples — पहले category बराबर करो।",
    },
    {
      mistake: "किसी brand की warranty/certification को याद से quote करना",
      fix: "Current datasheet/warranty document से confirm करके बताओ — terms बदलते रहते हैं।",
    },
    {
      mistake: "Customer के पसंदीदा brand को हर हाल में ग़लत साबित करने की कोशिश",
      fix: "अगर उनका brand अच्छा है, ईमानदारी से मानो — अपनी value (installation, service) से जीतो।",
    },
  ],

  bestPractices: [
    "हर brand सवाल पर 'comparison sheet' approach — criteria, datasheet, customer decides।",
    "अपने brands की datasheets और warranty documents हमेशा ready रखो (digital copy)।",
    "Local service network और replacement turnaround को ज़रूर discuss करो — यह long-term अनुभव तय करता है।",
    "Subsidy वाले customers के लिए BIS/ALMM/DCR compliance सबसे पहले check करो (टीम से confirm)।",
    "Competitor या उसके brand के बारे में कुछ भी बोलने से पहले ख़ुद से पूछो: 'क्या मेरे पास इसका document है?'",
  ],

  takeaways: [
    "Brand comparison = objective criteria: specs, warranty, certifications, service, price।",
    "'Tier-1' bankability से जुड़ा term है, सीधी quality guarantee नहीं।",
    "हमेशा apples-to-apples (same category) तुलना करो।",
    "Competitor brand की बुराई कभी नहीं — सिर्फ़ verified facts।",
    "Customer को tools दो (comparison sheet), decision उन्हें लेने दो — यही consultant selling है।",
  ],

  memoryTricks: [
    {
      trick: "Brand = Phone ख़रीदना",
      meaning: "नाम नहीं — specs, warranty, service, price।",
    },
    {
      trick: "Document नहीं, तो बात नहीं",
      meaning: "Competitor के बारे में सिर्फ़ verified facts।",
    },
    {
      trick: "Category → Specs → Warranty → Service → Price",
      meaning: "Comparison के 5 steps, इसी क्रम में।",
    },
  ],

  glossary: [
    { term: "Tier-1 (Panels)", meaning: "Manufacturer की bankability से जुड़ी classification — सीधी quality rating नहीं।" },
    { term: "Bankability", meaning: "Banks/financiers का किसी manufacturer/project पर financial भरोसा।" },
    { term: "Datasheet", meaning: "Product के technical specs का official document।" },
    { term: "Product Warranty", meaning: "Manufacturing defects के ख़िलाफ़ warranty।" },
    { term: "Performance Warranty", meaning: "समय के साथ guaranteed minimum output % की warranty।" },
    { term: "Apples-to-Apples", meaning: "Same category/spec level के products की तुलना।" },
    { term: "Service Network", meaning: "Brand के service centers/engineers की local उपलब्धता।" },
  ],

  flashcards: [
    { front: "Panel brand compare करने के 5 criteria?", back: "Technology/efficiency, temp. coefficient, warranties, certifications (BIS/ALMM), service/track record।" },
    { front: "'Tier-1' का सही मतलब?", back: "Bankability से जुड़ी classification — quality guarantee नहीं।" },
    { front: "Inverter brand में सबसे ज़रूरी practical factor?", back: "Local service network और replacement turnaround।" },
    { front: "Apples-to-apples क्या है?", back: "पहले same category (technology/capacity) — फिर specs, warranty, price।" },
    { front: "Customer कहे 'आपका brand घटिया है'?", back: "Competitor की बुराई नहीं; comparison sheet दो; facts से बात करो।" },
  ],

  quiz: [
    {
      question: "Panels के संदर्भ में 'Tier-1' मुख्य रूप से किससे जुड़ा है?",
      options: ["Panel का रंग", "Manufacturer की bankability", "Panel का वज़न", "Installation speed"],
      answer: 1,
      explanation: "Tier-1 classification आमतौर पर manufacturer की financial bankability से जुड़ी होती है।",
    },
    {
      question: "Brand compare करते वक्त पहला step क्या होना चाहिए?",
      options: ["Price देखना", "Same category (apples-to-apples) सुनिश्चित करना", "Logo देखना", "Advertisement देखना"],
      answer: 1,
      explanation: "अलग category की तुलना misleading है — पहले category बराबर करो।",
    },
    {
      question: "Inverter brand चुनते वक्त कौन सा factor long-term अनुभव पर सबसे ज़्यादा असर डालता है?",
      options: ["Box का रंग", "Local service network", "Brand का ad", "Inverter का वज़न"],
      answer: 1,
      explanation: "Inverter सबसे ज़्यादा service माँगता है — local service और replacement speed अहम।",
    },
    {
      question: "Customer कहे 'दूसरी कंपनी ने कहा आपका brand घटिया है' — सही जवाब?",
      options: [
        "'उनका brand चाइना माल है'",
        "'मैं किसी brand को बुरा नहीं कहूँगा — आइए specs और warranty से compare करें'",
        "'वो झूठ बोल रहे हैं'",
        "चुप रहना",
      ],
      answer: 1,
      explanation: "Professional, fact-based approach credibility बनाती है।",
    },
    {
      question: "Subsidy वाले customer के लिए panel brand चुनते वक्त क्या ज़रूर check करें?",
      options: ["Panel का रंग", "Scheme की requirements (जैसे ALMM/DCR) — टीम से confirm", "Panel का size सिर्फ़", "कुछ नहीं"],
      answer: 1,
      explanation: "Requirements पूरी न हों तो subsidy reject हो सकती है — पहले confirm करो।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Brand comparison को mobile phone analogy से 30 seconds में समझाओ।",
      hint: "नाम नहीं, specs + warranty + service + price।",
    },
    {
      type: "roleplay",
      question: "Customer का पसंदीदा brand अच्छा है लेकिन आपकी company नहीं बेचती — कैसे handle करोगे?",
      hint: "ईमानदारी से मानो; अपने options की तुलना facts से; installation/service value।",
    },
    {
      type: "verbal",
      question: "Comparison के 5 steps क्रम से बताओ।",
      hint: "Category → Specs → Warranty → Service → Price।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपनी company के 1 panel, 1 inverter, 1 battery की datasheet और warranty document टीम से लो — comparison sheet में भरो।",
    "**3 दिन बाद:** Phase 3 के सभी लेसन (32-49) के flashcards का पूरा revision।",
    "**7 दिन बाद:** Nitin Kulkarni example का right version roleplay करो — colleague competitor के claims दोहराए।",
    "**🏁 Phase 3 Milestone:** On-grid, Off-grid और Hybrid — तीनों के लिए 1 पेज की 'प्रोडक्ट चीट-शीट' ख़ुद बनाओ (components, कब recommend करें, फ़ायदे/सीमाएँ, customer से पूछने वाले सवाल) और team lead से review करवाओ।",
  ],

  roleplay: {
    persona: "Dr. Shalini Rao, Mysuru — physician, research करके आई हैं, एक specific premium inverter brand चाहती हैं जो आपकी company आमतौर पर नहीं लगाती।",
    setup:
      "Dr. Rao कहती हैं: 'मैंने काफ़ी पढ़ा है, मुझे यही inverter brand चाहिए। आप लगा सकते हो? अगर नहीं, तो आपका brand इससे बेहतर कैसे है?'",
    customerOpening:
      "मैंने काफ़ी पढ़ा है, मुझे यही inverter brand चाहिए। आप लगा सकते हो? अगर नहीं, तो आपका brand इससे बेहतर कैसे है?",
    yourTask: [
      "उनकी research की तारीफ़ करो; उनके चुने brand की बुराई बिल्कुल मत करो।",
      "Honest रहो: क्या आपकी company वो brand लगा सकती है — टीम से confirm करने का वादा करो।",
      "अपने brand को 'बेहतर' साबित करने की जगह objective comparison (efficiency, MPPT, warranty, local service, app) offer करो।",
      "Local service और warranty support जैसे practical factors पर ध्यान दिलाओ — बिना डराए।",
      "Decision उन पर छोड़ो।",
    ],
    evaluation: [
      "क्या customer के चुने brand का सम्मान किया?",
      "क्या 'हमारा बेहतर है' claim की जगह criteria-based comparison दिया?",
      "क्या availability के बारे में honestly बात की, बिना झूठे वादे?",
    ],
  },

  summary: [
    "Brand comparison objective criteria से होता है — specs, warranty, certifications, service, price।",
    "'Tier-1' bankability से जुड़ा है, quality guarantee नहीं; current status confirm करो।",
    "हमेशा apples-to-apples तुलना करो और datasheet/warranty documents से बात करो।",
    "Competitor brand की बुराई कभी नहीं — customer को comparison sheet दो, decision उनका।",
    "Phase 3 पूरा: आप panel से monitoring तक हर product समझते हो — अब इन्हें numbers में बदलने का समय है।",
  ],

  nextPreview:
    "🎉 Phase 3 पूरा! लेसन 50 — 'बेसिक अरिथमेटिक रिफ़्रेशर' (Phase 4: सोलर कैलकुलेशन्स शुरू): Solar calculations से पहले ज़रूरी गणित — गुणा-भाग, percentage, average, units बदलना (W↔kW, Wh↔kWh), और phone calculator से जल्दी हिसाब लगाना। डरिए मत — बिल्कुल ज़ीरो से। आगे बढ़ने से पहले: लेसन 49 का quiz 80%+ से पास करो और Phase 3 milestone (प्रोडक्ट चीट-शीट) पूरा करो।",
};

export default lesson;
