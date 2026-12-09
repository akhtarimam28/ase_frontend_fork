// Jharkhand districts and localities for the /location pages.

import { ALL_LOCALITY_CONTENT } from "./locality-content";

// `content` = real, locality-specific copy (landmarks, local projects, office). Only localities
// with content are indexed and listed in the sitemap — template-only pages stay noindex to avoid
// Google's doorway / scaled-content penalties.
export type Locality = { slug: string; label: string; content?: string[] };

export type District = {
  slug: string;
  label: string; // district name
  city: string; // main city / headquarters used in copy
  area: string; // name appended to localities, e.g. "Lalpur, Ranchi"
  intro: string;
  industries: string[]; // key sectors in this district
  localities: Locality[];
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type Row = [slug: string, label: string, city: string, intro: string, industries: string, localities: string];

const ROWS: Row[] = [
  ["ranchi", "Ranchi", "Ranchi", "Ranchi is Astral Solar's home base. As the state capital it has the highest concentration of hospitals, diagnostic centres, colleges, hotels, malls, apartments and small manufacturers in Jharkhand.", "Hospitals & nursing homes, Diagnostic centres, Schools & colleges, Hotels, Malls & supermarkets, Apartments & societies, Banquet halls, Villas, Warehouses, Small manufacturing",
    "Lalpur, Main Road, Bariatu, Bariatu Housing Colony, Morabadi, Lake Road, Booty More, Chiroundi, Bargain, Hindpiri, Karbala Chowk, Kanke Road, Harmu, Harmu Housing Colony, Argora, Ashok Nagar, Doranda, Hinoo, Hatia, Dhurwa, HEC Colony, Birsa Chowk, Kadru, Kokar, Kantatoli, Bahu Bazar, Upper Bazar, Daily Market, Firayalal Chowk, Albert Ekka Chowk, Kutchery Road, Circular Road, Purulia Road, Station Road, Old HB Road, Hazaribagh Road, Ratu Road, Piska More, Kishoreganj, Pandra, Pundag, Chutia, Lower Chutia, Thakurgaon, Sukhdeonagar, Madhukam, Bajra, Dipatoli, Lalganj, Kathal More, Ratu Chatti, Peace Road, Burdwan Compound, Kilburn Colony, Old Ranchi, Tharpakhna, Deendayal Nagar, Hehal, Gandhi Nagar, Vikas Nagar, Samlong, Bhushan Nagar, Booti Basti, Jora Talab, Hatma, Sirom Toli, Khadgarha, Ramnagar, Ashok Vihar, Jagannathpur, Tupudana, Namkum, Lowadih, Daladali, Tatisilwai, Hotwar, Khelgaon, Kamre, Boreya, Kanke, Ratu, Ormanjhi, Bundu, Tamar, Sonahatu, Rahe, Silli, Angara, Itki, Bero, Mandar, Chanho, Burmu, Lapung, Khalari, Nagri"],
  ["east-singhbhum", "East Singhbhum (Jamshedpur)", "Jamshedpur", "Jamshedpur is one of eastern India's densest industrial cities, with steel, auto-component and engineering units alongside hospitals, schools and hotels.", "Auto-ancillary & engineering MSMEs, Steel ancillaries, Packaging, Warehouses, Hospitals, Schools & colleges, Hotels",
    "Bistupur, Sakchi, Kadma, Sonari, Telco, Golmuri, Mango, Jugsalai, Baridih, Parsudih, Burmamines, Sidhgora, Agrico, Bhalubasa, Sitaramdera, Dhatkidih, Kasidih, Bagbera, Birsanagar, Govindpur, Karandih, Pardih, Ulidih, Dimna, Azad Nagar, Zakir Nagar, Kharangajhar, Ramdas Bhatta, Northern Town, Circuit House Area, Contractors Area, Bhuiyadih, Golpahari, Chhota Govindpur, Bara Govindpur, Kalimati Road, Mohardih, Sundarnagar, Hurlung, Adarsh Nagar, Nildih, Kitadih, Shastrinagar, Jawahar Nagar, Ghatshila, Musabani, Jadugora, Dumaria, Gurabandha, Dhalbhumgarh, Chakulia, Baharagora, Potka, Patamda, Boram"],
  ["saraikela-kharsawan", "Saraikela Kharsawan (Adityapur)", "Saraikela Kharsawan", "Saraikela Kharsawan includes the Adityapur Industrial Area, one of Jharkhand's largest MSME clusters, serving the Jamshedpur auto and steel supply chain.", "Auto-component units, Engineering & fabrication, Steel ancillaries, Packaging, Plastic units, Warehouses",
    "Adityapur, Adityapur Industrial Area, Adityapur Housing Colony, Gamharia, Kandra, Mithibazar, Sapda, Bilaspur, Kulupatanga, Jhakhar, Santa, Asangi, Tiruldih, Burudih, Ramchandrapur, Shergarh, Satbahini, Saraikela, Kharsawan, Chandil, Chowka, Nimdih, Ichagarh, Kuchai, Rajnagar, Kukru"],
  ["bokaro", "Bokaro", "Bokaro", "Bokaro Steel City is a planned industrial township with steel ancillaries, engineering workshops, hospitals, schools and residential colonies.", "Steel ancillaries, Engineering workshops, Hospitals, Schools, Residential colonies, Hotels",
    "Bokaro Steel City, City Centre, Sector 1, Sector 2, Sector 3, Sector 4, Sector 5, Sector 6, Sector 8, Sector 9, Sector 12, Naya More, Cooperative Colony, Chas, Chira Chas, Jodhadih More, Bokaro Thermal, Phusro, Bermo, Kathara, Jaridih, Gomia, Tenughat, Chandankiyari, Balidih Industrial Area, Kasmar, Petarwar, Jainamore, Nawadih, Dugdha, Bhojudih, Swang, Kargali, Dhori, Makoli, Harla, Talgaria, Pindrajora, Chandrapura"],
  ["dhanbad", "Dhanbad", "Dhanbad", "Dhanbad, the coal capital of India, has a large commercial and institutional market — hospitals, coaching centres, hotels and coal-linked businesses.", "Coal-linked businesses, Hospitals, Coaching institutes, Hotels, Commercial complexes, Institutions",
    "Bank More, Hirapur, Saraidhela, Bartand, Steel Gate, Dhaiya, Memco More, Kusum Vihar, Luby Circular Road, Hirak Road, Polytechnic Road, Wasseypur, Matkuria, Bhuli, Bhuli Nagar, Kenduadih, Putki, Jharia, Katras, Sindri, Govindpur, Nirsa, Baghmara, Topchanchi, Tundi, Baliapur, Maithon, Chirkunda, Panchet, Rajganj, Kandra, Barwadda, Bhagatdih, Bastacola, Lodna, Karmatand, Pandarpala, Manaitand, Joraphatak, Purana Bazar, Gandhi Nagar, Koyla Nagar, Kalyanpur, Mugma, Kumardhubi, Egarkund, Pathardih, Sijua, Tetulmari, Mahuda"],
  ["hazaribagh", "Hazaribagh", "Hazaribagh", "Hazaribagh is a university and agri-trade hub with a medical college, private hospitals, hotels, rice mills and cold storages.", "Colleges, Medical college & hospitals, Hotels, Rice mills, Agri storage, Cold storage",
    "Matwari, Korrah, Lakhe, Kanhari Road, Indrapuri, Babugaon, Pugmil, Jhanda Chowk, Sindoor, Demotand, Main Road, Boddam Bazar, Okni, Kolghatti, Mission Road, Lepo Road, Barhi, Barkagaon, Ichak, Katkamsandi, Katkamdag, Keredari, Chouparan, Bishnugarh, Padma, Churchu, Tatijhariya, Daru, Charhi, Dadi, Chalkusha"],
  ["ramgarh", "Ramgarh", "Ramgarh", "Ramgarh is an industrial and logistics corridor near Ranchi with steel and re-rolling, glass, small manufacturing, transport and warehouses.", "Steel & re-rolling, Glass, Small manufacturing, Transport, Warehouses, Stone & cement products",
    "Ramgarh Cantt, Main Road, Subhash Chowk, Bijulia, Marar, Chitarpur, Patratu, PTPS Colony, Bhurkunda, Gola, Barkakana, Mandu, Ghutwa, Dulmi, Kuju, Sauda, Sirka, Argadda, Bhadani Nagar, Rajrappa, Sayal, West Bokaro"],
  ["deoghar", "Deoghar", "Deoghar", "Deoghar's religious tourism around Baba Baidyanath Dham drives demand from hotels, lodges, dharamshalas, hospitals and educational institutions.", "Hotels & lodges, Dharamshalas, Hospitality, Hospitals, Educational institutions",
    "Baba Mandir Area, Tower Chowk, Castairs Town, Bampas Town, Williams Town, Jhaunsagarhi, Bilasi Town, Satsang Nagar, Barmasia, Kumaitha, Bhurbhura, Belabagan, Jasidih, Rohini, Madhupur, Sarath, Mohanpur, Devipur, Palojori, Karon, Sonaraithari, Margomunda, Tapovan, Trikutachal"],
  ["giridih", "Giridih", "Giridih", "Giridih has a light industrial base of small steel and mica-linked units, mills, schools, nursing homes and the Parasnath pilgrim belt.", "Small steel units, Mica units, Mills, Schools, Nursing homes, Pilgrim lodges",
    "Giridih Town, Barganda, Makatpur, Pachamba, Sirsia, Bodo, Mohanpur, Huttipara, Bhandaridih, Station Road, Isri, Dumri, Madhuban, Bengabad, Jamua, Rajdhanwar, Birni, Deori, Tisri, Gawan, Gande, Bagodar, Sariya, Pirtand, Beniadih"],
  ["dumka", "Dumka", "Dumka", "Dumka, the Santhal Pargana divisional headquarters, has stone crushers, rice and flour mills, hospitals, hotels and agricultural pumping needs.", "Stone crushers, Rice & flour mills, Hospitals, Hotels, Agricultural pumps",
    "Dumka Town, Tin Bazar, Dudhani, Rasikpur, Bakhshi Bandh, Kumharpara, Hijla, Karuwa, Jarmundi, Basukinath, Shikaripara, Masalia, Ramgarh, Kathikund, Gopikandar, Saraiyahat, Jama, Ranishwar, Massanjore"],
  ["palamu", "Palamu", "Daltonganj", "Palamu, with its headquarters at Daltonganj (Medininagar), is a secondary commercial centre with rice mills, hospitals, schools and cold storages.", "Rice mills, Hospitals, Schools, Cold storages, Stone units",
    "Daltonganj, Redma, Bairiya, Bellwatika, Chainpur, Hussainabad, Chhatarpur, Patan, Panki, Lesliganj, Bishrampur, Hariharganj, Japla, Satbarwa, Manatu, Pandu, Pandwa, Nawadiha, Pipra"],
  ["garhwa", "Garhwa", "Garhwa", "Garhwa is an agricultural district with rice mills, schools, hospitals and strong demand for solar irrigation pumps.", "Rice mills, Hospitals, Schools, Cold storages, Irrigation pumps",
    "Garhwa Town, Main Road, Sahijana, Nagar Untari, Meral, Ranka, Bhawnathpur, Majhiaon, Kandi, Danda, Chiniya, Ramna, Dhurki, Bhandaria, Bishunpura, Ramkanda, Kharaundhi, Sagma"],
  ["chatra", "Chatra", "Chatra", "Chatra combines coal-mining areas such as Tandwa and Piparwar with rice mills, schools and hospitals.", "Mining ancillaries, Rice mills, Hospitals, Schools, Cold storages",
    "Chatra Town, Main Road, Kesariya Mohalla, Hunterganj, Simaria, Tandwa, Itkhori, Pratappur, Lawalong, Kanhachatti, Mayurhand, Gidhaur, Pathalgada, Kunda, Piparwar"],
  ["koderma", "Koderma", "Jhumri Telaiya", "Koderma and Jhumri Telaiya are known for mica and stone units, owner-led businesses, schools and hospitals.", "Mica & stone units, Rice mills, Hospitals, Schools, Cold storages",
    "Koderma Town, Jhumri Telaiya, Domchanch, Markacho, Satgawan, Chandwara, Jainagar, Tilaiya Dam, Karma"],
  ["godda", "Godda", "Godda", "Godda in the Santhal Pargana has rice and flour mills, hospitals, schools and agricultural pumping demand.", "Rice & flour mills, Hospitals, Schools, Agricultural pumps",
    "Godda Town, Ruchi Nagar, Pathargama, Mahagama, Meharma, Boarijor, Lalmatia, Sundarpahari, Poreyahat, Basantrai, Thakurgangti, Motia"],
  ["sahibganj", "Sahibganj", "Sahibganj", "Sahibganj on the Ganga has stone-chip and quarry businesses, rice mills, hospitals and hotels.", "Stone crushers & quarries, Rice mills, Hospitals, Hotels, Agricultural pumps",
    "Sahibganj Town, Rajmahal, Barharwa, Taljhari, Borio, Barhait, Pathna, Mandro, Udhwa, Teenpahar"],
  ["pakur", "Pakur", "Pakur", "Pakur is a major stone-chip and crusher belt with large daytime motor loads that suit industrial solar.", "Stone crushers, Rice mills, Hospitals, Schools",
    "Pakur Town, Hiranpur, Littipara, Maheshpur, Pakuria, Amrapara, Rajapara"],
  ["jamtara", "Jamtara", "Jamtara", "Jamtara, bordering West Bengal, has schools, hospitals, rice mills and small commercial businesses around Mihijam.", "Schools, Hospitals, Rice mills, Commercial shops",
    "Jamtara Town, Mihijam, Nala, Narayanpur, Kundhit, Fatehpur, Karmatanr"],
  ["gumla", "Gumla", "Gumla", "Gumla's remote geography favours hybrid and off-grid solar for residential schools, rural healthcare, mills and irrigation.", "Residential & tribal schools, Rural healthcare, Rice mills, Milk chilling, Irrigation pumps, Off-grid sites",
    "Gumla Town, Main Road, Palkot Road, Lohardaga Road, Sisai, Bharno, Ghaghra, Chainpur, Basia, Kamdara, Palkot, Raidih, Bishunpur, Dumri, Jari, Pertoli"],
  ["lohardaga", "Lohardaga", "Lohardaga", "Lohardaga's bauxite belt, schools, hospitals and farms need reliable hybrid solar and solar pumps.", "Bauxite ancillaries, Schools, Rural healthcare, Rice mills, Irrigation pumps",
    "Lohardaga Town, Main Road, Kisko, Kuru, Senha, Bhandra, Kairo, Peshrar"],
  ["latehar", "Latehar", "Latehar", "Latehar, home to Betla and Netarhat, has eco-tourism lodges, mining sites, residential schools and many off-grid locations.", "Eco-tourism lodges, Mining camps, Residential schools, Rural healthcare, Off-grid sites",
    "Latehar Town, Chandwa, Balumath, Barwadih, Betla, Netarhat, Manika, Mahuadanr, Garu, Herhanj, Barikhap"],
  ["khunti", "Khunti", "Khunti", "Khunti, close to Ranchi, has residential schools, rural healthcare, farms and growing demand for solar pumps.", "Residential schools, Rural healthcare, Farms, Irrigation pumps",
    "Khunti Town, Torpa, Murhu, Karra, Arki, Rania, Tapkara"],
  ["simdega", "Simdega", "Simdega", "Simdega's remote villages suit hybrid and off-grid solar for schools, health centres, milk chilling and irrigation.", "Tribal residential schools, Rural healthcare, Milk chilling, Irrigation pumps, Off-grid sites",
    "Simdega Town, Kolebira, Bano, Thethaitangar, Kurdeg, Bolba, Jaldega, Bansjore, Pakartand, Kersai"],
  ["west-singhbhum", "West Singhbhum (Chaibasa)", "Chaibasa", "West Singhbhum is an iron-ore mining district with mining ancillaries, camps, rice mills, schools and hospitals.", "Mining ancillaries, Mining camps, Rice mills, Schools, Hospitals",
    "Chaibasa, Chakradharpur, Noamundi, Kiriburu, Meghahatuburu, Gua, Jagannathpur, Manoharpur, Sonua, Goilkera, Majhgaon, Tantnagar, Jhinkpani, Hat Gamharia, Kumardungi, Bandgaon"],
];

// Key: "district/locality". Add a locality here once you have something genuine to say about it
// (a completed project, a customer, local landmarks, pin code).
const LOCALITY_CONTENT: Record<string, string[]> = {
  "ranchi/bariatu": [
    "Astral Solar's head office is in Bariatu — Road No. 3, Bargain Road, Pragatisheel Nagar (near Dr. K.K. Sinha), Ranchi 834009. Homes, clinics and businesses in Bariatu can visit our office, see the products we install and meet the engineering team in person.",
    "Being local means faster site surveys, quicker installation and same-day service visits for systems across Bariatu, Bariatu Housing Colony and the RIMS area.",
  ],
  "ranchi/bargain": [
    "Our head office is on Bargain Road (Road No. 3, Pragatisheel Nagar), so Bargain is the area we serve fastest — site surveys can often be scheduled the same day.",
    "Visit us to compare panels, inverters and lithium batteries before you decide, and get help with PM Surya Ghar subsidy and net-metering paperwork.",
  ],
  ...ALL_LOCALITY_CONTENT,
};

export const DISTRICTS: District[] = ROWS.map(([slug, label, city, intro, industries, localities]) => {
  const seen = new Set<string>();
  return {
    slug,
    label,
    city,
    area: slug === "east-singhbhum" ? "Jamshedpur" : label.replace(/ \(.*\)$/, ""),
    intro,
    industries: industries.split(", "),
    localities: localities
      .split(", ")
      .map((l) => ({ slug: slugify(l), label: l, content: LOCALITY_CONTENT[`${slug}/${slugify(l)}`] }))
      .filter((l) => !seen.has(l.slug) && seen.add(l.slug)),
  };
});

export const districtHref = (district: string) => `/location/${district}`;
export const localityHref = (district: string, locality: string) => `/location/${district}/${locality}`;
export const findDistrict = (slug: string) => DISTRICTS.find((d) => d.slug === slug);

// "Lalpur, Ranchi" — but avoid "Dhanbad, Dhanbad".
export const placeName = (d: District, locality: string) => (locality === d.area ? `${locality}, Jharkhand` : `${locality}, ${d.area}`);

export const isIndexedLocality = (l: Locality) => Boolean(l.content?.length);
