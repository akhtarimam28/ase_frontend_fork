import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 64,
  title: "नेट-मीटरिंग बचत कैलकुलेशन",
  phase: "4",
  duration: "50 मिनट",

  objectives: [
    "Monthly import, export और self-consumption का हिसाब लगाना।",
    "Net billed units निकालना — Import − Export (और carry-forward credit)।",
    "Monthly और annual settlement का savings पर असर समझना।",
    "Export और import rate अलग हों तो savings कैसे बदलती है — calculate करना।",
    "Customer के bill का 'after solar' estimate बनाना — fixed charges और caveats के साथ।",
  ],

  whyMatters: [
    "लेसन 36 में net metering का concept सीखा, लेसन 63 में ROI का basic formula — अब दोनों को जोड़कर customer का असली 'after solar' bill estimate बनाना है।",
    "Customer पूछता है: 'Solar के बाद मेरा bill कितना आएगा?' — यही सबसे ठोस closing number है।",
    "Generation और consumption हर महीने match नहीं करते (लेसन 52, 59) — गर्मी में export, मानसून में import। Settlement rules इसी mismatch का हिसाब तय करते हैं।",
    "हर DISCOM/state के rules अलग — इसलिए यहाँ हम method सीखते हैं, exact rules हमेशा टीम से।",
  ],

  simple: [
    "लेसन 36 का **बिजली बैंक अकाउंट** याद करो।",
    "दिन में जो solar सीधे घर में इस्तेमाल हुआ = 'cash में ख़र्च' — meter तक जाता ही नहीं (self-consumption)।",
    "जो बचकर grid में गया = 'deposit' (export)।",
    "रात/बादल में grid से लिया = 'withdrawal' (import)।",
    "Bill = Import − Export (net), फिर उसमें fixed charge जुड़ता है।",
    "अगर export ज़्यादा हुआ, तो बचा हुआ credit आगे carry हो सकता है — rules के हिसाब से।",
  ],

  professional: [
    {
      point: "तीन हिस्से — Self-consumption, Export, Import",
      detail:
        "Generation = Self-consumption + Export। Consumption = Self-consumption + Import। Self-consumption कितना होगा, यह day-time load पर depend (लेसन 52)। Net meter सिर्फ़ import और export record करता है; self-consumption meter पर दिखता ही नहीं — लेकिन वो भी बचत है।",
    },
    {
      point: "Net Billed Units",
      detail:
        "Net Units = Import − Export (− पिछले महीने का carry-forward credit, अगर rules में हो)। Net positive → उतने units का bill (slab rates पर)। Net negative → credit अगले महीने carry forward (या settlement rules अनुसार)।",
    },
    {
      point: "Worked Example — एक महीना",
      detail:
        "Consumption 400, Generation 420, Self-consumption 180 → Export = 420 − 180 = 240; Import = 400 − 180 = 220; Net = 220 − 240 = −20 → 20 units credit carry forward; bill में energy charge ~0, fixed charge रहेगा।",
    },
    {
      point: "Settlement — Monthly vs Annual",
      detail:
        "Carry-forward: excess credit अगले billing cycle में adjust। Annual settlement: साल के end (settlement period) में बचे credit का क्या होता है — कुछ rules में किसी तय rate पर payment/adjustment, कुछ में lapse/सीमित। इसलिए oversize system (लेसन 55) का extra generation हमेशा पूरा पैसा नहीं देता। Exact rules state/DISCOM policy — टीम से।",
    },
    {
      point: "Net Metering vs Net Billing / Gross Metering",
      detail:
        "Net metering में आमतौर पर export और import units के बीच netting। कुछ जगह 'net billing' या 'gross metering' जैसे मॉडल भी होते हैं जहाँ export अलग rate पर गिना जाता है। ऐसे में savings = (self-consumption + import बचत) × retail rate + export × export rate। Self-consumption बढ़ाना (लेसन 52 load shifting) तब और ज़रूरी।",
    },
    {
      point: "'After Solar' Bill Estimate",
      detail:
        "Steps: 1) Monthly consumption (bill history), 2) Monthly generation (लेसन 59), 3) Self-consumption % का अंदाज़ा (day load से), 4) Import/export, 5) Net units + carry-forward, 6) Net units पर slab charges + fixed charges + duty। Annual bill savings = Before − After। यह ROI (लेसन 63) का ज़्यादा accurate input है।",
    },
  ],

  visualAnalogy: {
    text: [
      "बिजली बैंक: self-consumption = cash ख़र्च, export = deposit, import = withdrawal।",
      "Bill = Net (Import − Export) + Fixed charge।",
      "Extra credit हमेशा पैसा नहीं — settlement rules देखो।",
    ],
    diagram: `
   ONE MONTH (illustrative)
   Generation 420 ─┬─► Self-consumption 180 ─┐
                   └─► EXPORT 240 ─► Grid    │
                                              ├─► Consumption 400
   Grid ─► IMPORT 220 ────────────────────────┘

   NET = Import − Export = 220 − 240 = −20  → 20 units CREDIT ↪ अगले महीने
   Bill = Energy charge (~0) + FIXED CHARGE (रहेगा)

   12-MONTH VIEW
          Gen   Cons   Net (Imp−Exp)
   Mar    520   330    −190  (credit ↑)
   May    510   480     −30
   Jul    350   440     +90  (credit से adjust)
   Dec    410   300    −110
   ── साल के end: बचे credit का क्या? → SETTLEMENT RULES (DISCOM)

   BEFORE vs AFTER (example)
   Before: 400 units × slabs + fixed ≈ ₹3,200
   After : ~0 net units + fixed      ≈ ₹200–300
    `,
  },

  solarExample: [
    "Working couple (self-consumption कम, ~20%): export ज़्यादा, import ज़्यादा — net metering में netting से bill कम, लेकिन अगर export rate कम हो तो savings घटेगी।",
    "दुकान (self-consumption ज़्यादा, ~70%): export कम, net metering rules का असर कम — savings retail rate पर, सीधी।",
    "Oversize system: साल भर export > import, बड़ा credit बचा; annual settlement rule में कम rate पर adjust — extra panels का payback लंबा; इसलिए sizing consumption के हिसाब से।",
  ],

  realLifeExample: [
    "Mobile data rollover plan — इस महीने बचा data अगले महीने, लेकिन साल के end में शायद expire।",
    "दुकान का credit खाता — ग्राहक का advance अगली ख़रीद में adjust, लेकिन हर दुकान के rules अलग।",
  ],

  salesExample: {
    context:
      "Customer Pooja Malhotra (Ludhiana) — 5 kWp quotation; पूछती हैं: 'अगर गर्मियों में बहुत ज़्यादा बिजली बनी तो वो पैसे मुझे मिलेंगे ना? और solar के बाद bill कितना आएगा?'",
    wrong: [
      { speaker: "कस्टमर", text: "Extra बिजली के पैसे मिलेंगे? Bill कितना आएगा?" },
      { speaker: "सेल्सपर्सन", text: "हाँ madam, सब पैसे मिलेंगे, और bill zero हो जाएगा।" },
    ],
    wrongDebrief:
      "Settlement rules check किए बिना 'सब पैसे मिलेंगे' और fixed charge भूलकर 'bill zero' — दोनों overpromise। लेसन 36 का सबसे बड़ा सबक भूल गए।",
    right: [
      { speaker: "कस्टमर", text: "Extra बिजली के पैसे मिलेंगे? Bill कितना आएगा?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, net metering में export units आपके import से adjust होते हैं, और बचा हुआ credit आमतौर पर अगले महीनों में carry forward होता है — गर्मी का extra, मानसून में काम आता है। साल के end में बचे credit का क्या होगा, यह आपके DISCOM के settlement rules पर depend करता है — मैं टीम से current rules confirm करके बताऊँगा।",
      },
      { speaker: "कस्टमर", text: "और bill?" },
      {
        speaker: "सेल्सपर्सन",
        text: "आपके 12 महीने के bills और 5 kW के estimated generation से हमने monthly हिसाब लगाया है — ज़्यादातर महीनों में net units लगभग zero या credit, कुछ मानसून महीनों में थोड़ा import। Fixed charge हर महीने रहेगा। तो अभी के ~₹3,000 के bill की जगह ज़्यादातर महीनों में fixed charge के आसपास — मैं month-wise table WhatsApp कर देता हूँ, assumptions के साथ।",
      },
    ],
    rightDebrief:
      "Carry-forward समझाया, settlement rules को conditional रखा, month-wise estimate दिया, fixed charge साफ़ बताया, और assumptions के साथ table offer की।",
  },

  mistakes: [
    {
      mistake: "'Extra बिजली के सब पैसे मिलेंगे'",
      fix: "Carry-forward और settlement rules DISCOM पर — confirm करो।",
    },
    {
      mistake: "Self-consumption को ignore करके सिर्फ़ meter units देखना",
      fix: "Self-consumption भी बचत है — meter पर नहीं दिखती।",
    },
    {
      mistake: "Annual total से 'bill zero' निकालना",
      fix: "Month-wise हिसाब — मानसून में import हो सकता है।",
    },
    {
      mistake: "Fixed charge भूल जाना",
      fix: "'After solar' bill में fixed charge + duty हमेशा।",
    },
    {
      mistake: "Export और import rate हमेशा बराबर मानना",
      fix: "Local model (net metering/net billing) टीम से confirm।",
    },
  ],

  bestPractices: [
    "'After solar' bill का month-wise table बनाओ — customer को सबसे ठोस number।",
    "Self-consumption % का अंदाज़ा customer की lifestyle से (लेसन 52)।",
    "Settlement और export rules हमेशा current DISCOM policy से — टीम।",
    "Oversize से बचने का logic settlement rules से समझाओ।",
    "Before vs After bill comparison ROI (लेसन 63) में इस्तेमाल करो।",
  ],

  takeaways: [
    "Generation = Self-consumption + Export; Consumption = Self-consumption + Import।",
    "Net units = Import − Export (− carry-forward credit)।",
    "Excess credit carry forward; साल के end का settlement rules पर।",
    "Export rate अलग हो तो self-consumption बढ़ाना ज़्यादा फ़ायदेमंद।",
    "After-solar bill = net units charges + fixed charges + duty।",
  ],

  memoryTricks: [
    {
      trick: "Cash, Deposit, Withdrawal",
      meaning: "Self-consumption, Export, Import।",
    },
    {
      trick: "Net = Import − Export",
      meaning: "Bill का आधार।",
    },
    {
      trick: "Fixed Charge कभी zero नहीं (आमतौर पर)",
      meaning: "After-solar bill में हमेशा जोड़ो।",
    },
  ],

  glossary: [
    { term: "Import", meaning: "Grid से घर में ली गई units।" },
    { term: "Export", meaning: "घर से grid में भेजी गई units।" },
    { term: "Self-consumption", meaning: "Solar की units जो सीधे घर में इस्तेमाल हुईं (meter पर नहीं दिखतीं)।" },
    { term: "Net Billed Units", meaning: "Import − Export (− credit) — जिन पर bill बनता है।" },
    { term: "Carry-forward Credit", meaning: "Excess export units का अगले महीने में adjustment।" },
    { term: "Settlement Period", meaning: "वो अवधि जिसके end में बचे credit का final हिसाब होता है।" },
    { term: "Net Billing / Gross Metering", meaning: "Models जहाँ export अलग rate पर गिना जाता है।" },
  ],

  flashcards: [
    { front: "Export formula?", back: "Generation − Self-consumption।" },
    { front: "Import formula?", back: "Consumption − Self-consumption।" },
    { front: "Gen 450, Cons 380, Self 150 — Net?", back: "Import 230 − Export 300 = −70 (credit)।" },
    { front: "Annual settlement क्या तय करता है?", back: "साल के end में बचे credit का क्या होगा (DISCOM rules)।" },
    { front: "After-solar bill में क्या ज़रूर?", back: "Fixed charge + duty (+ net units के charges)।" },
  ],

  quiz: [
    {
      question: "Generation 500, Self-consumption 200 — Export?",
      options: ["700", "300", "200", "500"],
      answer: 1,
      explanation: "500 − 200 = 300।",
    },
    {
      question: "Consumption 450, Self-consumption 200 — Import?",
      options: ["250", "650", "200", "450"],
      answer: 0,
      explanation: "450 − 200 = 250।",
    },
    {
      question: "Import 250, Export 300 — Net?",
      options: ["+50 bill", "−50 → credit", "550", "0 हमेशा"],
      answer: 1,
      explanation: "250 − 300 = −50 → 50 units credit (rules के अनुसार carry)।",
    },
    {
      question: "Self-consumption बढ़ाना कब ज़्यादा फ़ायदेमंद?",
      options: [
        "जब export rate import rate से कम हो",
        "कभी नहीं",
        "जब system बंद हो",
        "सिर्फ़ रात में",
      ],
      answer: 0,
      explanation: "हर self-consumed unit retail rate पर बचत देता है।",
    },
    {
      question: "Customer पूछे 'extra बिजली के सब पैसे मिलेंगे?' — सही जवाब?",
      options: [
        "'हाँ, सब'",
        "'Carry-forward होता है; साल के end का settlement DISCOM rules पर — मैं confirm करूँगा'",
        "'नहीं, कुछ नहीं'",
        "'पता नहीं'",
      ],
      answer: 1,
      explanation: "Honest + rules confirm।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "Cons 380, Gen 400, Self-consumption 35% of generation — Export, Import, Net?",
      hint: "Self = 140; Export 260; Import 240; Net −20।",
    },
    {
      type: "verbal",
      question: "Self-consumption, export, import को बैंक analogy से समझाओ।",
      hint: "Cash, deposit, withdrawal।",
    },
    {
      type: "calculation",
      question: "Before bill ₹3,000 (fixed ₹200), after solar net units ~0 — after bill लगभग? Monthly savings?",
      hint: "After ≈ fixed + duty; savings ≈ ₹2,800 (illustrative)।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** लेसन 52 के 12-month consumption और लेसन 59 की monthly generation से month-wise import/export/net table बनाओ (self-consumption 30% मानकर)।",
    "**3 दिन बाद:** टीम से अपने area के DISCOM के current net metering/settlement rules का summary लो और नोट करो।",
    "**7 दिन बाद:** Pooja Malhotra example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 36, 52, 63 के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Harish Menon, Kochi — retired, घर पर रहते हैं (self-consumption ज़्यादा), 4 kWp quotation; पड़ोसी ने बताया 'net metering में कोई फ़ायदा नहीं'।",
    setup:
      "Harish जी कहते हैं: 'मेरे पड़ोसी कहते हैं net metering में कुछ नहीं मिलता, सब DISCOM रख लेता है। सच क्या है?'",
    customerOpening:
      "मेरे पड़ोसी कहते हैं net metering में कुछ नहीं मिलता, सब DISCOM रख लेता है। सच क्या है?",
    yourTask: [
      "पड़ोसी की बात को dismiss मत करो — हो सकता है उनका system oversize हो या settlement rules से excess credit का कम फ़ायदा मिला हो।",
      "Harish जी का case समझाओ: घर पर रहते हैं → self-consumption ज़्यादा → बड़ी बचत सीधे, meter पर दिखे बिना।",
      "Carry-forward और settlement rules (DISCOM पर) honestly बताओ।",
      "उनके bill से month-wise 'after solar' estimate का offer।",
      "Sizing consumption के हिसाब से रखने का logic — oversize से बचाव।",
    ],
    evaluation: [
      "क्या पड़ोसी के अनुभव को respect करते हुए सही context दिया?",
      "क्या self-consumption का फ़ायदा साफ़ समझाया?",
      "क्या settlement rules पर honest और conditional रहे?",
    ],
  },

  summary: [
    "Generation = Self-consumption + Export; Consumption = Self-consumption + Import।",
    "Net billed units = Import − Export (− carry-forward credit) — इसी पर energy charge।",
    "Excess credit आमतौर पर carry forward; साल के end का settlement DISCOM rules पर।",
    "Self-consumption भी बचत है — export rate कम हो तो और ज़्यादा अहम।",
    "'After solar' bill = net units charges + fixed charges + duty — month-wise table सबसे भरोसेमंद closing tool।",
  ],

  nextPreview:
    "लेसन 65 — 'सब्सिडी इम्पैक्ट': सरकारी subsidy (जैसे PM Surya Ghar) का net cost और payback पर असर — eligibility की आम शर्तें (residential, DCR panels, approved vendors), subsidy कैसे और कब credit होती है, with/without subsidy comparison, और subsidy की बात बिना overpromise किए कैसे करें। आगे बढ़ने से पहले: लेसन 64 का quiz 80%+ से पास करो और Harish Menon roleplay एक बार practice करो।",
};

export default lesson;
