import type { Lesson } from "../types";

const lesson: Lesson = {
  number: 48,
  title: "मॉनिटरिंग सिस्टम",
  phase: "3",
  duration: "40 मिनट",

  objectives: [
    "Solar monitoring system क्या है और कैसे काम करता है (inverter → data logger → cloud → app) — समझाना।",
    "Monitoring app के मुख्य numbers पढ़ना — current power (kW), today's generation (kWh), total generation, alerts।",
    "Generation कम आने के आम कारण पहचानना (मौसम, धूल, shading, WiFi बंद, fault)।",
    "Expected vs actual generation की honest तुलना करना सिखाना।",
    "Customer को monitoring से अपने system पर भरोसा करना सिखाना — और after-sales में इसका इस्तेमाल।",
  ],

  whyMatters: [
    "Installation के बाद customer का सबसे बड़ा सवाल: 'मेरा system ठीक चल रहा है या नहीं?' — monitoring इसका जवाब है।",
    "बहुत सी complaints असल में fault नहीं होतीं — बादल वाला दिन, धूल, या WiFi बंद होने से app में data न आना। इन्हें समझाना आपका काम है।",
    "Monitoring से असली faults जल्दी पकड़ में आते हैं — generation loss कम, customer खुश, referrals ज़्यादा।",
    "Sales में monitoring एक ठोस भरोसे वाला point है: 'आप अपने phone पर रोज़ देख सकते हो कि system कितनी बिजली बना रहा है।'",
  ],

  simple: [
    "Monitoring को सोचो **fitness band / smartwatch** की तरह — लेकिन solar system के लिए।",
    "Smartwatch आपके steps, heart rate रोज़ दिखाती है; solar app दिखाता है — अभी कितनी बिजली बन रही है, आज कितनी बनी, कुल कितनी बनी।",
    "Inverter एक छोटे device (data logger / WiFi stick) से internet पर data भेजता है, और आप phone app पर देखते हो।",
    "अगर कुछ गड़बड़ हो — जैसे inverter में fault — तो app alert भी दे सकता है।",
    "याद रखो: WiFi बंद = app में data नहीं दिखेगा, लेकिन system फिर भी बिजली बना रहा हो सकता है।",
  ],

  professional: [
    {
      point: "Monitoring Chain",
      detail:
        "Inverter (data record करता है) → Data logger / communication module (WiFi, LAN, GPRS/4G) → Manufacturer का cloud server → Mobile app / web portal। कई inverters में WiFi module built-in या plug-in stick के रूप में आता है। Exact options brand/model पर depend करते हैं।",
    },
    {
      point: "App के मुख्य Numbers",
      detail:
        "Current Power (kW): इस पल कितनी बिजली बन रही है। Today's Yield/Generation (kWh): आज अब तक कितनी units बनीं। Monthly/Yearly/Total (kWh/MWh): लंबी अवधि का generation। कुछ systems में consumption, export/import (smart meter/CT के साथ), battery SOC (Hybrid में), और alerts/fault codes भी।",
    },
    {
      point: "Expected Generation की समझ",
      detail:
        "एक rough thumb rule: भारत के कई हिस्सों में 1 kW system अच्छे मौसम में औसतन लगभग 4 units/दिन के आसपास बना सकता है (location, season, tilt, shading पर बहुत depend करता है)। गर्मी में साफ़ दिन ज़्यादा, मानसून/सर्दी में कम। Exact expected generation की calculation Phase 4 में सीखेंगे — customer को specific numbers quote करने से पहले टीम की site-based estimate लो।",
    },
    {
      point: "Generation कम होने के आम कारण",
      detail:
        "1) बादल/बारिश/धुंध, 2) Panels पर धूल/पक्षियों की बीट, 3) नई shading (पेड़ बढ़ना, नई building), 4) गर्मी (temperature effect — लेसन 30), 5) Grid बंद (On-grid में anti-islanding — लेसन 37), 6) Inverter trip/fault, 7) MCB/isolator off, 8) सिर्फ़ WiFi/data logger बंद (system चल रहा, data नहीं जा रहा)।",
    },
    {
      point: "Daily/Monthly Pattern पढ़ना",
      detail:
        "एक साफ़ दिन का graph घंटी (bell curve) जैसा दिखता है — सुबह कम, दोपहर peak, शाम कम। बादल वाले दिन graph टेढ़ा-मेढ़ा। अगर साफ़ दिन में भी graph अचानक flat/zero हो, तो fault या grid issue की जाँच। एक जैसे दिनों में generation लगातार गिर रहा हो, तो cleaning या जाँच की ज़रूरत।",
    },
    {
      point: "After-sales में Monitoring",
      detail:
        "कई EPC companies customer की permission से monitoring access रखती हैं ताकि proactive service दे सकें। Customer को app setup, login, और basic पढ़ना handover के समय सिखाना चाहिए। Data privacy और access की policy company की terms के अनुसार।",
    },
  ],

  visualAnalogy: {
    text: [
      "Monitoring = solar की smartwatch — रोज़ की 'health report' phone पर।",
      "WiFi बंद ≠ system बंद।",
      "साफ़ दिन = घंटी जैसा graph।",
    ],
    diagram: `
   ☀ PANELS → INVERTER → [DATA LOGGER / WiFi] → ☁ CLOUD → 📱 APP
                 │
          data record करता है

   APP SCREEN:
   ┌──────────────────────────────────┐
   │ Current Power :   3.2 kW         │
   │ Today         :  14.6 kWh        │
   │ This Month    : 380   kWh        │
   │ Total         :   4.1 MWh        │
   │ Status        : ✓ Normal         │
   └──────────────────────────────────┘

   POWER GRAPH (एक दिन):
   साफ़ दिन:        ▁▂▄▆█▆▄▂▁        (घंटी जैसा)
   बादल वाला दिन:   ▁▃▁▅▂▆▁▃▁        (टेढ़ा-मेढ़ा)
   Fault/Grid off:  ▁▂▄▁▁▁▁▁▁        (अचानक zero → जाँच!)
    `,
  },

  solarExample: [
    "Customer का 3kW system, अप्रैल का साफ़ दिन, app में ~12-14 units — normal range के आसपास (location पर depend)।",
    "जुलाई की बारिश में उसी system में 5-6 units — customer ने complaint की; graph देखकर समझाया कि बादल वाला pattern है, fault नहीं।",
    "App में 3 दिन से data नहीं — जाँच में पता चला घर का WiFi router बदला गया था और data logger reconnect नहीं हुआ। System पूरे समय चल रहा था।",
    "साफ़ धूप वाले दिन दोपहर में graph अचानक zero — inverter पर fault code, service team ने जल्दी ठीक किया।",
  ],

  realLifeExample: [
    "Smartwatch में steps कम दिखें तो पहले देखते हो — watch charge थी? Bluetooth connected था? वैसे ही — app में कम data हो तो पहले WiFi check।",
    "Car का dashboard — fuel, speed, warning light। Solar app वही dashboard है।",
  ],

  salesExample: {
    context:
      "Installation के 2 हफ़्ते बाद customer Asha Pandey (Patna) का call: 'आज मेरा app सिर्फ़ 4 units दिखा रहा है, आपने तो 3kW लगाया था! System ख़राब है क्या?' (बाहर कल से बारिश हो रही है)",
    wrong: [
      { speaker: "कस्टमर", text: "आज app सिर्फ़ 4 units दिखा रहा है! System ख़राब है क्या?" },
      { speaker: "सेल्सपर्सन", text: "Madam, आपको पता नहीं, solar ऐसे ही चलता है। कुछ नहीं हुआ।" },
    ],
    wrongDebrief:
      "Customer को patronize किया ('आपको पता नहीं'), बिना जाँचे dismiss किया, और कुछ समझाया नहीं। अगर सच में fault होता तो loss बढ़ता; और अगर नहीं भी होता तो customer का भरोसा टूट गया।",
    right: [
      { speaker: "कस्टमर", text: "आज app सिर्फ़ 4 units दिखा रहा है! System ख़राब है क्या?" },
      {
        speaker: "सेल्सपर्सन",
        text: "Madam, अच्छा किया आपने app check किया और बताया। क्या आपके यहाँ आज बादल या बारिश है? और app में आज का graph कैसा दिख रहा है — ऊपर-नीचे हो रहा है या बिल्कुल zero पर है?",
      },
      { speaker: "कस्टमर", text: "हाँ, कल से बारिश है। Graph ऊपर-नीचे है।" },
      {
        speaker: "सेल्सपर्सन",
        text: "तो यह बादल वाले दिन का normal pattern लग रहा है — बारिश में धूप कम मिलने से generation कम होता है। साफ़ धूप वाले दिन फिर से ज़्यादा आएगा। फिर भी, मैं हमारी service team से आपका system remotely check करवा देता हूँ। अगर साफ़ दिन में भी कम आए, या graph अचानक zero हो जाए, तो मुझे तुरंत बताइए।",
      },
    ],
    rightDebrief:
      "Customer की सजगता की तारीफ़ की, diagnostic सवाल पूछे (मौसम, graph), honest explanation दी, और फिर भी जाँच का offer किया — dismiss भी नहीं, panic भी नहीं।",
  },

  mistakes: [
    {
      mistake: "कम generation की हर complaint को बिना जाँचे dismiss करना",
      fix: "मौसम, graph pattern, WiFi पूछो; ज़रूरत हो तो service team से जाँच करवाओ।",
    },
    {
      mistake: "Sale के समय 'रोज़ पक्का X units आएँगे' का promise",
      fix: "मौसम के हिसाब से variation बताओ; expected generation range टीम के estimate से।",
    },
    {
      mistake: "App में data न दिखने को सीधा 'system बंद' मान लेना",
      fix: "पहले WiFi/data logger check — system चल रहा हो सकता है।",
    },
    {
      mistake: "Handover में app setup न सिखाना",
      fix: "Installation के दिन app login, numbers पढ़ना, और कब call करना है — सब सिखाओ।",
    },
  ],

  bestPractices: [
    "Monitoring को 'solar की smartwatch' से समझाओ।",
    "Sale में generation को 'मौसम के हिसाब से ऊपर-नीचे' की honest range में बताओ।",
    "Customer को 'घंटी जैसा graph = healthy' और 'अचानक zero = call करो' — ये दो rules सिखाओ।",
    "Complaint पर पहले 3 सवाल: मौसम? Graph pattern? WiFi/app connected?",
    "Remote monitoring access (customer की permission से) proactive service के लिए इस्तेमाल करो।",
  ],

  takeaways: [
    "Monitoring chain: Inverter → Data logger → Cloud → App।",
    "मुख्य numbers: Current Power (kW), Today (kWh), Monthly/Total, Alerts।",
    "Generation मौसम, धूल, shading, गर्मी, grid और faults से बदलता है।",
    "साफ़ दिन का graph घंटी जैसा; अचानक zero = जाँच।",
    "WiFi बंद ≠ system बंद; complaint को dismiss नहीं, diagnose करो।",
  ],

  memoryTricks: [
    {
      trick: "Monitoring = Solar की Smartwatch",
      meaning: "रोज़ की health report phone पर।",
    },
    {
      trick: "घंटी = ठीक, Flat Zero = फ़ोन करो",
      meaning: "Graph shape से system की हालत।",
    },
    {
      trick: "मौसम, Graph, WiFi — पहले तीन सवाल",
      meaning: "कम generation की complaint में diagnosis order।",
    },
  ],

  glossary: [
    { term: "Monitoring System", meaning: "Solar system का performance data देखने की व्यवस्था — app/portal।" },
    { term: "Data Logger", meaning: "Inverter का data internet पर भेजने वाला device/module।" },
    { term: "Current Power (kW)", meaning: "इस पल बन रही बिजली।" },
    { term: "Yield / Generation (kWh)", meaning: "एक अवधि में बनी कुल बिजली (units)।" },
    { term: "Fault Code / Alert", meaning: "Inverter द्वारा बताई गई किसी गड़बड़ी की सूचना।" },
    { term: "SOC (State of Charge)", meaning: "Battery कितने % charged है (Hybrid/Off-grid में)।" },
    { term: "Remote Monitoring", meaning: "Service team द्वारा दूर से system का data देखकर जाँच।" },
  ],

  flashcards: [
    { front: "Monitoring chain क्या है?", back: "Inverter → Data logger → Cloud → App।" },
    { front: "kW vs kWh app में?", back: "kW = इस पल की power; kWh = अब तक कुल बनी units।" },
    { front: "साफ़ दिन का graph कैसा?", back: "घंटी (bell curve) जैसा — सुबह कम, दोपहर peak, शाम कम।" },
    { front: "App में data नहीं — पहला check?", back: "WiFi/data logger connected है या नहीं।" },
    { front: "कम generation complaint के 3 सवाल?", back: "मौसम? Graph pattern? WiFi/app connected?" },
  ],

  quiz: [
    {
      question: "App में 'Current Power: 2.5 kW' का मतलब?",
      options: [
        "आज कुल 2.5 units बनीं",
        "इस पल 2.5 kW बिजली बन रही है",
        "System 2.5 साल पुराना है",
        "Battery 2.5% है",
      ],
      answer: 1,
      explanation: "kW instant power है; kWh कुल energy।",
    },
    {
      question: "App में 3 दिन से data नहीं दिख रहा। सबसे पहले क्या check करें?",
      options: ["Panels बदलें", "WiFi/data logger connection", "Inverter बदलें", "Structure"],
      answer: 1,
      explanation: "अक्सर WiFi/router बदलने से logger disconnect होता है — system चल रहा हो सकता है।",
    },
    {
      question: "साफ़ धूप वाले दिन दोपहर में graph अचानक zero हो गया। क्या संकेत है?",
      options: ["Normal है", "Fault या grid/isolator issue — जाँच ज़रूरी", "बादल", "Panels साफ़ हैं"],
      answer: 1,
      explanation: "साफ़ दिन में अचानक zero असामान्य है — fault, grid off, या MCB/isolator की जाँच।",
    },
    {
      question: "बारिश के मौसम में generation कम आना —",
      options: ["हमेशा fault है", "आमतौर पर normal है क्योंकि धूप कम मिलती है", "Panel ख़राब है", "Inverter ख़राब है"],
      answer: 1,
      explanation: "बादल/बारिश में irradiance कम — generation naturally कम।",
    },
    {
      question: "Sale के समय generation के बारे में सबसे honest बात?",
      options: [
        "'रोज़ पक्का 20 units'",
        "'मौसम के हिसाब से ऊपर-नीचे होगा; टीम आपकी site के लिए expected range बताएगी'",
        "'कभी कम नहीं होगा'",
        "'पता नहीं'",
      ],
      answer: 1,
      explanation: "Variation को honestly बताओ; numbers site-based estimate से।",
    },
  ],

  knowledgeCheck: [
    {
      type: "verbal",
      question: "Monitoring को smartwatch analogy से 30 seconds में समझाओ।",
      hint: "Steps = generation, heart rate = current power, alerts।",
    },
    {
      type: "roleplay",
      question: "Customer कहे 'app में आज कम units हैं' — तुम्हारे पहले 3 सवाल क्या होंगे?",
      hint: "मौसम, graph, WiFi।",
    },
    {
      type: "verbal",
      question: "Generation कम होने के 5 आम कारण बताओ।",
      hint: "बादल, धूल, shading, गर्मी, grid/fault/WiFi।",
    },
  ],

  homework: [
    "**आज:** 7 glossary terms के flashcards बनाओ।",
    "**कल:** किसी inverter brand का demo app/portal (अगर public demo हो) या YouTube walkthrough देखो — numbers पहचानो।",
    "**3 दिन बाद:** लेसन 30 (temperature), 31 (shadow), 37 (On-grid) और 48 साथ revise करो — 'generation कम क्यों' की पूरी list बनाओ।",
    "**7 दिन बाद:** Asha Pandey example का right version roleplay करो।",
    "**Phase 3 Milestone की तैयारी:** On-grid, Off-grid, Hybrid की 1-page product cheat-sheet पूरी करो — अगले लेसन (ब्रांड कम्पैरिज़न) के बाद Phase 3 ख़त्म।",
  ],

  roleplay: {
    persona: "Col. (Retd.) Vikram Singh, Dehradun — detail-oriented, Excel में हर दिन का generation लिखते हैं, 6 महीने पुराना 5kW system।",
    setup:
      "Colonel साहब कहते हैं: 'पिछले महीने औसत 22 units/दिन था, इस महीने 17 पर आ गया। मौसम भी लगभग साफ़ रहा। मुझे data के साथ explanation चाहिए, बहाने नहीं।'",
    customerOpening:
      "पिछले महीने औसत 22 units/दिन था, इस महीने 17 पर आ गया। मुझे data के साथ explanation चाहिए, बहाने नहीं।",
    yourTask: [
      "उनकी record-keeping की तारीफ़ करो और concern को seriously लो।",
      "संभावित कारण बताओ: season बदलना (दिन छोटे/सूरज का angle), धूल जमा होना, नई shading, temperature — लेकिन guess को fact की तरह मत बोलो।",
      "Data-based जाँच का offer दो: remote monitoring से string-wise/daily pattern देखना, ज़रूरत हो तो site visit और cleaning।",
      "Follow-up की तारीख़ तय करो।",
    ],
    evaluation: [
      "क्या customer के data को respect किया, 'बहाना' नहीं दिया?",
      "क्या संभावित कारणों को possibilities की तरह बताया, confirmed facts की तरह नहीं?",
      "क्या concrete next step (जाँच + follow-up) दिया?",
    ],
  },

  summary: [
    "Monitoring system (inverter → data logger → cloud → app) customer को रोज़ system की हालत दिखाता है।",
    "Current power (kW), daily/total generation (kWh) और alerts — मुख्य numbers हैं।",
    "Generation मौसम, धूल, shading, गर्मी, grid और faults से बदलता है — हर कमी fault नहीं होती।",
    "साफ़ दिन में घंटी जैसा graph healthy है; अचानक zero जाँच का संकेत।",
    "Complaint को dismiss नहीं, diagnose करो — मौसम, graph, WiFi; फिर ज़रूरत हो तो service team।",
  ],

  nextPreview:
    "लेसन 49 — 'ब्रांड कम्पैरिज़न (ऑब्जेक्टिव)': Phase 3 का आख़िरी लेसन — panels, inverters और batteries के brands को objectively कैसे compare करें: Tier/bankability, certifications, warranty terms, local service network, datasheet specs — और सबसे ज़रूरी, competitor brands के बारे में बिना बुराई किए honest तुलना कैसे करें। आगे बढ़ने से पहले: लेसन 48 का quiz 80%+ से पास करो और Col. Vikram Singh roleplay एक बार practice करो।",
};

export default lesson;
