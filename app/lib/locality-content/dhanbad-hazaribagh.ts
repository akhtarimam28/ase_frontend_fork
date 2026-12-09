// Locality copy for Dhanbad and Hazaribagh. Facts only — no invented projects or customers.

const D = "dhanbad";
const H = "hazaribagh";

export const DHANBAD: Record<string, string[]> = {
  [`${D}/bank-more`]: [
    "Bank More is Dhanbad's main commercial hub, with banks, showrooms, wholesale markets, hotels and offices packed along the main roads.",
    "Commercial buildings here have heavy daytime loads — on-grid rooftop solar cuts bills fast, and hybrid backup protects business during cuts.",
  ],
  [`${D}/hirapur`]: [
    "Hirapur is a central Dhanbad area with markets, schools, hospitals and residential lanes near the railway station.",
    "Homes here qualify for subsidised rooftop solar; clinics and shops benefit from hybrid systems.",
  ],
  [`${D}/saraidhela`]: [
    "Saraidhela is a residential and commercial area in Dhanbad near the PMCH medical college, with apartments, clinics and coaching centres.",
    "Apartments and clinics here can install rooftop solar; coaching centres benefit from daytime solar generation.",
  ],
  [`${D}/bartand`]: [
    "Bartand is a busy area in Dhanbad around the Bartand bus stand, with shops, lodges and residential buildings.",
    "Lodges and shops here can cut costs with commercial rooftop and hybrid solar.",
  ],
  [`${D}/steel-gate`]: [
    "Steel Gate is a residential and commercial area in Dhanbad near Saraidhela, with apartments and shops.",
    "Homes and apartments here can install rooftop solar with subsidy and battery backup.",
  ],
  [`${D}/dhaiya`]: [
    "Dhaiya is a residential area in Dhanbad near IIT (ISM), with independent houses, hostels and apartments.",
    "Independent houses and hostels here benefit from rooftop solar and solar water heaters.",
  ],
  [`${D}/memco-more`]: [
    "Memco More is a junction in Dhanbad with shops, hotels and growing residential areas along the highway.",
    "Hotels and shops here can install commercial solar; homes qualify for PM Surya Ghar subsidy.",
  ],
  [`${D}/kusum-vihar`]: [
    "Kusum Vihar is a planned residential colony in Dhanbad with independent houses.",
    "Open, uniform roofs here make it ideal for 3–5 kW subsidised rooftop systems.",
  ],
  [`${D}/luby-circular-road`]: [
    "Luby Circular Road in central Dhanbad is lined with hospitals, clinics, schools and upscale residences.",
    "Hospitals and clinics here benefit from hybrid solar that protects critical equipment; homes can take subsidised systems.",
  ],
  [`${D}/hirak-road`]: [
    "Hirak Road runs through Dhanbad towards Govindpur, with schools, showrooms and new apartments.",
    "Schools and showrooms here suit on-grid solar; new apartments can install shared systems.",
  ],
  [`${D}/polytechnic-road`]: [
    "Polytechnic Road in Dhanbad has educational institutions, coaching centres and residential buildings.",
    "Institutions here have large roofs and daytime loads — ideal for on-grid solar.",
  ],
  [`${D}/wasseypur`]: [
    "Wasseypur is a dense residential and market area in Dhanbad with small businesses and workshops.",
    "Homes here can install compact rooftop systems; workshops benefit from commercial solar.",
  ],
  [`${D}/matkuria`]: [
    "Matkuria is a residential area in Dhanbad near the railway station and Hirapur.",
    "Homes here qualify for subsidised rooftop solar with net metering.",
  ],
  [`${D}/bhuli`]: [
    "Bhuli is a large planned township in Dhanbad, originally built for coal workers, with quarters, schools and markets.",
    "Homes and shops here can install rooftop solar to reduce bills.",
  ],
  [`${D}/bhuli-nagar`]: [
    "Bhuli Nagar is a residential area within the Bhuli township in Dhanbad.",
    "Independent homes here are ideal for PM Surya Ghar rooftop systems.",
  ],
  [`${D}/kenduadih`]: [
    "Kenduadih is a BCCL coal-mining area near Jharia with colonies and markets.",
    "Colony homes and shops can install rooftop or hybrid solar for lower bills.",
  ],
  [`${D}/putki`]: [
    "Putki is a BCCL coalfield area in Dhanbad with colonies, markets and the Putki railway station.",
    "Homes and businesses can lower power costs with rooftop solar.",
  ],
  [`${D}/jharia`]: [
    "Jharia is the historic heart of India's coking-coal belt, with BCCL mines, an old market town and dense residential areas.",
    "Homes and shops in Jharia can install rooftop solar; hybrid systems help with frequent outages.",
  ],
  [`${D}/katras`]: [
    "Katras is a coal-belt town in Dhanbad with BCCL collieries, a large market and residential areas.",
    "Traders and homes here can cut costs with rooftop and hybrid solar.",
  ],
  [`${D}/sindri`]: [
    "Sindri is a planned township known for the FCI/HURL fertilizer plant and BIT Sindri engineering college.",
    "Homes, hostels and institutions here have large roofs suited to rooftop solar and solar water heaters.",
  ],
  [`${D}/govindpur`]: [
    "Govindpur is a highway town on NH-19 near Dhanbad with markets, warehouses and small industries.",
    "Warehouses and industries here benefit from large rooftop systems; homes can take subsidised solar.",
  ],
  [`${D}/nirsa`]: [
    "Nirsa is a block town in Dhanbad on the GT Road with coal mining, markets and villages.",
    "Homes and shops can install rooftop or hybrid solar; farms benefit from solar pumps.",
  ],
  [`${D}/baghmara`]: [
    "Baghmara is a block in Dhanbad with coal mining areas, markets and villages.",
    "Rooftop solar for homes and solar pumps for farms are the most useful here.",
  ],
  [`${D}/topchanchi`]: [
    "Topchanchi, on the GT Road, is known for Topchanchi Lake and the nearby Parasnath hills.",
    "Homes, dhabas and resorts here can use rooftop or hybrid solar; farms benefit from solar pumps.",
  ],
  [`${D}/tundi`]: [
    "Tundi is a rural, hilly block in Dhanbad with tribal villages and farmland.",
    "Off-grid home systems and PM-KUSUM solar pumps are ideal here.",
  ],
  [`${D}/baliapur`]: [
    "Baliapur is a rural block in Dhanbad with villages, farmland and a small market town.",
    "Solar irrigation pumps and rooftop systems for homes work well here.",
  ],
  [`${D}/maithon`]: [
    "Maithon, on the Barakar river at the Bengal border, is known for the DVC Maithon Dam and Maithon Power Ltd, plus tourism.",
    "Resorts, homes and shops here can install rooftop or hybrid solar.",
  ],
  [`${D}/chirkunda`]: [
    "Chirkunda is a border town on GT Road next to Asansol, with markets, warehouses and small industries.",
    "Warehouses and shops here benefit from commercial solar; homes qualify for subsidy.",
  ],
  [`${D}/panchet`]: [
    "Panchet is known for the DVC Panchet Dam on the Damodar, with a small township and villages.",
    "Homes and farms here can use rooftop solar and solar irrigation pumps.",
  ],
  [`${D}/rajganj`]: [
    "Rajganj is a town on GT Road in Dhanbad with markets and highway businesses.",
    "Shops and dhabas here can cut costs with hybrid solar; homes can take rooftop systems.",
  ],
  [`${D}/kandra`]: [
    "Kandra is a locality in Dhanbad's Govindpur area with residential and small business areas.",
    "Homes and shops here can lower bills with rooftop solar.",
  ],
  [`${D}/barwadda`]: [
    "Barwadda is a growing area near Dhanbad with new colonies, schools and the airstrip.",
    "New homes here can fit rooftop solar from the start, with subsidy support.",
  ],
  [`${D}/bhagatdih`]: [
    "Bhagatdih is a coal-belt area near Jharia with colonies and markets.",
    "Homes and shops can adopt rooftop or hybrid solar to manage bills and outages.",
  ],
  [`${D}/bastacola`]: [
    "Bastacola is a BCCL area near Jharia with colonies and the area office.",
    "Colony homes and shops can install rooftop solar for lower bills.",
  ],
  [`${D}/lodna`]: [
    "Lodna is a BCCL coal-mining area in the Jharia belt with colonies.",
    "Homes here can install rooftop solar with hybrid backup options.",
  ],
  [`${D}/karmatand`]: [
    "Karmatand is a residential area in Dhanbad near Saraidhela.",
    "Independent houses here qualify for subsidised rooftop solar.",
  ],
  [`${D}/pandarpala`]: [
    "Pandarpala is a residential locality in Dhanbad near Wasseypur.",
    "Homes here can install compact rooftop systems with subsidy.",
  ],
  [`${D}/manaitand`]: [
    "Manaitand is a central residential and market area in Dhanbad near the railway station.",
    "Homes and shops here can lower bills with rooftop solar.",
  ],
  [`${D}/joraphatak`]: [
    "Joraphatak is a busy area in Dhanbad around the railway crossing, with shops and residential buildings.",
    "Shops here benefit from commercial solar; homes qualify for rooftop subsidy.",
  ],
  [`${D}/purana-bazar`]: [
    "Purana Bazar is Dhanbad's old market area with wholesale traders and dense housing.",
    "Traders can use terraces above shops for rooftop solar to cut commercial tariffs.",
  ],
  [`${D}/gandhi-nagar`]: [
    "Gandhi Nagar is a residential colony in Dhanbad.",
    "Independent houses here are ideal for PM Surya Ghar rooftop systems.",
  ],
  [`${D}/koyla-nagar`]: [
    "Koyla Nagar is the BCCL headquarters township in Dhanbad with quarters, offices and schools.",
    "Residents and institutions here can install rooftop solar after approvals.",
  ],
  [`${D}/kalyanpur`]: [
    "Kalyanpur is a residential area in Dhanbad.",
    "Homes here can take subsidised rooftop solar with net metering.",
  ],
  [`${D}/mugma`]: [
    "Mugma is an ECL coal-mining area in Nirsa block with colonies and markets.",
    "Homes and shops can install rooftop or hybrid solar.",
  ],
  [`${D}/kumardhubi`]: [
    "Kumardhubi is an industrial town on the Barakar river near the Bengal border, with small steel and refractory units.",
    "Industrial units here can cut daytime costs with large rooftop systems.",
  ],
  [`${D}/egarkund`]: [
    "Egarkund is a rural block in Dhanbad near Maithon with villages.",
    "Solar pumps and off-grid systems are the best fit here.",
  ],
  [`${D}/pathardih`]: [
    "Pathardih is a coal-belt and railway area near Sindri with colonies and markets.",
    "Homes and shops here can lower bills with rooftop solar.",
  ],
  [`${D}/sijua`]: [
    "Sijua is a BCCL coal area near Katras with colonies and markets.",
    "Colony homes and businesses can install rooftop or hybrid solar.",
  ],
  [`${D}/tetulmari`]: [
    "Tetulmari is a coal-belt area near Katras with residential colonies.",
    "Homes here can take rooftop solar with backup options.",
  ],
  [`${D}/mahuda`]: [
    "Mahuda is a coal-belt town in Dhanbad with a railway station and markets.",
    "Homes and shops can install rooftop or hybrid solar to cut costs.",
  ],
};

export const HAZARIBAGH: Record<string, string[]> = {
  [`${H}/matwari`]: [
    "Matwari is a central Hazaribagh locality near the lake and Jhanda Chowk, with houses, schools and shops.",
    "Homes here qualify for subsidised rooftop solar; shops benefit from hybrid backup.",
  ],
  [`${H}/korrah`]: [
    "Korrah is a residential area in Hazaribagh town with houses and local markets.",
    "Independent houses here are ideal for PM Surya Ghar rooftop systems.",
  ],
  [`${H}/lakhe`]: [
    "Lakhe is a residential area on the edge of Hazaribagh town.",
    "Homes here can install rooftop solar with subsidy and battery backup.",
  ],
  [`${H}/kanhari-road`]: [
    "Kanhari Road leads to Kanhari Hill in Hazaribagh, lined with houses, hotels and institutions.",
    "Homes and hotels here can cut bills with rooftop and hybrid solar.",
  ],
  [`${H}/indrapuri`]: [
    "Indrapuri is a residential colony in Hazaribagh town.",
    "Homes here can take subsidised rooftop solar with net metering.",
  ],
  [`${H}/babugaon`]: [
    "Babugaon is a residential area in Hazaribagh town.",
    "Independent houses here suit 2–5 kW rooftop systems with subsidy.",
  ],
  [`${H}/pugmil`]: [
    "Pugmil is a locality in Hazaribagh town near the main road.",
    "Homes and shops here can lower bills with rooftop solar.",
  ],
  [`${H}/jhanda-chowk`]: [
    "Jhanda Chowk is Hazaribagh's central market junction with shops, banks and offices.",
    "Shops and offices here benefit from commercial rooftop solar.",
  ],
  [`${H}/sindoor`]: [
    "Sindoor is a growing area of Hazaribagh along the Ranchi road, with new houses and institutions.",
    "New homes here can fit rooftop solar from the start with subsidy.",
  ],
  [`${H}/demotand`]: [
    "Demotand is on the Hazaribagh–Ranchi highway with colleges, institutions and new colonies.",
    "Institutions here have large roofs suited to on-grid solar; homes qualify for subsidy.",
  ],
  [`${H}/main-road`]: [
    "Main Road is Hazaribagh's commercial spine with shops, hotels and offices.",
    "Commercial buildings here can cut daytime tariffs with rooftop solar.",
  ],
  [`${H}/boddam-bazar`]: [
    "Boddam Bazar is one of Hazaribagh's old market areas with traders and dense housing.",
    "Traders can install rooftop solar above shops; homes qualify for subsidy.",
  ],
  [`${H}/okni`]: [
    "Okni is a residential area in Hazaribagh town near the medical college side.",
    "Homes here can take rooftop solar with net metering and subsidy.",
  ],
  [`${H}/kolghatti`]: [
    "Kolghatti is a residential locality in Hazaribagh town.",
    "Independent houses here are ideal for subsidised rooftop systems.",
  ],
  [`${H}/mission-road`]: [
    "Mission Road in Hazaribagh has schools, churches, hospitals and residences.",
    "Schools and hospitals here suit on-grid and hybrid solar for daytime and critical loads.",
  ],
  [`${H}/lepo-road`]: [
    "Lepo Road is a residential and commercial road in Hazaribagh town.",
    "Homes and shops here can lower bills with rooftop solar.",
  ],
  [`${H}/barhi`]: [
    "Barhi is a highway town at the junction of NH-19 and the Koderma road, with hotels, dhabas and markets.",
    "Dhabas and hotels here run round the clock — hybrid solar cuts diesel and grid costs.",
  ],
  [`${H}/barkagaon`]: [
    "Barkagaon is a block west of Hazaribagh with coal projects, villages and farmland.",
    "Solar pumps for farms and rooftop or off-grid systems for homes work well here.",
  ],
  [`${H}/ichak`]: [
    "Ichak is a block town north of Hazaribagh with markets and villages.",
    "Homes and shops can install rooftop or hybrid solar; farms benefit from solar pumps.",
  ],
  [`${H}/katkamsandi`]: [
    "Katkamsandi is a rural block south of Hazaribagh with villages and farms.",
    "PM-KUSUM solar pumps and off-grid home systems are ideal here.",
  ],
  [`${H}/katkamdag`]: [
    "Katkamdag is a block near Hazaribagh with villages and coal-belt areas.",
    "Homes can take rooftop or off-grid systems; farmers can use solar pumps.",
  ],
  [`${H}/keredari`]: [
    "Keredari is a block in Hazaribagh with NTPC coal mining projects and villages.",
    "Homes and shops can install rooftop or hybrid solar; farms benefit from solar pumps.",
  ],
  [`${H}/chouparan`]: [
    "Chouparan is a highway town on NH-19 near the Bihar border, with dhabas, hotels and markets.",
    "Highway businesses here benefit greatly from hybrid solar that cuts diesel use.",
  ],
  [`${H}/bishnugarh`]: [
    "Bishnugarh is a block east of Hazaribagh with villages and farmland.",
    "Solar pumps and off-grid systems are the most useful options here.",
  ],
  [`${H}/padma`]: [
    "Padma is a block north of Hazaribagh known for the old Padma royal estate and police training centre.",
    "Homes and institutions can install rooftop solar; farms benefit from solar pumps.",
  ],
  [`${H}/churchu`]: [
    "Churchu is a rural block in Hazaribagh with forested villages.",
    "Off-grid home systems and solar pumps give reliable power here.",
  ],
  [`${H}/tatijhariya`]: [
    "Tatijhariya is a rural block in Hazaribagh with villages and farms.",
    "Solar irrigation pumps and off-grid systems are ideal here.",
  ],
  [`${H}/daru`]: [
    "Daru is a rural block near Hazaribagh town with villages and farmland.",
    "Farmers can use PM-KUSUM solar pumps; homes can take rooftop or off-grid solar.",
  ],
  [`${H}/charhi`]: [
    "Charhi is on the Hazaribagh–Ranchi highway with coal mining areas and roadside businesses.",
    "Roadside businesses benefit from hybrid solar; homes can install rooftop systems.",
  ],
  [`${H}/dadi`]: [
    "Dadi is a rural block in Hazaribagh with villages.",
    "Solar pumps and off-grid home systems are the best fit here.",
  ],
  [`${H}/chalkusha`]: [
    "Chalkusha is a rural block in Hazaribagh with farming villages.",
    "Solar irrigation pumps and off-grid systems provide reliable power here.",
  ],
};
