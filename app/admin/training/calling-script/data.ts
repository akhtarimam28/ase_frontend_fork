import { INDUSTRIAL_SCRIPTS } from "./industrial-scripts";
export type SystemType = "ongrid" | "offgrid" | "hybrid" | "water-heater" | "street-light" | "vfd-pump";

export type Industry = "residential" | "commercial" | "industrial";

export const SERVICE_LABELS: Record<SystemType, string> = {
  ongrid: "On-Grid System",
  offgrid: "Off-Grid System",
  hybrid: "Hybrid System",
  "water-heater": "Solar Water Heater",
  "street-light": "Solar Street Light",
  "vfd-pump": "VFD Solar Pump",
};

export const INDUSTRY_LABELS: Record<Industry, string> = {
  residential: "Residential",
  commercial: "Commercial",
  industrial: "Industrial",
};

export type ScriptSection = {
  heading: string;
  lines: string[];
};

export type CallingScript = {
  type: SystemType;
  industry: Industry;
  label: string;
  industryLabel: string;
  subtitle: string;
  whoToTarget: string;
  keyIdea: string;
  sections: ScriptSection[];
  objections: { objection: string; response: string }[];
  qualifyingQuestions: string[];
};

export type SubSectorScript = {
  industry: Industry;
  sector: string;
  label: string;
  subtitle: string;
  whoToTarget: string;
  keyIdea: string;
  sections: ScriptSection[];
  objections: { objection: string; response: string }[];
  qualifyingQuestions: string[];
};

export const SCRIPTS: CallingScript[] = [
  // ───────────────────────── ON-GRID ─────────────────────────
  {
    type: "ongrid",
    industry: "residential",
    label: "On-Grid System Lead",
    industryLabel: "Residential",
    subtitle: "Grid-tied, no battery — homeowner wants bijli bill kam karna",
    whoToTarget:
      "Independent house, villa, apartment ya housing society ka resident jo grid-connected area mein hai, backup ki zarurat nahi (ya already DG/inverter se cover hai), aur sirf monthly electricity bill kam karna chahta hai.",
    keyIdea:
      "Residential on-grid ka pitch 'bill savings + PM Surya Ghar subsidy + fast payback' pe centre karo. Battery/backup ki baat mat uthao jab tak lead khud na pooche — unka decision driver ROI aur subsidy hai, backup nahi.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne humari website/inquiry form pe ghar ke liye solar system ke baare mein interest dikhaya tha, isliye call kar raha/rahi hoon — 2 minute ka time milega?",
          "Aapka current monthly electricity bill roughly kitna aata hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Bill ka amount sunke rough system size samjho (approx: ₹3000+/month wale ghar 3-5KW range mein fit hote hain).",
          "Poochho: roof pe shadow-free space available hai kya (approx sq.ft)? Single phase ya 3-phase connection hai?",
          "Poochho: PM Surya Ghar subsidy ke baare mein pehle se kuch jaante hain ya pehli baar sunn rahe hain?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "On-grid system aapke ghar ka bijli bill 80-90% tak kam kar sakta hai — extra generated units grid ko export hote hain aur net-metering se credit milta hai.",
          "PM Surya Ghar yojana ke under residential rooftop pe up to ₹78,000 tak subsidy mil sakti hai, eligibility ke hisaab se.",
          "Investment typically 3-5 saal mein payback ho jata hai, aur system ki life 25 years hoti hai — baaki 20 saal almost free electricity.",
          "Hum Deye make ke BIS/IEC certified inverters use karte hain, with 8 years manufacturer warranty, aur EMI financing bhi available hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke liye ek free site visit aur exact quotation arrange kar sakta/sakti hoon — kal ya parso convenient rahega?",
          "Quotation mein exact system size, cost, subsidy aur expected savings breakdown milega, koi obligation nahi hai.",
        ],
      },
    ],
    objections: [
      {
        objection: "Bijli jaane pe system kaam nahi karega na?",
        response:
          "Sahi pakde — on-grid system grid-tied hai, isliye grid failure pe yeh safety ke liye automatically band ho jata hai. Agar aapko backup bhi chahiye to hum hybrid system recommend karte hain, jisme battery add hoti hai.",
      },
      {
        objection: "Itna investment zyada lagta hai.",
        response:
          "Samajh sakta/sakti hoon. Isliye hum EMI/financing options bhi offer karte hain, aur PM Surya Ghar subsidy se upfront cost kam ho jata hai. Payback 3-5 saal mein, uske baad 20 saal free bijli.",
      },
      {
        objection: "Subsidy milegi kya aur kaise apply karein?",
        response:
          "PM Surya Ghar scheme ke under residential rooftop ke liye subsidy applicable hoti hai, eligibility aapke state aur discom ke rules pe depend karti hai — paperwork aur application hum end-to-end handle karte hain, site visit ke time exact amount confirm kar denge.",
      },
    ],
    qualifyingQuestions: [
      "Monthly average electricity bill?",
      "Roof type aur shadow-free area available?",
      "Single-phase ya 3-phase connection?",
      "Independent house, villa ya apartment/society?",
      "Decision timeline — kitni jaldi install karna chahte hain?",
    ],
  },
  {
    type: "ongrid",
    industry: "commercial",
    label: "On-Grid System Lead",
    industryLabel: "Commercial",
    subtitle: "Grid-tied, no battery — business daytime tariff bachana chahta hai",
    whoToTarget:
      "Shop, office, hotel, restaurant, clinic, school ya petrol pump jaisa commercial establishment jiska load mostly daytime mein hota hai aur jo high commercial electricity tariff se bachna chahta hai, backup zaroori nahi.",
    keyIdea:
      "Commercial on-grid ka pitch 'daytime load directly solar se match + fastest payback (3-4 saal) + 40% accelerated depreciation' pe centre karo. Business owner ROI aur tax benefit dono sunna chahta hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar solutions ke liye.",
          "Aapne business/establishment ke liye solar inquiry ki thi — abhi monthly commercial electricity bill roughly kitna aata hai?",
          "Aapka business daytime hours mein chalta hai ya 24x7 operation hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: roof/terrace pe kitna shadow-free area available hai, aur connection single-phase ya 3-phase hai?",
          "Poochho: current sanctioned load aur peak demand kya hai — isse system sizing aur net-metering feasibility decide hoti hai.",
          "Poochho: business GST-registered company hai kya — accelerated depreciation benefit ke liye relevant hai.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Commercial on-grid system aapke daytime load ko directly solar se match karta hai — jab business chal raha hota hai, tab hi solar generate karta hai, isliye savings sabse zyada hoti hai.",
          "Payback typically 3-4 saal mein ho jata hai — residential se bhi faster, kyunki commercial tariff higher hota hai.",
          "40% accelerated depreciation ka tax benefit mil sakta hai companies ke liye, jo effective cost aur kam kar deta hai.",
          "Agar upfront capex nahi karna chahte, hum RESCO/PPA model bhi offer karte hain — zero capex pe bhi savings milti hain per unit rate ke through.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki load aur roof details ke basis pe main exact ROI calculation aur quotation prepare karvata/karvati hoon.",
          "Site visit free hai — business hours mein hi karva denge taaki operations disturb na ho. Kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Business ke liye capex block karna sahi nahi lagta.",
        response:
          "Samajh sakta/sakti hoon. Isliye hum RESCO/PPA model bhi offer karte hain — koi upfront investment nahi, aap sirf lower per-unit rate pe solar electricity use karte hain aur bijli bill se kam cost padta hai.",
      },
      {
        objection: "Roof pe AC/other equipment hai, space kam hai.",
        response:
          "Koi baat nahi — site visit ke time hum available shadow-free area ka exact survey karte hain aur jo bhi space hai usi mein optimum size ka system design kar dete hain. Partial coverage se bhi significant savings milti hai.",
      },
      {
        objection: "Business shift/relocate ho sakta hai future mein.",
        response:
          "Agar aap owned property hain to solar ek long-term asset ki tarah kaam karta hai aur property value bhi badhata hai. Rented property ke case mein hum aapke saath timeline discuss karke sahi decision lene mein help karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly commercial electricity bill aur tariff slab?",
      "Business daytime hai ya 24x7 operation?",
      "Roof/terrace shadow-free area available?",
      "Sanctioned load/connection phase (single/3-phase)?",
      "Owned property hai ya rented, aur GST-registered company hai kya?",
    ],
  },
  {
    type: "ongrid",
    industry: "industrial",
    label: "On-Grid System Lead",
    industryLabel: "Industrial",
    subtitle: "Grid-tied, no battery — factory/plant bulk power cost kam karna chahta hai",
    whoToTarget:
      "Factory, processing unit, warehouse, cold storage ya mill jiska power ek major operating cost hai, jo bade scale (100kW+) ka on-grid rooftop ya ground-mount system chahta hai, HT/LT connection ke saath, backup alag se DG se already cover hai.",
    keyIdea:
      "Industrial on-grid ka pitch 'per-unit cost reduction at scale + ESG/tax benefits + long-term O&M partnership' pe centre karo. Yeh decision usually procurement/plant-head level pe hota hai — technical detail aur numbers ready rakho.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, industrial solar EPC solutions ke liye.",
          "Aapki facility ke liye solar inquiry mili thi — plant ka approximate monthly power consumption aur sanctioned load kya hai?",
          "Connection HT (high tension) hai ya LT, aur currently koi DG backup use ho raha hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop area available hai ya ground-mount/open land bhi option hai — dono ke basis pe system size badal jata hai.",
          "Poochho: load profile kya hai — continuous 24x7 ya shift-based daytime-heavy?",
          "Poochho: existing DG sets hain kya, aur solar-DG synchronization ki requirement hai ya nahi.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Industrial-scale on-grid system aapki per-unit power cost ko ₹5-7/unit tak reduce kar sakta hai, scale ke hisaab se.",
          "Hum 100kW se multi-MW tak ke plants design karte hain, HT/LT grid integration aur DG synchronization ke saath — poora EPC turnkey solution.",
          "Long-term O&M contract ke saath system performance guaranteed rehti hai, aur ESG/sustainability reporting ke liye bhi yeh asset help karta hai.",
          "Corporate tax benefits (accelerated depreciation) aur long payback-free period (25 years life) industrial scale pe bade savings deta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapki plant details ke basis pe technical team se feasibility study aur detailed proposal prepare karvata/karvati hoon.",
          "Site visit/technical survey schedule kar sakte hain plant ke convenient time pe — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Humara plant production-critical hai, downtime afford nahi kar sakte.",
        response:
          "Installation aur commissioning hum plant ke planned maintenance window ke hisaab se schedule karte hain, taaki production disturb na ho. Hamari EPC team industrial sites pe experienced hai minimal-disruption installation ke liye.",
      },
      {
        objection: "Existing DG set ke saath conflict to nahi hoga?",
        response:
          "Nahi, hum solar-DG synchronization panels design karte hain jo dono sources ko safely aur efficiently manage karte hain — grid, solar aur DG teeno coordinate karte hain bina kisi safety issue ke.",
      },
      {
        objection: "Itna bada investment approval process lamba hoga.",
        response:
          "Samajh sakta/sakti hoon — isliye hum detailed ROI, payback aur financing options (loan/RESCO) ke saath ek complete proposal dete hain jo management approval ke liye seedha present kiya ja sake.",
      },
    ],
    qualifyingQuestions: [
      "Monthly power consumption aur sanctioned load (kW/MW)?",
      "HT ya LT connection, aur existing DG capacity?",
      "Rooftop area ya ground-mount/open land available?",
      "Load profile — continuous 24x7 ya shift-based?",
      "Budget approval timeline aur decision-maker kaun hai?",
    ],
  },

  // ───────────────────────── OFF-GRID ─────────────────────────
  {
    type: "offgrid",
    industry: "residential",
    label: "Off-Grid System Lead",
    industryLabel: "Residential",
    subtitle: "No grid / remote home — complete independence chahiye",
    whoToTarget:
      "Farmhouse, remote village ghar, ya residential property jahan grid connection nahi hai ya bahut unreliable hai, aur ghar ke liye complete independent power solution chahiye.",
    keyIdea:
      "Residential off-grid ka pitch 'complete independence + diesel generator se chhutti' pe centre karo. Family ka daily load aur backup ghanta discovery mein clear karo — yeh unka No.1 concern hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne off-grid solar system ke baare mein inquiry ki thi apne ghar/farmhouse ke liye — thoda samajhna chahta/chahti hoon aapki requirement, 2 minute milega?",
          "Aapke location pe grid connection available hai ya bilkul nahi hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: ghar mein daily kaunse appliances chalane hain (lights, fridge, pump, TV, AC)?",
          "Poochho: backup kitne ghante ka chahiye — raat bhar, ya sirf essential load?",
          "Poochho: currently diesel generator use ho raha hai kya? Monthly fuel cost kitna hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Off-grid system mein solar panel + battery bank + inverter ka complete setup hota hai jo grid pe zero dependency rakhta hai.",
          "Hum aapke ghar ke load calculation ke basis pe sahi battery capacity aur panel sizing design karte hain — na zyada, na kam, cost-optimized solution.",
          "Lead Acid aur Lithium battery dono options available hain — Lithium zyada life aur kam maintenance deta hai, thoda higher upfront cost pe.",
          "Diesel generator ke comparison mein, ek baar investment karne ke baad running cost almost zero ho jata hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki exact load requirement ke basis pe main engineering team se system design aur quotation prepare karvata/karvati hoon.",
          "Site survey ke liye hum team bhej sakte hain — isse accurate sizing aur quote milega. Kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Battery backup kharab ho jayegi to?",
        response:
          "Humari batteries manufacturer warranty ke saath aati hain, aur hum RMS (remote monitoring) bhi provide karte hain jisse battery health track hoti rehti hai. Lithium battery life 10+ years hoti hai proper usage ke saath.",
      },
      {
        objection: "Cloudy/rainy season mein power milega?",
        response:
          "System design karte waqt hum aapke region ka solar irradiance data aur battery backup days consider karte hain, taaki low-sunlight din mein bhi backup available rahe. Zarurat pe generator backup bhi integrate kiya ja sakta hai.",
      },
      {
        objection: "Yeh grid-tied se zyada expensive kyun hai?",
        response:
          "Off-grid mein battery bank ek major cost component hota hai kyunki poora power storage aapke paas hona chahiye. Lekin jahan grid available nahi hai, yeh hi sabse reliable long-term solution hai — aur diesel generator se running cost kaafi kam hota hai.",
      },
    ],
    qualifyingQuestions: [
      "Grid connection available hai ya nahi, ya kitni unreliable hai?",
      "Ghar mein daily appliances list aur total power requirement?",
      "Kitne ghante ka backup chahiye?",
      "Currently diesel generator use ho raha hai? Monthly fuel spend?",
      "Property farmhouse hai ya permanent residence?",
    ],
  },
  {
    type: "offgrid",
    industry: "commercial",
    label: "Off-Grid System Lead",
    industryLabel: "Commercial",
    subtitle: "No grid / remote business site — operations continuity chahiye",
    whoToTarget:
      "Remote location pe operate karne wala business — resort, dhaba, roadside facility, construction site office, telecom tower ya remote outlet jahan grid nahi hai ya bahut weak hai, aur jo diesel generator ka alternative dhoondh raha hai.",
    keyIdea:
      "Commercial off-grid ka pitch 'operational continuity + diesel OPEX elimination' pe centre karo. Business ka critical load (refrigeration, POS, lighting) clearly identify karo discovery mein.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne business location ke liye off-grid solar inquiry ki thi — abhi us site pe power kaise aata hai, grid ya diesel generator se?",
          "Daily kitne ghante operations chalta hai aur kaunsa load critical hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: kaunse equipment chalana zaroori hai — refrigeration, lighting, POS machine, Wi-Fi, AC?",
          "Poochho: current diesel generator ka monthly fuel + maintenance cost kitna aata hai?",
          "Poochho: site remote hai ya grid extension future mein planned hai — long-term solution chahiye ya temporary?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Off-grid solar system aapke business ko diesel generator ki fuel cost, noise aur maintenance se completely independent kar deta hai.",
          "Hum aapke business ke critical load ke basis pe right-sized battery bank design karte hain — operations bina interruption ke chalte rehte hain.",
          "Diesel ke comparison mein running cost almost zero ho jata hai after installation — 2-3 saal mein hi diesel cost ke barabar recover ho jata hai.",
          "RMS (remote monitoring) ke through hum system health remotely track kar sakte hain, especially multi-site businesses ke liye useful.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke site ke load profile ke basis pe main engineering team se system sizing aur quotation prepare karvata/karvati hoon.",
          "Site survey arrange kar sakte hain — business hours ke bahar bhi convenient time dekh lenge.",
        ],
      },
    ],
    objections: [
      {
        objection: "Multiple sites hain, har jagah alag system lagana costly hoga.",
        response:
          "Hum bulk/multi-site orders pe better pricing offer karte hain, aur standardized system design se installation bhi fast ho jati hai har location pe. RMS se sab sites ek jagah se monitor ho jate hain.",
      },
      {
        objection: "Diesel generator to already hai, kyun badlu?",
        response:
          "Diesel generator ki daily fuel aur maintenance cost ek recurring OPEX hai jo time ke saath badhta hi jata hai. Off-grid solar ek baar investment hai jiske baad running cost almost zero ho jata hai — 2-3 saal mein hi yeh cost-neutral ho jata hai.",
      },
      {
        objection: "Peak business hours mein full load milega kya?",
        response:
          "Haan, hum aapke actual peak load requirement ke hisaab se battery aur inverter capacity size karte hain, taaki business hours mein kabhi power shortage na ho.",
      },
    ],
    qualifyingQuestions: [
      "Site pe grid available hai ya sirf diesel generator?",
      "Daily operating hours aur critical equipment list?",
      "Current diesel monthly fuel + maintenance cost?",
      "Single site hai ya multiple remote locations?",
      "Long-term solution chahiye ya temporary/project-based?",
    ],
  },
  {
    type: "offgrid",
    industry: "industrial",
    label: "Off-Grid System Lead",
    industryLabel: "Industrial",
    subtitle: "Remote plant/mining/processing site — diesel replacement at scale",
    whoToTarget:
      "Mining site, remote processing unit, dairy/poultry farm, ya industrial facility jo grid se bahut door hai ya grid extension cost-prohibitive hai, aur currently heavy diesel generator se chalta hai.",
    keyIdea:
      "Industrial off-grid ka pitch 'diesel OPEX ko capex mein convert karo, scale pe bada saving' pe centre karo. Load profile aur existing DG capacity discovery mein detail se poochho — sizing isi pe depend karegi.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, industrial off-grid solutions ke liye.",
          "Aapki facility remote location pe hai aur currently diesel generator se power milta hai — current monthly diesel consumption/cost kitna hai?",
          "Plant ka total load (kW/MW) aur operating hours kya hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: load profile continuous 24x7 hai ya shift-based?",
          "Poochho: existing DG capacity kya hai aur kitni units installed hain?",
          "Poochho: future grid connection ka koi plan hai ya yeh permanent off-grid requirement hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Industrial off-grid solar + battery system aapke diesel generator ki recurring fuel/maintenance OPEX ko ek-baar capex mein convert kar deta hai.",
          "Hum large-scale battery bank aur solar array design karte hain jo aapke load profile ke hisaab se diesel dependency ko significantly reduce ya eliminate kar dete hain.",
          "Partial hybrid approach bhi possible hai — solar+battery primary load handle kare aur DG sirf backup/peak ke liye reserve rahe, isse bhi major fuel saving hoti hai.",
          "Long-term O&M aur RMS monitoring ke saath system reliability ensure ki jati hai, remote location hone ke bawajood.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki plant ki load aur diesel consumption data ke basis pe main detailed feasibility study aur ROI proposal prepare karvata/karvati hoon.",
          "Technical team site visit kar sakti hai exact sizing ke liye — kab schedule karein?",
        ],
      },
    ],
    objections: [
      {
        objection: "Itni bade scale ka battery bank bahut expensive hoga.",
        response:
          "Shuru mein investment zyada lagta hai, lekin aapke current diesel OPEX (fuel + maintenance + logistics) ke against compare karke dekhein — typically 3-5 saal mein hi payback ho jata hai, aur usके baad 20+ saal ka almost-free operation milta hai.",
      },
      {
        objection: "Plant ko 24x7 reliability chahiye, solar pe risk nahi le sakte.",
        response:
          "Isliye hum full off-grid ke saath-saath hybrid approach bhi recommend karte hain — DG ko backup ke roop mein retain karte hain jab tak battery system fully proven na ho jaye aapke site pe. Reliability compromise nahi hoti.",
      },
      {
        objection: "Remote location hai, maintenance/service kaise milega?",
        response:
          "Hum RMS (remote monitoring system) install karte hain jisse system health real-time track hoti hai, aur scheduled O&M visits plan karte hain. Critical issues ke liye remote diagnostics se zyada downtime avoid ho jata hai.",
      },
    ],
    qualifyingQuestions: [
      "Current diesel generator capacity aur monthly fuel consumption?",
      "Total plant load (kW/MW) aur load profile (24x7/shift-based)?",
      "Site location aur grid extension feasibility?",
      "Permanent off-grid requirement hai ya temporary/project-based?",
      "Decision timeline aur budget approval process?",
    ],
  },

  // ───────────────────────── HYBRID ─────────────────────────
  {
    type: "hybrid",
    industry: "residential",
    label: "Hybrid System Lead",
    industryLabel: "Residential",
    subtitle: "Grid-tied + battery — ghar mein bill savings AND backup dono chahiye",
    whoToTarget:
      "Ghar jo grid-connected hai lekin frequent power cuts face karta hai, ya family dono chahti hai — bill savings bhi aur backup bhi (jaise WFH, medical equipment, bachon ki padhai, essential appliances).",
    keyIdea:
      "Residential hybrid ka pitch 'best of both worlds' pe centre karo — bill savings bhi, backup bhi. Family typically on-grid aur off-grid dono ke benefits compare karegi, isliye clearly differentiate karna zaroori hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne ghar ke liye hybrid solar system ke baare mein inquiry ki thi — kuch details samajh lu to best solution recommend kar sakta/sakti hoon.",
          "Aapke area mein power cuts kitni frequency se hote hain, aur average monthly bill kitna aata hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut ke time kaunse appliances chalane zaroori hain (lights, fridge, Wi-Fi/router, fan, AC)?",
          "Poochho: existing inverter/battery setup hai kya ghar mein? Lead acid ya lithium?",
          "Poochho: full home backup chahiye ya sirf essential/critical load backup?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Hybrid system mein solar panels grid ko bhi bijli dete hain (bill kam karte hain) aur battery mein bhi charge hoti hai (power cut mein backup).",
          "Din mein solar se ghar chalta hai aur battery charge hoti hai, raat mein ya cut lagne pe seamlessly battery pe switch ho jata hai — automatic changeover.",
          "On-grid se thoda zyada investment hota hai battery ke wajah se, lekin backup ki value add hoti hai jo on-grid nahi deta.",
          "Hum Deye hybrid inverters use karte hain jo Lead Acid aur Lithium battery dono ke saath compatible hain, 5 years manufacturer warranty ke saath.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki backup requirement aur bill ke basis pe main right-sized hybrid system quotation bhejta/bhejti hoon.",
          "Free site visit karke exact battery aur panel sizing confirm kar sakte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "On-grid se hybrid kitna zyada expensive hai?",
        response:
          "Battery ke wajah se hybrid ka upfront cost on-grid se zyada hota hai, lekin aapko power cut mein bhi bijli milti rehti hai — jo on-grid nahi deta. Hum aapki actual backup need ke hisaab se right battery size suggest karte hain taaki over-investment na ho.",
      },
      {
        objection: "Battery baar baar replace karni padegi kya?",
        response:
          "Battery life usage pattern pe depend karti hai — Lithium battery 8-10 years tak chal jati hai normal use mein, manufacturer warranty ke saath. Hum aapko sahi battery type recommend karenge based on budget aur backup requirement.",
      },
      {
        objection: "Already inverter hai ghar mein, hybrid kyun lu?",
        response:
          "Normal inverter sirf battery se backup deta hai, grid ya solar se charge hone ke sahi coordination nahi hoti. Hybrid inverter solar, grid aur battery teenon ko intelligently manage karta hai — isse bill bhi kam hota hai aur backup bhi milta hai, ek hi device mein.",
      },
    ],
    qualifyingQuestions: [
      "Power cuts ki frequency aur average duration?",
      "Monthly electricity bill?",
      "Backup mein kaunse appliances chalane hain — full load ya critical load?",
      "Existing inverter/battery setup hai kya?",
      "Independent house hai ya apartment/society?",
    ],
  },
  {
    type: "hybrid",
    industry: "commercial",
    label: "Hybrid System Lead",
    industryLabel: "Commercial",
    subtitle: "Grid-tied + battery — business continuity-critical load ke liye",
    whoToTarget:
      "Hospital, clinic, hotel, server/data room, cold storage retail, ya koi bhi business jisko bill savings ke saath critical-load backup bhi chahiye — jahan power cut se revenue loss ya safety risk hota hai.",
    keyIdea:
      "Commercial hybrid ka pitch 'bill savings + business-continuity backup' pe centre karo. Backup ki criticality establish karo discovery mein — yeh buyer backup ko insurance ki tarah dekhta hai, cost nahi.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial hybrid solar solutions ke liye.",
          "Aapne business ke liye hybrid solar inquiry ki thi — power cut ke time aapke business mein kya impact hota hai, operations rukte hain ya safety issue hota hai?",
          "Monthly electricity bill aur current backup arrangement (DG/UPS) kya hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: kaunsa load absolutely critical hai power cut mein — medical equipment, server, refrigeration, lighting?",
          "Poochho: power cuts kitni frequency aur duration ke hote hain aapke area mein?",
          "Poochho: currently DG set use karte hain to uska fuel cost aur maintenance kitna padta hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Hybrid system aapke business ka bill bhi kam karta hai aur critical load ka backup bhi deta hai — automatic changeover ke saath, bina manual intervention ke.",
          "DG set ki tarah noise, fuel cost ya startup delay nahi hota — battery instant switch hoti hai power cut pe.",
          "Hum aapke critical load ke basis pe right-sized battery bank design karte hain, taaki essential operations kabhi na ruke.",
          "Accelerated depreciation tax benefit bhi applicable hota hai companies ke liye, jo effective cost kam karta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke critical load list aur bill ke basis pe main right-sized hybrid system ka quotation prepare karvata/karvati hoon.",
          "Site visit karke exact backup requirement confirm kar sakte hain — business hours ke bahar bhi arrange kar denge.",
        ],
      },
    ],
    objections: [
      {
        objection: "DG set already hai, hybrid kyun lagayein?",
        response:
          "DG set fuel cost aur startup delay ke saath aata hai, aur noise/pollution bhi hoti hai. Hybrid battery instant aur silent backup deti hai, saath mein bill savings bhi — DG ko aap emergency backup ke roop mein retain kar sakte hain.",
      },
      {
        objection: "Critical equipment ke liye battery reliable hai kya?",
        response:
          "Hum aapke critical load (jaise medical equipment, server) ke liye dedicated circuit aur sufficient battery backup design karte hain, with monitoring system taaki battery health continuously track ho.",
      },
      {
        objection: "Investment business budget se zyada hai.",
        response:
          "Hum financing/RESCO options bhi offer karte hain, aur system ko zarurat ke hisaab se phase-wise bhi install kar sakte hain — pehle critical load cover karo, baad mein capacity expand karo.",
      },
    ],
    qualifyingQuestions: [
      "Kaunsa load critical hai power cut mein (medical/server/cold storage)?",
      "Power cuts ki frequency aur duration?",
      "Monthly electricity bill?",
      "Currently DG/UPS backup hai kya, uska running cost?",
      "Business type aur operating hours?",
    ],
  },
  {
    type: "hybrid",
    industry: "industrial",
    label: "Hybrid System Lead",
    industryLabel: "Industrial",
    subtitle: "Grid-tied + battery at scale — production continuity ke liye",
    whoToTarget:
      "Factory ya processing plant jisko grid se bill savings chahiye aur saath mein production-critical load ka backup bhi — especially jahan power cut se production loss ya raw material spoilage hota hai (cold storage, dairy, continuous process units).",
    keyIdea:
      "Industrial hybrid ka pitch 'bill savings + production downtime prevention' pe centre karo. Production loss ka cost-per-hour establish karo — isse battery investment ka ROI case bahut strong ban jata hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, industrial hybrid solar solutions ke liye.",
          "Aapki facility ke liye hybrid inquiry mili thi — power cut ya grid fluctuation se production pe kya impact hota hai currently?",
          "Plant ka load aur current DG backup setup kya hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: kaunsa process/equipment power-sensitive hai — continuous process line, cold storage, critical machinery?",
          "Poochho: ek ghante ka downtime kitna financial loss karta hai approximately?",
          "Poochho: existing DG capacity aur fuel cost kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Industrial hybrid system grid se bill savings dene ke saath, power fluctuation ya short outage ke time critical load ko seamlessly battery pe shift kar deta hai — production downtime avoid hota hai.",
          "DG set ke comparison mein battery instant response deti hai — DG start hone mein jo gap lagta hai, usme hi sensitive equipment damage ho sakta hai, jo hybrid avoid karta hai.",
          "Hum load-criticality ke basis pe tiered backup design karte hain — sabse critical equipment ko priority battery backup milta hai, baaki load grid/DG pe rehta hai.",
          "Long-term mein yeh system bill savings + reduced downtime losses + DG fuel savings — teeno combine karke strong ROI deta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki production-critical load aur downtime cost data ke basis pe main detailed proposal aur ROI case prepare karvata/karvati hoon.",
          "Technical team site visit karke exact critical load aur sizing finalize kar sakti hai — kab schedule karein?",
        ],
      },
    ],
    objections: [
      {
        objection: "Battery itne bade industrial load ke liye sufficient hogi kya?",
        response:
          "Hum full load backup ka target nahi rakhte — sirf aapke sabse critical/sensitive equipment ko priority backup dete hain, jo downtime-risk ko sabse zyada kam karta hai, cost-effective sizing ke saath.",
      },
      {
        objection: "DG set hamesha reliable raha hai, battery pe switch karna risky lagta hai.",
        response:
          "Hum battery ko DG ka replacement nahi, balki complement ke roop mein design karte hain — short-duration outage aur voltage fluctuation battery handle karti hai instantly, DG longer outages ke liye backup rehta hai. Dono saath mein kaam karte hain.",
      },
      {
        objection: "ROI justify karna management ke liye difficult hoga.",
        response:
          "Isliye hum aapke actual downtime-cost data aur fuel savings ke basis pe ek detailed financial case prepare karte hain, jisse management ko clear payback timeline aur risk-reduction value dikh sake.",
      },
    ],
    qualifyingQuestions: [
      "Kaunsa process/equipment power-sensitive hai?",
      "Per-hour downtime cost approximately kitna hai?",
      "Existing DG capacity aur fuel cost?",
      "Plant load aur monthly electricity bill?",
      "Budget approval process aur decision-maker kaun hai?",
    ],
  },

  // ───────────────────────── SOLAR WATER HEATER ─────────────────────────
  {
    type: "water-heater",
    industry: "residential",
    label: "Solar Water Heater Lead",
    industryLabel: "Residential",
    subtitle: "Ghar ka electric geyser replace karna — running-cost-conscious buyer",
    whoToTarget:
      "Ghar jo abhi electric geyser ya LPG se paani garam karta hai aur monthly bijli/gas cost kam karna chahta hai, roof pe sunlight-exposed space hai.",
    keyIdea:
      "Residential water heater ka pitch 'daily running cost zero + fast payback (1.5-2.5 saal)' pe centre karo. Family size ke hisaab se chhoti capacity (100-300 LPD) suggest karo — low-ticket, quick-decision product hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne ghar ke liye solar water heater ke baare mein inquiry ki thi — abhi paani garam karne ke liye kya use karte hain, electric geyser ya gas?",
          "Ghar mein kitne log daily hot water use karte hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current electric geyser ka monthly bijli pe asar kitna lagta hai, ya LPG cylinder kitne din chalta hai?",
          "Poochho: roof pe open/sunlight-exposed space available hai kya?",
          "Poochho: ghar independent house hai ya apartment/society — installation aur water pressure requirement thoda differ karta hai.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Solar water heater sirf sunlight se paani garam karta hai — bijli ya gas ka daily running cost almost zero ho jata hai.",
          "Family size ke hisaab se 100-300 LPD capacity typically sufficient hoti hai, investment typically 1.5-2.5 saal mein payback ho jata hai.",
          "System life 15-20 years hoti hai — baaki saalon mein free hot water, aur electric backup element bhi optionally add kar sakte hain cloudy days ke liye.",
          "Installation aur maintenance hum handle karte hain — tank aur panel dono ke saath warranty milti hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki daily usage aur roof space ke basis pe main sahi capacity aur quotation bhejta/bhejti hoon — kal tak share kar dunga/dungi.",
          "Agar convenient ho to ek quick site visit bhi karva dete hain taaki exact installation point confirm ho jaye.",
        ],
      },
    ],
    objections: [
      {
        objection: "Winter ya cloudy days mein paani garam hoga kya?",
        response:
          "Haan, thoda kam temperature mil sakta hai low-sunlight din mein, lekin ETC panel cloudy weather mein bhi behtar perform karte hain. Zarurat pe hum electric backup heating element bhi add kar dete hain.",
      },
      {
        objection: "Society/apartment mein roof access limited hai.",
        response:
          "Society ke case mein hum terrace pe allocated space ya balcony-mount options bhi explore karte hain — site visit ke time exact feasibility check kar denge, society approval mein bhi help kar sakte hain.",
      },
      {
        objection: "Electric geyser se already kaam chal raha hai, kyun badlu?",
        response:
          "Electric geyser har din bijli consume karta hai — jo aapke monthly bill mein directly add hota hai. Solar water heater ek baar install hone ke baad us running cost ko almost khatam kar deta hai, aur 1.5-2.5 saal mein hi investment recover ho jata hai.",
      },
    ],
    qualifyingQuestions: [
      "Currently electric geyser ya LPG gas se hot water?",
      "Ghar mein daily hot water users (family size)?",
      "Roof pe sunlight-exposed open space available hai?",
      "Independent house hai ya apartment/society?",
      "Decision timeline aur budget range?",
    ],
  },
  {
    type: "water-heater",
    industry: "commercial",
    label: "Solar Water Heater Lead",
    industryLabel: "Commercial",
    subtitle: "Hotel/hospital/hostel bulk hot water — operational cost kam karna",
    whoToTarget:
      "Hotel, hostel, hospital, canteen ya restaurant jisko bulk hot water chahiye (laundry, kitchen, rooms, patient care) aur jiska electric/gas water heating cost significant operating expense hai.",
    keyIdea:
      "Commercial water heater ka pitch 'bulk capacity + fast payback at scale + consistent quality service' pe centre karo. Peak hot water demand (morning rush, laundry cycles) discovery mein samjho.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar water heater solutions ke liye.",
          "Aapne property ke liye solar water heater inquiry ki thi — rooms/staff/daily guests ka approximate count kya hai?",
          "Abhi hot water electric geyser se ya gas boiler se generate hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: peak demand kab hoti hai — morning checkout/checkin rush, ya continuous (hospital/hostel)?",
          "Poochho: current monthly electric/gas cost sirf water heating ke liye kitna approx hai?",
          "Poochho: roof pe bulk tank aur panel array ke liye sufficient open space hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Commercial solar water heater 500 LPD se lekar 5000+ LPD tak available hai — aapki property size ke hisaab se bulk capacity design karte hain.",
          "Running cost almost zero ho jata hai after installation, jo hotel/hospital ke liye recurring OPEX mein directly savings deta hai.",
          "Payback typically fast hota hai bulk commercial use mein kyunki existing electric/gas cost zyada hota hai.",
          "Backup electric heating element bhi integrate kar sakte hain, taaki peak demand ya cloudy days mein bhi hot water supply consistent rahe — guest/patient experience affect na ho.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki rooms/staff count aur peak demand ke basis pe main capacity sizing aur ROI quotation bhejta/bhejti hoon.",
          "Site visit karke roof space aur plumbing integration ka exact plan finalize kar sakte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Guest experience affect nahi honi chahiye, hot water kabhi kam na ho.",
        response:
          "Isliye hum backup electric heating element integrate karte hain system mein, jo peak demand ya low-sunlight din mein automatically kick-in ho jata hai — guest/patient ko kabhi hot water ki kami nahi hogi.",
      },
      {
        objection: "Installation ke time operations disturb hoga kya?",
        response:
          "Hum installation ko aapke low-occupancy period ya planned maintenance window ke hisaab se schedule karte hain, taaki daily operations minimum disturb hon.",
      },
      {
        objection: "Itni bulk capacity ka maintenance complex hoga kya?",
        response:
          "Hum AMC support bhi offer karte hain commercial clients ke liye — regular cleaning, tank health check aur backup element maintenance included, taaki system hamesha optimum perform kare.",
      },
    ],
    qualifyingQuestions: [
      "Property type — hotel, hostel, hospital, canteen?",
      "Rooms/staff/daily users count?",
      "Peak hot water demand timing?",
      "Current monthly electric/gas cost (water heating specific)?",
      "Roof space availability aur plumbing layout?",
    ],
  },
  {
    type: "water-heater",
    industry: "industrial",
    label: "Solar Water Heater Lead",
    industryLabel: "Industrial",
    subtitle: "Dairy/food processing bulk hot water — process-cost reduction",
    whoToTarget:
      "Dairy, food processing unit, textile mill ya factory jisko process ke liye bulk hot water chahiye (cleaning, pasteurization, pre-treatment) aur jo diesel boiler/electric heater ka running cost kam karna chahta hai.",
    keyIdea:
      "Industrial water heater ka pitch 'process-heat cost reduction at industrial scale + boiler fuel savings' pe centre karo. Process temperature requirement discovery mein zaroor poochho — solar thermal sab temperature range ke liye suitable nahi hota.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, industrial solar thermal solutions ke liye.",
          "Aapki facility ke liye solar water heater inquiry mili thi — process mein hot water ka use kis liye hota hai (cleaning, pre-heating, pasteurization)?",
          "Currently yeh hot water diesel boiler, electric heater ya gas se generate hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: process ke liye required water temperature kya hai — solar thermal pre-heating stage ke liye best fit hota hai, agar bahut high temperature chahiye to hybrid approach better hoga.",
          "Poochho: daily hot water consumption volume (liters) kya hai process ke liye?",
          "Poochho: current fuel/electric cost specifically water heating ke liye kitna hai monthly?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Industrial solar water heater system aapke boiler/heater ka load pre-heat karke significantly kam kar deta hai — fuel consumption directly reduce hoti hai.",
          "Hum large-scale bulk systems (1000+ LPD) design karte hain jo existing process line mein integrate ho jate hain, bina major process change ke.",
          "Diesel/electric heating ke comparison mein recurring fuel cost mein bada reduction milta hai, especially jab base-temperature pre-heating solar se ho jaye.",
          "System life 15-20 years hoti hai, aur maintenance minimal — long-term operational cost savings ka strong business case banta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki process requirement aur current fuel cost data ke basis pe main technical team se feasibility aur ROI proposal prepare karvata/karvati hoon.",
          "Site visit karke exact integration point aur piping layout finalize kar sakte hain — kab schedule karein?",
        ],
      },
    ],
    objections: [
      {
        objection: "Humara process high-temperature hot water chahta hai, solar kaafi hoga kya?",
        response:
          "Solar thermal typically pre-heating stage ke liye best suited hai — woh aapke existing boiler/heater ka load kam kar deta hai final temperature tak le jaane ke liye. Hum hybrid approach design karte hain jisse fuel savings milti hai bina process compromise kiye.",
      },
      {
        objection: "Process continuity critical hai, installation se disruption na ho.",
        response:
          "Hum installation ko planned shutdown/maintenance window ke hisaab se schedule karte hain, aur existing system ko parallel chalate hue gradually integrate karte hain taaki process continuity maintain rahe.",
      },
      {
        objection: "ROI kitne time mein milega industrial scale pe?",
        response:
          "Yeh aapke current fuel cost aur daily hot water volume pe depend karta hai — hum exact data lekar detailed ROI calculation karte hain, typically bulk industrial use mein payback residential se bhi fast hota hai zyada fuel consumption ki wajah se.",
      },
    ],
    qualifyingQuestions: [
      "Process mein hot water ka use kis liye hota hai?",
      "Required water temperature aur daily volume?",
      "Current heating source (diesel boiler/electric/gas) aur monthly cost?",
      "Process continuity requirement — shutdown window available hai kya?",
      "Decision timeline aur budget approval process?",
    ],
  },

  // ───────────────────────── SOLAR STREET LIGHT ─────────────────────────
  {
    type: "street-light",
    industry: "residential",
    label: "Solar Street Light Lead",
    industryLabel: "Residential",
    subtitle: "Society/colony/farmhouse outdoor lighting — wiring-free",
    whoToTarget:
      "Housing society, gated colony ya farmhouse jisko internal roads, gates, parking areas ke liye outdoor lighting chahiye, especially jahan grid wiring lagana costly ya impractical hai.",
    keyIdea:
      "Residential street light ka pitch 'zero wiring + zero electricity bill + automatic dusk-to-dawn operation' pe centre karo. Society ke case mein bulk/multi-pole decision RWA/committee level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne society/farmhouse ke liye solar street light ke baare mein inquiry ki thi — yeh kahan install karna hai, internal road, gate, parking area?",
          "Roughly kitne lights/poles ki requirement hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current area mein grid electricity wiring available hai ya nahi — agar nahi, solar hi sabse practical solution hai.",
          "Poochho: area ka width/road span kya hai, taaki sahi pole height aur light wattage suggest kiya ja sake.",
          "Poochho: decision individual owner lega ya society committee/RWA approval chahiye hoga?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Solar street light all-in-one unit hota hai — solar panel, battery, LED aur motion/dusk sensor sab integrated, koi trenching ya cabling nahi chahiye.",
          "Light automatically dusk pe on aur dawn pe off ho jati hai — manual operation ki zarurat nahi, aur electricity bill zero hota hai.",
          "Society ke liye bulk installation pe hum per-pole cost mein attractive pricing dete hain — zyada units lene pe discount bhi possible hai.",
          "Maintenance minimal hai — Lithium battery backup 2-3 cloudy days tak chal jata hai, aur system ki life 7-10 years hoti hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki location aur pole count ke basis pe main quotation aur wattage recommendation bhejta/bhejti hoon.",
          "Agar society/committee approval chahiye to hum presentation materials bhi prepare kar dete hain — site survey kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Rainy ya cloudy season mein light chalegi kya?",
        response:
          "Haan, battery backup design hi aise hota hai ki 2-3 consecutive cloudy/rainy days tak bhi light normally chale. Hum aapke region ke weather pattern ke hisaab se battery capacity size karte hain.",
      },
      {
        objection: "Society maintenance fund se approval lena padega, process lamba hoga.",
        response:
          "Hum RWA/committee presentation ke liye complete cost-benefit breakdown aur quotation prepare kar dete hain, jisse approval process smooth ho jata hai — electricity bill saving ka clear case banta hai.",
      },
      {
        objection: "Itne saare poles ka upfront cost zyada lagta hai.",
        response:
          "Ek baar installation ke baad electricity bill zero hota hai aur wiring/trenching ka alag se cost bhi bachta hai. Bulk order pe hum per-unit pricing bhi better dete hain society ke liye.",
      },
    ],
    qualifyingQuestions: [
      "Installation location — internal road, gate, parking, farmhouse?",
      "Kitne poles/lights ki requirement hai?",
      "Grid wiring already available hai ya nahi?",
      "Decision individual owner ka hai ya society committee/RWA ka?",
      "Budget approval timeline?",
    ],
  },
  {
    type: "street-light",
    industry: "commercial",
    label: "Solar Street Light Lead",
    industryLabel: "Commercial",
    subtitle: "Business campus/parking/outdoor area — brand image + cost saving",
    whoToTarget:
      "Business campus, shopping complex, hotel grounds, petrol pump forecourt, ya commercial parking area jisko outdoor/perimeter lighting chahiye aur jo electricity bill aur maintenance cost kam karna chahta hai.",
    keyIdea:
      "Commercial street light ka pitch 'zero electricity bill + reliable security lighting + professional campus look' pe centre karo. Safety/security angle bhi important hai commercial clients ke liye.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial outdoor lighting solutions ke liye.",
          "Aapne business premises ke liye solar street light inquiry ki thi — yeh campus, parking area ya perimeter ke liye chahiye?",
          "Roughly kitne lights/poles ki requirement hai aur current lighting setup kya hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current grid-based lighting ka monthly electricity cost kitna aata hai?",
          "Poochho: security/safety concern hai kya outdoor area mein — isse brightness aur sensor requirement decide hoti hai.",
          "Poochho: area ka layout aur pole height requirement kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Solar street light aapke business ka outdoor lighting electricity bill completely zero kar deta hai — no wiring, no grid dependency.",
          "Automatic dusk-to-dawn operation ke saath consistent security lighting milti hai, jo guest safety aur brand image dono ke liye important hai.",
          "Bulk commercial order pe hum attractive per-pole pricing dete hain, aur motion-sensor variants bhi available hain energy-efficient operation ke liye.",
          "Maintenance minimal hai aur hum AMC support bhi offer karte hain, taaki aapka outdoor lighting hamesha reliable rahe.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki location aur pole count ke basis pe main quotation aur layout recommendation bhejta/bhejti hoon.",
          "Site visit karke exact placement aur wattage finalize kar sakte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Grid lighting se already kaam chal raha hai, kyun badlu?",
        response:
          "Grid lighting ka electricity bill recurring cost hai jo time ke saath badhta hi rahega. Solar street light ek baar investment hai jiske baad bill zero ho jata hai — plus power cut mein bhi aapka outdoor area lit rahega, jo security ke liye important hai.",
      },
      {
        objection: "Brightness grid light jaisi hogi kya?",
        response:
          "Haan, hum aapki requirement ke hisaab se sahi wattage aur LED quality select karte hain jo grid-equivalent ya better brightness deti hai, with dusk-to-dawn consistency.",
      },
      {
        objection: "Maintenance/service kaun karega long-term?",
        response:
          "Hum AMC (annual maintenance) support offer karte hain commercial clients ke liye — regular cleaning aur health check included, taaki system hamesha optimum perform kare.",
      },
    ],
    qualifyingQuestions: [
      "Installation area — campus, parking, perimeter, forecourt?",
      "Kitne poles/lights ki requirement hai?",
      "Current grid lighting ka monthly cost?",
      "Security/safety specific requirement hai kya?",
      "Bulk order hai ya single installation?",
    ],
  },
  {
    type: "street-light",
    industry: "industrial",
    label: "Solar Street Light Lead",
    industryLabel: "Industrial",
    subtitle: "Factory campus/warehouse yard — bulk institutional lighting",
    whoToTarget:
      "Factory campus, warehouse yard, logistics hub ya industrial estate jisko large-scale perimeter/yard lighting chahiye, often tender/scheme ke under ya bulk procurement ke through.",
    keyIdea:
      "Industrial street light ka pitch 'bulk per-unit cost efficiency + zero-maintenance operational lighting + tender-ready documentation' pe centre karo. Decision procurement department ya facility manager level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, industrial solar lighting solutions ke liye.",
          "Aapki facility ke liye solar street light inquiry mili thi — kitne poles/area ki requirement hai yard/perimeter ke liye?",
          "Yeh ek-baar ka project hai ya tender/scheme ke under bulk procurement hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current yard/perimeter lighting ka monthly electricity cost aur maintenance load kitna hai?",
          "Poochho: area ka total coverage aur layout kya hai — large yard, warehouse approach road, boundary wall?",
          "Poochho: procurement process kya hai — direct order ya tender/RFQ documentation chahiye hoga?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Industrial-scale solar street light deployment aapke facility ka perimeter/yard lighting electricity cost completely eliminate kar deta hai — bulk units pe attractive per-pole pricing milti hai.",
          "Zero wiring/trenching ka matlab hai large area coverage bhi fast aur low-disruption installation ke saath possible hai.",
          "Hum tender/RFQ documentation, technical specifications aur compliance certificates bhi provide kar sakte hain procurement process ke liye.",
          "AMC support ke saath long-term maintenance-free operation ensure hoti hai, jo facility management ke liye operational burden kam karta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapki coverage requirement ke basis pe main bulk quotation aur technical specification sheet prepare karvata/karvati hoon.",
          "Agar tender process hai to documentation bhi saath mein share kar denge — site survey kab schedule karein?",
        ],
      },
    ],
    objections: [
      {
        objection: "Bulk order ke liye competitive pricing honi chahiye.",
        response:
          "Hum bulk/institutional orders pe volume-based discounted pricing dete hain, aur direct comparison ke liye detailed per-unit cost breakdown bhi provide karte hain — long-term zero-electricity-bill benefit ke saath.",
      },
      {
        objection: "Tender process ke liye technical compliance documents chahiye.",
        response:
          "Hum complete technical specification sheets, certifications aur compliance documentation provide karte hain jo tender/RFQ requirements ke liye ready-to-submit hote hain.",
      },
      {
        objection: "Itne bade area mein installation time lagega kya?",
        response:
          "Solar street light mein koi trenching/wiring nahi hoti, isliye installation grid-based lighting se kaafi fast hoti hai even large-scale deployment mein — hum timeline bhi project plan mein clearly share karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Total poles/area coverage requirement?",
      "Direct procurement hai ya tender/RFQ ke under?",
      "Current yard/perimeter lighting ka monthly cost aur maintenance load?",
      "Project timeline aur decision-maker/department kaun hai?",
      "Technical documentation/compliance requirement kya hai?",
    ],
  },

  // ───────────────────────── VFD SOLAR PUMP ─────────────────────────
  {
    type: "vfd-pump",
    industry: "residential",
    label: "VFD Solar Pump Lead",
    industryLabel: "Residential",
    subtitle: "Farmhouse/kitchen garden ya ghar ka borewell pump — existing motor reuse",
    whoToTarget:
      "Farmhouse, village ghar ya residential property jiska existing AC motor pump (borewell/surface, ghar ke paani supply ya kitchen garden irrigation ke liye) hai aur jo electricity bill/diesel cost kam karna chahta hai.",
    keyIdea:
      "Residential VFD pump ka pitch 'apna existing pump reuse karo, naya pump mat kharido + running cost zero' pe centre karo. Chhoti scale (1-5 HP) typically residential mein hoti hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne ghar/farmhouse ke liye solar pump ke baare mein inquiry ki thi — abhi aapka pump diesel se chalta hai ya electric motor se?",
          "Motor ki HP rating kya hai, aur borewell ki depth kitni hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current motor AC induction motor hai kya? Agar haan, VFD solution unhi motor pe directly kaam karta hai — naya pump nahi chahiye.",
          "Poochho: currently grid electricity se chalate hain ya diesel generator se, monthly cost kitna aata hai?",
          "Poochho: pump ka use kitchen garden/lawn ke liye hai ya ghar ke daily water supply ke liye?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "VFD solar controller aapke existing AC motor ko directly solar panels se chalata hai — motor replace karne ki zarurat nahi.",
          "Sunlight ke hisaab se motor speed automatically adjust hoti hai — kam sunlight mein bhi pump chalta rehta hai, sirf speed kam ho jati hai.",
          "Ek baar investment ke baad running cost zero ho jata hai — bijli bill ya diesel cost mein directly saving.",
          "Hum aapke motor HP aur depth ke hisaab se exact panel capacity calculate karte hain — cost-optimized small-scale solution.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke motor details ke basis pe main panel sizing ke saath quotation prepare karvata/karvati hoon.",
          "Site visit karke motor compatibility confirm kar sakte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Mera motor purana hai, kya wo solar pe chalega?",
        response:
          "Zyadatar standard AC induction motors VFD solar controller ke saath compatible hote hain. Site visit ke time hum motor inspect karke confirm kar denge ki retrofit possible hai ya nahi.",
      },
      {
        objection: "Daily paani ki zarurat hai, cloudy din mein problem hogi kya?",
        response:
          "VFD controller available sunlight ke hisaab se speed adjust karta hai — kam sunlight mein pump dheere chalega lekin band nahi hoga. Agar daily fixed quantity zaroori hai, hum thoda storage tank bhi recommend kar sakte hain.",
      },
      {
        objection: "Itna chhota pump ke liye investment worth hai kya?",
        response:
          "Chhoti scale pe bhi investment jaldi recover ho jata hai kyunki diesel/grid cost completely eliminate ho jata hai. Hum exact cost-benefit calculation aapke usage ke hisaab se dikha dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Motor HP rating aur type (AC induction)?",
      "Borewell/water source ki depth?",
      "Currently diesel ya grid electricity se pump chalta hai?",
      "Pump ka use — ghar ka water supply ya garden/lawn irrigation?",
      "Daily water requirement?",
    ],
  },
  {
    type: "vfd-pump",
    industry: "commercial",
    label: "VFD Solar Pump Lead",
    industryLabel: "Commercial",
    subtitle: "Hotel/resort/dairy pump — operational water supply cost reduction",
    whoToTarget:
      "Hotel, resort, dairy, poultry farm ya commercial facility jiska existing AC motor pump hai (water supply, irrigation, washing/cleaning operations ke liye) aur jo operational running cost kam karna chahta hai.",
    keyIdea:
      "Commercial VFD pump ka pitch 'operational water-pumping cost elimination + existing motor retrofit' pe centre karo. Business continuity ke liye pump ki criticality discovery mein samjho.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar pump solutions ke liye.",
          "Aapne business ke liye solar pump inquiry ki thi — abhi pump kis operation ke liye use hota hai aur kaunse power source se chalta hai?",
          "Motor HP rating aur monthly running cost (electricity/diesel) kitna hai approximately?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: pump kitne hours daily chalta hai aur operation ke liye kitna critical hai?",
          "Poochho: current motor AC induction motor hai kya — VFD retrofit ke liye compatible hona chahiye?",
          "Poochho: business dairy/poultry hai to pump ka use cleaning/water-supply ke liye hai, ya resort/hotel mein garden/pool ke liye?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "VFD solar controller aapke existing AC motor pump ko solar se chalata hai — naya pump-motor kharidne ki zarurat nahi, cost-effective retrofit.",
          "Operational water-pumping ka recurring electricity/diesel cost significantly reduce ho jata hai ek-baar investment ke baad.",
          "Sunlight-based automatic speed adjustment ke saath operations consistent chalte hain, bina manual monitoring ke.",
          "Hum aapke operation hours aur motor specs ke hisaab se exact system sizing karte hain, taaki investment optimum rahe.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke pump/motor details ke basis pe main technical sizing ke saath quotation prepare karvata/karvati hoon.",
          "Site visit karke motor compatibility aur exact installation plan finalize kar sakte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Pump operation-critical hai, solar pe switch karna risky lagta hai.",
        response:
          "Hum existing grid/diesel connection ko backup ke roop mein retain karne ki salah dete hain shuru mein — solar primary load handle karta hai aur jab zarurat ho tab grid backup available rehta hai. Operations kabhi affect nahi hote.",
      },
      {
        objection: "Daily fixed timing pe pump chalana zaroori hai, sunlight ke hisaab se chalega to problem hogi.",
        response:
          "VFD system peak sunlight hours (10am-4pm) mein full capacity pe chalta hai — agar aapki requirement is window mein fit hoti hai to koi issue nahi, aur zarurat pe hum storage tank ya grid-hybrid option bhi suggest kar sakte hain.",
      },
      {
        objection: "ROI kitne time mein milega business operation ke liye?",
        response:
          "Yeh aapke current running cost (electricity/diesel) aur daily operating hours pe depend karta hai — hum exact data lekar detailed payback calculation karte hain, typically commercial continuous-use mein payback fast hota hai.",
      },
    ],
    qualifyingQuestions: [
      "Pump ka use kis operation ke liye hai (water supply/cleaning/irrigation)?",
      "Motor HP rating aur daily operating hours?",
      "Currently diesel ya grid electricity se chalta hai, monthly cost?",
      "Pump operation kitna business-critical hai?",
      "Business type — hotel, resort, dairy, poultry?",
    ],
  },
  {
    type: "vfd-pump",
    industry: "industrial",
    label: "VFD Solar Pump Lead",
    industryLabel: "Industrial",
    subtitle: "Agriculture/irrigation scale pump — diesel-replacement at farm/plant level",
    whoToTarget:
      "Farmer, agricultural estate, ya industrial unit (jaise large irrigation canal pump, water treatment intake) jiska existing high-HP AC motor pump hai (borewell/canal/farm irrigation) aur jo diesel generator ka alternative dhoondh raha hai.",
    keyIdea:
      "Industrial/agriculture VFD pump ka pitch 'apna existing high-HP AC motor reuse karo, naya DC pump mat kharido + diesel cost zero + PM-KUSUM subsidy' pe centre karo. Yeh buyer cost-conscious hota hai, sizing accuracy critical hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne solar pump ke baare mein inquiry ki thi — abhi aapka pump diesel se chalta hai ya electric motor se?",
          "Motor ki HP rating aur phase (single/3-phase) kya hai, aur borewell/water source ki depth kitni hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current motor AC induction motor hai kya (standard submersible/surface pump)? Agar haan, VFD solution unhi motor pe directly kaam karta hai — naya pump nahi chahiye.",
          "Poochho: currently diesel generator ya grid electricity se pump chalate hain? Monthly fuel/bijli cost kitna aata hai?",
          "Poochho: daily irrigation ka time aur duration kya hai — subah, dopeher, ya sunlight hours ke flexible hain?",
          "Poochho: total farm/field area aur crop type, taaki pump capacity aur panel sizing sahi ho.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "VFD (Variable Frequency Drive) based solar pump controller aapke existing 3-phase AC motor ko directly solar panels se chalata hai — motor replace karne ki zarurat nahi.",
          "VFD controller sunlight ki intensity ke hisaab se motor ki speed/frequency automatically adjust karta hai — kam sunlight mein bhi motor chalta rehta hai, sirf speed kam ho jati hai.",
          "Diesel generator ka running cost (fuel + maintenance) poori tarah khatam ho jata hai — ek baar investment, fir 20+ saal tak free pumping.",
          "Hum aapke motor HP aur water depth ke hisaab se exact panel capacity aur VFD rating calculate karte hain — oversizing na ho, cost optimum rahe.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke motor ki details (HP, phase, borewell depth) ke basis pe main panel aur VFD sizing ke saath quotation prepare karvata/karvati hoon.",
          "Agar government subsidy scheme (jaise PM-KUSUM) applicable ho sakti hai to hum eligibility bhi check kar denge — site visit kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Mera motor purana hai, kya wo solar pe chalega?",
        response:
          "Zyadatar standard 3-phase AC induction motors VFD solar controller ke saath compatible hote hain, bas motor ki condition aur rating check karni hoti hai. Site visit ke time hum aapka motor inspect karke confirm kar denge ki VFD retrofit possible hai ya nahi.",
      },
      {
        objection: "Cloudy din ya kam sunlight mein pump chalega kya?",
        response:
          "Haan, VFD controller ki khasiyat yahi hai ki wo available sunlight ke hisaab se motor speed adjust kar leta hai — kam sunlight mein motor dheere chalega lekin band nahi hoga. Full-capacity pumping ke liye peak sunlight hours (10am-4pm) best rehte hain.",
      },
      {
        objection: "Naya DC solar pump lena better nahi hai kya?",
        response:
          "Agar aapke paas already working AC motor hai, to VFD solution zyada cost-effective hai kyunki naya pump-motor kharidne ki zarurat nahi — sirf controller aur panels add hote hain. Naya DC pump tab recommend karte hain jab existing motor kaam ka na ho ya fresh installation ho.",
      },
    ],
    qualifyingQuestions: [
      "Motor HP rating aur phase (single/3-phase)?",
      "Borewell/water source ki depth?",
      "Currently diesel ya grid electricity se pump chalta hai, monthly cost kitna?",
      "Daily irrigation timing aur duration?",
      "Farm area aur crop type (sizing ke liye)?",
    ],
  },
];

export function getScript(type: SystemType, industry: Industry): CallingScript {
  return SCRIPTS.find((s) => s.type === type && s.industry === industry)!;
}

export const SUB_SECTOR_SCRIPTS: SubSectorScript[] = [
  // ───────────────────────── RESIDENTIAL SUB-SECTORS ─────────────────────────
  {
    industry: "residential",
    sector: "independent-houses",
    label: "Independent Houses",
    subtitle: "Standalone single-family home — full roof control, simplest decision",
    whoToTarget:
      "Independent/standalone house ka owner jiska poora roof khud ke control mein hai — koi society/RWA approval ki zarurat nahi, isliye decision fast le sakte hain.",
    keyIdea:
      "Independent house ka pitch 'aapka poora roof, aapka decision — koi approval wait nahi' pe centre karo. Family size aur bill ke hisaab se on-grid ya hybrid recommend karo; full roof access hone ki wajah se system size bhi flexible rehta hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne apne ghar ke liye solar system ke baare mein inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Ghar ka roof RCC hai ya tin-shed, aur koi shadow (pedh, neighbouring building) to nahi padta?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: ghar mein kitne log rehte hain aur peak load (AC, fridge, washing machine) kya hai?",
          "Poochho: power cuts area mein hote hain kya — sirf bill saving chahiye ya backup bhi?",
          "Poochho: roof ka total usable area aur orientation (south-facing best hota hai) kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Independent house mein aapka poora roof available hota hai, isliye hum optimum size ka system design kar sakte hain bina kisi society approval ke wait kiye.",
          "Monthly bill ke hisaab se on-grid system 80-90% tak bill kam kar sakta hai, PM Surya Ghar subsidy (up to ₹78,000) ke saath.",
          "Agar power cuts frequent hain to hybrid system recommend karte hain — bill savings bhi, backup bhi.",
          "Installation 3-5 din mein complete ho jata hai, aur net-metering paperwork hum handle karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact system size aur quotation denge.",
          "Kal ya parso convenient rahega site visit ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Roof pe paani ki tanki/other structures hain, space kam lagta hai.",
        response:
          "Koi baat nahi — site visit ke time hum available shadow-free area ka exact survey karte hain aur jo bhi space hai usi mein optimum size ka system design kar dete hain.",
      },
      {
        objection: "Installation ke time ghar mein mess hoga kya?",
        response:
          "Nahi, installation roof-top par hoti hai aur typically 3-5 din mein complete ho jati hai, ghar ke andar koi disruption nahi hota.",
      },
      {
        objection: "Future mein ghar bechna pada to?",
        response:
          "Solar system property ki value badhata hai — buyers ke liye low electricity bill ek added attraction hota hai, aur system warranty transferable hoti hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Roof type (RCC/tin-shed) aur shadow-free area?",
      "Family size aur peak appliance load?",
      "Power cuts frequency — bill saving chahiye ya backup bhi?",
      "Decision timeline?",
    ],
  },
  {
    industry: "residential",
    sector: "villas",
    label: "Villas",
    subtitle: "Premium standalone home — aesthetics + reliable backup priority",
    whoToTarget:
      "Villa owner jo premium/gated layout mein rehta hai, high electricity consumption hota hai (AC, pool pump, landscape lighting), aur jisko aesthetics aur reliability dono important hote hain.",
    keyIdea:
      "Villa ka pitch 'premium hybrid solution jo bill bhi kam kare aur uninterrupted lifestyle bhi de' pe centre karo. Panel aesthetics aur clean installation (cable management, aligned mounting) ka explicitly mention karo — yeh buyer visual finish ko importance deta hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne villa ke liye solar system ke baare mein inquiry ki thi — monthly electricity bill ka range kya hai?",
          "Ghar mein AC units, pool pump, ya koi high-load appliance hain kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cuts se koi major inconvenience hota hai kya — jaise AC band hona, security system affect hona?",
          "Poochho: roof area aur architecture kaisa hai — sloped roof, terrace, ya multiple levels?",
          "Poochho: aesthetics ko lekar koi specific preference hai — panels visible na hon, ya clean finish chahiye?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High consumption wale villas mein on-grid system ka ROI bahut strong hota hai — jitna zyada bill, utni zyada savings.",
          "Hybrid system recommend karte hain agar reliability priority hai — AC, security system aur essential load seamlessly battery pe switch ho jata hai power cut mein.",
          "Hum premium installation standard follow karte hain — clean cable management, aligned mounting, taaki roof ka look professional rahe.",
          "Deye hybrid inverters, 5 years manufacturer warranty, aur RMS monitoring ke saath aapko system performance ka real-time visibility milta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke liye detailed site survey aur premium-finish quotation arrange kar sakta/sakti hoon.",
          "Site visit kab convenient hoga — weekday ya weekend?",
        ],
      },
    ],
    objections: [
      {
        objection: "Panels roof ka look kharab kar denge.",
        response:
          "Hum low-profile mounting structures use karte hain jo roof line ke saath clean align hote hain, aur installation ko aapke architecture ke hisaab se customize karte hain — final look premium hi rahega.",
      },
      {
        objection: "Itna bada investment zaroori hai kya, hum already comfortable hain.",
        response:
          "High consumption households mein hi solar ka sabse fast payback hota hai — aapka bill jitna zyada, utni zyada monthly saving. Hum exact numbers ke saath ROI dikha dete hain.",
      },
      {
        objection: "Battery backup reliable hai kya high-load appliances ke liye?",
        response:
          "Hum aapke actual critical load (AC, security, essential appliances) ke hisaab se battery sizing karte hain, taaki power cut mein bhi lifestyle disrupt na ho.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill range?",
      "High-load appliances — AC units, pool pump, etc.?",
      "Power cut frequency aur inconvenience level?",
      "Roof architecture aur usable area?",
      "Bill savings priority hai ya backup/reliability?",
    ],
  },
  {
    industry: "residential",
    sector: "apartments",
    label: "Apartments",
    subtitle: "Individual flat owner — limited roof access, society coordination zaroori",
    whoToTarget:
      "Apartment/flat owner jo individual unit ke liye solar chahta hai, lekin roof access society/building management ke through hota hai — decision individual hai par installation ke liye coordination chahiye.",
    keyIdea:
      "Apartment ka pitch 'aapka individual system, lekin installation ke liye society NOC zaroori hai' pe honest raho. Balcony-mount ya allocated terrace space jaise alternatives bhi mention karo agar pura roof access na mile.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne apartment ke liye solar system ke baare mein inquiry ki thi — aapka flat kis floor pe hai aur building mein kitne floors hain?",
          "Monthly electricity bill roughly kitna aata hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: terrace access individual flat owners ko milta hai kya, ya society permission chahiye hoti hai?",
          "Poochho: building mein already koi aur flat owner ne solar lagaya hai kya — reference case ho to approval easier hota hai.",
          "Poochho: balcony ya individual space available hai kya chhote scale ke liye?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Apartment mein individual system ke liye terrace pe allocated space chahiye hota hai — hum society se NOC lene mein bhi help karte hain.",
          "Agar terrace access mil jaye, to aapka individual on-grid system directly aapke meter se connect hota hai, bill saving aapko hi milti hai.",
          "Agar full-scale terrace installation possible na ho, hum chhoti capacity ka balcony-mount ya alternate solution bhi explore kar sakte hain.",
          "Net-metering process mein hum end-to-end documentation handle karte hain, including society consent letter.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Pehle main confirm kar leta/leti hoon ki terrace access/society approval ka process kya hai aapki building mein.",
          "Agar feasible lage to site visit arrange karte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Society terrace access nahi degi.",
        response:
          "Hum society ke saath formal proposal aur NOC documentation prepare karte hain jisse approval process smooth ho jata hai — bahut societies individual owners ko allocated space dene ke liye open hoti hain agar sahi presentation ho.",
      },
      {
        objection: "Doosre flat owners bhi chahenge to space conflict hoga.",
        response:
          "Terrace pe multiple owners ke liye alag-alag allocated zones mark kiye ja sakte hain, aur hum ek baar mein multiple flats ke liye bhi group installation ka proposal bana sakte hain — isse per-unit cost bhi kam ho sakta hai.",
      },
      {
        objection: "Itna process complicated lagta hai individual flat ke liye.",
        response:
          "Hum poora process — society approval, installation, net-metering — end-to-end manage karte hain. Aapko sirf initial approval ke liye society se baat karni hai, baaki hum handle karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Flat kis floor pe hai aur building mein total floors?",
      "Terrace access individual owner ko milta hai ya society permission chahiye?",
      "Monthly electricity bill?",
      "Building mein pehle se koi solar installation hai kya?",
      "Balcony/alternate space available hai kya?",
    ],
  },
  {
    industry: "residential",
    sector: "housing-societies",
    label: "Housing Societies",
    subtitle: "RWA-level bulk decision — common area + individual flats dono",
    whoToTarget:
      "Housing society/RWA (Resident Welfare Association) jo society ke common areas (lobby, parking, street lights) ke liye solar chahti hai, ya jo multiple individual flat owners ke liye bulk installation coordinate kar rahi hai.",
    keyIdea:
      "Housing society ka pitch 'common area electricity bill society fund se bachao + bulk pricing' pe centre karo. Decision committee-level hota hai, isliye cost-benefit presentation aur bulk discount angle important hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne society ke liye solar inquiry ki thi — yeh common area (lobby, lift, street lights) ke liye hai ya individual flats ke liye bulk installation?",
          "Society ka monthly common-area electricity bill roughly kitna aata hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: terrace/common roof area kitna available hai aur kiska control hai — management committee ya builder?",
          "Poochho: kitne flats interested hain bulk installation mein, agar individual flats ka proposal hai?",
          "Poochho: society ka decision-making process kya hai — AGM mein approval chahiye hoga ya committee directly decide kar sakti hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Common area solar system society ka maintenance fund pe load kam karta hai — lift, lobby, street lights ka electricity bill significantly reduce hota hai.",
          "Bulk installation (multiple flats ya common + individual combined) pe hum attractive per-unit pricing dete hain.",
          "Hum RWA/committee presentation ke liye complete cost-benefit analysis aur payback calculation prepare kar dete hain, AGM approval ke liye ready.",
          "Society street lights ke liye separate solar street light solution bhi offer karte hain — zero electricity bill, zero wiring.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main committee presentation ke liye detailed proposal aur ROI breakdown prepare karvata/karvati hoon.",
          "Agar aap chahein to main khud committee meeting mein present kar sakta/sakti hoon — kab schedule hogi?",
        ],
      },
    ],
    objections: [
      {
        objection: "AGM mein approval lena lamba process hai.",
        response:
          "Hum ek ready-to-present proposal banate hain jisme cost, savings aur payback clearly dikhte hain — isse AGM approval process fast ho jata hai. Hum khud bhi presentation dene aa sakte hain agar zaroorat ho.",
      },
      {
        objection: "Maintenance kaun karega society ke system ka?",
        response:
          "Hum AMC (annual maintenance) support offer karte hain societies ke liye — regular cleaning, inverter health check sab included, taaki society ko alag se worry na karni pade.",
      },
      {
        objection: "Sab members agree nahi honge bulk installation pe.",
        response:
          "Common area wala solar system sirf society fund se approve hota hai, individual members ki consent ki zarurat nahi. Individual flats ke liye hum opt-in model offer karte hain — jo interested hain wahi participate karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Common area ke liye hai ya individual flats bulk installation?",
      "Monthly common-area electricity bill?",
      "Terrace/common roof area availability aur control kiska hai?",
      "Decision-making process — committee ya AGM approval?",
      "Kitne flats/members interested hain (agar bulk individual proposal hai)?",
    ],
  },
  {
    industry: "residential",
    sector: "farmhouses",
    label: "Farmhouses",
    subtitle: "Remote/weekend property — independence aur low-maintenance priority",
    whoToTarget:
      "Farmhouse owner jo weekend/occasional use ke liye property rakhta hai, jahan grid connection nahi hai ya unreliable hai, aur jo independent, low-maintenance power solution chahta hai.",
    keyIdea:
      "Farmhouse ka pitch 'complete independence + occasional-use ke hisaab se smart sizing' pe centre karo. Usage pattern (weekend-only vs full-time) discovery mein zaroor poochho — isse sizing aur cost dono optimize hote hain.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne farmhouse ke liye solar system ke baare mein inquiry ki thi — grid connection available hai wahan ya nahi?",
          "Property ka use kaisa hai — weekend/occasional ya full-time residence?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: daily/weekend ke appliances kya chalane hain — lights, fridge, pump, AC?",
          "Poochho: currently diesel generator use karte hain kya, aur monthly/per-visit fuel cost kitna hai?",
          "Poochho: security system ya borewell pump bhi chalana hai kya 24x7, ya sirf visit ke time?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Off-grid ya hybrid system (agar grid partially available hai) farmhouse ko diesel generator se completely independent kar deta hai.",
          "Occasional-use properties ke liye hum smart-sized battery bank design karte hain — zyada capacity unnecessary cost badhati hai, hum sirf zarurat ke hisaab se size karte hain.",
          "RMS (remote monitoring) ke through aap system health remotely check kar sakte hain, bina property pe jaye.",
          "Agar security system ya borewell pump 24x7 chalana hai, hum uske liye dedicated backup bhi design kar sakte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke usage pattern ke basis pe main cost-optimized system design aur quotation prepare karvata/karvati hoon.",
          "Site visit property pe karna hoga exact sizing ke liye — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Property kam use hoti hai, itna investment worth hai kya?",
        response:
          "Hum occasional-use ke hisaab se right-sized system design karte hain, jisse cost unnecessarily nahi badhta. Jitni der bhi property use hoti hai, utni der diesel generator ki jagah free solar power milti hai — aur security system jaise 24x7 load ke liye bhi minimal cost mein backup mil jata hai.",
      },
      {
        objection: "Battery lambe time tak unused rehne pe kharab to nahi hogi?",
        response:
          "Humari batteries intelligent management system ke saath aati hain jo unused periods mein bhi battery health maintain karti hain, aur RMS se hum remotely monitor bhi kar sakte hain.",
      },
      {
        objection: "Remote location hai, service milega kya zarurat pe?",
        response:
          "Hum RMS ke through remote diagnostics karte hain, aur scheduled maintenance visits bhi plan kar sakte hain aapke visit schedule ke saath coordinate karke.",
      },
    ],
    qualifyingQuestions: [
      "Grid connection available hai ya nahi?",
      "Property ka use pattern — weekend/occasional ya full-time?",
      "Daily/weekend appliances aur 24x7 load (security/pump) kya hai?",
      "Currently diesel generator use karte hain, fuel cost kitna?",
      "Decision timeline?",
    ],
  },
  {
    industry: "residential",
    sector: "gated-communities-townships",
    label: "Gated Communities & Townships",
    subtitle: "Large-scale residential development — developer/RWA bulk opportunity",
    whoToTarget:
      "Gated community ya township ka developer, management company, ya RWA jo multiple blocks/villas ke across common infrastructure (street lights, clubhouse, common areas) aur/ya individual units ke liye solar consider kar raha hai.",
    keyIdea:
      "Gated community ka pitch 'township-scale bulk savings + standardized rollout across units' pe centre karo. Yeh decision developer/management company level pe hota hai — scale aur long-term partnership angle important hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, residential developments ke liye solar solutions.",
          "Aapki township/gated community ke liye solar inquiry mili thi — yeh common infrastructure ke liye hai ya individual units ke liye bulk rollout?",
          "Total units/blocks aur current common-area electricity cost ka estimate kya hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: common areas mein kya-kya cover karna hai — street lights, clubhouse, gate security, STP?",
          "Poochho: individual units ke liye bhi opt-in solar offer karna chahte hain kya residents ko?",
          "Poochho: decision developer/management company ka hai ya residents' association ka?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Township-scale solar deployment common-area electricity cost ko significantly reduce karta hai — street lights ke liye solar street light solution separately bhi offer karte hain.",
          "Bulk/large-scale order pe hum best possible per-unit pricing dete hain, aur standardized installation process se multiple blocks mein consistent quality milti hai.",
          "Individual units ke liye opt-in solar program bhi design kar sakte hain — developer ke saath partnership mein residents ko easy onboarding milta hai.",
          "Long-term O&M partnership ke saath poore township ka solar infrastructure centrally maintained rehta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke development ki scale ke hisaab se detailed proposal aur phased rollout plan prepare karvata/karvati hoon.",
          "Technical team site visit karke exact common-area aur infrastructure requirement assess kar sakti hai — kab schedule karein?",
        ],
      },
    ],
    objections: [
      {
        objection: "Itne bade scale ka rollout manage karna complex lagta hai.",
        response:
          "Hum phased rollout approach recommend karte hain — pehle common areas/high-impact zones, fir individual units ka opt-in program. Dedicated project management ke saath poora process streamlined rehta hai.",
      },
      {
        objection: "Residents ke beech consensus banana mushkil hoga individual units ke liye.",
        response:
          "Individual units ke liye hum opt-in model rakhte hain — jo interested residents hain wahi participate karte hain, common area decision developer/RWA level pe hi ho jata hai bina sabki consent ke.",
      },
      {
        objection: "Long-term maintenance ki responsibility kiski hogi?",
        response:
          "Hum township-scale projects ke liye dedicated O&M contract offer karte hain, jisse poora infrastructure centrally maintained rehta hai aur management company ko alag se team maintain nahi karni padti.",
      },
    ],
    qualifyingQuestions: [
      "Common infrastructure ke liye hai ya individual units bulk rollout?",
      "Total units/blocks aur scale?",
      "Current common-area electricity cost estimate?",
      "Decision developer/management company ka hai ya RWA ka?",
      "Project timeline aur budget approval process?",
    ],
  },
  {
    industry: "residential",
    sector: "builder-real-estate-projects",
    label: "Builder & Real Estate Projects",
    subtitle: "B2B bulk opportunity — solar as a construction-stage/sales differentiator",
    whoToTarget:
      "Real estate builder/developer jo under-construction ya upcoming residential project mein solar ko ek amenity/differentiator ke roop mein include karna chahta hai, ya completed project ke common areas ke liye solar chahta hai.",
    keyIdea:
      "Builder ka pitch 'solar-ready homes ek sales differentiator hai + bulk construction-stage pricing' pe centre karo. Yeh B2B sale hai — ROI aur brand value dono angle cover karo, buyer procurement/project-head level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, builders ke liye solar partnership solutions.",
          "Aapke project ke liye solar inquiry mili thi — yeh new project ke liye solar-ready planning hai ya existing project ke common areas ke liye?",
          "Project ka scale kya hai — kitne units/towers?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: construction stage kya hai — abhi planning phase hai ya already construction advanced hai?",
          "Poochho: solar ko amenity ke roop mein market karna chahte hain buyers ko, ya sirf common-area cost-saving ke liye hai?",
          "Poochho: decision project-head/procurement team ka hai — kiske saath further discussion honi chahiye?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "'Solar-ready' ya 'solar-equipped' homes aajkal buyers ke liye ek strong differentiator hain — lower electricity bill ka promise sales pitch mein add-value deta hai.",
          "Construction stage mein hi solar infrastructure (conduit, mounting provision) plan karne se baad mein retrofit cost bach jata hai — hum early-stage planning consultation bhi dete hain.",
          "Bulk/project-scale order pe hum builder-specific pricing aur dedicated project management offer karte hain.",
          "Common areas (clubhouse, street lights, STP) ke liye solar project ki overall maintenance cost kam karta hai, jo long-term buyer satisfaction mein bhi help karta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapki project team ke saath ek detailed partnership proposal discuss karna chahunga/chahungi — technical aur commercial dono angle cover karenge.",
          "Kab ek meeting set kar sakte hain project team ke saath?",
        ],
      },
    ],
    objections: [
      {
        objection: "Construction timeline mein delay ka risk nahi chahiye.",
        response:
          "Hum builder projects ke liye dedicated project management team assign karte hain jo construction timeline ke saath sync karke kaam karti hai — installation ko project schedule disrupt kiye bina complete karte hain.",
      },
      {
        objection: "Cost builder ke margin ko affect karega.",
        response:
          "Bulk/project-scale pricing individual retail price se kaafi kam hoti hai, aur solar-ready amenity sales price mein premium justify kar sakti hai — hum detailed cost-benefit case prepare kar dete hain discussion ke liye.",
      },
      {
        objection: "Buyers ko yeh value samjhana padega, marketing support chahiye hoga.",
        response:
          "Hum marketing collateral aur technical fact-sheets provide kar sakte hain jo aapki sales team use kar sake buyers ko solar-ready amenity explain karne ke liye.",
      },
    ],
    qualifyingQuestions: [
      "New project (planning stage) hai ya existing project common areas?",
      "Project scale — kitne units/towers?",
      "Construction stage — planning ya advanced?",
      "Solar amenity ke roop mein market karna hai ya sirf cost-saving?",
      "Decision-maker/department aur timeline?",
    ],
  },
  {
    industry: "residential",
    sector: "residential-towers",
    label: "Residential Towers",
    subtitle: "High-rise multi-floor building — limited rooftop per unit, common-area focus",
    whoToTarget:
      "High-rise residential tower ka management/RWA jisme bahut saare floors/units hain lekin terrace area limited hai relative to units — individual unit-wise solar practical nahi, common-area aur innovative solutions zyada relevant hain.",
    keyIdea:
      "Residential tower ka pitch 'limited roof, maximum impact — common area aur shared infrastructure pe focus karo' pe centre karo. High-rise mein per-unit rooftop allocation possible nahi hota, isliye common-load savings ka case banao.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke tower ke liye solar inquiry mili thi — building mein total floors aur units kitne hain?",
          "Terrace area roughly kitna available hai, aur common-area electricity bill kitna aata hai monthly?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: terrace pe lift machine room, water tank, ya other equipment ka space already use ho raha hai kya?",
          "Poochho: common load mein sabse zyada consumption kahan hai — lifts, common lighting, pumps, STP?",
          "Poochho: decision kaun lega — management committee ya builder/developer still involved hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High-rise towers mein terrace area limited hota hai, isliye hum available space ka maximum utilization karte hain common-load (lifts, pumps, common lighting) cover karne ke liye.",
          "Common-area electricity bill society/management ke maintenance fund se directly jata hai — solar se yeh cost significantly reduce hota hai, jo har resident ko indirectly benefit deta hai.",
          "Agar terrace space limited hai, hum high-efficiency panels recommend karte hain jo same area mein zyada generation dete hain.",
          "Lift aur pump load ke liye hybrid/backup configuration bhi design kar sakte hain, taaki power cut mein essential services na ruke.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se terrace survey karke exact feasible capacity aur savings estimate prepare karvata/karvati hoon.",
          "Site visit kab convenient hoga management committee ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Terrace pe already bahut equipment hai, space nahi bachta.",
        response:
          "Site visit ke time hum exact available space survey karte hain — chhote se chhota feasible area mein bhi high-efficiency panels se meaningful savings mil sakti hain. Partial coverage se bhi significant common-cost reduction hota hai.",
      },
      {
        objection: "Itne bade building ke liye kitna investment hoga, approval milna mushkil hoga.",
        response:
          "Hum ek detailed cost-benefit proposal prepare karte hain jo committee presentation ke liye ready hota hai — clear payback period aur monthly savings ke saath approval process easier ho jata hai.",
      },
      {
        objection: "Lift/pump jaisa critical load solar pe depend karna risky lagta hai.",
        response:
          "Hum hybrid configuration design karte hain jisme grid backup bhi available rehta hai — solar primary savings deta hai, lekin critical load kabhi solar pe hi completely dependent nahi hota.",
      },
    ],
    qualifyingQuestions: [
      "Total floors/units aur terrace area available?",
      "Common-area monthly electricity bill?",
      "Terrace pe existing equipment (lift room, tank, etc.)?",
      "Sabse zyada common-load consumption kahan hai?",
      "Decision committee ka hai ya builder/developer ka?",
    ],
  },
  {
    industry: "residential",
    sector: "premium-homes-bungalows",
    label: "Premium Homes & Bungalows",
    subtitle: "High-end property — premium finish, reliability aur smart integration",
    whoToTarget:
      "Premium bungalow/high-end home owner jiska electricity consumption high hai (large AC load, pool, landscape lighting, home automation), aur jo quality, finish aur reliability ko top priority deta hai.",
    keyIdea:
      "Premium homes ka pitch 'best-in-class hybrid system jo lifestyle compromise na kare' pe centre karo. Price-sensitivity kam hoti hai is segment mein — quality, brand (Deye), aesthetics aur service experience ka emphasis zyada important hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne apne residence ke liye solar system ke baare mein inquiry ki thi — monthly electricity consumption/bill ka approximate range kya hai?",
          "Ghar mein high-load setups hain kya — large AC units, pool pump, home automation system?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power reliability ko lekar koi specific concern hai kya — home automation, security system, medical equipment dependent hai power pe?",
          "Poochho: aesthetics/architecture ko lekar koi specific requirement hai panel placement ke liye?",
          "Poochho: EV charging ka bhi future plan hai kya — system sizing mein factor kar sakte hain.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High-consumption premium homes mein solar ka ROI sabse strong hota hai — jitna zyada bill, utni fast payback.",
          "Hum premium-grade Deye hybrid inverters use karte hain, with 5-8 years manufacturer warranty, aur RMS monitoring se aap system ko app se real-time track kar sakte hain.",
          "Installation premium finish standard ke saath hoti hai — clean cable management, architecturally-aligned mounting.",
          "Agar EV charging ka plan hai, hum system ko future-ready design kar sakte hain additional capacity ke saath.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke liye ek detailed, customized proposal prepare karvata/karvati hoon jo aapki specific requirements cover kare.",
          "Site visit ke liye kab convenient rahega — main khud ya senior engineer visit kar sakte hain?",
        ],
      },
    ],
    objections: [
      {
        objection: "Already DG backup hai, hybrid kyun zaroori hai?",
        response:
          "DG ki tarah fuel cost aur noise nahi hoti hybrid battery mein — instant aur silent switch-over hota hai. Saath mein aapka monthly bill bhi significantly kam hota hai, jo DG akela nahi karta.",
      },
      {
        objection: "Service aur support ka quality kaisa milega, high expectations hain.",
        response:
          "Hum premium clients ke liye dedicated relationship manager aur priority service support offer karte hain, RMS monitoring ke saath proactive maintenance bhi possible hota hai.",
      },
      {
        objection: "Future home automation/EV integration ke saath compatible rahega kya?",
        response:
          "Hum system ko scalable design karte hain — future EV charging ya additional load ke liye capacity expansion possible hota hai bina poora system replace kiye.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill/consumption range?",
      "High-load setups — AC, pool, home automation?",
      "Power reliability priority aur critical systems?",
      "EV charging ka future plan hai kya?",
      "Preferred installation timeline?",
    ],
  },
  {
    industry: "residential",
    sector: "affordable-mid-income-homes",
    label: "Affordable & Mid-Income Homes",
    subtitle: "Budget-conscious buyer — subsidy aur EMI critical decision factor",
    whoToTarget:
      "Mid-income ya affordable housing segment ka homeowner jiska monthly bill moderate hai, aur jiske liye upfront cost sabse bada decision factor hai — subsidy aur financing options yahan decisive hote hain.",
    keyIdea:
      "Affordable homes ka pitch 'PM Surya Ghar subsidy + EMI se investment ko accessible banao' pe heavily centre karo. Pricing transparency aur simple payback explanation is segment mein trust banata hai — jargon avoid karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne ghar ke liye solar system ke baare mein inquiry ki thi — monthly electricity bill kitna aata hai currently?",
          "Aapne PM Surya Ghar subsidy scheme ke baare mein suna hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: ghar mein kitne log hain aur basic appliances (fan, light, fridge, 1 AC) ka usage kaisa hai?",
          "Poochho: upfront payment karna chahte hain ya EMI/financing prefer karenge?",
          "Poochho: roof area chhota hai to bhi chhoti capacity ka system fit ho sakta hai — kitna space available hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "PM Surya Ghar yojana ke under 1-2 KW ke small systems pe bhi significant subsidy milti hai — aapka upfront cost kaafi kam ho jata hai.",
          "Hum EMI/financing options bhi offer karte hain, jisse monthly EMI aapke current bill se bhi kam ho sakta hai — effectively aap bill jitna hi pay karte hain lekin asset bhi ban jata hai.",
          "Chhoti capacity (1-3 KW) ka system bhi 60-70% tak bill kam kar sakta hai, payback 3-4 saal mein.",
          "Hum poori subsidy application process free mein handle karte hain, koi hidden cost nahi.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke liye subsidy ke saath final cost aur EMI options ka clear breakdown bhejta/bhejti hoon.",
          "Free site visit karke exact system size confirm kar sakte hain — koi obligation nahi hai. Kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Humare paas itna paisa ek saath nahi hai.",
        response:
          "Isliye hum EMI/financing options offer karte hain — aap bina bade upfront payment ke bhi solar laga sakte hain, aur subsidy se cost aur kam ho jata hai. Hum aapko exact EMI amount dikha dete hain jo aapke current bill se compare karke dekh sakte hain.",
      },
      {
        objection: "Subsidy process complicated aur lamba hoga.",
        response:
          "Hum poori subsidy application aur documentation free mein handle karte hain — aapko sirf basic documents dene hain, baaki process hum manage karte hain.",
      },
      {
        objection: "Chhoti capacity ka system kya fayda dega?",
        response:
          "Chhoti capacity (1-3 KW) bhi aapke basic appliances ke load ko significantly cover karti hai aur bill mein 60-70% tak kami la sakti hai — hum aapki actual zarurat ke hisaab se sahi size suggest karte hain, zyada bada system bech kar overcharge nahi karte.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Family size aur basic appliance usage?",
      "Upfront payment ya EMI/financing preference?",
      "Roof area available (chhota bhi chalega)?",
      "PM Surya Ghar subsidy ke baare mein awareness hai kya?",
    ],
  },
  {
    industry: "residential",
    sector: "pg-rental-buildings",
    label: "PG & Rental Buildings",
    subtitle: "Landlord/property-owner decision — ROI aur tenant-cost angle dono",
    whoToTarget:
      "PG (paying guest) ya rental building ka owner jiska property mein multiple tenants hain aur jiska electricity bill high hota hai shared/common usage ki wajah se — decision-maker landlord hai, benefit tenants ko bhi milta hai.",
    keyIdea:
      "PG/rental ka pitch 'landlord ke liye ROI + tenants ke liye lower effective cost, dono angle cover karo' pe centre karo. Sub-metering/billing arrangement discovery mein clarify karo — isse pitch ka angle decide hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne PG/rental property ke liye solar system ke baare mein inquiry ki thi — property mein kitne tenants/rooms hain?",
          "Monthly electricity bill poori property ka roughly kitna aata hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: electricity bill landlord pay karta hai (rent-inclusive) ya tenants directly pay karte hain (sub-metered)?",
          "Poochho: roof/terrace access available hai kya installation ke liye?",
          "Poochho: property aap khud manage karte hain ya property management company ke through?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Agar aap rent-inclusive electricity model pe chalate hain, to solar aapka direct operating cost kam karta hai — margin improve hota hai bina rent badhaye.",
          "Agar tenants directly bill pay karte hain, to solar se lower electricity cost ek strong selling point banta hai naye tenants attract karne ke liye.",
          "High-occupancy properties mein electricity consumption consistently high rehta hai, jo solar ka payback aur bhi fast kar deta hai.",
          "Investment ek baar ka hai, lekin property ki rental value aur occupancy rate dono improve ho sakti hai lower-cost utility ke through.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Aapke billing model aur property size ke basis pe main ROI calculation aur quotation prepare karvata/karvati hoon.",
          "Site visit karke roof feasibility confirm kar sakte hain — kab convenient hoga?",
        ],
      },
    ],
    objections: [
      {
        objection: "Property rented hai, agar bech di ya lease change hui to?",
        response:
          "Solar system property ka asset banta hai aur uski value badhata hai — lower utility cost ek attractive feature hota hai buyers ya new tenants ke liye bhi. System warranty bhi property ke saath transfer hoti hai.",
      },
      {
        objection: "Itna investment PG business ke margin ke hisaab se zyada hai.",
        response:
          "Hum financing/EMI options bhi offer karte hain, aur high-occupancy PG mein electricity consumption consistently high hone ki wajah se payback typically fast hota hai — hum exact numbers ke saath calculation dikha dete hain.",
      },
      {
        objection: "Tenants ke sath billing arrangement complicated ho jayega kya?",
        response:
          "Nahi, solar system aapke existing meter/billing setup ke saath hi integrate hota hai — net-metering ke through grid bill kam hota hai, tenant billing arrangement mein koi change ki zarurat nahi.",
      },
    ],
    qualifyingQuestions: [
      "Kitne tenants/rooms hain property mein?",
      "Electricity billing model — rent-inclusive ya tenant directly pay karta hai?",
      "Monthly electricity bill (poori property)?",
      "Roof/terrace access available hai kya?",
      "Property khud manage karte hain ya management company ke through?",
    ],
  },

  // ───────────────────────── COMMERCIAL SUB-SECTORS ─────────────────────────
  {
    industry: "commercial",
    sector: "shops",
    label: "Shops",
    subtitle: "Retail shop — daytime operating hours, tariff-heavy bill",
    whoToTarget:
      "Chhota-medium retail shop ka owner jiska shop daytime hours (10am-8pm) mein chalta hai, lighting aur display ke liye consistent load hai, aur commercial electricity tariff se bill high aata hai.",
    keyIdea:
      "Shop ka pitch 'daytime load directly solar se match + 3-4 saal mein fast payback' pe centre karo. Chhoti roof/shutter space ka size bhi kaafi hota hai, isliye low-budget wale ko bhi fit karao.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne shop ke liye solar inquiry ki thi — monthly commercial electricity bill roughly kitna aata hai?",
          "Shop ka roof ya terrace access hai kya, aur shop daytime hours mein hi chalta hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: shop khud ka hai ya rented — decision aapke haath mein hai kya?",
          "Poochho: roof pe shadow-free space kitna available hai (approx sq.ft)?",
          "Poochho: single-phase connection hai ya 3-phase?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Shop ka load mostly daytime mein hota hai — lighting, display, AC — yeh exactly tab hota hai jab solar generate karta hai, isliye savings maximum hoti hai.",
          "Chhote 2-5KW system mein bhi bill 70-80% tak kam ho sakta hai, payback 3-4 saal mein.",
          "GST-registered business ho to accelerated depreciation ka tax benefit bhi milta hai.",
          "Agar upfront investment nahi karna chahte, EMI/financing options available hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact size aur quotation denge.",
          "Shop ke business hours ke bahar bhi visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Shop rented hai, investment karna sahi nahi lagta.",
        response:
          "Samajh sakta/sakti hoon. Agar lease long-term hai to payback period (3-4 saal) ke andar hi investment recover ho jata hai. Hum aapke lease tenure ke hisaab se feasibility discuss kar sakte hain.",
      },
      {
        objection: "Shop ka roof chhota hai, kaam ka system lagega kya?",
        response:
          "Chhoti space mein bhi 2-3KW ka system fit ho jata hai jo significant savings deta hai. Site visit mein exact available area ka survey karke best possible size design kar dete hain.",
      },
      {
        objection: "Installation ke time shop band karna padega kya?",
        response:
          "Nahi, installation roof/terrace pe hoti hai aur shop ka normal operation chalta rehta hai bina kisi disruption ke.",
      },
    ],
    qualifyingQuestions: [
      "Monthly commercial electricity bill?",
      "Shop owned hai ya rented?",
      "Roof/terrace shadow-free area available?",
      "Single-phase ya 3-phase connection?",
      "Decision timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "offices",
    label: "Offices",
    subtitle: "Office space — daytime AC + computer load, corporate decision",
    whoToTarget:
      "Office/corporate space ka owner ya facility-manager jiska daytime load AC, computers, lighting ki wajah se high hota hai, aur jo operating cost kam karna chahta hai.",
    keyIdea:
      "Office ka pitch 'AC-heavy daytime load solar se perfectly match + accelerated depreciation + CSR/sustainability image' pe centre karo. Decision-maker corporate ho sakta hai, numbers aur ROI documentation ready rakho.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar ke liye.",
          "Aapne office building ke liye solar inquiry ki thi — monthly electricity bill ka range kya hai?",
          "Office ka load mainly AC aur computers se hai kya, aur operating hours daytime mein hi hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: building khud ka hai ya leased, aur terrace/roof access available hai?",
          "Poochho: sanctioned load aur connection phase kya hai?",
          "Poochho: company GST-registered hai kya — tax benefit relevant hoga.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Office ka AC-heavy load daytime mein peak hota hai — exactly jab solar generation bhi peak hota hai, isliye match perfect hai.",
          "Payback typically 3-4 saal, 40% accelerated depreciation ke saath effective cost aur kam.",
          "Solar adoption company ki sustainability/ESG reporting mein bhi positively reflect hota hai.",
          "Zero-capex RESCO model bhi option hai agar upfront investment avoid karna chahte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed ROI calculation aur proposal prepare karva sakta/sakti hoon management approval ke liye.",
          "Site survey business hours mein hi arrange kar denge taaki disruption na ho — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Building leased hai, landlord se approval lena padega.",
        response:
          "Samajh sakta/sakti hoon — hum landlord approval ke liye bhi technical documentation provide kar sakte hain, aur agar lease long-term hai to yeh investment dono parties ke liye beneficial hota hai.",
      },
      {
        objection: "Management approval process lamba hoga.",
        response:
          "Isliye hum detailed ROI, payback aur financing options ke saath complete proposal dete hain jo seedha management ko present kiya ja sake — approval process fast ho jata hai.",
      },
      {
        objection: "Office terrace pe AC units/cooling tower hain, space kam hai.",
        response:
          "Koi baat nahi, site visit ke time available shadow-free area ka exact survey karte hain aur jo space hai usi mein optimum system design kar dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill range?",
      "Building owned hai ya leased?",
      "Terrace/roof shadow-free area available?",
      "Sanctioned load aur connection phase?",
      "GST-registered company hai kya, decision-maker kaun hai?",
    ],
  },
  {
    industry: "commercial",
    sector: "showrooms",
    label: "Showrooms",
    subtitle: "Display-lit retail space — high lighting load, brand image conscious",
    whoToTarget:
      "Showroom (furniture, electronics, automobile, apparel) owner jiska lighting/display load high hota hai aur jo brand image ke hisaab se bhi sustainable practices dikhana chahta hai.",
    keyIdea:
      "Showroom ka pitch 'high lighting load pe fast savings + green/sustainable brand image' pe centre karo. Visual/aesthetic installation quality ka mention zaroori hai, showroom front-facing property hoti hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne showroom ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai lighting/display ke saath?",
          "Showroom ka roof/terrace access hai kya installation ke liye?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: display lighting continuous chalti hai kya business hours mein, aur AC load bhi high hai?",
          "Poochho: showroom owned property hai ya rented?",
          "Poochho: brand ke liye sustainability/green image important hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High display-lighting load wale showrooms mein solar ROI bahut strong hota hai — jitna zyada load, utni fast savings.",
          "Clean, professional installation standard follow karte hain taaki showroom ka frontage/look affect na ho.",
          "Accelerated depreciation ka tax benefit GST-registered business ke liye applicable hota hai.",
          "Solar adoption customer-facing brand ke liye positive sustainability signal bhi deta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact ROI aur quotation denge.",
          "Non-business hours mein bhi visit kar sakte hain taaki customers disturb na hon — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Panels showroom ke look/frontage ko kharab kar denge.",
        response:
          "Installation roof/terrace pe hoti hai, frontage ya display area affect nahi hota. Hum clean mounting aur cable management standard follow karte hain.",
      },
      {
        objection: "Showroom rented hai, investment justify nahi hota.",
        response:
          "Agar lease long-term hai to payback period ke andar hi recover ho jata hai. Hum aapke tenure ke hisaab se feasibility aur financing options discuss kar sakte hain.",
      },
      {
        objection: "Installation ke time customers ko dikkat hogi kya?",
        response:
          "Nahi, installation roof-top pe hoti hai aur typically 3-5 din mein complete ho jati hai, showroom floor ka operation normal chalta rehta hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill (lighting/display load ke saath)?",
      "Showroom owned hai ya rented?",
      "Roof/terrace shadow-free area available?",
      "Display lighting aur AC load ka estimate?",
      "GST-registered business hai kya?",
    ],
  },
  {
    industry: "commercial",
    sector: "hotels",
    label: "Hotels",
    subtitle: "Hospitality property — bill savings + guest-experience backup reliability",
    whoToTarget:
      "Hotel owner/manager jiska load AC, lighting, laundry, kitchen ki wajah se high hota hai 24x7, aur jiske liye power reliability guest experience se directly judi hoti hai.",
    keyIdea:
      "Hotel ka pitch 'bill savings + power cut mein bhi guest comfort disrupt na ho' dono angle pe centre karo. Solar water heater cross-sell naturally mention karo — hotel ke liye hot water ek bada running cost hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, hospitality solar solutions ke liye.",
          "Aapne hotel ke liye solar inquiry ki thi — monthly electricity bill ka range kya hai?",
          "Hotel mein kitne rooms hain aur occupancy load 24x7 hai ya mostly daytime/evening peak?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cuts se guest experience affect hota hai kya — AC, lighting, lifts?",
          "Poochho: hot water ke liye currently kya use ho raha hai — electric geyser ya diesel boiler?",
          "Poochho: terrace/roof area aur structure kaisa hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Hotel ka high daytime-evening load solar se directly match hota hai, significant bill savings ke saath.",
          "Hybrid system recommend karte hain agar power cuts guest experience affect karte hain — AC, lighting, lifts seamlessly backup pe switch ho jate hain.",
          "Solar water heater bhi add kar sakte hain — hot water ek major running cost hota hai hotels mein, isse electricity/gas bill aur kam hota hai.",
          "40% accelerated depreciation aur RESCO/zero-capex model dono options available hain business ke hisaab se.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed site survey aur combined solar power + water heater proposal prepare karva sakta/sakti hoon.",
          "Hotel operations disturb na hon, isliye visit timing aap decide kar lein — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Guest experience disturb nahi honi chahiye installation ke time.",
        response:
          "Hum installation ko phased manner mein karte hain aur low-occupancy periods ke hisaab se schedule karte hain, taaki guest experience disrupt na ho.",
      },
      {
        objection: "Power backup itna reliable hai kya ki guests ko feel na ho power cut ka?",
        response:
          "Hum aapke critical load (AC, lighting, lifts, key amenities) ke hisaab se hybrid system aur battery sizing karte hain, taaki power cut mein transition seamless rahe.",
      },
      {
        objection: "Itna bada investment approval mein time lagega.",
        response:
          "Hum detailed ROI, payback aur financing/RESCO options ke saath complete proposal dete hain jo management/owner ko seedha present kiya ja sake.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill aur number of rooms?",
      "Power cut frequency aur guest-experience impact?",
      "Hot water currently kaise generate hota hai?",
      "Terrace/roof area aur structure?",
      "Decision-maker kaun hai aur approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "restaurants",
    label: "Restaurants",
    subtitle: "F&B outlet — kitchen + refrigeration load, backup matters for perishables",
    whoToTarget:
      "Restaurant/dhaba/eatery owner jiska load kitchen equipment, refrigeration, AC aur lighting se hota hai, aur jiske liye power cut mein refrigeration loss ek real concern hota hai.",
    keyIdea:
      "Restaurant ka pitch 'bill savings + refrigeration/perishable items ki protection power cut mein' pe centre karo. Daytime-evening peak load ko highlight karo jo solar se directly match hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne restaurant ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Kitchen mein heavy equipment (fridge, freezer, exhaust) hai kya, aur peak hours kab hote hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe refrigeration/perishable items ka loss hota hai kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: restaurant owned property hai ya rented?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Restaurant ka load mostly daytime-evening peak mein hota hai — solar generation ke saath directly match karta hai, fast savings ke saath.",
          "Agar refrigeration/perishables ka risk hai power cuts mein, hybrid system recommend karte hain jo critical load ko battery backup se protect kare.",
          "Payback typically 3-4 saal, aur GST-registered business ho to accelerated depreciation bhi milta hai.",
          "Financing/EMI options available hain agar upfront investment avoid karna chahte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon kitchen load ka assessment karke exact sizing denge.",
          "Non-peak hours mein visit kar sakte hain taaki operations disturb na hon — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Restaurant rented hai, investment karna risky lagta hai.",
        response:
          "Agar lease tenure payback period (3-4 saal) se zyada hai to investment safely recover ho jata hai. Hum aapke lease ke hisaab se feasibility discuss kar sakte hain.",
      },
      {
        objection: "Roof pe exhaust/chimney equipment hai, space kam lagta hai.",
        response:
          "Koi baat nahi, site visit ke time available shadow-free area ka survey karke usi mein optimum size design kar dete hain — partial coverage se bhi savings milti hai.",
      },
      {
        objection: "Power cut mein refrigeration bachana zaroori hai, yeh guarantee hai kya?",
        response:
          "Hum aapke refrigeration/freezer load ke hisaab se hybrid system ki battery sizing specifically karte hain, taaki power cut mein bhi yeh critical equipment seamlessly chalta rahe.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Kitchen equipment load aur peak hours?",
      "Power cut mein refrigeration/perishables ka risk?",
      "Roof/terrace access available hai kya?",
      "Property owned hai ya rented?",
    ],
  },
  {
    industry: "commercial",
    sector: "petrol-pumps",
    label: "Petrol Pumps",
    subtitle: "Fuel station — canopy-mount solar, safety-conscious electrical design",
    whoToTarget:
      "Petrol pump/fuel station owner jiska load lighting, dispensers aur office equipment se hota hai, canopy structure already available hai jo solar ke liye naturally suited hai.",
    keyIdea:
      "Petrol pump ka pitch 'canopy-mount solar — existing structure ka use, extra land ki zarurat nahi' pe centre karo. Electrical safety aur compliant installation design ka explicitly mention karo (fuel area ke paas safe electrical practices).",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne petrol pump ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Pump pe canopy structure hai kya jiska use solar ke liye ho sakta hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: canopy ka size aur orientation kya hai, aur office/store area alag se hai kya?",
          "Poochho: current load — lighting, dispensers, office AC — kitna hai?",
          "Poochho: sanctioned connection single-phase ya 3-phase hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Canopy-mount solar petrol pumps ke liye ek proven, well-suited pattern hai — existing structure ka use hota hai, extra land ki zarurat nahi padti.",
          "Hum electrical safety standards ke hisaab se design karte hain, fuel-dispensing area se safe distance aur proper wiring/earthing ke saath — compliance hamari priority hai.",
          "Daytime load (lighting, dispensers, office) solar se directly match hota hai, fast payback ke saath.",
          "40% accelerated depreciation ka tax benefit bhi applicable hota hai business ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se canopy survey aur safety-compliant design proposal prepare karva sakta/sakti hoon.",
          "Site visit operations disturb nahi karega — kab convenient rahega survey ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Fuel station pe electrical installation safe hai kya?",
        response:
          "Haan, hum fuel-dispensing area se safe distance maintain karte hain aur petroleum/electrical safety norms ke hisaab se hi design aur installation karte hain, saari compliance documentation ke saath.",
      },
      {
        objection: "Canopy structure solar load bear kar payega kya?",
        response:
          "Site survey ke time hum canopy ki structural capacity check karte hain aur uske hisaab se lightweight mounting aur panel layout design karte hain.",
      },
      {
        objection: "Pump company/franchise approval chahiye hoga kya?",
        response:
          "Agar aap franchise model pe operate karte hain, hum technical documentation provide kar sakte hain jo parent company approval ke liye use ho sake.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Canopy size aur orientation?",
      "Current load — lighting, dispensers, office?",
      "Connection phase (single/3-phase)?",
      "Owned pump hai ya franchise model?",
    ],
  },
  {
    industry: "commercial",
    sector: "business-parks",
    label: "Business Parks",
    subtitle: "Multi-tenant commercial campus — large rooftop, common-area + tenant load",
    whoToTarget:
      "Business park/commercial campus ka developer ya facility-management jiske paas large rooftop area hai aur jo common-area electricity cost (lighting, lifts, security, HVAC) kam karna chahta hai.",
    keyIdea:
      "Business park ka pitch 'large rooftop pe scale ka system + common-area cost reduction, tenant charges mein improvement' pe centre karo. Decision usually facility-management/developer level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar EPC ke liye.",
          "Aapke business park ke liye solar inquiry mili thi — total rooftop area aur common-area monthly electricity bill kya hai?",
          "Common-area load (lighting, lifts, HVAC, security) mainly cover karna hai ya tenant load bhi?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop poora available hai ya kuch area already utilize ho raha hai (chillers, water tanks)?",
          "Poochho: sanctioned load aur connection type (HT/LT) kya hai?",
          "Poochho: decision developer/owner level pe hota hai ya facility-management committee ke through?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large rooftop area ke saath business park mein scale ka system install ho sakta hai jo common-area electricity cost significantly kam karta hai.",
          "Agar tenant-charged model hai, to lower common-area cost directly tenant satisfaction aur property attractiveness improve karta hai.",
          "40% accelerated depreciation aur long-term O&M partnership ke saath system performance guaranteed rehti hai.",
          "RESCO/zero-capex model bhi feasible hai agar upfront capex avoid karna chahte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility study aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site survey schedule kar sakte hain facility-management ke convenient time pe — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Multiple tenants hain, decision process complicated hoga.",
        response:
          "Common-area solar ka decision usually developer/owner/facility-management level pe liya ja sakta hai bina individual tenant approval ke, kyunki yeh common-area cost ko benefit karta hai.",
      },
      {
        objection: "Rooftop pe chillers/water tanks hain, space limited hai.",
        response:
          "Site survey ke time hum available shadow-free area ka exact assessment karte hain aur jo space hai usi mein optimum scale ka system design kar dete hain.",
      },
      {
        objection: "Itna bada project approval aur budgeting mein time lagega.",
        response:
          "Hum detailed ROI, payback aur financing/RESCO options ke saath complete proposal dete hain jo management ko seedha present kiya ja sake, approval process fast ho jata hai.",
      },
    ],
    qualifyingQuestions: [
      "Total rooftop area aur common-area monthly bill?",
      "Common-area load ya tenant load dono cover karna hai?",
      "Connection type (HT/LT) aur sanctioned load?",
      "Decision-maker — developer ya facility-management committee?",
      "Budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "marriage-halls",
    label: "Marriage Halls",
    subtitle: "Event venue — high seasonal AC/lighting load, backup for uninterrupted events",
    whoToTarget:
      "Marriage hall/banquet owner jiska load seasonal events mein bahut high hota hai (AC, lighting, sound, kitchen), aur jiske liye power cut event ke beech mein bade embarrassment ka reason ban sakta hai.",
    keyIdea:
      "Marriage hall ka pitch 'high-load event days pe savings + guaranteed uninterrupted power event ke beech mein' pe centre karo. Backup reliability ka angle events ke liye non-negotiable hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne marriage hall/banquet ke liye solar inquiry ki thi — monthly aur peak-season electricity bill kya hota hai?",
          "Event days mein AC, lighting, sound system ka combined load kitna high ho jata hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe currently DG set use karte hain kya, aur fuel cost kitna hota hai?",
          "Poochho: hall ka roof/terrace area kaisa hai?",
          "Poochho: events mostly daytime hote hain ya evening/night functions zyada hain?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High-load event days pe solar se significant bill savings milti hai, especially jab functions daytime mein bhi hote hain.",
          "Hybrid system recommend karte hain — power cut hone pe AC, lighting, sound seamlessly battery backup pe switch ho jate hain, event mein koi disruption nahi hota.",
          "DG set ke comparison mein solar-backup combination running cost kaafi kam karta hai, aur noise/fumes ka issue bhi nahi hota guests ke liye.",
          "40% accelerated depreciation ka tax benefit bhi applicable hota hai registered business ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main peak-load assessment ke saath detailed proposal aur quotation prepare karva sakta/sakti hoon.",
          "Site visit non-event days mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Event ke beech power issue hua to bahut embarrassing hoga, guarantee hai kya?",
        response:
          "Hum aapke peak event-load (AC, lighting, sound, kitchen) ke hisaab se hybrid system aur battery sizing specifically karte hain, taaki power cut mein transition seamless ho aur event disrupt na ho.",
      },
      {
        objection: "Season mein load bahut high hota hai, normal system kaam karega kya?",
        response:
          "Hum aapke peak-season actual load data collect karke uske hisaab se system design karte hain — na zyada, na kam, optimum sizing jo peak days bhi handle kar sake.",
      },
      {
        objection: "Investment zyada lagta hai seasonal business ke liye.",
        response:
          "High-load event venues mein hi solar ka ROI sabse strong hota hai — hum financing options aur exact payback calculation ke saath numbers dikha dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly aur peak-season electricity bill?",
      "Event-day combined load (AC, lighting, sound)?",
      "Currently DG backup use hota hai kya, fuel cost?",
      "Roof/terrace area available?",
      "Events daytime zyada hote hain ya evening/night?",
    ],
  },
  {
    industry: "commercial",
    sector: "resorts",
    label: "Resorts",
    subtitle: "Leisure property — large campus, bill savings + guest comfort + water heating",
    whoToTarget:
      "Resort owner/manager jiska property large campus mein spread hota hai, AC/pool/landscape lighting ki wajah se load high rehta hai, aur guest comfort power reliability pe directly depend karta hai.",
    keyIdea:
      "Resort ka pitch 'large-scale bill savings + reliable backup for guest comfort + solar water heating for pools/rooms' pe centre karo. Multi-building campus layout discovery mein clarify karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, hospitality solar solutions ke liye.",
          "Aapne resort ke liye solar inquiry ki thi — monthly electricity bill ka range kya hai?",
          "Resort campus mein kitne buildings/units hain aur total roof/open-land area kitna hoga?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: pool heating, laundry, kitchen ka load kitna significant hai?",
          "Poochho: power cuts se guest comfort affect hota hai kya?",
          "Poochho: ground-mount space available hai campus mein ya sirf rooftop?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large campus mein rooftop aur ground-mount combination se scale ka system design kar sakte hain, bade bill savings ke saath.",
          "Hybrid system se power cut mein bhi AC, lighting aur essential guest-facing amenities seamlessly chalte rehte hain.",
          "Solar water heating pool aur rooms ke liye add kar sakte hain — hot water/pool heating ek major running cost hota hai resorts mein.",
          "RESCO/zero-capex model bhi option hai large-scale investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed campus survey aur combined power + water-heating proposal prepare karva sakta/sakti hoon.",
          "Low-occupancy season mein site visit arrange kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Resort scenic/natural look kharab nahi hona chahiye panels se.",
        response:
          "Hum ground-mount ya less-visible rooftop areas prioritize karte hain, aur aesthetic placement ke saath design karte hain taaki resort ka natural look maintain rahe.",
      },
      {
        objection: "Itna bada project approval aur budget mein time lagega.",
        response:
          "Hum phased implementation bhi offer kar sakte hain — pehle high-impact area cover karo, baad mein expand karo — taaki budget aur approval manageable rahe.",
      },
      {
        objection: "Guest comfort pe koi risk nahi aana chahiye backup switch ke time.",
        response:
          "Hum critical guest-facing load ke hisaab se hybrid battery sizing karte hain, taaki transition seamless ho aur guests ko koi disruption feel na ho.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill aur number of units/buildings?",
      "Pool heating/laundry/kitchen load estimate?",
      "Power cut impact on guest comfort?",
      "Rooftop ya ground-mount space available?",
      "Decision-maker aur budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "banquet-halls",
    label: "Banquet Halls",
    subtitle: "Event space — similar to marriage halls, high-load event days critical uptime",
    whoToTarget:
      "Banquet hall owner jo corporate events, parties aur functions host karta hai, jiska load event days pe spike karta hai aur jiske liye power reliability client trust se directly judi hoti hai.",
    keyIdea:
      "Banquet hall ka pitch 'event-day savings + zero-disruption backup' pe centre karo — client bookings repeat business pe depend karti hain, ek bhi bad experience costly hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne banquet hall ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Events ka average load (AC, lighting, catering equipment) kitna high hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe abhi kya backup arrangement hai — DG set?",
          "Poochho: roof/terrace area available hai kya?",
          "Poochho: bookings mostly daytime events hain ya evening/night zyada hain?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Event-heavy days pe high load solar se significant savings generate karta hai, especially daytime functions mein.",
          "Hybrid system se power cut mein AC, lighting, catering equipment seamlessly backup pe switch ho jate hain — client experience disrupt nahi hota.",
          "DG set ke comparison mein running cost aur noise dono kam hote hain, jo premium client experience ke liye better hai.",
          "Accelerated depreciation ka tax benefit bhi registered business ke liye applicable hota hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main event-load assessment ke saath detailed proposal prepare karva sakta/sakti hoon.",
          "Non-booking days mein site visit arrange kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Client ke function ke beech power issue hua to reputation kharab hogi.",
        response:
          "Hum peak event-load ke hisaab se hybrid system aur battery sizing karte hain, taaki power cut mein transition seamless rahe aur client experience pe koi asar na ho.",
      },
      {
        objection: "Bookings seasonal hain, investment justify hoga kya?",
        response:
          "High-load event venues mein solar ka ROI sabse strong hota hai, kyunki per-event electricity cost high hota hai. Hum exact numbers ke saath payback dikha dete hain.",
      },
      {
        objection: "Installation ke time bookings disturb to nahi hongi?",
        response:
          "Hum installation ko aapke non-booking days ke hisaab se schedule karte hain, taaki existing bookings disturb na hon.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Event-day peak load estimate?",
      "Currently DG backup hai kya?",
      "Roof/terrace area available?",
      "Bookings daytime zyada hain ya evening/night?",
    ],
  },
  {
    industry: "commercial",
    sector: "guest-houses-lodges-dharamshalas",
    label: "Guest Houses, Lodges & Dharamshalas",
    subtitle: "Budget-stay property — consistent occupancy load, cost-conscious owner",
    whoToTarget:
      "Guest house, lodge ya dharamshala ka owner/trust jiska load rooms, common areas aur sometimes langar/kitchen se hota hai, aur jo budget-conscious hote hue bhi running cost kam karna chahta hai.",
    keyIdea:
      "Guest house/dharamshala ka pitch 'low-cost, high-impact savings jo trust/budget ke andar fit ho' pe centre karo. Solar water heater cross-sell relevant hai — hot water rooms/langar ke liye bada cost hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne guest house/dharamshala ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Property mein kitne rooms hain aur occupancy consistent rehti hai ya seasonal hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: hot water ke liye kya use hota hai — electric geyser ya kuch aur?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: property trust-run hai ya private ownership?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Budget-stay properties mein electricity cost margin pe directly impact karta hai — solar se yeh cost significantly kam hota hai.",
          "Solar water heater add karne se hot water ka electricity/gas cost bhi kam ho jata hai — rooms aur langar/kitchen dono ke liye useful hai.",
          "Financing/EMI options available hain taaki budget constraint na ho.",
          "Trust-run properties ke liye bhi CSR/donation-funded financing options discuss kar sakte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact size aur low-cost quotation denge.",
          "Kab convenient rahega site visit ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Budget bahut limited hai, itna investment mushkil hai.",
        response:
          "Hum EMI/financing options offer karte hain, aur chhote system se bhi start kar sakte hain jo budget ke andar fit ho aur phased expansion later kar sakte hain.",
      },
      {
        objection: "Trust/committee approval lena padega.",
        response:
          "Koi baat nahi, hum detailed cost-benefit proposal dete hain jo trust/committee ko present kiya ja sake, taaki approval process easy ho.",
      },
      {
        objection: "Occupancy seasonal hai, kya solar sahi investment hoga?",
        response:
          "Solar system grid-tied hone ki wajah se jab bhi load hota hai tabhi savings milti hai — low-occupancy season mein bhi excess generation net-metering se credit hota hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Number of rooms aur occupancy pattern?",
      "Hot water current source?",
      "Roof/terrace access available?",
      "Trust-run hai ya private ownership?",
    ],
  },
  {
    industry: "commercial",
    sector: "cafes-bakeries",
    label: "Cafés & Bakeries",
    subtitle: "Small F&B outlet — refrigeration + oven load, daytime-evening peak",
    whoToTarget:
      "Café/bakery owner jiska load refrigeration (display counters), ovens aur AC se hota hai, aur jo apna chhota business ka operating cost kam karna chahta hai.",
    keyIdea:
      "Café/bakery ka pitch 'chhoti investment, daytime-evening load se fast savings' pe centre karo. Refrigeration/display counter ki continuity ka angle bhi touch karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne café/bakery ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Display counters, oven aur AC ka combined load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut se display items/perishables ka koi loss hota hai kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: outlet owned hai ya rented?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Café ka load mostly daytime-evening peak mein hota hai, solar generation ke saath directly match hota hai.",
          "Chhote 2-4KW system mein bhi bill significant kam hota hai, payback 3-4 saal mein.",
          "Agar display/refrigeration continuity zaroori hai, hybrid system se power cut mein bhi yeh protected rehta hai.",
          "GST-registered business ho to accelerated depreciation ka benefit bhi milta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact size aur quotation denge.",
          "Non-peak hours mein visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Outlet rented hai, investment karna sahi nahi lagta.",
        response:
          "Agar lease long-term hai to payback period ke andar hi recover ho jata hai. Hum aapke lease tenure ke hisaab se feasibility discuss kar sakte hain.",
      },
      {
        objection: "Roof chhota hai, kaam ka system lagega kya?",
        response:
          "Chhoti space mein bhi 2-3KW ka system fit ho jata hai jo meaningful savings deta hai. Site visit mein exact area survey karke best size design karte hain.",
      },
      {
        objection: "Display counter/refrigeration ka risk hai power cut mein, protection milega kya?",
        response:
          "Agar yeh concern hai, hybrid system recommend karte hain jo refrigeration/display load ko battery backup se protect karta hai power cut mein.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Display/refrigeration/oven combined load?",
      "Power cut se perishables ka risk?",
      "Roof/terrace access available?",
      "Outlet owned hai ya rented?",
    ],
  },
  {
    industry: "commercial",
    sector: "homestays-eco-tourism-lodges",
    label: "Homestays & Eco-Tourism Lodges",
    subtitle: "Nature-tourism stay — off-grid/hybrid relevant, sustainability-aligned guests",
    whoToTarget:
      "Homestay/eco-lodge owner jo often remote/scenic location mein operate karta hai, grid connection unreliable ya absent ho sakta hai, aur jiske guests sustainability-conscious hote hain.",
    keyIdea:
      "Homestay/eco-lodge ka pitch 'off-grid/hybrid independence + eco-tourism brand ke liye perfect-fit sustainability story' pe centre karo. Remote location ki wajah se grid-reliability discovery zaroori hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne homestay/eco-lodge ke liye solar inquiry ki thi — grid connection available hai ya unreliable/absent hai location pe?",
          "Property mein kitne rooms/units hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cuts kitne frequent hain, aur currently DG/other backup use ho raha hai kya?",
          "Poochho: guests ko kya amenities chahiye — AC, hot water, lighting?",
          "Poochho: roof/open-land area kitna available hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Agar grid unreliable hai, off-grid ya hybrid system complete independence deta hai — diesel generator se chhutti.",
          "Eco-tourism guests sustainability ko value karte hain — solar-powered property brand ke liye ek strong differentiator banta hai.",
          "Solar water heater add kar sakte hain guest rooms ke liye, running cost aur kam hota hai.",
          "System design aapke exact load aur backup-hours requirement ke hisaab se karte hain — cost-optimized solution.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke location ke solar irradiance data aur load ke basis pe system design aur quotation prepare karva sakta/sakti hoon.",
          "Site survey ke liye team bhej sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Remote location hai, installation aur maintenance mushkil to nahi hoga?",
        response:
          "Hamari team remote locations mein bhi installation karti hai, aur RMS (remote monitoring) ke through system health track hoti rehti hai bina baar-baar visit ki zarurat ke.",
      },
      {
        objection: "Off-grid system off-season mein bhi maintain karna padega kya?",
        response:
          "System minimal maintenance ke saath design hota hai, aur off-season mein bhi battery health RMS se remotely monitor hoti rehti hai.",
      },
      {
        objection: "Eco-tourism guests ke liye yeh really matter karta hai kya?",
        response:
          "Sustainability-conscious travellers aksar property choose karte waqt green practices ko priority dete hain — solar ek visible, marketable differentiator banta hai.",
      },
    ],
    qualifyingQuestions: [
      "Grid connection available hai ya unreliable/absent?",
      "Number of rooms/units aur guest amenities requirement?",
      "Power cut frequency aur current backup arrangement?",
      "Roof/open-land area available?",
      "Decision timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "convention-exhibition-centres",
    label: "Convention & Exhibition Centres",
    subtitle: "Large event infrastructure — very high intermittent load, backup-critical",
    whoToTarget:
      "Convention/exhibition centre ka management jiska load events ke dauran bahut high (lighting, AC, AV equipment) aur non-event days low hota hai, large rooftop/campus available hota hai.",
    keyIdea:
      "Convention centre ka pitch 'large-scale system jo event-spike load handle kare + zero-disruption backup for high-profile events' pe centre karo. Decision usually management/board level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar EPC ke liye.",
          "Aapke convention centre ke liye solar inquiry mili thi — monthly aur peak event-day electricity bill kya hota hai?",
          "Rooftop/campus area kitna available hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: events ka load profile kaisa hai — kitna high peak hota hai AV/lighting/AC ke saath?",
          "Poochho: power cut hone pe high-profile event ke liye koi backup arrangement hai kya?",
          "Poochho: sanctioned load aur connection type (HT/LT) kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large rooftop/campus area ke saath scale ka system design kar sakte hain jo significant bill savings deta hai.",
          "Hybrid/backup system se high-profile events ke beech power cut ka risk eliminate hota hai — AV, lighting, AC seamlessly chalte rehte hain.",
          "Non-event days mein bhi excess generation net-metering se credit hoti hai.",
          "Accelerated depreciation aur long-term O&M partnership ke saath system performance guaranteed rehti hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility study aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site survey non-event days mein schedule kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "High-profile events mein power failure ka risk bilkul nahi lena chahte.",
        response:
          "Hum peak event-load ke hisaab se hybrid system aur redundant battery backup design karte hain, taaki critical events mein zero-disruption guarantee rahe.",
      },
      {
        objection: "Load pattern bahut variable hai — kabhi high, kabhi almost zero.",
        response:
          "Yeh grid-tied solar ka advantage hai — jab load high hota hai tab directly use hota hai, jab low hota hai tab excess grid mein export hoke net-metering credit milta hai.",
      },
      {
        objection: "Itna bada project approval board-level pe jayega, time lagega.",
        response:
          "Hum detailed ROI, payback aur financing options ke saath complete board-ready proposal dete hain jo approval process fast kar deta hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly aur peak event-day electricity bill?",
      "Rooftop/campus area available?",
      "Event-load profile aur backup requirement?",
      "Connection type (HT/LT) aur sanctioned load?",
      "Decision-maker aur approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "cinema-halls-multiplexes",
    label: "Cinema Halls & Multiplexes",
    subtitle: "Entertainment venue — heavy AC/projection load, long daily operating hours",
    whoToTarget:
      "Cinema hall/multiplex management jiska load AC aur projection/sound equipment se continuously high hota hai long operating hours mein, aur jo operating cost optimize karna chahta hai.",
    keyIdea:
      "Cinema hall ka pitch 'long operating hours ka heavy AC load solar se significant savings + uninterrupted screenings backup ke saath' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke cinema/multiplex ke liye solar inquiry mili thi — monthly electricity bill ka range kya hai?",
          "Daily operating hours kitne hain aur AC load kitna heavy hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe screening disrupt hoti hai kya — koi backup arrangement hai?",
          "Poochho: rooftop/terrace area available hai kya?",
          "Poochho: multiple screens hain kya, aur total sanctioned load kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Long operating hours ke heavy AC load mein solar se substantial bill savings milti hai, especially daytime shows ke during.",
          "Hybrid/backup system se power cut mein screening disrupt nahi hoti — AC, projection, sound seamlessly chalte rehte hain.",
          "Multiplex ke scale pe accelerated depreciation ka tax benefit significant hota hai.",
          "RESCO/zero-capex model bhi option hai large investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed load assessment aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site visit non-peak show times mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Screening ke beech power issue customers ko bahut disappoint karega.",
        response:
          "Hum critical load (projection, sound, AC) ke hisaab se hybrid system aur battery sizing karte hain, taaki power cut mein transition seamless rahe aur screening disrupt na ho.",
      },
      {
        objection: "Mall/building shared hai, rooftop access milega kya?",
        response:
          "Agar aap mall ke tenant hain, hum landlord/mall-management ke saath coordinate karke terrace access aur approval ke liye documentation provide kar sakte hain.",
      },
      {
        objection: "Investment multiplex-scale pe bahut bada hoga.",
        response:
          "Hum RESCO/zero-capex model bhi offer karte hain jisme upfront investment nahi karna padta, aur aapko sirf lower per-unit rate ka benefit milta hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Daily operating hours aur AC load?",
      "Power cut impact on screenings, backup arrangement?",
      "Rooftop/terrace area available?",
      "Standalone property hai ya mall ka tenant?",
    ],
  },
  {
    industry: "commercial",
    sector: "event-venues-farm-lawn",
    label: "Event Venues & Farm-Lawn Venues",
    subtitle: "Outdoor event space — seasonal high load, open-land solar potential",
    whoToTarget:
      "Farm/lawn event venue ka owner jiska load event days pe spike karta hai (lighting, sound, catering), aur jiske paas often open-land area available hota hai ground-mount solar ke liye.",
    keyIdea:
      "Farm/lawn venue ka pitch 'open land ka use ground-mount solar ke liye + event-day savings + reliable backup' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne farm/lawn venue ke liye solar inquiry ki thi — monthly aur event-day electricity bill kya hota hai?",
          "Venue mein open-land area kitna available hai, aur events mostly evening/night hote hain kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: currently DG set use karte hain kya events ke liye?",
          "Poochho: rooftop/structure available hai ya ground-mount hi option hai?",
          "Poochho: events seasonal hain ya round-the-year bookings milti hain?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Open-land area ka use ground-mount solar ke liye kar sakte hain — venue ka unused space ek asset ban jata hai.",
          "Agar events mostly evening/night hote hain, system battery ke saath design karte hain taaki din mein generate ki gayi power event ke time use ho.",
          "DG set ke comparison mein solar-battery combination running cost aur noise dono kam karta hai.",
          "Accelerated depreciation ka tax benefit registered business ke liye applicable hota hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main open-land aur load assessment ke saath detailed proposal prepare karva sakta/sakti hoon.",
          "Non-booking days mein site visit arrange kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Events mostly raat mein hote hain, din ka solar kaam ka hai kya?",
        response:
          "Haan, din mein generated power battery mein store hoti hai aur evening/night events mein use hoti hai — hybrid system isi use-case ke liye design hota hai.",
      },
      {
        objection: "Open land future expansion ke liye rakha hai, solar block kar dega kya?",
        response:
          "Hum aapke future plans ke hisaab se flexible/relocatable mounting options discuss kar sakte hain, ya partial area pe hi system design kar sakte hain.",
      },
      {
        objection: "Bookings seasonal hain, investment justify hoga kya?",
        response:
          "Peak-season high load mein solar ROI strong hota hai, aur off-season mein excess generation net-metering se credit hoti rehti hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly aur event-day electricity bill?",
      "Open-land/rooftop area available?",
      "Events mostly daytime hain ya evening/night?",
      "Currently DG backup use hota hai kya?",
      "Bookings seasonal hain ya round-the-year?",
    ],
  },
  {
    industry: "commercial",
    sector: "highway-dhabas-motels-truck-stops",
    label: "Highway Dhabas, Motels & Truck Stops",
    subtitle: "Remote highway establishment — off-grid/hybrid relevant, 24x7 operation",
    whoToTarget:
      "Highway dhaba/motel/truck-stop owner jo often remote location mein operate karta hai, grid connection unreliable ho sakta hai, aur jiska operation 24x7 chalta hai refrigeration aur lighting ke saath.",
    keyIdea:
      "Highway dhaba/motel ka pitch 'remote-location independence (off-grid/hybrid) + 24x7 reliable power for refrigeration aur lighting' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne dhaba/motel ke liye solar inquiry ki thi — grid connection available hai ya unreliable hai location pe?",
          "Operation 24x7 chalta hai kya, aur refrigeration/lighting ka load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cuts kitne frequent hain, aur currently diesel generator use hota hai kya?",
          "Poochho: roof/open-land area available hai kya?",
          "Poochho: refrigeration/perishables ka loss hota hai kya power cut mein?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Agar grid unreliable hai, hybrid ya off-grid system 24x7 reliable power deta hai — refrigeration aur lighting kabhi band nahi hote.",
          "Diesel generator ke comparison mein running cost aur fuel-logistics hassle dono kam hote hain.",
          "Highway location ki wajah se bhi system design karte waqt remote-monitoring (RMS) include karte hain, taaki aapko baar-baar check karne ki zarurat na ho.",
          "24x7 operation ka load profile dekh ke hum battery sizing exact karte hain — na zyada, na kam.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke load aur location ke basis pe system design aur quotation prepare karva sakta/sakti hoon.",
          "Site survey ke liye team bhej sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Remote highway location hai, installation aur service mushkil hoga kya?",
        response:
          "Hamari team remote highway locations mein bhi installation karti hai, aur RMS se system health remotely monitor hoti hai bina frequent visits ke.",
      },
      {
        objection: "24x7 operation hai, battery kaafi hogi kya?",
        response:
          "Hum aapke actual 24x7 load profile ke hisaab se battery capacity aur backup-hours design karte hain, taaki continuous operation ensure ho.",
      },
      {
        objection: "Diesel generator already hai, zarurat kya hai solar ki?",
        response:
          "Solar-hybrid system diesel ki running cost significantly kam karta hai — generator ko sirf backup ke liye rakha ja sakta hai, primary load solar-battery se cover hota hai.",
      },
    ],
    qualifyingQuestions: [
      "Grid connection available hai ya unreliable?",
      "24x7 operation hai kya, refrigeration/lighting load?",
      "Currently diesel generator use hota hai, fuel cost?",
      "Roof/open-land area available?",
      "Power cut se perishables ka risk?",
    ],
  },
  {
    industry: "commercial",
    sector: "shopping-malls-complexes",
    label: "Shopping Malls & Complexes",
    subtitle: "Large retail complex — massive rooftop, common-area + tenant HVAC load",
    whoToTarget:
      "Shopping mall/complex ka management jiske paas large rooftop area hai aur jiska common-area electricity cost (HVAC, lighting, escalators, parking) bahut high hota hai.",
    keyIdea:
      "Mall ka pitch 'massive rooftop pe large-scale system + common-area/CAM cost reduction jo tenant charges improve kare' pe centre karo. Decision mall-management/developer level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar EPC ke liye.",
          "Aapke mall/complex ke liye solar inquiry mili thi — total rooftop area aur monthly common-area electricity bill kya hai?",
          "HVAC, escalators, parking lighting ka combined load kitna significant hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop poora available hai ya chillers/cooling towers already utilize kar rahe hain kuch area?",
          "Poochho: connection type (HT/LT) aur sanctioned load kya hai?",
          "Poochho: decision mall-management/developer level pe hota hai ya tenant-association involvement bhi hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large rooftop ke saath mall-scale ka system design kar sakte hain jo common-area electricity cost significantly kam karta hai.",
          "Lower CAM (common area maintenance) cost directly tenant satisfaction aur mall ki attractiveness improve karta hai.",
          "40% accelerated depreciation aur long-term O&M partnership ke saath system performance guaranteed rehti hai.",
          "RESCO/zero-capex model bhi feasible hai large-scale investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility study aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site survey management ke convenient time pe schedule kar sakte hain — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Rooftop pe chillers/cooling towers hain, space kam milega.",
        response:
          "Site survey ke time hum available shadow-free area ka exact assessment karte hain aur jo bhi space hai usi mein optimum scale ka system design kar dete hain.",
      },
      {
        objection: "Itna bada project board-approval mein time lega.",
        response:
          "Hum detailed ROI, payback aur financing/RESCO options ke saath complete board-ready proposal dete hain jo approval process fast kar deta hai.",
      },
      {
        objection: "Multiple stakeholders hain — management, developer, tenants — decision complicated hoga.",
        response:
          "Common-area solar ka decision usually mall-management/developer level pe liya ja sakta hai, kyunki yeh CAM cost ko directly benefit karta hai bina tenant approval ke.",
      },
    ],
    qualifyingQuestions: [
      "Total rooftop area aur monthly common-area bill?",
      "HVAC/escalator/parking lighting combined load?",
      "Connection type (HT/LT) aur sanctioned load?",
      "Decision-maker — management, developer ya tenant-association?",
      "Budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "supermarkets-hypermarkets",
    label: "Supermarkets & Hypermarkets",
    subtitle: "Large-format retail — heavy refrigeration load, continuous operation",
    whoToTarget:
      "Supermarket/hypermarket management jiska load refrigeration (cold storage, freezers), lighting aur AC se continuously high hota hai long operating hours mein.",
    keyIdea:
      "Supermarket ka pitch 'heavy refrigeration load pe strong savings + cold-chain protection power cut mein' pe centre karo — perishable inventory loss ek real financial risk hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke supermarket/hypermarket ke liye solar inquiry mili thi — monthly electricity bill ka range kya hai?",
          "Cold storage/freezer units ka combined load kitna high hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe cold-chain/perishable inventory ka loss hota hai kya?",
          "Poochho: rooftop/terrace area available hai kya?",
          "Poochho: single store hai ya multiple outlets hain chain mein?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Heavy refrigeration load wale stores mein solar ROI bahut strong hota hai — continuous high consumption se fast payback hota hai.",
          "Hybrid system recommend karte hain agar cold-chain protection zaroori hai — power cut mein bhi refrigeration seamlessly chalta rahta hai, inventory loss avoid hota hai.",
          "Accelerated depreciation ka tax benefit significant hota hai large-format retail ke scale pe.",
          "Multiple outlets hain to hum chain-wide rollout plan bhi design kar sakte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main refrigeration-load assessment ke saath detailed proposal aur quotation prepare karva sakta/sakti hoon.",
          "Site visit non-peak hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Cold-chain loss ka risk nahi le sakte, guarantee chahiye.",
        response:
          "Hum refrigeration/freezer load ke hisaab se hybrid system ki battery sizing specifically karte hain, taaki power cut mein bhi cold-chain seamlessly protected rahe.",
      },
      {
        objection: "Multiple outlets hain, ek-saath rollout mushkil hoga.",
        response:
          "Hum phased rollout plan design kar sakte hain — pehle highest-consumption outlet se start karke, data aur results ke basis pe baaki outlets expand kar sakte hain.",
      },
      {
        objection: "Roof pe HVAC units/cooling equipment hai, space kam lagta hai.",
        response:
          "Site survey ke time available shadow-free area ka exact survey karte hain aur jo space hai usi mein optimum size design kar dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Cold storage/freezer combined load?",
      "Power cut se cold-chain/inventory risk?",
      "Rooftop/terrace area available?",
      "Single store hai ya multiple outlets?",
    ],
  },
  {
    industry: "commercial",
    sector: "department-stores",
    label: "Department Stores",
    subtitle: "Multi-floor retail — high lighting/AC load across floors, brand image",
    whoToTarget:
      "Department store management jiska load multiple floors mein lighting, AC aur escalators se high hota hai, aur jo operating cost ke saath sustainable brand image bhi chahta hai.",
    keyIdea:
      "Department store ka pitch 'multi-floor high load pe strong savings + brand ke liye sustainability positioning' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke department store ke liye solar inquiry mili thi — monthly electricity bill ka range kya hai?",
          "Kitne floors hain aur lighting/AC/escalator ka combined load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/terrace area available hai kya?",
          "Poochho: store standalone building hai ya kisi complex ka part hai?",
          "Poochho: company GST-registered hai kya — tax benefit relevant hoga.",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Multi-floor high-load stores mein solar ROI bahut strong hota hai — jitna zyada load, utni fast savings.",
          "Clean, professional installation standard follow karte hain taaki store ka frontage/look affect na ho.",
          "40% accelerated depreciation ka tax benefit applicable hota hai registered business ke liye.",
          "Solar adoption customer-facing brand ke liye sustainability signal bhi deta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact ROI aur quotation denge.",
          "Non-business hours mein visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Store rented hai kisi complex mein, roof access milega kya?",
        response:
          "Hum landlord/complex-management ke saath coordinate karke terrace access aur approval ke liye technical documentation provide kar sakte hain.",
      },
      {
        objection: "Itna investment management approval ke bina nahi ho sakta.",
        response:
          "Hum detailed ROI, payback aur financing options ke saath complete proposal dete hain jo seedha management ko present kiya ja sake.",
      },
      {
        objection: "Installation ke time store ka operation disturb hoga kya?",
        response:
          "Nahi, installation roof/terrace pe hoti hai aur store floor ka operation normal chalta rehta hai bina kisi disruption ke.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Number of floors aur combined lighting/AC/escalator load?",
      "Rooftop/terrace area available?",
      "Standalone building hai ya complex ka part?",
      "GST-registered company hai kya, decision-maker kaun hai?",
    ],
  },
  {
    industry: "commercial",
    sector: "jewellery-stores",
    label: "Jewellery Stores",
    subtitle: "High-security, high-lighting retail — display lighting + security systems load",
    whoToTarget:
      "Jewellery store owner jiska load display lighting (bright, continuous), AC aur security systems (CCTV, alarms) se high hota hai, aur jiske liye security system ki continuity power cut mein critical hoti hai.",
    keyIdea:
      "Jewellery store ka pitch 'high-lighting load savings + security system continuity power cut mein' pe centre karo. Security angle yahan particularly important hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne jewellery store ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Display lighting aur security systems (CCTV, alarm) ka combined load kitna hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe security system (CCTV, alarm) affect hota hai kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: store standalone hai ya market/complex ka part hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High-lighting load wale jewellery stores mein solar se strong savings milti hai, continuous display lighting ki wajah se.",
          "Hybrid system recommend karte hain agar security system continuity critical hai — CCTV, alarms power cut mein bhi seamlessly chalte rehte hain.",
          "Accelerated depreciation ka tax benefit GST-registered business ke liye applicable hota hai.",
          "Clean, discreet installation standard follow karte hain taaki store ka premium look affect na ho.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact ROI aur quotation denge.",
          "Non-business hours mein visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Security system power cut mein band ho gaya to risk bahut bada hai.",
        response:
          "Hum security load ko specifically identify karke hybrid system mein priority battery backup design karte hain, taaki CCTV aur alarm kabhi band na hon.",
      },
      {
        objection: "Store market/complex mein hai, roof access milega kya?",
        response:
          "Hum market-association/landlord ke saath coordinate karke terrace access aur approval ke liye documentation provide kar sakte hain.",
      },
      {
        objection: "Installation ke time security compromise to nahi hogi?",
        response:
          "Installation ke dauran bhi hum aapke existing security setup ko fully functional rakhte hain, aur kaam roof/terrace pe hota hai, store floor affect nahi hota.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Display lighting aur security system combined load?",
      "Power cut se security system ka risk?",
      "Roof/terrace access available?",
      "Standalone store hai ya market/complex ka part?",
    ],
  },
  {
    industry: "commercial",
    sector: "retail-stores",
    label: "Retail Stores",
    subtitle: "General retail outlet — daytime load, straightforward on-grid fit",
    whoToTarget:
      "General retail store owner (apparel, electronics, general merchandise) jiska load daytime operating hours mein lighting, AC aur billing-counter equipment se hota hai.",
    keyIdea:
      "Retail store ka pitch 'simple, fast-payback on-grid solution jo daytime load directly match kare' pe centre karo — straightforward, low-complexity decision.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne retail store ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Store daytime hours mein hi chalta hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: store owned hai ya rented?",
          "Poochho: single-phase ya 3-phase connection hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Retail store ka daytime load solar se directly match hota hai, isliye savings maximum hoti hai.",
          "Chhote-medium system mein bhi bill 70-80% tak kam ho sakta hai, payback 3-4 saal mein.",
          "GST-registered business ho to accelerated depreciation ka benefit bhi milta hai.",
          "Financing/EMI options available hain upfront investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact size aur quotation denge.",
          "Kab convenient rahega site visit ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Store rented hai, investment karna sahi nahi lagta.",
        response:
          "Agar lease long-term hai to payback period ke andar hi recover ho jata hai. Hum aapke tenure ke hisaab se feasibility discuss kar sakte hain.",
      },
      {
        objection: "Itna process/paperwork karna padega kya?",
        response:
          "Nahi, hum net-metering aur subsidy/tax paperwork end-to-end handle karte hain — aapko sirf site visit aur decision ke liye time dena hai.",
      },
      {
        objection: "Roof chhota hai, kaam ka system lagega kya?",
        response:
          "Chhoti space mein bhi meaningful size ka system fit ho jata hai. Site visit mein exact area survey karke best possible size design karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Store daytime hours mein chalta hai kya?",
      "Roof/terrace access available?",
      "Store owned hai ya rented?",
      "Decision timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "schools-colleges-institutions",
    label: "Schools, Colleges & Institutions",
    subtitle: "Education institution — daytime-heavy load matching school hours, budget-conscious",
    whoToTarget:
      "School/college/institution ka management jiska load school hours (daytime) mein high hota hai — classrooms, labs, AC, lighting — aur jo often trust-run, budget-conscious decision-maker hota hai.",
    keyIdea:
      "School/college ka pitch 'school hours ka daytime load solar se perfect match + CSR/sustainability angle + subsidy/financing for budget-conscious trusts' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, institutional solar solutions ke liye.",
          "Aapke school/college ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "School/college hours daytime mein hi hote hain kya, aur labs/AC ka load significant hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/terrace area available hai kya campus mein?",
          "Poochho: institution trust-run hai ya private, aur budget decision kaise hota hai?",
          "Poochho: sustainability/CSR reporting ki koi requirement hai kya institution ke liye?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "School/college hours ka daytime load solar generation se perfectly match hota hai — classrooms, labs, lighting, AC sab daytime mein hi peak hota hai.",
          "Trust-run institutions ke liye financing/CSR-funded models discuss kar sakte hain, taaki budget constraint na ho.",
          "Solar adoption institution ki sustainability/environmental education mission ko bhi reinforce karta hai — students ke liye ek live example banta hai.",
          "Accelerated depreciation ka tax benefit applicable hota hai agar institution registered entity ke roop mein tax-paying hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility study aur budget-friendly proposal prepare karva sakta/sakti hoon.",
          "Site survey school/college ke non-working hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Trust ka budget limited hai, itna investment mushkil hai.",
        response:
          "Hum financing/EMI options aur CSR-funded models discuss kar sakte hain, aur chhote system se bhi start kar sakte hain jo phased expansion ki taraf le jaye.",
      },
      {
        objection: "Managing committee approval lena padega.",
        response:
          "Koi baat nahi, hum detailed cost-benefit aur sustainability-impact proposal dete hain jo committee ko present kiya ja sake.",
      },
      {
        objection: "Vacations mein institution band rehta hai, tab kya hoga generation ka?",
        response:
          "Grid-tied system hone ki wajah se vacation period mein bhi excess generation grid mein export hoke net-metering credit milta hai — koi wastage nahi hoti.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "School/college hours aur lab/AC load?",
      "Rooftop/terrace area available?",
      "Trust-run hai ya private, decision-maker kaun hai?",
      "Budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "ngos-trusts",
    label: "NGOs & Trusts",
    subtitle: "Non-profit organization — donation/budget-funded decisions, community impact framing",
    whoToTarget:
      "NGO/trust ka management jo apna operating cost minimize karna chahta hai taaki zyada funds mission/program activities mein lagein, decision often donation-funded ya grant-dependent hota hai.",
    keyIdea:
      "NGO/trust ka pitch 'operating cost savings jo direct mission impact mein convert ho + community/sustainability image' pe centre karo. Donor/grant-funding ka angle sensitively handle karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne NGO/trust ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Office/campus daytime hours mein hi operate hota hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/terrace area available hai kya?",
          "Poochho: budget decisions kaise hote hain — donor-funded, grant-based, ya self-funded?",
          "Poochho: sustainability/environmental impact koi existing program ka part hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Electricity cost savings directly aapke operating budget ko free karti hai, jo mission activities mein redirect ho sakta hai.",
          "Solar adoption donors/funders ko bhi positively impress karta hai — sustainability aur long-term thinking dikhata hai.",
          "Hum CSR-funded ya grant-aligned financing options discuss kar sakte hain jo trust ke funding model ke saath fit ho.",
          "Community impact ke liye yeh ek visible, tangible sustainability initiative banta hai jo stakeholders ko dikhaya ja sakta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed cost-benefit aur funding-aligned proposal prepare karva sakta/sakti hoon.",
          "Site visit kab convenient rahega — trust ke office hours ke hisaab se?",
        ],
      },
    ],
    objections: [
      {
        objection: "Humara funding operations ke liye hi tight hai, extra investment nahi ho sakta.",
        response:
          "Hum CSR-partnership ya grant-aligned financing models discuss kar sakte hain jo aapke existing funding structure ke saath fit ho, taaki core operations budget affect na ho.",
      },
      {
        objection: "Board/trustees ki approval lagegi.",
        response:
          "Hum detailed cost-savings aur impact-focused proposal dete hain jo board ko present kiya ja sake — long-term savings ka case clearly dikhate hain.",
      },
      {
        objection: "Humara koi fixed office nahi hai, rented space mein kaam karte hain.",
        response:
          "Agar lease long-term hai to investment payback period ke andar recover ho jata hai. Hum feasibility aapke lease tenure ke hisaab se discuss kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Office/campus daytime operate hota hai kya?",
      "Rooftop/terrace area available?",
      "Funding model — donor, grant ya self-funded?",
      "Decision-maker (board/trustees) aur timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "colleges-universities",
    label: "Colleges & Universities",
    subtitle: "Large campus institution — multi-building load, sustainability + budget priority",
    whoToTarget:
      "College/university management jiska campus multiple buildings mein spread hota hai — classrooms, labs, hostels, admin — aur jo sustainability ranking/accreditation ke liye bhi green initiatives chahta hai.",
    keyIdea:
      "College/university ka pitch 'large campus pe scale ka system + sustainability ranking/accreditation benefit + budget-friendly financing' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, institutional solar EPC ke liye.",
          "Aapke campus ke liye solar inquiry mili thi — total rooftop area aur monthly electricity bill kya hai?",
          "Campus mein kitne buildings hain — classrooms, labs, hostels, admin?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop aur ground-mount dono options available hain kya campus mein?",
          "Poochho: sanctioned load aur connection type (HT/LT) kya hai?",
          "Poochho: sustainability ranking/accreditation (NAAC, green campus) ke liye koi specific requirement hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large campus mein rooftop + ground-mount combination se scale ka system design kar sakte hain, significant bill savings ke saath.",
          "Solar adoption sustainability ranking/accreditation process mein positively contribute karta hai — green campus initiative ke liye concrete proof.",
          "Students/faculty ke liye bhi yeh ek live learning example banta hai renewable energy ka.",
          "Financing/RESCO options available hain budget constraint ko manage karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed campus-wide feasibility study prepare karva sakta/sakti hoon.",
          "Site survey academic calendar ke convenient time pe schedule kar sakte hain — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Multiple buildings hain, ek-saath implement karna complicated hoga.",
        response:
          "Hum phased rollout plan design kar sakte hain — pehle highest-consumption buildings se start karke baaki campus expand kar sakte hain.",
      },
      {
        objection: "University committee/board approval mein time lagega.",
        response:
          "Hum detailed ROI, sustainability-impact aur financing options ke saath complete board-ready proposal dete hain jo approval process fast kar deta hai.",
      },
      {
        objection: "Vacations/semester breaks mein campus activity kam hoti hai.",
        response:
          "Grid-tied system hone ki wajah se low-activity periods mein bhi excess generation net-metering se credit hoti hai — koi wastage nahi hoti.",
      },
    ],
    qualifyingQuestions: [
      "Total rooftop/campus area aur monthly electricity bill?",
      "Number of buildings aur their function?",
      "Connection type (HT/LT) aur sanctioned load?",
      "Sustainability ranking/accreditation requirement?",
      "Decision-maker aur budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "residential-schools-hostels",
    label: "Residential Schools & Hostels",
    subtitle: "24x7 occupancy institution — continuous load beyond school hours, backup relevant",
    whoToTarget:
      "Residential school/hostel management jiska load school hours ke saath-saath evening/night mein bhi continuous hota hai (dorms, mess, common areas), standard daytime-only institutions se alag.",
    keyIdea:
      "Residential school/hostel ka pitch 'extended-hours continuous load solar + battery se cover karo + student-safety backup framing (lighting, security raat mein)' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke residential school/hostel ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Load school hours ke bahar bhi continuous rehta hai kya — dorms, mess, night lighting?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe student safety/security affect hoti hai kya raat mein?",
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: mess/kitchen ka load kitna significant hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Residential institutions ka load school hours ke bahar bhi continuous hota hai — isliye hybrid system recommend karte hain jo daytime savings ke saath raat ka backup bhi de.",
          "Student safety ke liye night lighting aur security systems ko priority battery backup diya ja sakta hai power cut mein.",
          "Mess/kitchen ka heavy load bhi solar se significantly offset hota hai, operating cost kam hota hai.",
          "Financing/CSR-aligned options available hain trust-run institutions ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main 24-hour load profile ke basis pe detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site survey non-exam period mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Raat mein student safety ke liye power guarantee chahiye, risk nahi le sakte.",
        response:
          "Hum night-critical load (dorm lighting, security, corridors) ko specifically identify karke hybrid system mein priority battery backup design karte hain, taaki yeh kabhi disrupt na ho.",
      },
      {
        objection: "Mess/kitchen ka load bahut variable hai, system handle kar payega kya?",
        response:
          "Hum aapke actual mess/kitchen peak-load data collect karke uske hisaab se system aur battery sizing karte hain.",
      },
      {
        objection: "Budget trust/management se approval lena padega.",
        response:
          "Hum detailed ROI aur student-safety-focused proposal dete hain jo management/trust ko present kiya ja sake, financing options ke saath.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Load profile — school hours ke bahar continuous hai kya?",
      "Power cut se student safety/security ka risk raat mein?",
      "Rooftop/campus area available?",
      "Mess/kitchen load estimate?",
    ],
  },
  {
    industry: "commercial",
    sector: "coaching-training-institutes",
    label: "Coaching & Training Institutes",
    subtitle: "Private coaching centre — daytime-evening load, cost-conscious SME decision",
    whoToTarget:
      "Coaching/training institute owner jiska load classrooms, AC aur lighting se daytime-evening hours mein high hota hai, aur jo business ka operating cost efficiently manage karna chahta hai.",
    keyIdea:
      "Coaching institute ka pitch 'classroom hours ka daytime-evening load solar se match + fast payback small-business budget ke andar' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne coaching/training institute ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Classes daytime mein chalti hain ya evening batches zyada hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: roof/terrace access available hai kya building mein?",
          "Poochho: institute owned building mein hai ya rented space mein?",
          "Poochho: AC load kitna significant hai classrooms mein?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Daytime batches ka load solar generation se directly match hota hai, strong savings milti hai.",
          "Agar evening batches bhi zyada hain, hybrid system se din ka generation evening use ke liye store ho sakta hai.",
          "Chhote-medium system mein bhi bill 70-80% tak kam ho sakta hai, payback 3-4 saal mein.",
          "Financing/EMI options available hain SME budget ke hisaab se.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact size aur quotation denge.",
          "Non-class hours mein visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Institute rented building mein hai, investment karna sahi nahi lagta.",
        response:
          "Agar lease long-term hai to payback period ke andar hi recover ho jata hai. Hum aapke tenure ke hisaab se feasibility discuss kar sakte hain.",
      },
      {
        objection: "Evening batches zyada hain, din ka solar kitna useful hoga?",
        response:
          "Hybrid system mein din ka generation battery mein store hota hai aur evening batches ke time use hota hai — isse evening load bhi significantly cover hota hai.",
      },
      {
        objection: "Budget limited hai small coaching business ke liye.",
        response:
          "Hum EMI/financing options offer karte hain, aur chhote system se bhi start kar sakte hain jo budget ke andar fit ho.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Classes daytime zyada hain ya evening batches?",
      "Roof/terrace access available?",
      "Building owned hai ya rented?",
      "Decision timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "polytechnics-itis",
    label: "Polytechnics & ITIs",
    subtitle: "Technical training institution — workshop/lab equipment load, govt/trust funded",
    whoToTarget:
      "Polytechnic/ITI management jiska load workshops aur labs (machinery, equipment) se significant hota hai, aur jo often government ya trust-funded hota hai budget-conscious decision ke saath.",
    keyIdea:
      "Polytechnic/ITI ka pitch 'workshop/lab machinery ka heavy daytime load solar se match + government/trust-funding ke liye subsidy aur financing options' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, institutional solar solutions ke liye.",
          "Aapke polytechnic/ITI ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Workshops/labs mein machinery ka load kitna significant hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: institution government-funded hai ya trust/private?",
          "Poochho: sanctioned load aur connection type kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Workshop/lab machinery ka heavy daytime load solar generation se directly match hota hai, strong savings milti hai.",
          "Government/trust-funded institutions ke liye hum applicable subsidy aur financing options discuss kar sakte hain.",
          "Technical training institution ke liye solar system khud bhi ek practical learning module ban sakta hai students ke liye.",
          "Accelerated depreciation ka benefit bhi applicable hota hai agar institution tax-paying entity hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility aur budget-aligned proposal prepare karva sakta/sakti hoon.",
          "Site survey non-workshop hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Government funding process bahut lamba hai.",
        response:
          "Hum detailed proposal aur documentation prepare karte hain jo government approval process ke liye use ho sake, aur financing options bhi discuss kar sakte hain jab tak approval aaye.",
      },
      {
        objection: "Workshop machinery ka load bahut variable hai.",
        response:
          "Hum aapke actual machinery load data collect karke uske hisaab se system sizing karte hain, taaki variable load bhi efficiently cover ho.",
      },
      {
        objection: "Budget trust/committee se approval lena padega.",
        response:
          "Hum detailed ROI aur cost-benefit proposal dete hain jo committee ko present kiya ja sake, financing/subsidy options ke saath.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Workshop/lab machinery load estimate?",
      "Rooftop/campus area available?",
      "Government-funded hai ya trust/private?",
      "Decision-maker aur approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "research-institutes-labs",
    label: "Research Institutes & Labs",
    subtitle: "Lab-equipment-heavy facility — precision equipment needs stable, backup-critical power",
    whoToTarget:
      "Research institute/lab management jiska load precision equipment, cold storage (samples), HVAC se high hota hai, aur jiske liye power stability/continuity research-critical hoti hai.",
    keyIdea:
      "Research institute ka pitch 'stable, clean power for sensitive equipment + backup criticality for sample/data protection' pe centre karo — yeh healthcare-jaisa backup-critical framing hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke research institute/lab ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Lab mein precision equipment aur sample storage ka load kitna critical hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe samples/data/equipment ka loss hota hai kya?",
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: institution government/trust-funded hai ya private research entity?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Precision equipment aur sample storage ke liye hybrid system recommend karte hain — stable, clean power continuity ensure karta hai power cut mein bhi.",
          "Critical load (cold storage, sensitive instruments) ko priority battery backup diya ja sakta hai, taaki research data/samples kabhi compromise na hon.",
          "Daytime-heavy operations ke liye solar generation se significant bill savings bhi milti hai.",
          "Government/trust-funded institutions ke liye applicable subsidy aur financing options discuss kar sakte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main critical-load assessment ke saath detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site survey research activity disturb na kare, uske hisaab se schedule kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Samples/data loss afford nahi kar sakte power cut mein, guarantee chahiye.",
        response:
          "Hum critical lab equipment aur cold-storage load ko specifically identify karke hybrid system mein priority battery backup design karte hain, taaki yeh kabhi disrupt na ho.",
      },
      {
        objection: "Sensitive equipment ke liye power quality bhi important hai, solar affect to nahi karega?",
        response:
          "Hum clean, stable power output ke liye quality inverters aur proper design use karte hain jo sensitive lab equipment ke liye safe hota hai.",
      },
      {
        objection: "Government/trust funding process mein time lagta hai.",
        response:
          "Hum detailed technical aur financial documentation prepare karte hain jo approval process ke liye use ho sake, aur interim financing options bhi discuss kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Precision equipment/sample storage load aur criticality?",
      "Power cut se samples/data/equipment ka risk?",
      "Rooftop/campus area available?",
      "Government/trust-funded hai ya private?",
    ],
  },
  {
    industry: "commercial",
    sector: "clinics",
    label: "Clinics",
    subtitle: "Small healthcare facility — medical equipment backup criticality, patient-safety framing",
    whoToTarget:
      "Clinic owner (doctor-run, single ya multi-specialty) jiska load medical equipment, AC aur lighting se hota hai, aur jiske liye power continuity patient-safety ka matter hai, convenience nahi.",
    keyIdea:
      "Clinic ka pitch 'bill savings + medical equipment ke liye zero-disruption backup — yeh patient safety hai, convenience nahi' pe centre karo. Hybrid/backup criticality strongly emphasize karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapne clinic ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Clinic mein kaunse medical equipment hain jo continuous power pe depend karte hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe koi procedure/equipment affect hota hai kya abhi tak?",
          "Poochho: currently backup ke liye kya use hota hai — inverter, DG?",
          "Poochho: roof/terrace access available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Medical equipment ke liye power continuity patient-safety ka matter hai — hum hybrid system recommend karte hain jo power cut mein zero-disruption ensure kare.",
          "Critical equipment (monitors, diagnostic machines, lighting during procedures) ko priority battery backup diya jata hai.",
          "Daytime operating hours ka load solar se directly match hota hai, significant bill savings ke saath.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered clinic ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke critical-equipment list ke basis pe hybrid-system proposal aur quotation prepare karva sakta/sakti hoon.",
          "Site visit non-patient hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Power cut mein equipment band hua to patient ki jaan ka risk hai, guarantee chahiye.",
        response:
          "Hum aapke critical medical equipment ke exact load ke hisaab se hybrid system aur battery backup design karte hain, taaki power cut mein transition seamless rahe aur koi disruption na ho.",
      },
      {
        objection: "Clinic chhoti hai, itna investment zaroori hai kya?",
        response:
          "Chhoti clinic mein bhi medical equipment continuity equally critical hoti hai. Hum budget ke hisaab se right-sized hybrid system design karte hain, financing options ke saath.",
      },
      {
        objection: "Installation ke time patients ko dikkat hogi kya?",
        response:
          "Hum installation ko non-patient hours ya low-footfall time mein schedule karte hain, taaki clinic ka operation disrupt na ho.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Critical medical equipment list?",
      "Power cut se koi procedure/equipment affect hota hai abhi?",
      "Current backup arrangement (inverter/DG)?",
      "Roof/terrace access available?",
    ],
  },
  {
    industry: "commercial",
    sector: "hospitals",
    label: "Hospitals",
    subtitle: "Large healthcare facility — 24x7 critical load, backup is existential not optional",
    whoToTarget:
      "Hospital management jiska load 24x7 critical hota hai — ICU, OT, ventilators, cold storage — aur jiske liye power failure directly patient life-safety ka matter hai.",
    keyIdea:
      "Hospital ka pitch 'large-scale bill savings + 24x7 zero-compromise backup for critical care areas' pe centre karo. Yeh decision clinical-safety aur facility-management dono level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapke hospital ke liye solar inquiry mili thi — monthly electricity bill ka range kya hai?",
          "ICU, OT, ventilators jaisa critical load currently kaise backed-up hai — DG set?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current DG capacity aur fuel cost kitna hai?",
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: connection type (HT/LT) aur sanctioned load kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large-scale hospital mein solar se significant bill savings milti hai, especially daytime high-load departments mein.",
          "Hybrid system critical areas (ICU, OT, cold storage) ke liye zero-compromise backup deta hai — yahan reliability patient-safety ka matter hai, convenience nahi.",
          "Solar-DG-grid synchronization design karte hain taaki teeno sources safely coordinate karein.",
          "40% accelerated depreciation aur long-term O&M partnership ke saath system performance guaranteed rehti hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se critical-load assessment aur detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site survey hospital operations ke hisaab se minimal-disruption schedule mein karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "ICU/OT mein ek second ka bhi power gap afford nahi kar sakte.",
        response:
          "Hum critical-care areas ke liye zero-transition-gap battery backup design karte hain, aur existing DG ke saath synchronization karte hain taaki patient safety kabhi compromise na ho.",
      },
      {
        objection: "Hospital 24x7 chalta hai, installation kaise hoga bina disruption ke?",
        response:
          "Hum installation ko phased manner mein karte hain, non-critical areas se start karke, aur hamari EPC team healthcare sites pe experienced hai minimal-disruption installation ke liye.",
      },
      {
        objection: "Itna bada investment management/board approval mein time lega.",
        response:
          "Hum detailed ROI, patient-safety framing aur financing options ke saath complete board-ready proposal dete hain jo approval process fast kar deta hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Current DG capacity aur fuel cost?",
      "Rooftop/campus area available?",
      "Connection type (HT/LT) aur sanctioned load?",
      "Decision-maker (management/board) aur approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "nursing-homes",
    label: "Nursing Homes",
    subtitle: "Mid-size healthcare facility — patient-care continuity, moderate scale backup",
    whoToTarget:
      "Nursing home owner/management jiska load patient rooms, basic medical equipment aur AC se hota hai, scale hospital se chhota par backup criticality similar hoti hai.",
    keyIdea:
      "Nursing home ka pitch 'moderate-scale bill savings + patient-care continuity backup' pe centre karo — hospital jitna complex nahi par criticality same hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapke nursing home ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Kitne patient beds hain aur critical medical equipment kaunse hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe patient-care affect hota hai kya abhi?",
          "Poochho: currently backup arrangement kya hai?",
          "Poochho: roof/terrace access available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Nursing home ka daytime-heavy load solar se directly match hota hai, significant bill savings ke saath.",
          "Hybrid system se patient rooms, medical equipment aur lighting power cut mein bhi seamlessly chalte rehte hain — patient-care continuity ensure hoti hai.",
          "Scale ke hisaab se cost-optimized system design karte hain, hospital jitna complex infrastructure zaroori nahi.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered facility ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main critical-load assessment ke saath detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site visit non-peak patient hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Patient-care mein power gap afford nahi kar sakte.",
        response:
          "Hum critical load (patient rooms, medical equipment) ke hisaab se hybrid system aur battery sizing karte hain, taaki power cut mein transition seamless rahe.",
      },
      {
        objection: "Budget hospital jitna bada nahi hai, affordable solution milega kya?",
        response:
          "Haan, hum scale ke hisaab se cost-optimized system design karte hain — nursing home ki requirement ke liye right-sized solution, financing options ke saath.",
      },
      {
        objection: "Installation ke time patients disturb to nahi honge?",
        response:
          "Hum installation ko non-peak hours mein schedule karte hain aur patient-care areas ko priority dete hain minimal-disruption ke liye.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Number of beds aur critical equipment?",
      "Power cut se patient-care ka risk abhi?",
      "Current backup arrangement?",
      "Roof/terrace access available?",
    ],
  },
  {
    industry: "commercial",
    sector: "diagnostic-centres-pathology-labs",
    label: "Diagnostic Centres & Pathology Labs",
    subtitle: "Testing facility — sample integrity + equipment calibration needs stable power",
    whoToTarget:
      "Diagnostic centre/pathology lab owner jiska load testing equipment, refrigeration (samples/reagents) se hota hai, aur jiske liye power stability sample integrity aur equipment calibration ke liye critical hai.",
    keyIdea:
      "Diagnostic centre ka pitch 'bill savings + sample/reagent cold-storage protection + stable power for calibrated equipment' pe centre karo — patient-safety framing yahan bhi applicable hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke diagnostic centre/lab ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Testing equipment aur sample/reagent storage ka load kitna critical hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe samples/reagents ka loss hota hai kya?",
          "Poochho: equipment calibration pe power fluctuation ka koi impact hota hai kya?",
          "Poochho: roof/terrace access available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Daytime-heavy testing operations ka load solar se directly match hota hai, strong savings ke saath.",
          "Hybrid system se sample/reagent cold-storage aur testing equipment power cut mein bhi protected rehte hain — results ki accuracy compromise nahi hoti.",
          "Stable, clean power output sensitive calibrated equipment ke liye safe hota hai.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered facility ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main critical-equipment assessment ke saath detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site visit non-peak testing hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Samples/reagents ka loss afford nahi kar sakte power cut mein.",
        response:
          "Hum cold-storage aur critical testing-equipment load ko specifically identify karke hybrid system mein priority battery backup design karte hain.",
      },
      {
        objection: "Calibrated equipment sensitive hai, solar power quality theek rahegi kya?",
        response:
          "Hum clean, stable power output ke liye quality inverters use karte hain jo sensitive calibrated equipment ke liye safe hota hai.",
      },
      {
        objection: "Lab chhota hai, itna investment zaroori hai kya?",
        response:
          "Chhote labs mein bhi sample integrity equally critical hoti hai. Hum budget ke hisaab se right-sized hybrid system design karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Testing equipment aur sample storage load?",
      "Power cut se samples/reagents ka risk?",
      "Equipment calibration pe power-quality sensitivity?",
      "Roof/terrace access available?",
    ],
  },
  {
    industry: "commercial",
    sector: "specialty-clinics",
    label: "Specialty Clinics (Dental, Eye, IVF, Dialysis)",
    subtitle: "Procedure-heavy specialty care — equipment-critical, zero-tolerance for power gaps",
    whoToTarget:
      "Dental, eye, IVF ya dialysis clinic ka owner jiska load specialized procedure equipment se hota hai, aur jiske liye even momentary power loss ek procedure ko jeopardize kar sakta hai.",
    keyIdea:
      "Specialty clinic ka pitch 'bill savings + procedure-critical equipment ke liye zero-tolerance backup' pe centre karo — dialysis/IVF jaisi specialties mein backup absolutely non-negotiable hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapke specialty clinic ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Procedure equipment (dialysis machine, IVF lab equipment, laser, etc.) kitna power-critical hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut ke dauran kisi procedure ke beech mein issue hua hai kya pehle?",
          "Poochho: currently backup arrangement kya hai?",
          "Poochho: roof/terrace access available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Daytime procedure-heavy operations ka load solar se directly match hota hai, strong savings ke saath.",
          "Hybrid system procedure-critical equipment ke liye zero-tolerance backup deta hai — ek second ka bhi gap patient safety aur procedure outcome ko affect kar sakta hai.",
          "Dialysis/IVF jaisi specialties ke liye hum redundant battery backup specifically design karte hain.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered clinic ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main aapke procedure-equipment ki criticality assess karke detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site visit non-procedure hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Dialysis/IVF procedure ke beech power gap bilkul afford nahi kar sakte.",
        response:
          "Hum procedure-critical equipment ke liye zero-transition-gap battery backup design karte hain, specific redundancy ke saath, taaki koi procedure kabhi disrupt na ho.",
      },
      {
        objection: "Yeh specialty equipment bahut sensitive hai, solar power safe hai kya?",
        response:
          "Hum clean, stable power output ke liye quality inverters aur proper isolation design use karte hain jo sensitive medical equipment ke liye safe hota hai.",
      },
      {
        objection: "Itna critical setup hai, risk lena sahi nahi lagta.",
        response:
          "Samajh sakta/sakti hoon — isliye hum pehle detailed technical assessment karte hain aur redundant backup design karte hain jisse risk minimize ho, grid aur backup dono fail-safe rahe.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Procedure equipment aur power-criticality?",
      "Pehle kabhi power cut se procedure affected hui hai?",
      "Current backup arrangement?",
      "Roof/terrace access available?",
    ],
  },
  {
    industry: "commercial",
    sector: "blood-banks-vaccine-cold-rooms",
    label: "Blood Banks & Vaccine Cold Rooms",
    subtitle: "Cold-chain critical facility — absolute zero-tolerance for refrigeration failure",
    whoToTarget:
      "Blood bank/vaccine storage facility management jiska core operation hi cold-chain maintenance pe depend karta hai — ek bhi temperature excursion poora stock waste kar sakta hai.",
    keyIdea:
      "Blood bank/vaccine cold room ka pitch 'bill savings + absolute zero-tolerance backup for cold-chain — yeh patient-safety aur public-health ka matter hai' pe centre karo. Sabse strong backup-critical framing yahan applicable hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapke blood bank/vaccine storage facility ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Cold-chain/refrigeration units ka load kitna hai, aur yeh 24x7 critical hota hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: currently backup arrangement kya hai, aur koi past incident cold-chain failure ka hua hai kya?",
          "Poochho: roof/campus area available hai kya?",
          "Poochho: facility government-regulated hai kya — compliance requirements kya hain?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Cold-chain/refrigeration ka continuous load solar se significant bill savings generate karta hai 24x7 operation mein.",
          "Hybrid system cold-storage ke liye absolute zero-tolerance backup deta hai — ek second ka bhi temperature excursion stock ko compromise kar sakta hai, isliye redundant battery design karte hain.",
          "Solar-DG-grid synchronization ke saath hum multiple layers ka backup design karte hain, taaki fail-safe redundancy rahe.",
          "Compliance aur regulatory documentation ke liye bhi hum support provide karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main cold-chain criticality assessment ke saath detailed, redundant-backup proposal prepare karva sakta/sakti hoon.",
          "Site visit facility operations disturb na kare, uske hisaab se schedule karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Cold-chain failure ka ek second ka bhi risk afford nahi kar sakte — guarantee chahiye.",
        response:
          "Hum cold-storage load ke liye redundant battery backup aur multi-layer design (solar + battery + grid/DG sync) karte hain, taaki fail-safe redundancy ho aur koi temperature excursion na ho.",
      },
      {
        objection: "Regulatory compliance ke liye koi specific documentation chahiye hogi.",
        response:
          "Hum aapki regulatory requirements ke hisaab se technical documentation aur system design provide karte hain jo compliance audits ke liye use ho sake.",
      },
      {
        objection: "Itna critical setup hai, pilot/testing phase possible hai kya?",
        response:
          "Haan, hum phased implementation offer kar sakte hain — pehle thorough testing aur validation ke saath, phir full-scale rollout, taaki confidence build ho.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Cold-chain/refrigeration load aur criticality (24x7)?",
      "Current backup arrangement, past incidents?",
      "Roof/campus area available?",
      "Regulatory/compliance requirements?",
    ],
  },
  {
    industry: "commercial",
    sector: "medical-colleges-teaching-hospitals",
    label: "Medical Colleges & Teaching Hospitals",
    subtitle: "Large institutional healthcare + education — dual-mission scale, backup-critical",
    whoToTarget:
      "Medical college/teaching hospital management jiska load education (classrooms, labs) aur healthcare (wards, OT, ICU) dono se high hota hai, large campus scale pe.",
    keyIdea:
      "Medical college ka pitch 'dual-mission (education + healthcare) ke liye large-scale system + healthcare-side critical backup + education-side daytime savings' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, institutional solar EPC ke liye.",
          "Aapke medical college/teaching hospital ke liye solar inquiry mili thi — total campus area aur monthly electricity bill kya hai?",
          "Campus mein academic blocks aur hospital wards/OT/ICU dono hain kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: healthcare-side critical load (ICU, OT) ka current backup arrangement kya hai?",
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: connection type (HT/LT) aur sanctioned load kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large campus mein scale ka system design kar sakte hain jo academic-side daytime load aur healthcare-side critical load dono cover kare.",
          "Healthcare areas (ICU, OT) ke liye zero-compromise hybrid backup, academic areas ke liye straightforward on-grid savings.",
          "40% accelerated depreciation aur long-term O&M partnership ke saath system performance guaranteed rehti hai.",
          "Students ke liye bhi yeh ek live sustainability/renewable-energy learning example banta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed campus-wide feasibility aur dual-zone proposal prepare karva sakta/sakti hoon.",
          "Site survey operations disturb na kare, uske hisaab se schedule karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Healthcare aur academic dono zones ka load bahut different hai, ek system se manage hoga kya?",
        response:
          "Hum dual-zone design karte hain — academic blocks ke liye straightforward on-grid, aur hospital-side critical areas ke liye hybrid backup — dono ko separately optimize karte hain.",
      },
      {
        objection: "Itna bada project board/government approval mein time lega.",
        response:
          "Hum detailed ROI, patient-safety aur sustainability framing ke saath complete board-ready proposal dete hain jo approval process fast kar deta hai.",
      },
      {
        objection: "Campus itna bada hai, installation phases mein karna padega?",
        response:
          "Haan, hum phased rollout plan design kar sakte hain — pehle highest-impact zones se start karke baaki campus expand kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Total campus area aur monthly electricity bill?",
      "Academic aur healthcare zones ka load breakdown?",
      "Healthcare-side critical load backup arrangement?",
      "Connection type (HT/LT) aur sanctioned load?",
      "Decision-maker aur approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "pharmacies-medical-stores",
    label: "Pharmacies & Medical Stores",
    subtitle: "Retail medicine outlet — refrigeration for medicines, daytime-evening load",
    whoToTarget:
      "Pharmacy/medical store owner jiska load refrigeration (temperature-sensitive medicines/vaccines), lighting aur billing-counter se hota hai, daytime-evening long hours mein open rehta hai.",
    keyIdea:
      "Pharmacy ka pitch 'daytime-evening load savings + temperature-sensitive medicine refrigeration protection power cut mein' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne pharmacy/medical store ke liye solar inquiry ki thi — monthly electricity bill roughly kitna aata hai?",
          "Temperature-sensitive medicines/vaccines ke liye refrigeration rakha hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe medicine refrigeration ka koi risk hota hai kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: store owned hai ya rented?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Pharmacy ka long daytime-evening operating hours ka load solar se directly match hota hai, strong savings ke saath.",
          "Agar temperature-sensitive medicine refrigeration hai, hybrid system se power cut mein bhi yeh protected rehta hai.",
          "Chhote-medium system mein bhi bill significant kam ho sakta hai, payback 3-4 saal mein.",
          "Financing/EMI options available hain upfront investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact size aur quotation denge.",
          "Non-peak hours mein visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Medicine refrigeration ka risk power cut mein, protection milega kya?",
        response:
          "Agar yeh concern hai, hybrid system recommend karte hain jo refrigeration load ko specifically battery backup se protect karta hai power cut mein.",
      },
      {
        objection: "Store rented hai, investment karna sahi nahi lagta.",
        response:
          "Agar lease long-term hai to payback period ke andar hi recover ho jata hai. Hum aapke tenure ke hisaab se feasibility discuss kar sakte hain.",
      },
      {
        objection: "Roof chhota hai, kaam ka system lagega kya?",
        response:
          "Chhoti space mein bhi meaningful size ka system fit ho jata hai jo refrigeration aur lighting cover kare. Site visit mein exact size design karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Medicine/vaccine refrigeration hai kya?",
      "Power cut se medicine ka risk?",
      "Roof/terrace access available?",
      "Store owned hai ya rented?",
    ],
  },
  {
    industry: "commercial",
    sector: "primary-community-health-centres",
    label: "Primary & Community Health Centres",
    subtitle: "Government/public healthcare facility — budget-constrained, backup-critical for basic care",
    whoToTarget:
      "PHC/CHC management (usually government-run) jiska budget limited hota hai par basic medical equipment, vaccine storage aur lighting ke liye reliable power critical hoti hai.",
    keyIdea:
      "PHC/CHC ka pitch 'low-cost reliable power for basic healthcare delivery + vaccine cold-chain protection, government scheme/financing ke saath' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapke health centre ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Vaccine storage aur basic medical equipment ka load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cuts kitne frequent hain area mein, aur vaccine/medicine loss hua hai kya pehle?",
          "Poochho: rooftop area available hai kya?",
          "Poochho: facility government scheme ke under funded hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Rural/semi-urban areas mein power cuts frequent hote hain — hybrid system vaccine storage aur basic equipment ko protected rakhta hai.",
          "Low-cost, right-sized system design karte hain jo budget-constrained public healthcare setup ke liye affordable ho.",
          "Government solar schemes/subsidies ke liye hum documentation support bhi provide kar sakte hain.",
          "Community health delivery continuous rehti hai bina power-cut disruption ke, jo patient outcomes improve karta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main budget-friendly hybrid-system proposal aur applicable scheme details prepare karva sakta/sakti hoon.",
          "Site survey kab convenient rahega facility ke operations ke hisaab se?",
        ],
      },
    ],
    objections: [
      {
        objection: "Government budget limited hai, itna investment kaise hoga?",
        response:
          "Hum government solar schemes/subsidies ke liye documentation support dete hain, aur phased/low-cost implementation bhi offer kar sakte hain budget ke andar.",
      },
      {
        objection: "Vaccine cold-chain ka risk nahi le sakte power cut mein.",
        response:
          "Hum vaccine storage load ko specifically identify karke priority battery backup design karte hain, taaki cold-chain kabhi disrupt na ho.",
      },
      {
        objection: "Approval process government channels ke through lamba hoga.",
        response:
          "Hum detailed technical aur cost-benefit documentation prepare karte hain jo government approval process ke liye directly use ho sake.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Vaccine storage aur basic equipment load?",
      "Power cut frequency aur past vaccine/medicine loss?",
      "Rooftop area available?",
      "Government scheme-funded hai kya?",
    ],
  },
  {
    industry: "commercial",
    sector: "veterinary-hospitals-pet-clinics",
    label: "Veterinary Hospitals & Pet Clinics",
    subtitle: "Animal healthcare facility — similar backup-criticality to human clinics",
    whoToTarget:
      "Veterinary hospital/pet clinic owner jiska load diagnostic equipment, surgery lighting aur sometimes boarding/kennel facilities se hota hai, backup criticality human clinics jaisi hoti hai.",
    keyIdea:
      "Vet hospital ka pitch 'bill savings + surgical/diagnostic equipment ke liye reliable backup — animal patient safety bhi equally important hai' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke veterinary hospital/pet clinic ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Surgery/diagnostic equipment ka load kitna critical hai, aur boarding facility bhi hai kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe koi surgery/procedure affect hoti hai kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: boarding/kennel ke liye koi specific load (AC, ventilation) hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Daytime-heavy operations ka load solar se directly match hota hai, strong bill savings ke saath.",
          "Hybrid system surgery/diagnostic equipment aur boarding facility ke liye reliable backup deta hai power cut mein.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered facility ke liye.",
          "Financing/EMI options available hain budget ke hisaab se.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main critical-load assessment ke saath detailed proposal prepare karva sakta/sakti hoon.",
          "Site visit non-peak hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Surgery/procedure ke beech power gap afford nahi kar sakte.",
        response:
          "Hum surgical/diagnostic equipment ke hisaab se hybrid system aur battery backup design karte hain, taaki power cut mein transition seamless rahe.",
      },
      {
        objection: "Clinic chhota hai, itna investment zaroori hai kya?",
        response:
          "Chhoti facility mein bhi equipment continuity equally important hoti hai. Hum budget ke hisaab se right-sized system design karte hain.",
      },
      {
        objection: "Boarding facility ka load bhi significant hai, cover hoga kya?",
        response:
          "Haan, hum boarding/kennel ka AC/ventilation load bhi assessment mein include karke overall system sizing karte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Surgery/diagnostic equipment load aur criticality?",
      "Power cut se procedure ka risk?",
      "Roof/terrace access available?",
      "Boarding/kennel facility hai kya aur uska load?",
    ],
  },
  {
    industry: "commercial",
    sector: "elder-care-rehab-wellness-centres",
    label: "Elder Care, Rehab & Wellness Centres",
    subtitle: "Long-term care facility — 24x7 occupancy, patient-safety backup framing",
    whoToTarget:
      "Elder-care/rehab/wellness centre management jiska load 24x7 occupancy ki wajah se continuous hota hai — lighting, AC, medical monitoring equipment — aur jiske residents vulnerable population hote hain.",
    keyIdea:
      "Elder-care centre ka pitch 'bill savings + 24x7 continuous backup for vulnerable residents — safety-first framing' pe centre karo. Night-time power continuity especially critical hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, healthcare solar solutions ke liye.",
          "Aapke elder-care/rehab centre ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Residents 24x7 facility mein rehte hain kya, aur monitoring equipment kaunse hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe residents ki safety/comfort affect hoti hai kya — AC, lighting, monitoring?",
          "Poochho: currently backup arrangement kya hai?",
          "Poochho: roof/terrace access available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "24x7 continuous load solar-hybrid system se significantly offset ho sakta hai, din aur raat dono mein savings.",
          "Vulnerable residents ke liye hybrid system AC, lighting aur monitoring equipment ka zero-disruption backup deta hai — safety-first approach.",
          "Night-time power continuity especially critical hai elderly residents ke comfort aur safety ke liye.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered facility ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main 24-hour load profile ke basis pe detailed hybrid-system proposal prepare karva sakta/sakti hoon.",
          "Site visit residents ke routine disturb na kare, uske hisaab se schedule karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Residents vulnerable hain, power cut mein risk afford nahi kar sakte.",
        response:
          "Hum residents ke critical load (AC, lighting, monitoring equipment) ke hisaab se hybrid system aur battery backup specifically design karte hain, taaki safety kabhi compromise na ho.",
      },
      {
        objection: "24x7 facility hai, installation kaise hogi bina disturb kiye?",
        response:
          "Hum installation ko phased manner mein karte hain, aur residents ke daily routine ko disturb na karne ke hisaab se schedule karte hain.",
      },
      {
        objection: "Itna investment facility ke budget ke hisaab se zyada hai.",
        response:
          "Hum financing/EMI options offer karte hain, aur 24x7 high-consumption facility mein payback typically fast hota hai — hum exact numbers dikha dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "24x7 occupancy aur monitoring equipment load?",
      "Power cut se residents ki safety ka risk?",
      "Current backup arrangement?",
      "Roof/terrace access available?",
    ],
  },
  {
    industry: "commercial",
    sector: "it-parks-coworking-spaces",
    label: "IT Parks & Co-working Spaces",
    subtitle: "Tech-tenant office campus — high AC/server load, multi-tenant common-area savings",
    whoToTarget:
      "IT park/co-working space ka developer ya facility-management jiska load AC, servers/networking equipment aur lighting se high hota hai, aur tenants ke liye uptime bhi important hota hai.",
    keyIdea:
      "IT park ka pitch 'high AC/server daytime load pe strong savings + common-area cost reduction + tenant uptime reliability' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar EPC ke liye.",
          "Aapke IT park/co-working space ke liye solar inquiry mili thi — monthly electricity bill ka range kya hai?",
          "AC aur server/networking load ka combined estimate kya hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop area available hai kya, aur HVAC/chillers ka space kitna use ho raha hai?",
          "Poochho: tenants ke liye uptime guarantee ki koi requirement hai kya?",
          "Poochho: connection type (HT/LT) aur sanctioned load kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High AC/server daytime load solar generation se directly match hota hai, strong savings ke saath.",
          "Common-area cost reduction directly tenant charges improve karta hai, property ko zyada attractive banata hai.",
          "Agar tenant uptime guarantee critical hai, hybrid system se server rooms aur critical infrastructure ko backup bhi mil sakta hai.",
          "40% accelerated depreciation aur RESCO/zero-capex model dono options available hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site survey facility-management ke convenient time pe schedule kar sakte hain — kab theek rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Rooftop pe HVAC/chillers hain, space kam milega.",
        response:
          "Site survey ke time available shadow-free area ka exact assessment karte hain aur jo bhi space hai usi mein optimum size design kar dete hain.",
      },
      {
        objection: "Tenants ke uptime requirements strict hain, risk nahi le sakte.",
        response:
          "Hum critical infrastructure (server rooms, networking) ke liye separately hybrid backup design kar sakte hain, taaki uptime guarantee compromise na ho.",
      },
      {
        objection: "Itna bada project approval/budget mein time lega.",
        response:
          "Hum RESCO/zero-capex model bhi offer karte hain jisme upfront investment nahi karna padta, approval process bhi fast ho jata hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "AC/server combined load estimate?",
      "Rooftop area available?",
      "Tenant uptime requirements?",
      "Connection type (HT/LT) aur decision-maker?",
    ],
  },
  {
    industry: "commercial",
    sector: "commercial-complexes",
    label: "Commercial Complexes",
    subtitle: "Mixed-use commercial building — multi-tenant common-area load",
    whoToTarget:
      "Commercial complex ka owner/developer jiska common-area electricity cost (lighting, lifts, parking, security) significant hota hai, multiple tenants/shops ke beech shared.",
    keyIdea:
      "Commercial complex ka pitch 'common-area cost reduction jo sab tenants ke liye better value create kare' pe centre karo. Decision owner/developer level pe hota hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke commercial complex ke liye solar inquiry mili thi — total rooftop area aur common-area monthly bill kya hai?",
          "Lifts, lighting, security ka combined common-area load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop poora available hai kya ya kuch area already utilize ho raha hai?",
          "Poochho: connection type aur sanctioned load kya hai?",
          "Poochho: decision owner/developer level pe hota hai ya tenant-association involvement bhi hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Common-area solar system complex ka operating cost kam karta hai, jo tenant charges mein directly reflect hota hai.",
          "Lower common-area cost property ki attractiveness aur occupancy rate bhi improve karta hai.",
          "40% accelerated depreciation ka tax benefit applicable hota hai owner/developer ke liye.",
          "RESCO/zero-capex model bhi feasible hai upfront investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed feasibility study aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site visit kab convenient rahega complex management ke hisaab se?",
        ],
      },
    ],
    objections: [
      {
        objection: "Multiple tenants hain, decision complicated hoga.",
        response:
          "Common-area solar ka decision usually owner/developer level pe liya ja sakta hai bina individual tenant approval ke, kyunki yeh common-area cost ko directly benefit karta hai.",
      },
      {
        objection: "Rooftop pe space limited hai, kaam ka system lagega kya?",
        response:
          "Site survey ke time available shadow-free area ka exact survey karte hain aur jo space hai usi mein optimum size design kar dete hain.",
      },
      {
        objection: "Itna investment approval mein time lega.",
        response:
          "Hum detailed ROI aur financing/RESCO options ke saath complete proposal dete hain jo approval process fast kar deta hai.",
      },
    ],
    qualifyingQuestions: [
      "Total rooftop area aur common-area monthly bill?",
      "Common-area load (lifts, lighting, security)?",
      "Connection type aur sanctioned load?",
      "Decision-maker — owner/developer ya tenant-association?",
      "Budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "bank-branches",
    label: "Bank Branches",
    subtitle: "Financial services outlet — reliability-critical, security + server load",
    whoToTarget:
      "Bank branch management jiska load servers, security systems, AC aur lighting se hota hai, aur jiske liye uptime (transaction systems, security) critical hota hai.",
    keyIdea:
      "Bank branch ka pitch 'bill savings + transaction-system/security uptime reliability' pe centre karo. Decision usually corporate/regional-office level pe hota hai, multi-branch rollout potential hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar solutions ke liye.",
          "Aapki branch ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Servers aur security systems ka load kitna critical hai branch mein?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe transaction systems/security affect hote hain kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: yeh single branch hai ya multi-branch rollout ka decision hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Daytime operating hours ka load solar se directly match hota hai, strong savings ke saath.",
          "Hybrid system se transaction systems aur security (CCTV, alarms) power cut mein bhi seamlessly chalte rehte hain.",
          "Multi-branch rollout ke liye hum standardized design aur phased implementation plan bhi provide kar sakte hain.",
          "Accelerated depreciation ka tax benefit applicable hota hai registered entity ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed proposal aur multi-branch rollout plan prepare karva sakta/sakti hoon.",
          "Site visit non-banking hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Security/transaction systems mein power gap afford nahi kar sakte.",
        response:
          "Hum critical load (servers, security, transaction systems) ke hisaab se hybrid system aur battery backup specifically design karte hain, taaki uptime kabhi compromise na ho.",
      },
      {
        objection: "Decision regional/corporate office se approve hona padega.",
        response:
          "Hum detailed technical aur ROI documentation prepare karte hain jo corporate approval process ke liye seedha use ho sake.",
      },
      {
        objection: "Multi-branch rollout complicated hoga kya?",
        response:
          "Hum standardized design template banate hain jo har branch pe consistently apply ho sake, phased rollout ke saath implementation manageable ho jata hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Server/security system load aur criticality?",
      "Roof/terrace access available?",
      "Single branch hai ya multi-branch decision?",
      "Decision-maker aur approval process?",
    ],
  },
  {
    industry: "commercial",
    sector: "atms",
    label: "ATMs",
    subtitle: "Unmanned financial kiosk — tiny footprint, reliability-critical, remote-site relevant",
    whoToTarget:
      "ATM network operator ya bank jiska concern hota hai unmanned/remote ATM sites ko reliable, uninterrupted power dena — ATM downtime directly customer trust aur revenue affect karta hai.",
    keyIdea:
      "ATM ka pitch 'chhoti-footprint solution jo unmanned site ko 24x7 reliable power de, especially remote locations mein off-grid/hybrid relevant hai' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke ATM network ke liye solar inquiry mili thi — kitne ATM locations cover karne hain?",
          "Yeh sites grid-connected hain ya kuch remote/unreliable-grid locations bhi hain?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: current ATM downtime ka koi issue hota hai power-related?",
          "Poochho: ATM kiosk ka footprint aur roof/canopy space kitna hai?",
          "Poochho: decision regional/corporate level pe hota hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Chhoti footprint mein bhi compact solar system ATM ki power reliability significantly improve kar sakta hai.",
          "Remote/unreliable-grid locations ke liye hybrid ya off-grid system complete independence deta hai — ATM downtime eliminate hota hai.",
          "ATM downtime directly customer trust aur transaction revenue se juda hota hai, isliye uptime investment ka strong ROI hota hai.",
          "Multi-site rollout ke liye hum standardized, scalable design provide karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main ATM-site-wise assessment ke saath pilot proposal prepare karva sakta/sakti hoon.",
          "Pilot sites select karke start kar sakte hain — kaunse locations priority hain?",
        ],
      },
    ],
    objections: [
      {
        objection: "ATM ka footprint chhota hai, system fit hoga kya?",
        response:
          "Compact solar systems specifically chhote footprint/canopy ke liye design kiye ja sakte hain — ATM ki power requirement itni high nahi hoti, chhota system kaafi hota hai.",
      },
      {
        objection: "Remote locations mein maintenance mushkil hoga.",
        response:
          "Hum RMS (remote monitoring) provide karte hain jisse system health remotely track hoti hai, aur minimal-maintenance design use karte hain remote sites ke liye.",
      },
      {
        objection: "Multi-site rollout budget approval mein time lega.",
        response:
          "Hum pilot-based approach suggest karte hain — kuch sites pe start karke results dekhne ke baad full rollout decide kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Kitne ATM locations cover karne hain?",
      "Grid-connected hain ya remote/unreliable-grid sites bhi?",
      "Current downtime issue power-related?",
      "ATM footprint aur roof/canopy space?",
      "Decision-maker aur rollout timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "nbfc-microfinance-branches",
    label: "NBFC & Microfinance Branches",
    subtitle: "Financial branch — reliability-critical, often remote/semi-urban locations",
    whoToTarget:
      "NBFC/microfinance branch management jiska operation often semi-urban/rural areas mein hota hai, grid reliability inconsistent ho sakti hai, aur uptime customer service ke liye important hai.",
    keyIdea:
      "NBFC branch ka pitch 'bill savings + semi-urban/rural grid-instability ke against reliable backup' pe centre karo — multi-branch rollout potential bhi highlight karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapki branch ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Area mein grid reliability kaisi hai — frequent power cuts hote hain kya?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: power cut hone pe branch operations/customer service affect hoti hai kya?",
          "Poochho: roof/terrace access available hai kya?",
          "Poochho: yeh single branch hai ya multi-branch rollout ka decision hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Daytime operating hours ka load solar se directly match hota hai, strong savings ke saath.",
          "Semi-urban/rural areas mein grid instability common hoti hai — hybrid system se branch operations uninterrupted rehte hain.",
          "Customer service continuity directly branch ki reputation aur business growth se judi hoti hai.",
          "Multi-branch rollout ke liye standardized, cost-effective design provide karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed proposal aur rollout plan prepare karva sakta/sakti hoon.",
          "Site visit non-operating hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Grid instability area mein hai, system reliable rahega kya?",
        response:
          "Hum hybrid system design karte hain jo grid-instability wale areas mein bhi reliable backup deta hai — battery sizing area ke actual power-cut pattern ke hisaab se karte hain.",
      },
      {
        objection: "Multi-branch rollout budget approval mein time lega.",
        response:
          "Hum pilot-based approach suggest karte hain — kuch branches pe start karke results dekhne ke baad full rollout decide kar sakte hain.",
      },
      {
        objection: "Remote branches mein maintenance mushkil hoga.",
        response:
          "Hum RMS (remote monitoring) provide karte hain jisse system health remotely track hoti hai bina frequent visits ke.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Area mein grid reliability kaisi hai?",
      "Power cut se operations ka impact?",
      "Roof/terrace access available?",
      "Single branch hai ya multi-branch decision?",
    ],
  },
  {
    industry: "commercial",
    sector: "government-offices-buildings",
    label: "Government Offices & Buildings",
    subtitle: "Public-sector facility — tender/approval process, civic-good framing",
    whoToTarget:
      "Government office/building ka administration jiska decision tender/approval process ke through hota hai, aur jo public funds ke efficient use aur sustainability goals ke liye solar consider karta hai.",
    keyIdea:
      "Government office ka pitch 'public-fund savings + sustainability/civic-good framing, tender process ke through structured proposal' pe centre karo. Decision timeline typically lamba hota hai, patience aur documentation zaroori hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, government/institutional solar solutions ke liye.",
          "Aapke office/building ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Decision tender process ke through hota hai ya direct administrative approval?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: existing koi government solar scheme/subsidy applicable hai kya?",
          "Poochho: approval timeline aur relevant department kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Solar system public-fund electricity cost significantly kam karta hai, jo baaki civic services mein redirect ho sakta hai.",
          "Government sustainability/green-building goals ke liye yeh ek concrete, visible initiative banta hai.",
          "Hum tender documentation aur technical specifications ke saath complete proposal provide karte hain jo approval process ke liye use ho sake.",
          "Applicable government schemes/subsidies ke liye bhi hum guidance provide karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main tender-ready technical aur financial documentation prepare karva sakta/sakti hoon.",
          "Concerned department se meeting kab arrange ki ja sakti hai detailed discussion ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Tender process bahut lamba aur complicated hota hai.",
        response:
          "Hum tender-compliant technical documentation pehle se tayyar karke dete hain, jisse process relatively smooth ho jata hai.",
      },
      {
        objection: "Budget allocation ke liye approval multiple levels se guzarna padega.",
        response:
          "Samajh sakta/sakti hoon — hum detailed cost-benefit aur civic-impact proposal dete hain jo har level pe present kiya ja sake.",
      },
      {
        objection: "Government buildings mein installation ke liye security clearance chahiye hoga.",
        response:
          "Hum government facilities mein installation ka experience rakhte hain aur zaroori security/compliance documentation provide kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Decision process — tender ya direct approval?",
      "Rooftop/campus area available?",
      "Existing government scheme/subsidy applicable?",
      "Approval timeline aur concerned department?",
    ],
  },
  {
    industry: "commercial",
    sector: "railway-bus-station-facilities",
    label: "Railway & Bus Station Facilities",
    subtitle: "Public transport infrastructure — high-footfall, civic/public-good framing",
    whoToTarget:
      "Railway/bus station facility management jiska load lighting, announcement systems aur waiting-area amenities se hota hai, high public footfall ke saath, decision often government/authority level pe hota hai.",
    keyIdea:
      "Station facility ka pitch 'public-fund savings + high-footfall public space ke liye reliable, sustainable power' pe centre karo. Tender/authority approval process ka patience zaroori hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke station facility ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Lighting aur announcement systems ka load kitna significant hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/canopy area available hai kya station pe?",
          "Poochho: decision authority/tender process ke through hota hai kya?",
          "Poochho: power cut se announcement/lighting systems affect hote hain kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High-footfall public facilities mein solar se significant operating cost savings milti hai.",
          "Canopy/rooftop area ka efficient use karke scale ka system design kar sakte hain.",
          "Reliable backup se announcement aur safety-lighting systems power cut mein bhi disrupt nahi hote — passenger safety ke liye important hai.",
          "Hum authority/tender-compliant technical documentation provide karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main tender-ready proposal aur technical documentation prepare karva sakta/sakti hoon.",
          "Concerned authority se meeting kab arrange ki ja sakti hai?",
        ],
      },
    ],
    objections: [
      {
        objection: "Authority approval process lamba hota hai.",
        response:
          "Hum tender-compliant documentation pehle se tayyar karke dete hain, jisse approval process relatively smooth ho jata hai.",
      },
      {
        objection: "High-footfall area mein installation safety concern hai kya?",
        response:
          "Hum public-safety standards follow karte hain installation ke time, aur operations ko minimal-disruption ke saath schedule karte hain.",
      },
      {
        objection: "Passenger safety-lighting mein koi risk nahi aana chahiye.",
        response:
          "Hum safety-critical lighting aur announcement systems ke liye hybrid backup design kar sakte hain, taaki power cut mein bhi passenger safety compromise na ho.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Lighting/announcement system load?",
      "Rooftop/canopy area available?",
      "Decision process — authority/tender?",
      "Power cut se safety-systems ka risk?",
    ],
  },
  {
    industry: "commercial",
    sector: "temples-religious-trusts",
    label: "Temples & Religious Trusts",
    subtitle: "Religious institution — donation-funded, community/public-good framing",
    whoToTarget:
      "Temple/religious trust management jiska operating cost donations se funded hota hai, aur jo community service ke liye funds maximize karna chahta hai bina unnecessary electricity cost ke.",
    keyIdea:
      "Temple/trust ka pitch 'electricity cost savings jo community seva mein redirect ho + sustainability jo bhakto ko bhi acha lagta hai' pe centre karo. Trust/committee approval process sensitively handle karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke temple/trust ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Lighting, AC aur other facilities ka load kitna significant hai especially festival/peak days mein?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: operating cost kaise funded hota hai — donations, trust funds?",
          "Poochho: decision trust committee/trustees ke through hota hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Temple/trust ka electricity cost solar se significantly kam hota hai, jo community seva aur other activities mein redirect ho sakta hai.",
          "Festival/peak-season high load ke time bhi solar generation se savings milti hai.",
          "Sustainability initiative bhakto/community ko bhi positively impress karta hai.",
          "Donation-funded ya CSR-aligned financing options discuss kar sakte hain budget ke hisaab se.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed cost-benefit aur donation-aligned proposal prepare karva sakta/sakti hoon.",
          "Trust committee se discussion kab arrange ki ja sakti hai?",
        ],
      },
    ],
    objections: [
      {
        objection: "Trust funds limited hain, itna investment mushkil hai.",
        response:
          "Hum financing options aur phased implementation discuss kar sakte hain, jisse budget constraint na ho aur system gradually expand ho sake.",
      },
      {
        objection: "Trustee committee ki approval lagegi.",
        response:
          "Koi baat nahi, hum detailed cost-savings aur community-impact proposal dete hain jo trustees ko present kiya ja sake.",
      },
      {
        objection: "Temple ka architecture/heritage look preserve karna zaroori hai.",
        response:
          "Hum installation ko discreet locations (back-roof, less-visible areas) pe design kar sakte hain, taaki temple ka heritage look preserve rahe.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Festival/peak-season load estimate?",
      "Rooftop/campus area available?",
      "Funding model — donations/trust funds?",
      "Decision-maker (trustees) aur timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "ashrams-religious-campuses",
    label: "Ashrams & Religious Campuses",
    subtitle: "Large religious/spiritual campus — residential + community facilities, mixed load",
    whoToTarget:
      "Ashram/religious campus management jiska load residential quarters, community kitchen (langar), lighting aur AC se hota hai, often large campus scale pe.",
    keyIdea:
      "Ashram ka pitch 'large campus savings + community kitchen/residential load cover karna + sustainability jo spiritual values ke saath align kare' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke ashram/campus ke liye solar inquiry mili thi — total campus area aur monthly electricity bill kya hai?",
          "Community kitchen/langar ka load kitna significant hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/open-land area available hai kya campus mein?",
          "Poochho: residential quarters ka load bhi significant hai kya?",
          "Poochho: decision trust/management committee ke through hota hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large campus mein rooftop + ground-mount combination se scale ka system design kar sakte hain, significant savings ke saath.",
          "Community kitchen/langar ka heavy load solar se significantly offset hota hai.",
          "Sustainability/self-sufficiency values spiritual philosophy ke saath bhi naturally align hoti hain.",
          "Donation/trust-funded financing options discuss kar sakte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed campus survey aur budget-aligned proposal prepare karva sakta/sakti hoon.",
          "Site visit campus activities disturb na kare, uske hisaab se schedule karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Campus bahut bada hai, ek-saath implement karna mushkil hoga.",
        response:
          "Hum phased rollout plan design kar sakte hain — pehle highest-consumption areas (kitchen, residential) se start karke baaki campus expand kar sakte hain.",
      },
      {
        objection: "Trust management se approval lena padega.",
        response:
          "Hum detailed cost-benefit aur sustainability-impact proposal dete hain jo trust management ko present kiya ja sake.",
      },
      {
        objection: "Budget donation-funded hai, timeline predictable nahi hai.",
        response:
          "Hum flexible, phased implementation offer kar sakte hain jo funding availability ke hisaab se adjust ho sake.",
      },
    ],
    qualifyingQuestions: [
      "Total campus area aur monthly electricity bill?",
      "Community kitchen/langar load estimate?",
      "Residential quarters load?",
      "Rooftop/open-land area available?",
      "Decision-maker aur funding model?",
    ],
  },
  {
    industry: "commercial",
    sector: "community-halls",
    label: "Community Halls",
    subtitle: "Shared civic venue — occasional high-load events, local-body/committee decision",
    whoToTarget:
      "Community hall management (local body/RWA/committee) jiska load mostly event-days pe spike karta hai, aur jo operating cost community budget ke andar manage karna chahta hai.",
    keyIdea:
      "Community hall ka pitch 'event-day savings jo community budget ke andar fit ho + civic/public-good framing' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke community hall ke liye solar inquiry mili thi — monthly aur event-day electricity bill kya hota hai?",
          "Hall kitni baar use hota hai mahine mein, aur load (AC, lighting, sound) kitna hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/terrace area available hai kya?",
          "Poochho: decision local body/RWA/committee ke through hota hai kya?",
          "Poochho: budget community funds se aata hai ya government grant se?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Event-day high load mein solar se significant savings milti hai, especially daytime functions mein.",
          "Lower operating cost community budget ko free karta hai jo other civic activities mein use ho sakta hai.",
          "Chhote-medium system mein bhi meaningful savings hoti hain, community budget ke andar fit.",
          "Financing/grant-aligned options discuss kar sakte hain budget ke hisaab se.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed cost-benefit proposal prepare karva sakta/sakti hoon committee presentation ke liye.",
          "Committee meeting kab hoti hai discussion ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Community budget limited hai, itna investment mushkil hai.",
        response:
          "Hum financing options aur chhote system se start karne ka plan discuss kar sakte hain, jo community budget ke andar fit ho.",
      },
      {
        objection: "Committee approval process lamba hoga.",
        response:
          "Hum detailed cost-savings proposal dete hain jo committee meeting mein directly present kiya ja sake.",
      },
      {
        objection: "Hall kam use hota hai, investment justify hoga kya?",
        response:
          "Grid-tied system hone ki wajah se low-usage periods mein bhi excess generation net-metering se credit hoti hai — koi wastage nahi hoti.",
      },
    ],
    qualifyingQuestions: [
      "Monthly aur event-day electricity bill?",
      "Hall usage frequency aur load?",
      "Rooftop/terrace area available?",
      "Decision process — local body/RWA/committee?",
      "Budget source — community funds ya grant?",
    ],
  },
  {
    industry: "commercial",
    sector: "sports-complexes-clubs",
    label: "Sports Complexes & Clubs",
    subtitle: "Recreational facility — floodlighting + pump/pool load, membership-funded",
    whoToTarget:
      "Sports complex/club management jiska load floodlighting, pool pumps, gym AC se hota hai, aur jo membership fees se operating cost cover karta hai.",
    keyIdea:
      "Sports complex ka pitch 'floodlighting/pool pump ka heavy load pe strong savings + club budget ke andar fit karna' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke sports complex/club ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Floodlighting, pool pump aur gym AC ka combined load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: evening floodlighting ka load kitna significant hai?",
          "Poochho: rooftop/open area available hai kya?",
          "Poochho: decision club management committee ke through hota hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Pool pump aur gym AC ka daytime load solar se directly match hota hai, strong savings ke saath.",
          "Evening floodlighting ke liye hybrid system design kar sakte hain jo din ka generation evening use ke liye store kare.",
          "Lower operating cost membership fees ko stable rakhne mein help karta hai.",
          "Financing/EMI options available hain club budget ke hisaab se.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main detailed load assessment aur proposal prepare karva sakta/sakti hoon.",
          "Site visit non-peak hours mein arrange kar denge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Evening floodlighting zyada load hai, din ka solar kaam ka hai kya?",
        response:
          "Hybrid system mein din ka generation battery mein store hota hai aur evening floodlighting ke time use hota hai.",
      },
      {
        objection: "Club committee approval mein time lagega.",
        response:
          "Hum detailed cost-benefit proposal dete hain jo committee ko present kiya ja sake, financing options ke saath.",
      },
      {
        objection: "Budget membership fees pe depend karta hai, predictable nahi hai.",
        response:
          "Hum flexible financing/phased implementation discuss kar sakte hain jo budget availability ke hisaab se adjust ho sake.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Floodlighting/pool pump/gym AC combined load?",
      "Rooftop/open area available?",
      "Decision-maker — club committee?",
      "Budget approval timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "amusement-water-parks",
    label: "Amusement & Water Parks",
    subtitle: "Large recreational venue — pump/ride/lighting load, seasonal high-footfall",
    whoToTarget:
      "Amusement/water park management jiska load water pumps, rides, lighting se bahut high hota hai peak season mein, large open-land/rooftop area available hota hai.",
    keyIdea:
      "Amusement park ka pitch 'large-scale system jo seasonal peak-load handle kare + significant operating cost savings' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar EPC ke liye.",
          "Aapke amusement/water park ke liye solar inquiry mili thi — monthly aur peak-season electricity bill kya hota hai?",
          "Water pumps, rides aur lighting ka combined load kitna high hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: rooftop/open-land area kitna available hai?",
          "Poochho: operation seasonal hai ya round-the-year?",
          "Poochho: connection type aur sanctioned load kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large open-land area ka use ground-mount solar ke liye kar sakte hain, significant scale ka system.",
          "Peak-season high load (pumps, rides, lighting) mein solar se substantial bill savings milti hai.",
          "40% accelerated depreciation ka tax benefit significant hota hai large-scale operation ke liye.",
          "Off-season mein bhi excess generation net-metering se credit hoti hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility aur ROI proposal prepare karva sakta/sakti hoon.",
          "Off-season mein site visit arrange kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Operation seasonal hai, investment justify hoga kya?",
        response:
          "Peak-season high load mein solar ROI strong hota hai, aur off-season mein excess generation net-metering se credit hoti rehti hai — koi wastage nahi hoti.",
      },
      {
        objection: "Itna bada project budget approval mein time lega.",
        response:
          "Hum phased implementation bhi offer kar sakte hain aur RESCO/financing options ke saath approval process aasan kar dete hain.",
      },
      {
        objection: "Water pumps ka load variable hai, system handle kar payega kya?",
        response:
          "Hum aapke actual peak-season pump-load data collect karke uske hisaab se system sizing karte hain, variable load efficiently cover hota hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly aur peak-season electricity bill?",
      "Water pumps/rides/lighting combined load?",
      "Rooftop/open-land area available?",
      "Operation seasonal hai ya round-the-year?",
      "Decision-maker aur budget timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "telecom-towers",
    label: "Telecom Towers",
    subtitle: "24x7 critical infrastructure — remote sites, off-grid/hybrid existential not optional",
    whoToTarget:
      "Telecom tower operator ya tower-company jiska tower often remote/unreliable-grid location mein hota hai, aur jiske liye 24x7 uptime network connectivity ke liye existential hai.",
    keyIdea:
      "Telecom tower ka pitch 'off-grid/hybrid system jo remote-site ko 24x7 reliable power de, DG fuel cost se bhi significant saving' pe centre karo — backup yahan existential hai, optional nahi.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, telecom infrastructure solar solutions ke liye.",
          "Aapke tower sites ke liye solar inquiry mili thi — kitne towers cover karne hain aur kitne remote/off-grid locations mein hain?",
          "Currently DG set se backup chal raha hai kya, monthly fuel cost kitna hota hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: tower ka load profile kya hai — kitna continuous power chahiye 24x7?",
          "Poochho: tower site pe space kitna available hai panels ke liye?",
          "Poochho: decision regional/corporate network-operations level pe hota hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Telecom tower ke liye hybrid ya off-grid system 24x7 uptime guarantee karta hai — network connectivity kabhi compromise nahi hoti.",
          "DG set ke comparison mein running fuel cost significantly kam hota hai, aur logistics hassle bhi reduce hota hai remote sites mein.",
          "Hum RMS (remote monitoring) provide karte hain jisse system health track hoti hai bina frequent site visits ke.",
          "Multi-tower rollout ke liye hum standardized, scalable design provide karte hain.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main pilot sites select karke detailed load assessment aur proposal prepare karva sakta/sakti hoon.",
          "Kaunse tower sites priority hain pilot ke liye?",
        ],
      },
    ],
    objections: [
      {
        objection: "Network uptime mein ek second ka bhi gap afford nahi kar sakte.",
        response:
          "Hum tower ke exact 24x7 load ke hisaab se hybrid system aur redundant battery backup design karte hain, taaki uptime kabhi compromise na ho.",
      },
      {
        objection: "Remote sites mein maintenance mushkil hoga.",
        response:
          "RMS (remote monitoring) se system health remotely track hoti hai, aur minimal-maintenance design use karte hain remote tower sites ke liye.",
      },
      {
        objection: "Multi-tower rollout budget approval mein time lega.",
        response:
          "Hum pilot-based approach suggest karte hain — kuch high-fuel-cost towers pe start karke results dekhne ke baad full rollout decide kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Kitne tower sites cover karne hain, kitne remote/off-grid hain?",
      "Current DG fuel cost per tower?",
      "24x7 load profile per tower?",
      "Tower site space available?",
      "Decision-maker aur rollout timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "isps-server-rooms-data-centres",
    label: "ISPs, Server Rooms & Data Centres",
    subtitle: "24x7 critical uptime infrastructure — zero-tolerance for downtime",
    whoToTarget:
      "ISP/data centre/server room management jiska core business hi uptime pe depend karta hai — ek second ka downtime customers aur revenue dono ko directly affect karta hai.",
    keyIdea:
      "Data centre ka pitch 'bill savings + absolute zero-tolerance backup for 24x7 critical uptime — yeh existential hai' pe centre karo. Redundancy aur fail-safe design explicitly emphasize karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, critical-infrastructure solar solutions ke liye.",
          "Aapke data centre/server room ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Current uptime/backup arrangement kya hai — UPS, DG set?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: downtime ka cost kitna significant hai business ke liye?",
          "Poochho: rooftop/campus area available hai kya?",
          "Poochho: cooling/HVAC ka load kitna significant hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "24x7 continuous load solar se significant bill savings generate karta hai, especially cooling-heavy operations mein.",
          "Hybrid system ke saath hum multi-layer redundancy design karte hain — solar, battery, grid aur existing UPS/DG sab coordinate karte hain.",
          "Downtime ka cost itna high hota hai ki reliability investment ka ROI bahut fast ban jata hai.",
          "40% accelerated depreciation ka tax benefit applicable hota hai registered entity ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main critical-load assessment ke saath detailed, redundant-backup proposal prepare karva sakta/sakti hoon.",
          "Site survey operations disturb na kare, uske hisaab se schedule karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Downtime ka ek second ka bhi risk afford nahi kar sakte.",
        response:
          "Hum multi-layer redundant design karte hain (solar + battery + existing UPS/DG sync), taaki fail-safe redundancy ho aur downtime ka risk eliminate ho.",
      },
      {
        objection: "Existing UPS/DG setup ke saath conflict to nahi hoga?",
        response:
          "Nahi, hum synchronization panels design karte hain jo solar, battery aur existing backup sources ko safely coordinate karte hain.",
      },
      {
        objection: "Itna critical setup hai, pilot/testing phase possible hai kya?",
        response:
          "Haan, hum thorough testing aur validation ke saath phased implementation offer kar sakte hain, taaki confidence build ho full-scale rollout se pehle.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Current backup arrangement (UPS/DG)?",
      "Downtime cost estimate?",
      "Rooftop/campus area available?",
      "Cooling/HVAC load?",
    ],
  },
  {
    industry: "commercial",
    sector: "cctv-security-systems",
    label: "CCTV & Security Systems",
    subtitle: "Security infrastructure load — small but critical, 24x7 uptime relevant",
    whoToTarget:
      "Business/facility jiska dedicated concern CCTV aur security systems ki continuous power availability hoti hai — chhota load par criticality high.",
    keyIdea:
      "CCTV/security ka pitch 'chhoti investment jo security system ko power cut mein bhi 24x7 active rakhe' pe centre karo — often add-on hota hai bigger solar system ke saath.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapne CCTV/security system ke liye reliable power solution ke baare mein inquiry ki thi — current setup kya hai?",
          "Power cut hone pe security system band ho jata hai kya abhi?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: security system ka total load (cameras, DVR, alarm) kitna hai?",
          "Poochho: yeh standalone requirement hai ya bigger facility solar project ka part hai?",
          "Poochho: roof/terrace access available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Chhota, dedicated hybrid system security load ke liye design kar sakte hain jo power cut mein bhi 24x7 active rakhe.",
          "Agar aapke paas already koi solar plan hai facility ke liye, security load ko bhi usi system mein priority backup diya ja sakta hai.",
          "Security continuity property/business ki safety directly impact karta hai — ek chhoti investment se bada risk mitigate hota hai.",
          "Low-maintenance, reliable design jo long-term peace-of-mind deta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main security-load assessment ke saath chhoti, focused proposal prepare karva sakta/sakti hoon.",
          "Site visit kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Sirf security system ke liye alag se solar lagana zaroori hai kya?",
        response:
          "Agar aapka bigger power requirement nahi hai, hum chhota dedicated hybrid system sirf security load ke liye design kar sakte hain — cost-effective aur focused solution.",
      },
      {
        objection: "Itna chhota system worth hai kya investment karne ka?",
        response:
          "Security system ki continuity ka value uski size se zyada hota hai — ek chhoti investment se property/business ka bada risk mitigate hota hai.",
      },
      {
        objection: "Future mein bigger solar plan karna hai, abhi chhota karna sahi hai kya?",
        response:
          "Hum system ko expandable design kar sakte hain, taaki future mein bigger solar project aapke existing security-backup system ke saath integrate ho sake.",
      },
    ],
    qualifyingQuestions: [
      "Current security system setup aur load?",
      "Power cut se security system affect hota hai kya?",
      "Standalone requirement hai ya bigger project ka part?",
      "Roof/terrace access available?",
      "Decision timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "automobile-dealerships-service-centres",
    label: "Automobile Dealerships & Service Centres",
    subtitle: "Showroom + workshop combo — lighting/AC + equipment load, daytime-heavy",
    whoToTarget:
      "Automobile dealership/service centre owner jiska load showroom lighting/AC aur workshop equipment (compressors, lifts) se hota hai, daytime operating hours mein.",
    keyIdea:
      "Dealership ka pitch 'showroom + workshop combined daytime load pe strong savings + brand ke liye green image' pe centre karo. EV dealerships ke liye EV-charging synergy bhi mention karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapki dealership/service centre ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Showroom lighting aur workshop equipment (compressors, lifts) ka combined load kitna hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: roof/terrace area available hai kya showroom aur workshop dono ke liye?",
          "Poochho: EV models bhi sell/service karte hain kya?",
          "Poochho: company GST-registered hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Showroom + workshop ka combined daytime load solar se directly match hota hai, strong savings ke saath.",
          "Agar EV dealership hai, solar-powered EV charging ek natural extension hai — green-charging brand image bhi banta hai.",
          "Accelerated depreciation ka tax benefit significant hota hai dealership scale ke liye.",
          "Financing/RESCO options available hain upfront investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main free site visit arrange kar sakta/sakti hoon — roof survey karke exact ROI aur quotation denge.",
          "Non-peak business hours mein visit kar sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Workshop ka load bahut variable hai, system handle kar payega kya?",
        response:
          "Hum aapke actual workshop peak-load data (compressors, lifts) collect karke uske hisaab se system sizing karte hain.",
      },
      {
        objection: "EV charging ke liye alag se solar lagana hoga kya?",
        response:
          "Nahi, ek combined system design kar sakte hain jo showroom, workshop aur EV charging dono load cover kare — integrated solution.",
      },
      {
        objection: "Dealership brand/OEM se approval chahiye hoga kya?",
        response:
          "Agar aap franchise/dealership model pe operate karte hain, hum technical documentation provide kar sakte hain jo OEM approval ke liye use ho sake.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Showroom/workshop combined load?",
      "EV models sell/service karte hain kya?",
      "Roof/terrace area available?",
      "GST-registered company hai kya?",
    ],
  },
  {
    industry: "commercial",
    sector: "ev-charging-stations",
    label: "EV Charging Stations",
    subtitle: "EV infrastructure — solar generation directly lowers cost-per-charge, green-marketing angle",
    whoToTarget:
      "EV charging station operator jo charging economics improve karna chahta hai aur customers ko green-charging ka marketing angle bhi dena chahta hai.",
    keyIdea:
      "EV charging station ka pitch 'solar generation se cost-per-charge kam hota hai + green-charging ek strong marketing differentiator hai' pe centre karo — solar aur EV ka combination naturally synergistic hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke EV charging station ke liye solar inquiry mili thi — station kitne charging points ka hai?",
          "Current electricity source grid se hai, aur per-unit cost kitna pad raha hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: roof/canopy area available hai kya charging station pe?",
          "Poochho: station daytime peak hours pe zyada use hota hai ya evening/night mein bhi?",
          "Poochho: business model kya hai — standalone station ya existing fuel-station/dealership ka part?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Solar generation se aapka cost-per-charge significantly kam hota hai — grid electricity ke comparison mein margin improve hota hai.",
          "Canopy-mount solar EV charging stations ke liye proven, well-suited pattern hai.",
          "Green-charging ek strong marketing differentiator banta hai — customers sustainability-conscious operators ko prefer karte hain.",
          "Battery storage add karke evening/night charging ke liye bhi din ka solar generation use ho sakta hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main station-load assessment ke saath detailed proposal aur cost-per-charge calculation prepare karva sakta/sakti hoon.",
          "Site visit kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Charging mostly evening/night mein hota hai, solar kaam ka hai kya?",
        response:
          "Battery storage ke saath din ka generation evening/night charging ke liye store ho sakta hai — hybrid system isi use-case ke liye design hota hai.",
      },
      {
        objection: "Canopy/roof space limited hai station pe.",
        response:
          "Site survey ke time available space ka exact assessment karte hain aur jo bhi area hai usi mein optimum size system design kar dete hain.",
      },
      {
        objection: "Itna investment EV-charging business ke margin ke hisaab se zyada hai.",
        response:
          "Solar se cost-per-charge kam hone ki wajah se margin improve hota hai, aur financing options bhi available hain — hum exact numbers ke saath ROI dikha dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Number of charging points?",
      "Current per-unit electricity cost?",
      "Roof/canopy area available?",
      "Usage pattern — daytime peak ya evening/night bhi?",
      "Standalone station hai ya existing business ka part?",
    ],
  },
  {
    industry: "commercial",
    sector: "e-rickshaw-charging-hubs",
    label: "E-Rickshaw Charging Hubs",
    subtitle: "High-frequency, low-cost charging infrastructure — daily operating economics critical",
    whoToTarget:
      "E-rickshaw charging hub operator jiska business model high-frequency, low-margin charging pe depend karta hai, aur jiske liye per-charge cost ek critical operating metric hai.",
    keyIdea:
      "E-rickshaw hub ka pitch 'solar generation se per-charge cost dramatically kam hota hai, high-frequency charging business ke margin ke liye game-changer' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke e-rickshaw charging hub ke liye solar inquiry mili thi — daily kitne rickshaws charge hote hain?",
          "Current electricity cost per-charge kitna pad raha hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: hub ka operating hours kya hai — daytime zyada hai ya pura din?",
          "Poochho: roof/canopy area available hai kya?",
          "Poochho: business owned hai ya rented land pe operate karte hain?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "High-frequency charging business mein per-unit cost ka direct impact margin pe hota hai — solar se yeh cost dramatically kam hota hai.",
          "Daytime charging load solar generation se directly match hota hai, maximum savings ke saath.",
          "Payback typically fast hota hai high daily-usage businesses mein.",
          "Financing/EMI options available hain upfront investment manage karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main daily-usage data ke basis pe cost-per-charge comparison aur proposal prepare karva sakta/sakti hoon.",
          "Site visit kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Land rented hai, investment karna sahi nahi lagta.",
        response:
          "Agar lease long-term hai to payback period ke andar hi recover ho jata hai, aur high-frequency usage ki wajah se payback typically fast hota hai.",
      },
      {
        objection: "Charging pura din chalta hai, battery ki zarurat padegi kya?",
        response:
          "Hum aapke actual usage pattern ke hisaab se system design karte hain — agar continuous charging hai, hybrid system se din-raat dono cover ho sakta hai.",
      },
      {
        objection: "Margin bahut tight hai, risk lena mushkil hai.",
        response:
          "Yahi wajah hai ki solar aapke liye game-changer hai — per-unit cost kam hone se margin directly improve hota hai, aur hum exact ROI numbers dikha dete hain.",
      },
    ],
    qualifyingQuestions: [
      "Daily number of rickshaws charged?",
      "Current cost per-charge?",
      "Operating hours — daytime zyada ya pura din?",
      "Roof/canopy area available?",
      "Land owned hai ya rented?",
    ],
  },
  {
    industry: "commercial",
    sector: "fleet-depots-transport-companies",
    label: "Fleet Depots & Transport Companies",
    subtitle: "Vehicle depot — large open-land/rooftop, daytime load + EV fleet synergy",
    whoToTarget:
      "Fleet depot/transport company management jiska depot large open-land/rooftop area ke saath hota hai, aur jo operating cost (lighting, workshop, charging agar EV fleet hai) kam karna chahta hai.",
    keyIdea:
      "Fleet depot ka pitch 'large depot area pe scale ka system + EV fleet ho to charging economics bhi improve karo' pe centre karo.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se, commercial solar EPC ke liye.",
          "Aapke fleet depot ke liye solar inquiry mili thi — monthly electricity bill roughly kitna aata hai?",
          "Depot mein rooftop/open-land area kitna available hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: fleet mein EV vehicles bhi hain kya, charging infrastructure hai?",
          "Poochho: workshop/maintenance area ka load kitna significant hai?",
          "Poochho: connection type aur sanctioned load kya hai?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Large depot area mein scale ka system design kar sakte hain jo lighting, workshop aur office load significantly offset kare.",
          "Agar EV fleet hai, solar-powered charging infrastructure se per-vehicle charging cost kam hota hai.",
          "40% accelerated depreciation ka tax benefit applicable hota hai registered transport company ke liye.",
          "RESCO/zero-capex model bhi feasible hai large-scale investment avoid karne ke liye.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main technical team se detailed feasibility aur ROI proposal prepare karva sakta/sakti hoon.",
          "Site survey depot operations ke hisaab se schedule karenge — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Depot operations 24x7 chalti hain, installation kaise hogi?",
        response:
          "Hum installation ko phased manner mein karte hain aur depot ke low-activity periods ke hisaab se schedule karte hain minimal disruption ke liye.",
      },
      {
        objection: "EV fleet future plan hai abhi nahi, solar abhi zaroori hai kya?",
        response:
          "Abhi lighting/workshop load ke liye solar install karke savings start kar sakte hain, aur system ko future EV-charging expansion ke liye scalable design kar sakte hain.",
      },
      {
        objection: "Itna bada project budget approval mein time lega.",
        response:
          "Hum detailed ROI aur financing/RESCO options ke saath complete proposal dete hain jo approval process fast kar deta hai.",
      },
    ],
    qualifyingQuestions: [
      "Monthly electricity bill?",
      "Rooftop/open-land area available?",
      "EV fleet hai kya, charging infrastructure?",
      "Workshop/maintenance load?",
      "Decision-maker aur budget timeline?",
    ],
  },
  {
    industry: "commercial",
    sector: "toll-plazas-weighbridges",
    label: "Toll Plazas & Weighbridges",
    subtitle: "Remote highway infrastructure — 24x7 operation, off-grid/hybrid relevant",
    whoToTarget:
      "Toll plaza/weighbridge operator jiska site often remote highway location mein hota hai, grid connection unreliable ho sakta hai, aur operation 24x7 continuous chalta hai.",
    keyIdea:
      "Toll plaza/weighbridge ka pitch 'remote-site 24x7 reliable power (off-grid/hybrid) + DG fuel cost se saving' pe centre karo — backup criticality telecom tower jaisi hai.",
    sections: [
      {
        heading: "Opening (first 20 seconds)",
        lines: [
          "Namaste [Name] ji, main [Your Name] bol raha/rahi hoon Astral Solar and Engineering se.",
          "Aapke toll plaza/weighbridge ke liye solar inquiry mili thi — grid connection available hai ya unreliable hai location pe?",
          "Operation 24x7 chalta hai kya, aur current backup arrangement kya hai?",
        ],
      },
      {
        heading: "Need discovery",
        lines: [
          "Poochho: currently DG set use hota hai kya, monthly fuel cost kitna hai?",
          "Poochho: load profile kya hai — barriers, lighting, weighing equipment, server/billing systems?",
          "Poochho: roof/canopy/open-land area available hai kya?",
        ],
      },
      {
        heading: "Pitch — value framing",
        lines: [
          "Remote highway sites ke liye hybrid ya off-grid system 24x7 reliable power deta hai — toll/weighbridge operations kabhi band nahi hote.",
          "DG set ke comparison mein running fuel cost significantly kam hota hai, logistics hassle bhi reduce hota hai.",
          "Billing/weighing systems ki continuity directly revenue collection se judi hoti hai — downtime revenue loss hota hai.",
          "Hum RMS (remote monitoring) provide karte hain jisse system health remotely track hoti hai.",
        ],
      },
      {
        heading: "Next step / close",
        lines: [
          "Main load assessment ke saath detailed off-grid/hybrid proposal prepare karva sakta/sakti hoon.",
          "Site survey ke liye team bhej sakte hain — kab convenient rahega?",
        ],
      },
    ],
    objections: [
      {
        objection: "Toll/weighbridge operation mein downtime revenue directly loss karta hai, risk nahi le sakte.",
        response:
          "Hum billing/weighing-system load ke hisaab se hybrid system aur redundant battery backup design karte hain, taaki operation kabhi disrupt na ho.",
      },
      {
        objection: "Remote highway location hai, maintenance mushkil hoga.",
        response:
          "Hamari team remote locations mein installation karti hai, aur RMS se system health remotely track hoti hai bina frequent visits ke.",
      },
      {
        objection: "Multiple toll plazas hain, ek-saath implement karna mushkil hoga.",
        response:
          "Hum phased rollout plan design kar sakte hain — pehle highest-fuel-cost sites se start karke baaki plazas expand kar sakte hain.",
      },
    ],
    qualifyingQuestions: [
      "Grid connection available hai ya unreliable?",
      "24x7 operation hai kya, current backup/fuel cost?",
      "Load profile — barriers, lighting, weighing, billing systems?",
      "Roof/canopy/open-land area available?",
      "Single site hai ya multiple plazas?",
    ],
  },
  // ───────────────────────── INDUSTRIAL SUB-SECTORS (industrial-scripts.ts) ─────────────────────────
  ...INDUSTRIAL_SCRIPTS,
];

export function getSubSectorScript(industry: Industry, sector: string): SubSectorScript {
  return SUB_SECTOR_SCRIPTS.find((s) => s.industry === industry && s.sector === sector)!;
}
