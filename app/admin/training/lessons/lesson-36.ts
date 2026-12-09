import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 36,
  title: "नेट मीटरिंग — बेसिक्स",
  phase: "3",
  duration: "50 मिनट",

  objectives: [
    "Net Metering क्या है और यह कैसे काम करती है — 1 लाइन में explain करना।",
    "Bidirectional Meter क्या है और normal meter से कैसे अलग है — समझना।",
    "Export vs Import units का concept और bill credit कैसे मिलता है — बताना।",
    "Net metering के लिए basic process (DISCOM approval, installation steps) का overview जानना।",
    "Customer के 'bill zero हो जाएगा' जैसे सवाल का honest, caveat-based जवाब देना।",
  ],

  whyMatters: [
    "Net metering वो feature है जो solar को financially attractive बनाता है — बिना इसे समझे आप ROI की बात नहीं कर सकते।",
    "Customers अक्सर पूछते हैं 'एक्स्ट्रा बिजली का क्या होता है?' और 'bill कितना कम होगा?' — इनका सही जवाब सिर्फ़ net metering समझने से आता है।",
    "अगर आप ग़लत बता दो कि excess बिजली का पैसा cash में मिलेगा (जबकि वो actually bill credit होता है, जो DISCOM के rules पर depend करता है), तो customer को बाद में निराशा होगी।",
    "DISCOM के rules और process राज्य/area के हिसाब से बदलते हैं — इसलिए हमेशा 'आपके area के exact rules टीम कन्फर्म करेगी' कहना ज़रूरी है।",
  ],

  simple: [
    "सोचो आपके घर में एक **बैंक अकाउंट** है, लेकिन बिजली के लिए।",
    "जब आप दिन में ज़्यादा बिजली बनाते हो (इस्तेमाल से ज़्यादा), वो extra बिजली 'जमा' (deposit) होती है grid में — यानी export।",
    "जब आपको रात में या बादल के दिन ज़्यादा बिजली चाहिए, आप grid से 'निकालते' हो — यानी import।",
    "महीने के आख़िर में, बैंक अकाउंट जैसे ही, दोनों (export - import) का हिसाब होता है — net बनता है।",
    "अगर आपने ज़्यादा जमा किया (export > import), bill कम आता है या credit आगे carry होता है। अगर कम जमा किया, आपको normal बिजली bill देना पड़ता है उस फ़र्क़ का।",
  ],

  professional: [
    {
      point: "Net Metering — Definition",
      detail:
        "Net Metering एक billing mechanism है जिसमें solar system से generated excess बिजली grid में भेजी (export) जाती है, और उसका credit customer के electricity bill में adjust होता है। 'Net' का मतलब है: Total Import − Total Export = Net Units जिनका bill बनता है।",
    },
    {
      point: "Bidirectional Meter",
      detail:
        "Normal meter सिर्फ़ एक direction (grid से घर) की बिजली measure करता है। Net metering के लिए एक bidirectional (या 'net') meter लगाया जाता है जो दोनों directions track करता है — import (grid से घर) और export (घर से grid)। यह DISCOM द्वारा install/replace किया जाता है, आमतौर पर customer की application के बाद।",
    },
    {
      point: "Export vs Import Units",
      detail:
        "Export Units = वो बिजली जो आपके panels ने बनाई लेकिन घर में इस्तेमाल नहीं हुई, grid में चली गई। Import Units = वो बिजली जो आपने grid से ली (रात में, या जब generation कम हो)। Billing cycle के end में दोनों का net निकलता है।",
    },
    {
      point: "Settlement Period और Carry Forward",
      detail:
        "ज़्यादातर DISCOMs में settlement monthly या annually होता है। अगर एक महीने export ज़्यादा है, वो credit अगले महीने carry forward हो सकता है (rules DISCOM/state पर depend करते हैं)। Annual settlement में अक्सर साल के end में excess credit का एक fixed rate पर payout या adjustment होता है — यह सब राज्य के नियमों पर depend करता है।",
    },
    {
      point: "Process Overview (Generic — राज्य के हिसाब से बदलता है)",
      detail:
        "सामान्यतः: 1) DISCOM को net metering के लिए application, 2) Technical feasibility check, 3) Agreement sign, 4) Installation के बाद inspection, 5) Bidirectional meter installation, 6) System commissioning और billing शुरू। Exact timeline और documents राज्य/DISCOM के हिसाब से अलग होते हैं — हमेशा टीम से current process confirm करो।",
    },
  ],

  visualAnalogy: {
    text: [
      "Net Metering = बिजली का बैंक अकाउंट — दिन में deposit (export), रात में withdraw (import)।",
      "Bidirectional meter = वो counter जो दोनों transactions record करता है।",
      "महीने के end में net balance से bill बनता है।",
    ],
    diagram: `
  दिन (धूप तेज़, घर में कम इस्तेमाल):
  Panel generates 5 units ──► Home uses 2 units ──► 3 units EXPORT ──► Grid
                                                         (meter: export +3)

  रात (कोई generation नहीं):
  Grid ──► Home uses 4 units ──► 4 units IMPORT ──► Home
                                    (meter: import +4)

  महीने के end में:
  Total Export: 90 units   Total Import: 70 units
  NET = 70 − 90 = -20 (यानी 20 units का credit, बिल कम आएगा या carry forward होगा)
    `,
  },

  solarExample: [
    "एक 3kW residential system दिन में average 12 units बनाता है, घर 6 units इस्तेमाल करता है — बाकी 6 units export होते हैं हर दिन।",
    "रात में घर 8 units import करता है (lights, fridge, fan)। महीने के end में अगर export > import, bill में credit आता है।",
    "Commercial customer (दुकान) जिसका load दिन में high है, export कम होगा क्योंकि generated बिजली तुरंत इस्तेमाल हो जाती है — उनका ROI calculation अलग होगा residential से।",
  ],

  realLifeExample: [
    "सोचो prepaid mobile data का rollover plan — इस महीने इस्तेमाल ना किया गया data अगले महीने carry होता है। Net metering credit भी कुछ वैसा ही काम करता है (rules के हिसाब से)।",
    "या सोचो एक दुकानदार जो दिन में सामान जमा करता है (stock) और रात में बेचता है — net metering भी बिजली का ऐसा ही 'स्टॉक और सेल' है, grid के through।",
  ],

  salesExample: {
    context:
      "Customer Rakesh Pillai पूछ रहे हैं: 'अगर मेरा bill zero हो जाएगा सोलर लगाने के बाद, तो ये बहुत फ़ायदे का डील है!'",
    wrong: [
      { speaker: "कस्टमर", text: "अगर मेरा bill zero हो जाएगा सोलर लगाने के बाद?" },
      { speaker: "सेल्सपर्सन", text: "हाँ sir, bill पूरा zero हो जाएगा, कुछ नहीं आएगा!" },
      { speaker: "कस्टमर", text: "पक्का? कोई फिक्स चार्ज तो नहीं आएगा?" },
      { speaker: "सेल्सपर्सन", text: "नहीं sir, कुछ भी नहीं आएगा, पूरा फ्री हो जाएगा।" },
    ],
    wrongDebrief:
      "ज़्यादातर DISCOMs में एक fixed/minimum charge लगता है चाहे net units zero या negative हों — यह overpromise है जो customer को bill देखकर गुस्सा कराएगा।",
    right: [
      { speaker: "कस्टमर", text: "अगर मेरा bill zero हो जाएगा सोलर लगाने के बाद?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, अगर आपका system आपकी ज़रूरत के हिसाब से सही size का है, तो आपका energy charge बहुत कम या zero हो सकता है net metering की वजह से। लेकिन ज़्यादातर DISCOMs में एक fixed/minimum charge होता है जो हर महीने आता है चाहे कुछ भी हो — वो exact amount आपके local DISCOM के rules पर depend करता है।",
      },
      { speaker: "कस्टमर", text: "अच्छा, तो exact बचत कितनी होगी?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, आपके पिछले 3 महीनों के bill और average usage देखकर हमारी टीम एक सही estimate बनाएगी — ताकि आपको realistic numbers मिलें, guess नहीं।",
      },
    ],
    rightDebrief:
      "Honest caveat (fixed charge की बात) दी, overpromise नहीं किया, और exact savings के लिए actual bill data पर based calculation का promise किया — यह customer trust बनाता है।",
  },

  mistakes: [
    {
      mistake: "'Bill पूरा zero हो जाएगा' जैसा blanket promise करना",
      fix: "हमेशा mention करो कि fixed/minimum charges अक्सर लागू रहते हैं — exact rules DISCOM पर depend करते हैं।",
    },
    {
      mistake: "Export credit को 'cash में मिलेगा' बोल देना जब actual में bill adjustment होता है",
      fix: "Settlement का तरीका (bill credit vs cash payout) राज्य/DISCOM के rules पर depend करता है — generalize मत करो।",
    },
    {
      mistake: "Net metering installation process को instant/1-day काम बता देना",
      fix: "DISCOM approval और meter installation में समय लगता है — realistic timeline दो, exact दिन टीम confirm करेगी।",
    },
    {
      mistake: "हर राज्य के rules same समझना",
      fix: "Net metering policy राज्य-दर-राज्य अलग होती है — कभी exact numbers/rules खुद से fix मत बताओ।",
    },
  ],

  bestPractices: [
    "Net metering को 'बिजली का बैंक अकाउंट' analogy से explain करो — customer instantly समझता है।",
    "Fixed/minimum charges की बात proactively mention करो ताकि customer को bill पर surprise ना हो।",
    "Exact savings/credit के लिए customer के पिछले bills का actual data इस्तेमाल करो, generic promise मत करो।",
    "Process timeline को honest range में बताओ ('कुछ हफ़्तों का process है') — exact दिन का commitment मत करो।",
    "हमेशा कहो कि exact DISCOM rules और process टीम confirm करेगी — ख़ासकर राज्य बदलने पर।",
  ],

  takeaways: [
    "Net Metering = Export और Import का हिसाब, जिससे bill credit/adjustment मिलता है।",
    "Bidirectional meter दोनों directions (import और export) track करता है।",
    "Settlement period और carry-forward rules राज्य/DISCOM पर depend करते हैं।",
    "Fixed/minimum charges अक्सर लागू रहते हैं, चाहे net units zero हों।",
    "Exact rules, timeline, और savings calculation हमेशा actual data और team confirmation से करो।",
  ],

  memoryTricks: [
    {
      trick: "Net Metering = बिजली का Bank Account",
      meaning: "दिन में Deposit (Export), रात में Withdraw (Import), महीने के end में Net Balance।",
    },
    {
      trick: "Bidirectional = दोनों तरफ़ देखने वाला",
      meaning: "Import भी track करे, Export भी — normal meter सिर्फ़ एक direction देखता है।",
    },
    {
      trick: "Zero Bill ≠ Zero Charge",
      meaning: "Fixed/minimum charge अक्सर रहता है — 'पूरा फ्री' का promise मत करो।",
    },
  ],

  glossary: [
    { term: "Net Metering", meaning: "Export और Import का हिसाब रखकर bill बनाने की billing mechanism।" },
    { term: "Bidirectional Meter", meaning: "Import और Export दोनों directions track करने वाला special meter।" },
    { term: "Export Units", meaning: "घर से grid में भेजी गई excess बिजली।" },
    { term: "Import Units", meaning: "Grid से घर में ली गई बिजली।" },
    { term: "Settlement Period", meaning: "वो समय-सीमा (monthly/annual) जिसमें net credit/charge का हिसाब होता है।" },
    { term: "Carry Forward", meaning: "एक period का unused export credit अगले period में transfer होना।" },
    { term: "Fixed/Minimum Charge", meaning: "DISCOM द्वारा लिया जाने वाला base charge, चाहे net units zero हो।" },
  ],

  flashcards: [
    { front: "Net Metering क्या है?", back: "Export और Import units का हिसाब रखकर bill credit/adjustment देने वाली mechanism।" },
    { front: "Bidirectional Meter normal meter से कैसे अलग है?", back: "यह दोनों directions (import और export) track करता है, normal meter सिर्फ़ एक direction।" },
    { front: "Export Units किसे कहते हैं?", back: "वो excess बिजली जो घर से grid में जाती है।" },
    { front: "क्या net metering से bill हमेशा zero हो जाता है?", back: "नहीं — ज़्यादातर DISCOMs में fixed/minimum charge अभी भी लागू रहता है।" },
    { front: "Settlement rules क्या decide करती है?", back: "राज्य/DISCOM के policy rules — हर जगह अलग हो सकते हैं।" },
  ],

  quiz: [
    {
      question: "Net Metering में 'Net' का मतलब क्या है?",
      options: [
        "सिर्फ़ Import Units",
        "सिर्फ़ Export Units",
        "Import − Export (या Export − Import) का हिसाब",
        "सिर्फ़ Fixed Charge",
      ],
      answer: 2,
      explanation: "Net = Total Import और Total Export के बीच का हिसाब, जिससे बिल बनता है।",
    },
    {
      question: "Bidirectional Meter normal meter से किस तरह अलग है?",
      options: [
        "सिर्फ़ ज़्यादा बिजली record करता है",
        "दोनों directions (import और export) track करता है",
        "सिर्फ़ solar systems में काम करता है",
        "कोई फ़र्क़ नहीं है",
      ],
      answer: 1,
      explanation: "Bidirectional meter import और export दोनों track करता है, जो net metering के लिए ज़रूरी है।",
    },
    {
      question: "क्या net metering लगने के बाद bill पूरी तरह zero हो जाता है?",
      options: [
        "हाँ, हमेशा zero हो जाता है",
        "नहीं, ज़्यादातर DISCOMs में fixed/minimum charge अभी भी लागू रहता है",
        "सिर्फ़ बड़े systems में zero होता है",
        "सिर्फ़ winter में zero होता है",
      ],
      answer: 1,
      explanation: "Fixed/minimum charges अक्सर लागू रहते हैं चाहे net energy units zero हों — overpromise नहीं करनी चाहिए।",
    },
    {
      question: "Export Units किसे कहा जाता है?",
      options: [
        "Grid से ली गई बिजली",
        "घर से grid में भेजी गई excess बिजली",
        "Battery में store बिजली",
        "Panel की rated capacity",
      ],
      answer: 1,
      explanation: "Export Units वो बिजली है जो घर में इस्तेमाल ना होकर grid में चली जाती है।",
    },
    {
      question: "Net metering rules और process किस पर depend करते हैं?",
      options: ["सिर्फ़ panel brand पर", "राज्य/DISCOM के policy rules पर", "Customer की उम्र पर", "घर के रंग पर"],
      answer: 1,
      explanation: "Net metering policy राज्य-दर-राज्य और DISCOM-दर-DISCOM अलग होती है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Net Metering को बैंक अकाउंट analogy से अपने शब्दों में explain करो।",
      hint: "Deposit = Export, Withdraw = Import।",
    },
    {
      type: "roleplay",
      question: "एक customer जो कह रहा है 'bill पूरा zero हो जाएगा' — उसे honest caveat के साथ कैसे जवाब दोगे?",
      hint: "Fixed/minimum charge को proactively mention करो।",
    },
    {
      type: "verbal",
      question: "Bidirectional meter normal meter से कैसे अलग है, एक line में बताओ।",
      hint: "दोनों directions track करना।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms (Net Metering, Bidirectional Meter, Export/Import Units, Settlement, Carry Forward, Fixed Charge) को flashcard बनाओ।",
    "**कल:** Rakesh Pillai example का right version 2 बार ज़ोर से पढ़ो, record करके सुनो।",
    "**3 दिन बाद:** लेसन 35 (बैटरी) और 36 (नेट मीटरिंग) साथ revise करो — Hybrid system में battery और net metering दोनों कैसे साथ काम करते हैं, सोचो।",
    "**7 दिन बाद:** किसी colleague को explain करो: 'Net metering से exact कैसे बचत होती है?' — उनका feedback लो।",
  ],

  roleplay: {
    persona: "Kavita Nair, Kochi — small business owner, दिन में ज़्यादा load रहता है (shop hours में), net metering के फ़ायदे को लेकर confused हैं।",
    setup:
      "Kavita कहती हैं: 'मेरी दुकान दिन में ही खुली रहती है, तो मेरा solar generation भी दिन में ही इस्तेमाल हो जाएगा। तो मुझे net metering का फ़ायदा मिलेगा भी क्या?'",
    customerOpening:
      "मेरी दुकान दिन में ही खुली रहती है, तो मेरा solar generation भी दिन में ही इस्तेमाल हो जाएगा। तो मुझे net metering का फ़ायदा मिलेगा भी क्या?",
    yourTask: [
      "Kavita के high day-time load को समझकर honest answer दो कि उनका export कम होगा residential जैसे customer से।",
      "फिर भी बताओ कि जो बचा हुआ generation export होगा, उसका फ़ायदा मिलेगा — बस residential जितना नहीं।",
      "उनके actual bill/usage pattern के हिसाब से real estimate का promise करो, generic claim मत करो।",
      "Overselling से बचो — उनकी actual situation के हिसाब से realistic picture दो।",
    ],
    evaluation: [
      "क्या high day-time load की situation को honestly समझा और explain किया?",
      "क्या generic 'सबको same फ़ायदा' claim करने से बचा?",
      "क्या exact calculation के लिए actual data पर based approach सुझाया?",
    ],
  },

  summary: [
    "Net Metering export और import units का हिसाब रखकर bill credit/adjustment देने वाली mechanism है।",
    "Bidirectional meter दोनों directions track करता है — यह normal meter से अलग है।",
    "Settlement period, carry forward rules, और fixed charges राज्य/DISCOM पर depend करते हैं।",
    "'Bill zero' जैसा blanket promise कभी मत करो — fixed/minimum charges अक्सर लागू रहते हैं।",
    "Exact savings calculation customer के actual bill data और team confirmation से करो, guess से नहीं।",
  ],

  nextPreview:
    "लेसन 37 — 'On-grid इन्वर्टर': अब हम सबसे common इन्वर्टर को गहराई से सीखेंगे — grid-tie कैसे काम करता है, anti-islanding, single-phase vs three-phase, net meter के साथ इसका रिश्ता, sizing की पहली झलक, और कौन सा customer On-grid के लिए perfect fit है। आगे बढ़ने से पहले: लेसन 36 का quiz 80%+ से पास करो और Kavita Nair roleplay एक बार practice करो।",
};

export default lesson;
