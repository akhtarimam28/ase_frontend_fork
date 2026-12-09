// Content for the home page sections.

export type Project = {
  name: string;
  location: string;
  capacity: string;
  savings: string;
  tag: string;
  desc: string;
  visual: "sky" | "panels" | "field" | "dusk";
  // Real Astral installation photo (own photos only — never stock for real projects).
  image?: string;
};

// TODO: replace with real projects (name, capacity, savings, photo) from the business.
export const PROJECTS: Project[] = [
  { name: "8 kW Hybrid Home", location: "Ranchi, JH", capacity: "8 kW", savings: "Lower bills + backup", tag: "Residential", desc: "Hybrid inverter, lithium battery and Tier-1 panels.", visual: "sky", image: "/projects/hybrid-home.webp" },
  { name: "Hybrid Rooftop Upgrade", location: "Ranchi, JH", capacity: "Hybrid", savings: "Reliable backup", tag: "Residential", desc: "Unreliable low-cost system converted to hybrid.", visual: "panels", image: "/projects/hybrid-upgrade.webp" },
  { name: "Commercial Rooftop", location: "Jharkhand", capacity: "On-grid", savings: "Lower daytime bills", tag: "Commercial", desc: "Rooftop solar for a commercial building.", visual: "dusk", image: "/projects/commercial-rooftop.webp" },
  { name: "Industrial Shed Plant", location: "Jharkhand", capacity: "On-grid", savings: "Lower power cost", tag: "Industrial", desc: "Shed-mounted plant for a factory.", visual: "panels", image: "/projects/industrial-plant.webp" },
  { name: "Solar Water Pump", location: "Jharkhand", capacity: "Solar pump", savings: "Zero diesel cost", tag: "Solar Pumping", desc: "Solar irrigation for a farm.", visual: "field", image: "/projects/water-pump.webp" },
  { name: "Solar Street Lights", location: "Jharkhand", capacity: "LED", savings: "No electricity bill", tag: "Government", desc: "All-in-one solar street lighting.", visual: "dusk" },
];

// From the live solarastral.com installation process.
export const PROCESS = [
  { title: "Free Consultation", desc: "Discuss your energy requirements, budget and solar goals with our experts." },
  { title: "Site Survey", desc: "Our engineers inspect your property, roof orientation and available installation space." },
  { title: "Energy Assessment", desc: "We analyse your electricity consumption to recommend the ideal solar capacity." },
  { title: "Customized Proposal", desc: "A transparent quotation with system design, estimated savings, ROI and project timeline." },
  { title: "Engineering & Design", desc: "Detailed structural design, electrical drawings and material planning." },
  { title: "Installation", desc: "Professional installation using premium components and certified engineering practices." },
  { title: "Testing & Commissioning", desc: "Comprehensive system testing and commissioning, plus subsidy and net-metering approvals." },
  { title: "Handover & Support", desc: "Project handover, training, warranty documentation and long-term technical support." },
];

export const IMPACT = [
  { tag: "Cost Efficiency", title: "Lower Operating Expenses", value: "70-90%", desc: "Typical reduction in monthly electricity bills for homes and businesses that switch to solar.", img: "/stock/impact-1.webp", alt: "Astral Solar rooftop array at golden hour", link: "/solar-calculator", linkLabel: "Calculate your savings" },
  { tag: "Sustainability", title: "Reduce Carbon Footprint", value: "~1.2 t", desc: "CO₂ avoided per kW of solar every year — a 5 kW home saves about 6 tonnes annually.", img: "/stock/impact-2.webp", alt: "Astral Solar utility-scale solar plant among green fields", link: "/technology", linkLabel: "Why solar" },
  { tag: "Long-Term Value", title: "Increase Property Value", value: "25 yr", desc: "Of predictable, nearly free power — solar homes and facilities command higher resale value.", img: "/stock/impact-3.webp", alt: "Home with a rooftop solar system", link: "/projects", linkLabel: "See our projects" },
];

// Verbatim Google reviews; truncated ones end with "…" at the last full sentence shown on Google.
export const TESTIMONIALS: { quote: string; name: string; detail?: string }[] = [
  { name: "Arjun Kumar", detail: "8 kW Hybrid System", quote: "I got an 8KW Hybrid Solar Power Plant installed from Astral Solar and Engineering with Hybrid Inverter, Lithium Battery and Solar Panels. All components are of premium quality. …" },
  { name: "Saurav Rath", detail: "Hybrid Rooftop System", quote: "Had a smooth and hassle-free experience getting Hybrid Solar rooftop system installed. The team handled everything from the initial site inspection and paperwork. Professional, efficient, and great customer support. Highly recommended if you are looking to switch to clean energy!" },
  { name: "Minhaj Alam", quote: "Astral Solar and Engineering se solar power plant lagwaya hai. Team ka kaam kaafi achha laga. Staff ne poori information di aur jo bhi doubt tha, sab properly samjhaya. Installation bhi time par aur achhe se kiya. Overall service se hum kaafi satisfied hain. Solar plant lagwane ke liye achhi company hai." },
  { name: "Edward Kiro", quote: "Excellent service, timely completion, most affordable rates in the market. Thanks to ASTRAL SOLAR AND ENGINEERING" },
  { name: "Tajdar", quote: "Excellent experience with Astral Solar and Engineering. The team is professional, knowledgeable, and very supportive throughout the process. Their work quality is impressive, and they explain everything clearly. …" },
  { name: "Ashu Gupta", quote: "Inverter aur battery dono genuine mile. Delivery fast thi aur packing bhi safe thi. Overall great experience." },
  { name: "Mayank Choudhary", quote: "I recently hired Astral Solar and Engineering to install a solar panel system at my house in my hometown. Because I currently live away from home, I had to coordinate the entire project remotely. …" },
  { name: "OnGeeks", quote: "Astral Solar and Engineering genuinely quality-focused solar company hai. Inki pricing reasonable hai, lekin product quality aur service premium level ki hai. …" },
  { name: "Nitesh Saw", quote: "Ranchi ka best solar installer" },
];

