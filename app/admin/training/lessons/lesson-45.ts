import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 45,
  title: "MC4 कनेक्टर",
  phase: "3",
  duration: "35 मिनट",

  objectives: [
    "MC4 connector क्या है और panels को जोड़ने में इसका role — समझाना।",
    "Male/Female connector और 'click-lock' design का मतलब बताना।",
    "IP rating (जैसे IP67/IP68) का सरल मतलब जानना।",
    "अलग-अलग brands के connectors मिलाने (mismatch) और ढीले crimping के ख़तरे समझना।",
    "Installation quality को customer के सामने एक honest value point की तरह रखना।",
  ],

  whyMatters: [
    "हर panel के पीछे दो छोटे connectors होते हैं — एक system में दर्जनों। ये छोटे हैं, सस्ते हैं, इसलिए अक्सर नज़रअंदाज़ होते हैं।",
    "लेकिन DC side पर ढीला या ख़राब connection गर्म होता है — solar fires के बताए जाने वाले कारणों में connector problems अक्सर गिने जाते हैं।",
    "Customer connector नहीं देखता, लेकिन installation quality का सबसे सीधा सबूत यहीं होता है — trained installer, सही tool, सही connector।",
  ],

  simple: [
    "MC4 को सोचो **मोबाइल charger के plug** की तरह — लेकिन बहुत मज़बूत, बाहर धूप-बारिश में 25 साल चलने के लिए बना।",
    "एक तरफ़ male (pin वाला), दूसरी तरफ़ female (छेद वाला)। दोनों 'click' करके lock हो जाते हैं — हाथ से खींचने पर नहीं खुलते, खोलने के लिए एक छोटा tool चाहिए।",
    "अंदर rubber seal होती है ताकि पानी और धूल अंदर न जाए।",
    "अगर plug ढीला लगे या किसी दूसरी company के plug में ज़बरदस्ती फँसाओ, तो contact ठीक नहीं बनता — गर्मी बनती है, और धीरे-धीरे पिघलने/जलने का ख़तरा।",
  ],

  professional: [
    {
      point: "MC4 क्या है",
      detail:
        "Solar PV modules को आपस में (series/parallel) और DC cable से जोड़ने के लिए इस्तेमाल होने वाला single-contact DC connector standard। 'MC' मूल manufacturer के नाम से और '4' contact pin के 4mm size से आया माना जाता है; आज यह industry में एक common connector type का नाम बन चुका है।",
    },
    {
      point: "Design — Male/Female + Locking",
      detail:
        "Male और female halves positive/negative polarity के साथ आते हैं; locking clip इन्हें vibration/हवा से अपने-आप खुलने नहीं देती। Unlocking के लिए dedicated tool चाहिए — यह safety feature है।",
    },
    {
      point: "IP Rating",
      detail:
        "Ingress Protection — धूल और पानी से सुरक्षा का स्तर। पहला अंक धूल (6 = पूरी तरह dust-tight), दूसरा पानी (7 = कुछ समय पानी में डूबने से सुरक्षा, 8 = ज़्यादा कड़ी शर्तें)। IP67/IP68 rating mated (जुड़े हुए) connector के लिए होती है — खुला connector उतना सुरक्षित नहीं। Exact rating datasheet से।",
    },
    {
      point: "Mismatch (Cross-mating) का ख़तरा",
      detail:
        "अलग manufacturers के 'MC4-compatible' connectors देखने में एक जैसे लगते हैं, लेकिन dimensions और material में छोटे फ़र्क़ हो सकते हैं। Manufacturers आमतौर पर अलग brands को आपस में मिलाने की सलाह नहीं देते — इससे contact resistance बढ़ सकता है, seal ठीक नहीं बैठती, गर्मी बनती है, और कई manufacturers की warranty पर भी असर पड़ सकता है। Best practice: matching pairs (same brand/series)।",
    },
    {
      point: "Crimping Quality",
      detail:
        "Cable को connector के metal contact में proper crimping tool से दबाकर जोड़ा जाता है। प्लायर से दबाना, ग़लत size का contact, या cable strip ठीक न करना = high resistance joint = hot-spot। Trained installer और सही tool ज़रूरी।",
    },
    {
      point: "Installation Best Practices",
      detail:
        "Connectors को ज़मीन/छत पर पानी जमने वाली जगह में न पड़ा रहने दें; cable पर ज़्यादा tension न हो; खुले connectors पर caps; installation के बाद connections की जाँच। Periodic maintenance में connectors का discoloration/पिघलने के निशान देखना।",
    },
  ],

  visualAnalogy: {
    text: [
      "MC4 = मज़बूत, waterproof outdoor 'charger plug'।",
      "Click-lock = हवा या हिलने से अपने-आप न खुले।",
      "Mismatch = दो अलग company के plug ज़बरदस्ती मिलाना — ढीला contact, गर्मी।",
    ],
    diagram: `
   PANEL 1 (पीछे)              PANEL 2 (पीछे)
   [+] ──── MALE ═╗        ╔═ FEMALE ──── [−]
                  ║ CLICK! ║
                  ╚═══╦════╝
                      ║  (rubber seal + locking clip)

   ✓ सही:   Same brand pair + proper crimp tool  → कम resistance, ठंडा
   ✗ ग़लत:  Brand A male + Brand B female       → ढीला fit, seal leak
   ✗ ग़लत:  प्लायर से crimp                      → high resistance → 🔥 HOT-SPOT

   Contact resistance ↑  →  गर्मी ↑  →  plastic पिघलना  →  आग का risk
    `,
  },

  solarExample: [
    "5kW system में ~10-12 panels = 20+ connector joints — हर एक joint की quality मायने रखती है।",
    "Maintenance visit में एक connector भूरा/पिघला दिखा — जाँच में पता चला अलग brand का female लगा था; बदलने पर समस्या ठीक।",
    "बरसात में छत पर पानी जमने वाली जगह पड़ा connector — seal कमज़ोर होने पर नमी अंदर, insulation fault; इसीलिए cable management ज़रूरी।",
  ],

  realLifeExample: [
    "घर में ढीला plug socket — कुछ समय बाद socket काला पड़ जाता है, जलने की गंध आती है। DC connector में यह और ख़तरनाक है।",
    "Car battery का ढीला terminal — गाड़ी start नहीं होती, terminal गर्म होता है।",
  ],

  salesExample: {
    context:
      "Customer Anil Bhardwaj (Gurgaon) technical हैं, पूछते हैं: 'आप connectors कौन से लगाते हो? मैंने पढ़ा है ये fire का कारण बनते हैं।'",
    wrong: [
      { speaker: "कस्टमर", text: "आप connectors कौन से लगाते हो? मैंने पढ़ा है ये fire का कारण बनते हैं।" },
      { speaker: "सेल्सपर्सन", text: "अरे sir, connector तो सब same होते हैं, कोई fire-विर नहीं होता।" },
    ],
    wrongDebrief:
      "एक valid concern को dismiss किया और ग़लत जानकारी दी ('सब same होते हैं')। Technical customer तुरंत समझ जाएगा कि salesperson को पता नहीं — credibility ख़त्म।",
    right: [
      { speaker: "कस्टमर", text: "आप connectors कौन से लगाते हो? मैंने पढ़ा है ये fire का कारण बनते हैं।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, आपने बिल्कुल सही पढ़ा है — ढीले, ग़लत तरीके से crimp किए हुए, या अलग brands के मिलाए हुए connectors गर्म हो सकते हैं, और DC side पर यह एक जाना-माना risk है। इसलिए connector से ज़्यादा ज़रूरी है installation का तरीका।",
      },
      { speaker: "कस्टमर", text: "तो आप क्या करते हो अलग?" },
      {
        speaker: "सेल्सपर्सन",
        text: "हमारी कोशिश रहती है कि matching pairs इस्तेमाल हों, proper crimping tool से crimp हो, और cables ठीक से manage हों। Exact connector brand और IP rating मैं टीम से confirm करके quotation में लिखवा देता हूँ — आप चाहें तो installation के दिन connections ख़ुद भी देख सकते हैं।",
      },
    ],
    rightDebrief:
      "Concern को validate किया, technical सच्चाई बताई, value को 'process quality' से जोड़ा, और exact brand/rating पर बिना check के claim नहीं किया। Transparency (installation देखने का offer) से trust बढ़ा।",
  },

  mistakes: [
    {
      mistake: "'सब connectors same होते हैं' कहना",
      fix: "Mismatch और crimping quality के फ़र्क़ को honestly बताओ।",
    },
    {
      mistake: "Connector brand या IP rating बिना confirm किए बताना",
      fix: "टीम/datasheet से confirm करके quotation में लिखवाओ।",
    },
    {
      mistake: "डर बेचना — 'दूसरों के connectors से घर जल जाएगा'",
      fix: "Risk factual तरीके से बताओ, competitor पर आरोप मत लगाओ।",
    },
    {
      mistake: "Installation quality को value point न बनाना",
      fix: "Trained installer, सही tools, matching pairs — इसे अपनी ताक़त की तरह बताओ।",
    },
  ],

  bestPractices: [
    "MC4 को 'outdoor charger plug' से समझाओ।",
    "Technical customers के सवालों का स्वागत करो — वो आपकी credibility test कर रहे हैं।",
    "Quotation में connector type/brand साफ़ लिखवाओ।",
    "Customer को installation देखने का offer दो — transparency trust बनाती है।",
    "Maintenance में connectors के discoloration check की बात बताओ।",
  ],

  takeaways: [
    "MC4 = panels और DC cables को जोड़ने वाला waterproof, locking DC connector।",
    "IP67/IP68 = धूल और पानी से सुरक्षा (जुड़े हुए हालत में)।",
    "अलग brands मिलाना (mismatch) और ख़राब crimping = high resistance = hot-spot का ख़तरा।",
    "Matching pairs + proper crimp tool + trained installer = सुरक्षित connection।",
    "छोटा हिस्सा, बड़ी ज़िम्मेदारी — installation quality का सबसे सीधा सबूत।",
  ],

  memoryTricks: [
    {
      trick: "MC4 = Mobile Charger 4 Outdoors",
      meaning: "धूप-बारिश में 25 साल चलने वाला मज़बूत plug।",
    },
    {
      trick: "Same Brand, Same Pair",
      meaning: "अलग brands मिलाने से बचो।",
    },
    {
      trick: "प्लायर नहीं, Crimp Tool",
      meaning: "सही tool = सही connection।",
    },
  ],

  glossary: [
    { term: "MC4 Connector", meaning: "Solar panels को जोड़ने वाला standard single-contact DC connector type।" },
    { term: "Male / Female", meaning: "Connector के दो halves — pin वाला और socket वाला।" },
    { term: "IP Rating", meaning: "Ingress Protection — धूल और पानी से सुरक्षा का स्तर।" },
    { term: "Crimping", meaning: "Cable को connector contact में tool से दबाकर पक्का जोड़ना।" },
    { term: "Cross-mating / Mismatch", meaning: "अलग manufacturers के connectors को आपस में जोड़ना।" },
    { term: "Contact Resistance", meaning: "Connection point पर resistance — बढ़ने पर गर्मी बनती है।" },
    { term: "Hot-spot", meaning: "किसी joint/हिस्से का ज़रूरत से ज़्यादा गर्म होना।" },
  ],

  flashcards: [
    { front: "MC4 का काम?", back: "Panels को आपस में और DC cable से जोड़ना।" },
    { front: "IP68 में '6' और '8' का मतलब?", back: "6 = पूरी तरह dust-tight; 8 = पानी में डूबने से कड़ी सुरक्षा।" },
    { front: "Mismatch connectors का ख़तरा?", back: "ढीला fit, seal leak, contact resistance ↑, गर्मी, warranty issue।" },
    { front: "Proper crimping क्यों ज़रूरी?", back: "ख़राब crimp = high resistance joint = hot-spot।" },
    { front: "Customer connector fire के बारे में पूछे?", back: "Concern validate करो, installation process (matching pairs, tool) समझाओ।" },
  ],

  quiz: [
    {
      question: "MC4 connector का मुख्य उपयोग क्या है?",
      options: [
        "AC meter जोड़ना",
        "Solar panels को आपस में और DC cable से जोड़ना",
        "Battery charge करना",
        "Grid से बिजली लेना",
      ],
      answer: 1,
      explanation: "MC4 PV modules की DC wiring के लिए इस्तेमाल होता है।",
    },
    {
      question: "IP67 rating में पहला अंक '6' क्या बताता है?",
      options: ["पानी से सुरक्षा", "धूल से पूरी सुरक्षा", "Voltage rating", "Temperature"],
      answer: 1,
      explanation: "पहला अंक dust protection — 6 = पूरी तरह dust-tight।",
    },
    {
      question: "अलग brands के MC4 connectors मिलाने से क्या risk है?",
      options: [
        "कोई risk नहीं",
        "Contact resistance बढ़ना, गर्मी, seal leak",
        "Generation दोगुना होना",
        "Panel का रंग बदलना",
      ],
      answer: 1,
      explanation: "Dimensions/material में फ़र्क़ से poor contact और heating का ख़तरा।",
    },
    {
      question: "Connector crimping के लिए सही तरीका?",
      options: ["प्लायर से दबाना", "Tape लपेटना", "Proper crimping tool", "Glue लगाना"],
      answer: 2,
      explanation: "Dedicated crimping tool से ही reliable, कम resistance वाला joint बनता है।",
    },
    {
      question: "Technical customer पूछे 'connectors से fire होती है?' — सही approach?",
      options: [
        "'नहीं, कभी नहीं होती'",
        "Concern validate करना, risk factors बताना, अपनी installation process समझाना",
        "बात बदल देना",
        "'दूसरी कंपनियों से होती है, हमसे नहीं'",
      ],
      answer: 1,
      explanation: "Honest, technical और process-based जवाब technical customer का भरोसा जीतता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "MC4 connector को 30 seconds में एक non-technical customer को समझाओ।",
      hint: "Outdoor charger plug, click-lock, rubber seal।",
    },
    {
      type: "verbal",
      question: "Connector hot-spot के 2 मुख्य कारण बताओ।",
      hint: "Mismatch और ख़राब crimping।",
    },
    {
      type: "roleplay",
      question: "Technical customer को अपनी installation quality कैसे समझाओगे, competitor पर आरोप लगाए बिना?",
      hint: "Process: matching pairs, tool, cable management; transparency offer।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर के किसी ढीले socket/plug को देखो (बिना छुए, safely) — काले निशान? गर्मी? यही concept connectors में है।",
    "**3 दिन बाद:** Quotation Comparison Checklist में 'connector brand/type, IP rating' जोड़ो।",
    "**7 दिन बाद:** Anil Bhardwaj example का right version roleplay करो — colleague technical सवालों की बौछार करे।",
  ],

  roleplay: {
    persona: "Pooja Iyer, Chennai — software engineer, YouTube पर solar fire का video देखकर आई हैं, थोड़ी डरी हुई।",
    setup:
      "Pooja कहती हैं: 'मैंने video देखा जिसमें छत पर solar panel में आग लगी थी, कहा कि connectors की वजह से। मेरे घर में ऐसा हुआ तो? मुझे डर लग रहा है।'",
    customerOpening:
      "मैंने video देखा जिसमें छत पर solar panel में आग लगी थी, कहा कि connectors की वजह से। मेरे घर में ऐसा हुआ तो?",
    yourTask: [
      "उनके डर को acknowledge करो, dismiss मत करो।",
      "Honest रहो: ऐसे incidents होते हैं, अक्सर poor installation (mismatch, ख़राब crimping) से जुड़े।",
      "अपनी installation process (matching pairs, proper tools, trained team) समझाओ।",
      "Overpromise मत करो — 'zero risk' नहीं, लेकिन सही installation और maintenance से risk काफ़ी कम होता है।",
      "SPD, earthing, और periodic maintenance की layered safety याद दिलाओ (लेसन 43-44)।",
    ],
    evaluation: [
      "क्या डर को validate किया बिना और बढ़ाए?",
      "क्या 'zero risk' जैसा overpromise करने से बचा?",
      "क्या process-based भरोसा दिया?",
    ],
  },

  summary: [
    "MC4 connector panels को आपस में और DC cable से जोड़ता है — waterproof, click-lock design।",
    "IP67/IP68 rating धूल और पानी से सुरक्षा बताती है (जुड़े हुए हालत में)।",
    "अलग brands मिलाना और ख़राब crimping से hot-spot और आग का ख़तरा बढ़ता है।",
    "Matching pairs, proper crimp tool, trained installer और अच्छा cable management = सुरक्षित connection।",
    "Connector सवालों पर honest, process-based जवाब दो — dismiss या डर नहीं।",
  ],

  nextPreview:
    "लेसन 46 — 'जंक्शन बॉक्स (ACDB / DCDB)': System का 'control और safety panel' — DCDB और ACDB में क्या-क्या होता है (fuse, isolator/switch, MCB, RCCB, SPD), हर component का काम, enclosure की IP rating, और customer को DB की quality कैसे समझाएँ। आगे बढ़ने से पहले: लेसन 45 का quiz 80%+ से पास करो और Pooja Iyer roleplay एक बार practice करो।",
};

export default lesson;
