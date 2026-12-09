import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 72,
  title: "स्कूल",
  phase: "5",
  duration: "45 मिनट",

  objectives: [
    "School/college customer की buying behaviour समझना — private vs government/aided।",
    "Decision-makers पहचानना — management/trustees, principal, accountant, कभी parents' committee।",
    "School का load pattern (दिन में, छुट्टियों में कम) और solar का fit समझना।",
    "Budget cycles, approvals और लंबे decision process को manage करना।",
    "'Educational value' और safety angle को honestly, बिना manipulation के इस्तेमाल करना।",
  ],

  whyMatters: [
    "Schools की बड़ी छतें और दिन का load — solar के लिए natural fit।",
    "लेकिन decision management/trust के हाथ में होता है, budget yearly cycle पर चलता है, और approvals में समय लगता है।",
    "Children की safety सबसे बड़ी priority — installation और system की safety पर कोई compromise नहीं।",
    "Government schools के लिए procurement अलग (tenders, government schemes) — salesperson को सही रास्ता पता होना चाहिए।",
  ],

  simple: [
    "School customer को सोचो **एक परिवार जिसमें सैकड़ों बच्चे हैं** — लेकिन फ़ैसला 'बड़ों की committee' करती है।",
    "School दिन में चलता है (सुबह 8 से दोपहर 2-3) — solar के सबसे अच्छे घंटों में (लेसन 52)।",
    "छुट्टियों (गर्मी की छुट्टियाँ) में load कम — उस समय का generation export/credit (लेसन 64)।",
    "उनकी चिंता: पैसा (fees से चलने वाला budget), बच्चों की safety, और 'parents क्या सोचेंगे'।",
    "बोनस: बच्चों के लिए solar एक 'live science lab' बन सकता है।",
  ],

  professional: [
    {
      point: "School Types",
      detail:
        "Private unaided schools: management/trust decide करता है, budget fees से — ROI और cash flow अहम। Government/aided schools: procurement अक्सर government process/tenders या specific schemes से — individual sale कम, सही channel (department/tender) पता करो। Colleges/universities: बड़े campuses, formal procurement, committee।",
    },
    {
      point: "Decision-Makers",
      detail:
        "Chairman/Trustees/Management committee (final), Principal (operations, safety, parents), Accountant/Bursar (budget, payments), Maintenance/admin head (technical, roof), कभी PTA/parents' committee (बड़े खर्च/visibility वाले फ़ैसलों में)। पूछो: 'Approval कैसे होता है — management meeting कब होती है?'",
    },
    {
      point: "Load Pattern",
      detail:
        "School hours में ज़्यादा load (पंखे, lights, computer lab, smart classes, कुछ में AC), शाम/रात कम, गर्मी की छुट्टियों में बहुत कम। High daytime self-consumption अच्छा; छुट्टियों का surplus net metering settlement rules पर (लेसन 64) — sizing इसी हिसाब से, oversize नहीं। Residential school (hostel) में pattern अलग।",
    },
    {
      point: "Budget और Timing",
      detail:
        "Schools अक्सर financial year/academic year के हिसाब से budget तय करते हैं। Installation के लिए सबसे अच्छा समय — छुट्टियाँ (बच्चे campus पर नहीं, safety और disruption दोनों कम)। Financing/EMI/OPEX options (company policy) cash flow में मदद कर सकते हैं।",
    },
    {
      point: "Safety — Non-negotiable",
      detail:
        "छत पर बच्चों की पहुँच रोकना (locked access), structure और wiring की safety (लेसन 43-47), DB/inverter की जगह बच्चों की पहुँच से दूर, earthing/SPD/LA (लेसन 43-44), installation के समय safety barricading। Safety features को quotation में साफ़ दिखाओ — यही school management का भरोसा बनाता है।",
    },
    {
      point: "Educational Value (Honestly)",
      detail:
        "Monitoring display (लेसन 48) से बच्चे live generation देख सकते हैं, science projects, 'green school' पहचान। यह एक genuine benefit है — लेकिन इसे main ROI की जगह नहीं, extra value की तरह बताओ। बच्चों या parents के emotions से pressure बनाना unethical है।",
    },
  ],

  visualAnalogy: {
    text: [
      "School = सैकड़ों बच्चों का परिवार, फ़ैसला बड़ों की committee का।",
      "School hours = solar hours — natural fit।",
      "Safety पहले, educational value बोनस।",
    ],
    diagram: `
   SCHOOL LOAD vs SOLAR (एक school day)
   Load:  ▁▁▃▇████▆▃▁▁▁▁   (8 AM – 2/3 PM)
   Solar: ▁▁▂▄▆███▆▄▂▁▁▁
          6  8  10 12 2  4  6
   → ज़्यादातर generation सीधे इस्तेमाल ✓

   SCHOOL YEAR
   Apr ███  May ▁ Jun ▁ (छुट्टियाँ — load कम, export ↑)  Jul ███ ... Mar ███
   → Sizing: school days के हिसाब से, oversize नहीं
   → Installation: छुट्टियों में (safety + disruption कम)

   DECISION-MAKERS
   Trustees/Management (final) ── Principal (safety, parents)
        │                            │
   Accountant (budget)          Maintenance/Admin (roof, technical)
        └──── कभी PTA (बड़े खर्च) ────┘

   SAFETY CHECKLIST
   [ ] Roof access locked    [ ] DB/Inverter बच्चों की पहुँच से दूर
   [ ] Earthing/SPD/LA       [ ] Installation barricading
    `,
  },

  solarExample: [
    "Private school (Jaipur), 1,200 students, बड़ी छत: 40 kWp — school hours में ज़्यादातर generation इस्तेमाल; installation गर्मी की छुट्टियों में; lobby में generation display लगाया।",
    "Principal की चिंता — 'बच्चे छत पर चले गए तो?': roof door पर lock, warning signage, DB room locked — quotation में safety section।",
    "Government school — salesperson ने individual quotation की जगह सही channel (education department/scheme process) के बारे में टीम से जानकारी ली और school को guide किया।",
  ],

  realLifeExample: [
    "School bus ख़रीदना — management decide, principal safety देखते हैं, accountant budget, parents' भरोसा।",
    "School में smart class लगवाना — budget cycle, approval meeting, छुट्टियों में installation।",
  ],

  salesExample: {
    context:
      "Customer: Principal Mrs. Sunita Rao, Green Valley Public School (Pune)। Call पर: 'Idea अच्छा है, लेकिन decision management करेगा। और मुझे बच्चों की safety की बहुत चिंता है।'",
    wrong: [
      { speaker: "कस्टमर", text: "Decision management करेगा, और safety की चिंता है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, safety की कोई problem नहीं। और सोचिए, parents को बताएँगे कि आपका school green है तो admissions बढ़ेंगे — आप ही management को convince कर दीजिए।",
      },
    ],
    wrongDebrief:
      "Safety concern dismiss किया, admissions बढ़ने जैसा unverified claim, और principal पर convince करने का बोझ डाला — management तक सीधा पहुँचने का plan नहीं।",
    right: [
      { speaker: "कस्टमर", text: "Decision management करेगा, और safety की चिंता है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, बिल्कुल सही — बच्चों की safety सबसे पहले। हम design में ये शामिल करते हैं: छत पर locked access, inverter और DB बच्चों की पहुँच से दूर locked जगह पर, पूरी earthing और surge protection, और installation छुट्टियों में ताकि campus पर बच्चे न हों।",
      },
      { speaker: "कस्टमर", text: "Management को क्या दिखाऊँ?" },
      {
        speaker: "सेल्सपर्सन",
        text: "मैं आपके पिछले 12 महीने के bills से एक 1-page summary बनाता हूँ — size, cost, savings, payback, और safety features — management meeting के लिए। अगर आप ठीक समझें, तो मैं meeting में आकर 10 मिनट presentation दे सकता हूँ और उनके सवालों का जवाब। आपकी अगली management meeting कब है?",
      },
    ],
    rightDebrief:
      "Safety को specific measures से address किया, principal को ready material दिया, management तक सीधे पहुँचने का respectful offer, और meeting timing पूछकर next step तय किया।",
  },

  mistakes: [
    {
      mistake: "Safety को हल्के में लेना",
      fix: "Specific safety measures — quotation में साफ़।",
    },
    {
      mistake: "'Admissions बढ़ेंगे' जैसे unverified claims",
      fix: "Educational value को extra benefit की तरह, बिना guarantee।",
    },
    {
      mistake: "सिर्फ़ principal पर निर्भर रहना",
      fix: "Management/trustees तक पहुँचने का plan — meeting presentation।",
    },
    {
      mistake: "छुट्टियों का low load ignore करके oversize",
      fix: "School days load + settlement rules से sizing।",
    },
    {
      mistake: "Government school को private की तरह pitch",
      fix: "सही procurement channel टीम से पता करो।",
    },
  ],

  bestPractices: [
    "Safety section हर school quotation में।",
    "Management meeting के लिए 1-page summary + 10-min presentation।",
    "Installation timing — छुट्टियाँ।",
    "Budget cycle पूछो — कब approval होता है।",
    "Monitoring display/educational angle — extra value, honestly।",
  ],

  takeaways: [
    "School load = दिन का — solar के लिए natural fit; छुट्टियों में कम।",
    "Decision: management/trustees; principal = key influencer।",
    "Safety non-negotiable — locked access, protected equipment, holiday installation।",
    "Budget cycles और approval meetings — धैर्य और timing।",
    "Government schools — अलग procurement channel।",
  ],

  memoryTricks: [
    {
      trick: "School hours = Solar hours",
      meaning: "High self-consumption।",
    },
    {
      trick: "बच्चे पहले, बचत बाद में",
      meaning: "Safety पहले address करो।",
    },
    {
      trick: "छुट्टियों में install",
      meaning: "Safety + disruption कम।",
    },
  ],

  glossary: [
    { term: "Trust / Management Committee", meaning: "Private school का governing body — final decision।" },
    { term: "Aided School", meaning: "Government से funding पाने वाला school — procurement rules अलग हो सकते हैं।" },
    { term: "PTA", meaning: "Parent-Teacher Association।" },
    { term: "Budget Cycle", meaning: "साल में कब budget तय/approve होता है।" },
    { term: "Generation Display", meaning: "Live solar generation दिखाने वाली screen — educational use।" },
    { term: "Restricted Access", meaning: "Roof/DB तक सिर्फ़ authorized लोगों की पहुँच।" },
  ],

  flashcards: [
    { front: "School solar के लिए natural fit क्यों?", back: "दिन का load, बड़ी छत।" },
    { front: "School में final decision?", back: "Management/trustees (principal key influencer)।" },
    { front: "School installation का सबसे अच्छा समय?", back: "छुट्टियाँ।" },
    { front: "School safety के 4 measures?", back: "Locked roof access, DB/inverter locked, earthing/SPD/LA, barricading।" },
    { front: "Government school?", back: "अलग procurement channel — टीम से।" },
  ],

  quiz: [
    {
      question: "School का load solar के साथ क्यों अच्छा match करता है?",
      options: ["रात में load", "School hours दिन में — solar generation के समय", "Battery ज़रूरी", "Weekend load"],
      answer: 1,
      explanation: "High self-consumption।",
    },
    {
      question: "Principal safety के बारे में चिंतित — सही जवाब?",
      options: [
        "'कोई problem नहीं'",
        "Specific safety measures बताना — locked access, protected equipment, holiday installation",
        "Discount",
        "Management से सीधे बात",
      ],
      answer: 1,
      explanation: "Specific measures भरोसा बनाते हैं।",
    },
    {
      question: "'Green school से admissions बढ़ेंगे' — यह claim?",
      options: ["पक्का सच", "Unverified — इसे guarantee की तरह नहीं बताना", "Compulsory", "Subsidy है"],
      answer: 1,
      explanation: "Educational value extra benefit, guarantee नहीं।",
    },
    {
      question: "Sizing में गर्मी की छुट्टियों का क्या ध्यान?",
      options: [
        "Ignore करो",
        "Load कम — oversize से बचो, settlement rules देखो",
        "दोगुना size",
        "Battery लगाओ",
      ],
      answer: 1,
      explanation: "Holiday surplus का फ़ायदा rules पर।",
    },
    {
      question: "Government school के लिए सही approach?",
      options: [
        "Private की तरह direct quotation",
        "सही procurement channel (department/scheme/tender) टीम से पता करना",
        "Ignore",
        "Discount",
      ],
      answer: 1,
      explanation: "Process अलग होता है।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "School के decision-makers और हर एक की चिंता बताओ।",
      hint: "Trustees-strategy/budget, principal-safety, accountant-payments, admin-roof।",
    },
    {
      type: "roleplay",
      question: "Management meeting के लिए 10-minute presentation outline बनाओ।",
      hint: "Bills → size → cost/savings/payback → safety → educational value → timeline।",
    },
    {
      type: "verbal",
      question: "School installation की safety checklist बताओ।",
      hint: "Access, equipment, protection, barricading।",
    },
  ],

  homework: [
    "**आज:** 6 glossary terms के flashcards बनाओ।",
    "**कल:** अपने इलाक़े के 5 schools की list — private/government, छत का अंदाज़ा।",
    "**3 दिन बाद:** School management के लिए 1-page summary template बनाओ (safety section के साथ)।",
    "**7 दिन बाद:** Mrs. Sunita Rao example का right version roleplay करो।",
    "**Spaced repetition:** लेसन 43-46 (safety components), 52, 64 के flashcards दोहराओ।",
  ],

  roleplay: {
    persona: "Mr. Thomas, Chairman, St. Mary's School Trust (Kochi) — budget को लेकर सावधान, कहते हैं इस साल का budget बंद हो चुका है।",
    setup:
      "Mr. Thomas कहते हैं: 'Proposal अच्छा है, लेकिन इस साल का budget already allocate हो चुका है। अगले साल देखेंगे।'",
    customerOpening:
      "Proposal अच्छा है, लेकिन इस साल का budget already allocate हो चुका है। अगले साल देखेंगे।",
    yourTask: [
      "उनके budget process का सम्मान करो — pressure मत डालो।",
      "पूछो: अगले budget की planning कब शुरू होती है? — proposal उसी समय तक तैयार रखने का offer।",
      "Financing/EMI/OPEX options (company policy) बताओ जो इस साल के budget पर कम बोझ डालें — लेकिन push नहीं।",
      "Follow-up date तय करो (budget planning से पहले), CRM में note।",
      "Relationship बनाए रखो — बीच में कोई useful जानकारी (case study) भेजने की permission।",
    ],
    evaluation: [
      "क्या budget constraint को respect किया?",
      "क्या alternatives बिना pressure के दिए?",
      "क्या long-term follow-up plan बनाया?",
    ],
  },

  summary: [
    "Schools का दिन का load और बड़ी छतें solar के लिए natural fit हैं; छुट्टियों में load कम।",
    "Decision management/trustees का; principal key influencer — दोनों तक सही material पहुँचाओ।",
    "Children की safety non-negotiable — specific measures quotation में और installation छुट्टियों में।",
    "Budget cycles और approval meetings के हिसाब से timing और धैर्य।",
    "Educational value एक genuine bonus है — लेकिन बिना exaggeration या emotional pressure के।",
  ],

  nextPreview:
    "लेसन 73 — 'हॉस्पिटल': Hospital और clinic customers — 24×7 critical load, backup और power quality की अहमियत, medical equipment के साथ सावधानी, decision-makers (owner doctor, administrator, biomedical/maintenance), और life-safety से जुड़े systems में बिना overpromise के बात करना। आगे बढ़ने से पहले: लेसन 72 का quiz 80%+ से पास करो और Mr. Thomas roleplay एक बार practice करो।",
};

export default lesson;
