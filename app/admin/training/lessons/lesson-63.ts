import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 63,
  title: "ROI और पेबैक पीरियड",
  phase: "4",
  duration: "55 मिनट",

  objectives: [
    "Annual savings निकालना — generation × effective rate (और जो savings में नहीं आता उसे अलग रखना)।",
    "Net investment निकालना — system cost − subsidy (अगर eligible)।",
    "Simple payback period का formula लगाना — Net cost ÷ Annual savings।",
    "Simple ROI % और 25 साल की lifetime savings का rough अंदाज़ा लगाना।",
    "बिजली rate बढ़ने, degradation, maintenance जैसे factors और financial numbers को honestly बताने का तरीका सीखना।",
  ],

  whyMatters: [
    "Customer आख़िर में एक ही सवाल पूछता है: 'मेरा पैसा कितने साल में वापस आएगा?' — यही लेसन उसका जवाब है।",
    "Phase 4 के सारे calculations (bill, sizing, generation, PR) यहीं आकर एक number में बदलते हैं।",
    "ROI पर overpromise सबसे ख़तरनाक है — '2 साल में पैसा वापस' जैसा झूठ customer के bills में साफ़ पकड़ा जाता है।",
    "सही, transparent payback calculation customer को confident decision लेने में मदद करता है — और यही आपकी closing की ताक़त है।",
  ],

  simple: [
    "Solar को सोचो एक **FD (Fixed Deposit)** या दुकान में लगाए पैसे की तरह।",
    "आज एक बार पैसा लगाया (net cost)।",
    "हर साल बिजली bill में बचत = 'कमाई' (annual savings)।",
    "कितने साल में बचत से पूरा लगाया पैसा वापस आ जाए = payback period।",
    "उसके बाद जो भी बचत है (system 25 साल तक चल सकता है) = मुनाफ़ा।",
    "Formula: Payback (साल) = Net Cost ÷ सालाना बचत।",
  ],

  professional: [
    {
      point: "Step 1 — Annual Savings",
      detail:
        "Annual Savings ≈ Yearly Generation (units, लेसन 59) × Effective Rate (₹/unit, लेसन 53)। उदाहरण: 3 kWp × ~1,400 = 4,200 units × ₹7 ≈ ₹29,400/साल। ध्यान: fixed charges solar के बाद भी रहते हैं (उन्हें savings में मत गिनो); slab system में ऊपर के महँगे units पहले बचते हैं; export units का credit DISCOM/net metering rules पर depend (लेसन 36)।",
    },
    {
      point: "Step 2 — Net Investment",
      detail:
        "Net Cost = System Cost (quotation) − Subsidy (अगर customer और system eligible हों)। Subsidy की रकम, eligibility (जैसे residential, DCR panels), और credit का तरीका scheme rules पर depend करता है — हमेशा टीम से current rules confirm करो। उदाहरण (सिर्फ़ गणित के लिए): ₹1,80,000 − ₹78,000 = ₹1,02,000।",
    },
    {
      point: "Step 3 — Simple Payback",
      detail:
        "Payback (years) = Net Cost ÷ Annual Savings। ₹1,02,000 ÷ ₹29,400 ≈ 3.5 साल। Subsidy के बिना: ₹1,80,000 ÷ ₹29,400 ≈ 6.1 साल। ये सिर्फ़ illustrative numbers हैं — असली numbers customer के bill, location, quotation और subsidy rules से।",
    },
    {
      point: "Step 4 — Simple ROI और Lifetime Savings",
      detail:
        "Simple annual ROI % ≈ Annual Savings ÷ Net Cost × 100 → 29,400 ÷ 1,02,000 ≈ 29%। 25 साल की rough savings: annual savings × 25 — लेकिन degradation (generation घटेगा), बिजली rate बढ़ना (savings बढ़ सकती है), और maintenance/inverter replacement खर्च शामिल करने पर असली number अलग होगा। Detailed financial model (IRR आदि) टीम/software से।",
    },
    {
      point: "Factors जो Payback बदलते हैं",
      detail:
        "बिजली tariff बढ़ना (payback छोटा), panel degradation (थोड़ा लंबा), inverter replacement जैसा future खर्च (लंबा), maintenance/cleaning/AMC खर्च, net metering export rates, shading/PR कम होना, loan/EMI पर interest (अगर financing)। हमेशा बताओ कि कौन से assumptions लिए।",
    },
    {
      point: "Honest Communication",
      detail:
        "Range दो ('लगभग 3.5-5 साल, इन assumptions पर'), assumptions लिखकर दो, best-case को guarantee की तरह मत बोलो, subsidy को 'confirmed' तभी कहो जब rules check हों, और 'पैसा वापस' की जगह 'बचत से investment recover' भाषा।",
    },
  ],

  visualAnalogy: {
    text: [
      "Solar = एक बार का investment, हर साल bill बचत की 'कमाई'।",
      "Payback = कितने साल में बचत से लगाया पैसा वापस।",
      "Payback के बाद = मुनाफ़ा (system की बाकी उम्र)।",
    ],
    diagram: `
   ROI / PAYBACK — 4 STEPS (illustrative numbers)
   ┌──────────────────────────────────────────────────────────────┐
   │ 1. Annual Savings = Units/yr × ₹/unit                        │
   │    4,200 × ₹7          = ₹29,400 / साल                       │
   │                                                              │
   │ 2. Net Cost = System Cost − Subsidy (rules से confirm)        │
   │    ₹1,80,000 − ₹78,000 = ₹1,02,000                           │
   │                                                              │
   │ 3. Payback = Net Cost ÷ Annual Savings                       │
   │    1,02,000 ÷ 29,400   ≈ 3.5 साल   (बिना subsidy ≈ 6.1 साल)  │
   │                                                              │
   │ 4. Simple ROI = Savings ÷ Net Cost × 100  ≈ 29% / साल        │
   └──────────────────────────────────────────────────────────────┘

   CUMULATIVE SAVINGS vs INVESTMENT (₹)
   ₹ │                                          ╱ savings बढ़ती रहती है
     │                                    ╱
     │ ── Net Cost ──────────╳─────────────────  ← PAYBACK (~3.5 yr)
     │                 ╱
     │           ╱
     │     ╱
     └──────────────────────────────────────────── साल
       0    1    2    3    4    5   ...   25
    (degradation, tariff बढ़ना, maintenance से curve बदलता है)
    `,
  },

  solarExample: [
    "Residential 3 kWp (ऊपर वाले illustrative numbers): payback ~3.5 साल subsidy के साथ, ~6 साल बिना — customer को दोनों दिखाए, subsidy eligibility टीम से confirm करवाई।",
    "Commercial दुकान, effective rate ज़्यादा (मान लो ₹10/unit), subsidy नहीं (scheme residential के लिए): 10 kWp ₹5,00,000, 14,000 units × ₹10 = ₹1,40,000/yr → payback ~3.6 साल।",
    "Customer जिसका ज़्यादातर generation export होगा और local rules में export का rate कम है — savings estimate उसी हिसाब से adjust किया, payback लंबा निकला; honestly बताया।",
  ],

  realLifeExample: [
    "दुकान में ₹1 लाख की मशीन जो हर साल ₹25,000 बचाए — 4 साल में पैसा वापस, फिर मुनाफ़ा।",
    "Bank FD पर ~6-7% ब्याज — solar का simple ROI अक्सर इससे ज़्यादा दिखता है (customer के case पर depend), लेकिन तुलना करते वक्त risk और assumptions भी बताओ।",
  ],

  salesExample: {
    context:
      "Customer Manoj Saini (Jaipur), average 350 units/महीना, 3 kWp quotation देख रहे हैं: 'सब बोलते हैं 2 साल में पैसा वसूल। आप बताओ सच क्या है?'",
    wrong: [
      { speaker: "कस्टमर", text: "सब बोलते हैं 2 साल में पैसा वसूल, सच क्या है?" },
      { speaker: "सेल्सपर्सन", text: "जी sir, 2 साल में पूरा वसूल, उसके बाद 23 साल फ्री बिजली!" },
    ],
    wrongDebrief:
      "बिना calculation unrealistic payback, 'फ्री बिजली' का overpromise (fixed charges रहते हैं, maintenance होता है)। Customer 2 साल बाद अपने bills से हिसाब लगाएगा और भरोसा टूटेगा।",
    right: [
      { speaker: "कस्टमर", text: "सब बोलते हैं 2 साल में पैसा वसूल, सच क्या है?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Sir, मैं आपके numbers से हिसाब दिखाता हूँ। 3 kW साल में लगभग 4,000-4,300 units बनाएगा। आपके bill के हिसाब से effective rate करीब ₹7 है, तो साल की बचत लगभग ₹28,000-30,000 — fixed charges अलग रहेंगे।",
      },
      { speaker: "कस्टमर", text: "और payback?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Quotation के बाद, अगर आप subsidy के लिए eligible हैं — जो हमारी टीम current rules से confirm करेगी — तो net cost से भाग करके लगभग 3.5 से 4 साल का payback बनता है; subsidy न मिले तो करीब 6 साल। उसके बाद system की बाकी उम्र तक बचत चलती रहेगी, बस maintenance और कभी inverter replacement का खर्च ध्यान में रखना होगा। मैं ये सब assumptions के साथ लिखकर WhatsApp कर देता हूँ।",
      },
    ],
    rightDebrief:
      "Customer के actual data से calculation, savings range, fixed charges और future costs की honest बात, subsidy को confirm करने तक conditional रखा, और assumptions लिखकर देने का offer — trust बनाकर close की तरफ़।",
  },

  mistakes: [
    {
      mistake: "'2 साल में पैसा वसूल' जैसा unrealistic payback",
      fix: "Customer के data से calculate करो; range दो।",
    },
    {
      mistake: "'25 साल फ्री बिजली' बोलना",
      fix: "Fixed charges, maintenance, degradation, inverter replacement — honestly।",
    },
    {
      mistake: "Subsidy को पक्का मानकर payback बताना",
      fix: "Eligibility/rules confirm होने तक दोनों scenarios (with/without)।",
    },
    {
      mistake: "Fixed charges को savings में गिनना",
      fix: "Savings = energy charge में बचत।",
    },
    {
      mistake: "Export-heavy customer के लिए full rate पर savings",
      fix: "Net metering/export rules के हिसाब से adjust।",
    },
  ],

  bestPractices: [
    "Payback calculation customer के bill और quotation से — calculator पर दिखाओ।",
    "With-subsidy और without-subsidy दोनों scenarios।",
    "Assumptions (units, rate, subsidy, degradation) लिखकर दो।",
    "FD comparison दो, लेकिन risk/assumptions साथ।",
    "Future costs (AMC, inverter replacement) पहले से mention करो।",
  ],

  takeaways: [
    "Annual Savings ≈ Yearly units × Effective rate (fixed charges अलग)।",
    "Net Cost = System Cost − Subsidy (rules confirm)।",
    "Payback = Net Cost ÷ Annual Savings।",
    "Simple ROI % = Annual Savings ÷ Net Cost × 100।",
    "Range + assumptions + honest future costs — 'फ्री बिजली' या '2 साल' जैसे promises नहीं।",
  ],

  memoryTricks: [
    {
      trick: "Cost ÷ बचत = साल",
      meaning: "Payback formula।",
    },
    {
      trick: "बचत ÷ Cost = ROI",
      meaning: "Simple ROI % (× 100)।",
    },
    {
      trick: "Subsidy = 'अगर'",
      meaning: "Confirm होने तक दोनों scenarios।",
    },
  ],

  glossary: [
    { term: "ROI", meaning: "Return on Investment — लगाए पैसे पर कितना return (%)।" },
    { term: "Payback Period", meaning: "बचत से investment वापस आने में लगने वाले साल।" },
    { term: "Net Cost", meaning: "System cost − subsidy (अगर eligible)।" },
    { term: "Annual Savings", meaning: "Solar से साल में बिजली bill में बचत।" },
    { term: "Lifetime Savings", meaning: "System की उम्र भर की कुल बचत (degradation और खर्चों के साथ)।" },
    { term: "Tariff Escalation", meaning: "समय के साथ बिजली rate का बढ़ना।" },
    { term: "IRR", meaning: "Internal Rate of Return — detailed financial measure (टीम/software से)।" },
  ],

  flashcards: [
    { front: "Payback formula?", back: "Net Cost ÷ Annual Savings।" },
    { front: "Simple ROI formula?", back: "Annual Savings ÷ Net Cost × 100।" },
    { front: "5,000 units × ₹8 = ?", back: "₹40,000/साल।" },
    { front: "Net ₹1,50,000, savings ₹40,000 — payback?", back: "≈ 3.75 साल।" },
    { front: "Savings में क्या नहीं गिनते?", back: "Fixed charges (वो solar के बाद भी रहते हैं)।" },
  ],

  quiz: [
    {
      question: "Net cost ₹1,20,000, annual savings ₹30,000 — payback?",
      options: ["2 साल", "4 साल", "6 साल", "30 साल"],
      answer: 1,
      explanation: "1,20,000 ÷ 30,000 = 4 साल।",
    },
    {
      question: "ऊपर वाले case का simple ROI?",
      options: ["4%", "25%", "40%", "120%"],
      answer: 1,
      explanation: "30,000 ÷ 1,20,000 × 100 = 25%।",
    },
    {
      question: "4,500 units/yr, effective rate ₹7.5 — annual savings?",
      options: ["₹33,750", "₹4,500", "₹3,375", "₹60,000"],
      answer: 0,
      explanation: "4,500 × 7.5 = ₹33,750।",
    },
    {
      question: "Subsidy eligibility अभी confirm नहीं — payback कैसे बताओगे?",
      options: [
        "Subsidy मानकर",
        "With और without subsidy दोनों scenarios",
        "Subsidy की बात ही मत करो",
        "Customer से पूछो",
      ],
      answer: 1,
      explanation: "Conditional scenarios = honest picture।",
    },
    {
      question: "'25 साल फ्री बिजली' क्यों ग़लत है?",
      options: [
        "Solar 25 साल नहीं चलता",
        "Fixed charges, maintenance, degradation, inverter replacement जैसे खर्च/असर रहते हैं",
        "Bill बढ़ जाता है",
        "Panel का रंग बदलता है",
      ],
      answer: 1,
      explanation: "बचत बहुत होती है, लेकिन 'फ्री' नहीं।",
    },
  ],

  knowledgeCheck: [
    {
      type: "calculation",
      question: "4 kWp, 1,400 units/kWp/yr, rate ₹7, system ₹2,40,000, subsidy (मान लो) ₹78,000 — savings, net cost, payback (दोनों scenarios), ROI?",
      hint: "5,600 × 7 = 39,200; 1,62,000 ÷ 39,200; 2,40,000 ÷ 39,200।",
    },
    {
      type: "verbal",
      question: "Customer को payback FD/दुकान analogy से 30 seconds में समझाओ।",
      hint: "एक बार investment, हर साल बचत की कमाई।",
    },
    {
      type: "roleplay",
      question: "Customer कहे 'दूसरे ने 2 साल payback बोला' — कैसे जवाब दोगे?",
      hint: "उसके numbers से calculation दिखाओ; assumptions पूछने की सलाह।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ; 4-step ROI card बनाओ।",
    "**कल:** 10 practice cases — with/without subsidy, residential और commercial।",
    "**3 दिन बाद:** अपने घर के bill (लेसन 53), size (55) और generation (59) से पूरा payback निकालो।",
    "**7 दिन बाद:** Manoj Saini example का right version roleplay करो।",
    "**Phase 4 milestone की तैयारी:** 5 असली bills (personal details छिपाकर) लेकर sizing + ROI sheet बनाना शुरू करो।",
  ],

  roleplay: {
    persona: "Rekha Joshi, Nashik — school teacher, retirement की planning, ₹1.5 लाख FD तोड़कर solar लगाने पर विचार।",
    setup:
      "Rekha जी कहती हैं: 'मेरी FD पर 7% मिल रहा है। उसे तोड़कर solar लगाऊँ तो क्या ज़्यादा फ़ायदा होगा? मुझे risk नहीं चाहिए।'",
    customerOpening:
      "मेरी FD पर 7% मिल रहा है। उसे तोड़कर solar लगाऊँ तो क्या ज़्यादा फ़ायदा होगा? मुझे risk नहीं चाहिए।",
    yourTask: [
      "उनकी financial planning और risk aversion का सम्मान करो।",
      "उनके bill से savings और simple ROI निकालकर FD से compare करो।",
      "Honest risks/assumptions बताओ: generation मौसम से बदलता है, maintenance, inverter replacement, rules बदल सकते हैं।",
      "Financing/EMI option हो तो (company policy) बताओ, ताकि पूरी FD न तोड़नी पड़े — टीम से confirm।",
      "Decision पूरी तरह उनका — pressure नहीं।",
    ],
    evaluation: [
      "क्या FD comparison numbers के साथ fair था?",
      "क्या risks और assumptions honestly बताए?",
      "क्या risk-averse customer पर pressure डालने से बचे?",
    ],
  },

  summary: [
    "Annual savings ≈ yearly units × effective rate — fixed charges savings में नहीं गिनते।",
    "Net cost = system cost − subsidy (eligibility और rules टीम से confirm)।",
    "Payback = Net cost ÷ Annual savings; Simple ROI = Annual savings ÷ Net cost × 100।",
    "Tariff बढ़ना, degradation, maintenance और inverter replacement असली numbers बदलते हैं।",
    "हमेशा customer के data से, range और assumptions के साथ — 'फ्री बिजली' या '2 साल' जैसे promises कभी नहीं।",
  ],

  nextPreview:
    "लेसन 64 — 'नेट-मीटरिंग बचत कैलकुलेशन': Net metering (लेसन 36) को अब numbers में — monthly import/export का हिसाब, net billed units, carry-forward credit, annual settlement, export और import rate अलग हों तो savings पर असर, और customer के bill का 'after solar' estimate बनाना। आगे बढ़ने से पहले: लेसन 63 का quiz 80%+ से पास करो और Rekha Joshi roleplay एक बार practice करो।",
};

export default lesson;
