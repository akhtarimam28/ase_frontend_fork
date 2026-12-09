import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 53,
  title: "मंथली यूनिट कैलकुलेशन",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "बिजली bill के ज़रूरी हिस्से पढ़ना — consumer number, connection type, sanctioned load, meter reading, billed units।",
    "Previous/current reading से units निकालना और billing period को समझना।",
    "Bill amount के हिस्से समझना — energy charge (slab), fixed charge, taxes/duty।",
    "Bill history से average monthly units निकालना।",
    "Bill से 'effective rate per unit' निकालकर savings की पहली झलक देना — honest caveats के साथ।",
  ],

  whyMatters: [
    "बिजली bill solar sizing और savings calculation का सबसे भरोसेमंद input है — customer के पास पहले से है।",
    "Customer अक्सर सिर्फ़ ₹ amount बताता है ('₹4,000 आता है') — लेकिन sizing units से होती है, rupees से नहीं।",
    "Bill पर sanctioned load, connection type (single/three-phase) और consumer number — ये net metering application और system design में भी ज़रूरी हैं (लेसन 37)।",
    "Bill पढ़ना आता है तो आप call पर ही 'मुझे WhatsApp कर दीजिए, मैं देखकर बताता हूँ' कहकर expert की तरह बात कर सकते हो।",
  ],

  simple: [
    "बिजली bill को सोचो **किराने की पर्ची** की तरह।",
    "ऊपर दुकान और ग्राहक का नाम/नंबर (consumer details), फिर कितना सामान लिया (units), हर चीज़ का रेट (slab rate), और ऊपर से कुछ fixed चीज़ें (fixed charge, tax)।",
    "Units कैसे गिने गए: इस महीने की meter reading − पिछले महीने की reading = इस्तेमाल हुए units।",
    "सबसे ज़रूरी: solar के लिए हमें **units** चाहिए, सिर्फ़ ₹ नहीं।",
    "और पीछे/नीचे अक्सर पिछले कई महीनों के units का history छपा होता है — वो सोने की खान है।",
  ],

  professional: [
    {
      point: "Consumer Details",
      detail:
        "Consumer/Account number (net metering application में चाहिए), नाम और पता, DISCOM का नाम, tariff category (domestic/commercial/agricultural आदि — rates और subsidy eligibility इससे जुड़े होते हैं)। Bill format हर DISCOM का अलग होता है — field के नाम थोड़े अलग हो सकते हैं।",
    },
    {
      point: "Technical Details",
      detail:
        "Sanctioned/Contract load (kW) — DISCOM का approve किया हुआ load; कई जगह solar system size की सीमा इससे जुड़ी हो सकती है (rules टीम से confirm)। Connection type/phase — single या three-phase (inverter choice — लेसन 37)। Meter number और meter type।",
    },
    {
      point: "Units Calculation",
      detail:
        "Billed units = Current reading − Previous reading (× multiplying factor, अगर लागू हो)। Billing period देखो — कुछ DISCOMs monthly, कुछ bi-monthly (2 महीने) bill करते हैं। Bi-monthly bill के units को 2 से भाग करके monthly निकालो — यह बहुत common गलती है।",
    },
    {
      point: "Bill Amount के हिस्से",
      detail:
        "Energy charge: units × rate, अक्सर slabs में (पहले X units सस्ते, फिर महँगे)। Fixed/Demand charge: sanctioned load या connection के हिसाब से — units zero हों तब भी लग सकता है (लेसन 36)। Electricity duty/tax, fuel adjustment/surcharge आदि, और कभी-कभी state subsidy/rebate। Exact structure DISCOM और state पर depend।",
    },
    {
      point: "Effective Rate per Unit",
      detail:
        "Rough effective rate = (कुल bill − fixed charges) ÷ units। उदाहरण: ₹3,200 bill, ₹200 fixed, 400 units → (3200 − 200) ÷ 400 = ₹7.5/unit। Solar से बचे हर unit का मूल्य मोटे तौर पर इसी के आसपास (slab system में top slab के units पहले बचते हैं, तो असली बचत का rate अलग हो सकता है)। Exact savings calculation टीम/लेसन 63+ में।",
    },
    {
      point: "Average Monthly Units",
      detail:
        "Bill history (आमतौर पर 6-12 महीने) से: सबका जोड़ ÷ महीनों की गिनती (लेसन 52)। History न हो तो customer से पिछले bills की photos माँगो, या DISCOM portal/app से download करवाओ। 'Estimated/average billing' (meter reading न होने पर) वाले महीनों को ध्यान से देखो — वो असली खपत नहीं हो सकते।",
    },
  ],

  visualAnalogy: {
    text: [
      "Bill = किराने की पर्ची — ग्राहक details, सामान (units), रेट (slab), fixed चीज़ें।",
      "Units = current reading − previous reading।",
      "Solar sizing units से होती है, ₹ से नहीं।",
    ],
    diagram: `
   ┌──────────── SAMPLE ELECTRICITY BILL (illustrative) ────────────┐
   │ DISCOM: ______        Consumer No: 1234567890  ← net metering   │
   │ Name: ______          Category: Domestic (LT)  ← tariff         │
   │ Sanctioned Load: 3 kW ← size limit से जुड़ा    Phase: Single    │
   │─────────────────────────────────────────────────────────────── │
   │ Billing Period: 01-Apr to 30-Apr  (monthly / bi-monthly?)       │
   │ Previous Reading: 12,340   Current Reading: 12,740              │
   │ Units Consumed:  400   ← SOLAR SIZING का INPUT                  │
   │─────────────────────────────────────────────────────────────── │
   │ Energy Charge (slabs)      ₹ 2,850                              │
   │ Fixed Charge               ₹   200  ← solar के बाद भी रहेगा      │
   │ Electricity Duty / Others  ₹   150                              │
   │ TOTAL                      ₹ 3,200                              │
   │─────────────────────────────────────────────────────────────── │
   │ CONSUMPTION HISTORY: May 380 | Jun 460 | Jul 420 | ... ← GOLD! │
   └──────────────────────────────────────────────────────────────── ┘

   Effective rate ≈ (3200 − 200) ÷ 400 = ₹ 7.5 / unit
   ⚠ Bi-monthly bill? Units ÷ 2 = monthly
    `,
  },

  solarExample: [
    "Customer: '₹4,000 bill आता है'। Bill देखा: 480 units, bi-monthly! असल में 240 units/महीना — system size आधा। अगर ₹ या bi-monthly units पर size करते तो दोगुना oversize।",
    "Bill पर sanctioned load 2 kW, लेकिन customer को 5 kW चाहिए — DISCOM के rules के अनुसार load enhancement की ज़रूरत हो सकती है; टीम से process confirm करवाया और customer को पहले ही बताया।",
    "History में 3 महीने 'Average/Estimated billing' लिखा था (meter reading नहीं हुई) — उन महीनों को average से बाहर रखकर बाकी असली readings से हिसाब।",
  ],

  realLifeExample: [
    "Mobile postpaid bill — plan rental (fixed), extra usage (variable), GST। बिजली bill भी वैसा ही।",
    "Car का odometer — इस महीने की reading − पिछले महीने = चली दूरी। बिजली meter भी वही।",
  ],

  salesExample: {
    context:
      "Customer Deepak Joshi (Bhopal) call पर: 'हमारा bill ₹5,000 आता है, कितने का solar लगेगा?'",
    wrong: [
      { speaker: "कस्टमर", text: "हमारा bill ₹5,000 आता है, कितने का solar लगेगा?" },
      { speaker: "सेल्सपर्सन", text: "₹5,000 bill के लिए sir 5 kW लगेगा।" },
    ],
    wrongDebrief:
      "Rupees से सीधे kW निकाल दिया — कोई logic नहीं। Units, billing period, tariff, fixed charges — कुछ नहीं जाना। Bi-monthly bill हुआ तो double oversize।",
    right: [
      { speaker: "कस्टमर", text: "हमारा bill ₹5,000 आता है, कितने का solar लगेगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, सही size units से निकलता है, rupees से नहीं — क्योंकि हर DISCOM का rate और fixed charge अलग होता है। क्या आप अपने latest bill की photo WhatsApp कर सकते हैं? ख़ासकर वो हिस्सा जहाँ units consumed, billing period, sanctioned load और पिछले महीनों का history लिखा हो।",
      },
      { speaker: "कस्टमर", text: "भेज दिया।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Thank you sir। आपका bill 2 महीने (bi-monthly) का है — 620 units, यानी लगभग 310 units/महीना। History में भी 260 से 380 के बीच है, average लगभग 320। Sanctioned load 3 kW, single-phase। इस हिसाब से मोटा-मोटा 2.5 से 3 kW की range बनती है — exact size छत देखकर टीम बताएगी। और आपके bill में जो fixed charge की line है, वो solar के बाद भी रहेगी — savings बताते वक्त मैं उसे अलग रखूँगा।",
      },
    ],
    rightDebrief:
      "Rupees की जगह units माँगे, bi-monthly trap पकड़ा, history से average निकाला, sanctioned load/phase note किया, range दी, और fixed charge expectation honestly set की।",
  },

  mistakes: [
    {
      mistake: "₹ amount से सीधे system size बताना",
      fix: "हमेशा units माँगो — bill photo सबसे अच्छा।",
    },
    {
      mistake: "Bi-monthly bill के units को monthly मान लेना",
      fix: "Billing period ज़रूर देखो; bi-monthly हो तो ÷ 2।",
    },
    {
      mistake: "Estimated/average billing वाले महीनों को असली खपत मानना",
      fix: "Actual readings वाले महीनों से average।",
    },
    {
      mistake: "Fixed charge की बात न करना",
      fix: "Customer को बताओ कि fixed charge solar के बाद भी रहेगा (DISCOM rules)।",
    },
    {
      mistake: "Sanctioned load ignore करना",
      fix: "Bill से note करो; size limits/load enhancement rules टीम से confirm।",
    },
  ],

  bestPractices: [
    "हर lead से पहली माँग: 'latest bill की photo WhatsApp कर दीजिए'।",
    "Bill से 6 चीज़ें note करो: consumer no., category, sanctioned load, phase, billing period, units + history।",
    "Customer को bill पर 2-3 चीज़ें दिखाओ (units, fixed charge) — education से trust।",
    "Effective rate निकालकर savings की rough झलक दो — 'लगभग/approximate' के साथ।",
    "अपने area के DISCOMs के bill formats से परिचित हो जाओ — टीम से sample bills लो।",
  ],

  takeaways: [
    "Solar sizing units से होती है, ₹ से नहीं।",
    "Units = current reading − previous reading; billing period (monthly/bi-monthly) ज़रूर देखो।",
    "Bill amount = energy charge (slabs) + fixed charge + duty/taxes।",
    "Bill history से average monthly units — estimated months को सावधानी से।",
    "Consumer no., sanctioned load, phase — design और net metering के लिए ज़रूरी।",
  ],

  memoryTricks: [
    {
      trick: "Units, Rupees नहीं",
      meaning: "Sizing का input हमेशा units।",
    },
    {
      trick: "Bi-monthly = ÷ 2",
      meaning: "2 महीने के bill को monthly में बदलो।",
    },
    {
      trick: "History = सोने की खान",
      meaning: "Bill पर छपे पिछले महीनों से average।",
    },
  ],

  glossary: [
    { term: "Consumer Number", meaning: "DISCOM में customer का unique account number।" },
    { term: "Tariff Category", meaning: "Connection की श्रेणी — domestic, commercial आदि; rates इससे तय।" },
    { term: "Billing Period", meaning: "कितने समय का bill — monthly या bi-monthly।" },
    { term: "Meter Reading", meaning: "Meter पर दिखा cumulative units का number।" },
    { term: "Slab Rate", meaning: "Units की अलग-अलग श्रेणियों के अलग rates।" },
    { term: "Fixed / Demand Charge", meaning: "Connection/sanctioned load पर लगने वाला charge, units से अलग।" },
    { term: "Estimated Billing", meaning: "Meter reading न होने पर अंदाज़े से बना bill।" },
    { term: "Effective Rate", meaning: "(Bill − fixed charges) ÷ units — per unit का औसत खर्च।" },
  ],

  flashcards: [
    { front: "Units कैसे निकलते हैं?", back: "Current reading − Previous reading।" },
    { front: "Bi-monthly 600 units = monthly?", back: "300 units/महीना।" },
    { front: "Bill के 3 मुख्य हिस्से?", back: "Energy charge (slab), fixed charge, duty/taxes।" },
    { front: "Effective rate formula?", back: "(Total bill − fixed charges) ÷ units।" },
    { front: "Bill से note करने की 6 चीज़ें?", back: "Consumer no., category, sanctioned load, phase, billing period, units + history।" },
  ],

  quiz: [
    {
      question: "Previous reading 8,450, Current 8,790। Units?",
      options: ["340", "8,790", "17,240", "3,400"],
      answer: 0,
      explanation: "8,790 − 8,450 = 340 units।",
    },
    {
      question: "Bill bi-monthly है, 700 units। Monthly units?",
      options: ["700", "350", "1400", "233"],
      answer: 1,
      explanation: "700 ÷ 2 = 350 units/महीना।",
    },
    {
      question: "Bill ₹2,600, fixed charge ₹200, 300 units। Effective rate?",
      options: ["₹8/unit", "₹8.67/unit", "₹2,400", "₹6/unit"],
      answer: 0,
      explanation: "(2600 − 200) ÷ 300 = ₹8/unit।",
    },
    {
      question: "Customer सिर्फ़ ₹ amount बताए — सही कदम?",
      options: [
        "₹ से kW निकाल दो",
        "Bill photo माँगो — units, period, history देखो",
        "Average guess करो",
        "Call ख़त्म करो",
      ],
      answer: 1,
      explanation: "Units ही sizing का सही input हैं।",
    },
    {
      question: "Solar लगने के बाद भी bill में क्या आमतौर पर रहता है?",
      options: ["कुछ नहीं", "Fixed charge (DISCOM rules के अनुसार)", "पूरा energy charge", "Panel का किराया"],
      answer: 1,
      explanation: "Fixed/minimum charges अक्सर लागू रहते हैं (लेसन 36)।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "Bi-monthly bill: previous 15,200, current 15,860; total ₹5,800; fixed ₹300। Monthly units और effective rate?",
      hint: "660 ÷ 2; (5800 − 300) ÷ 660।",
    },
    {
      type: "verbal",
      question: "Customer को 30 seconds में समझाओ कि sizing ₹ से क्यों नहीं होती।",
      hint: "DISCOM rates/fixed charges अलग; units ही energy हैं।",
    },
    {
      type: "roleplay",
      question: "Bill photo माँगने का polite WhatsApp message लिखो।",
      hint: "कौन से हिस्से चाहिए, क्यों।",
    },
  ],

  homework: [
    "**आज:** 8 glossary terms के flashcards बनाओ।",
    "**कल:** अपने घर का latest bill लो — 6 ज़रूरी चीज़ें highlight करो, effective rate निकालो।",
    "**3 दिन बाद:** टीम से अपने area के 2-3 अलग DISCOM/customer bills (personal details छिपाकर) लेकर practice करो।",
    "**7 दिन बाद:** Deepak Joshi example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 23 (kWh/unit) और 36 (net metering) के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Harpreet Kaur, Ludhiana — गृहिणी, bill हर महीने भरती हैं लेकिन कभी ध्यान से पढ़ा नहीं, bill की photo भेज दी है।",
    setup:
      "Harpreet जी कहती हैं: 'मैंने bill भेज दिया है, मुझे तो इसमें कुछ समझ नहीं आता। बस इतना बताओ solar से कितना बचेगा?'",
    customerOpening:
      "मैंने bill भेज दिया है, मुझे तो इसमें कुछ समझ नहीं आता। बस इतना बताओ solar से कितना बचेगा?",
    yourTask: [
      "Bill के 3 ज़रूरी हिस्से आसान भाषा में दिखाओ — units, fixed charge, history।",
      "Billing period check करो (monthly/bi-monthly)।",
      "Effective rate निकालकर rough savings की range दो — 'लगभग' के साथ।",
      "Fixed charge रहने की बात साफ़ बताओ।",
      "Exact savings और quotation के लिए टीम का next step तय करो।",
    ],
    evaluation: [
      "क्या bill को सरल भाषा में समझाया?",
      "क्या billing period और fixed charge जैसी ज़रूरी बातें पकड़ीं?",
      "क्या savings को exact promise की जगह range में बताया?",
    ],
  },

  summary: [
    "बिजली bill solar sizing और savings का सबसे भरोसेमंद input है।",
    "Units = current − previous reading; bi-monthly bill हो तो ÷ 2।",
    "Bill amount में energy charge (slabs), fixed charge और duty/taxes होते हैं — fixed charge solar के बाद भी रहता है।",
    "Bill history से average monthly units निकालो; estimated months को सावधानी से लो।",
    "Consumer no., sanctioned load और phase design व net metering के लिए note करो।",
  ],

  nextPreview:
    "लेसन 54 — 'बैटरी बैकअप': Hybrid और Off-grid customers का सबसे आम सवाल — 'कितने घंटे backup मिलेगा?' Backup hours का formula (usable kWh ÷ backup load kW), inverter efficiency का असर, और customer की backup expectation honestly कैसे set करें। आगे बढ़ने से पहले: लेसन 53 का quiz 80%+ से पास करो और Harpreet Kaur roleplay एक बार practice करो।",
};

export default lesson;
