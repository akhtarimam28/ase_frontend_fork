// Photo-based "See it live" scenes. Coordinates are % of the photo (0–100).
export type Flow = { d: string; color: string; when?: "day" | "night" };
export type Hotspot = { x: number; y: number; label: string; sub?: string; step: number };
export type LiveScene = {
  slug: string;
  title: string;
  tag: string;
  photo: string;
  aspect: number; // photo width / height
  nightToggle: boolean;
  steps: string[];
  hotspots: Hotspot[];
  flows: Flow[];
};

const SOLAR = "#38bdf8"; // DC solar: cyan, like the reference
const AC = "#fbbf24";
const BATT = "#22c55e";
const WATER = "#60a5fa";
const HOT = "#fb923c";
const GRID = "#e2e8f0";

export const SCENES: LiveScene[] = [
  {
    slug: "on-grid-solar-systems",
    title: "On-Grid Solar System",
    tag: "Bill reduce",
    photo: "/stock/on-grid.webp",
    aspect: 1.5,
    nightToggle: true,
    steps: ["Roof panels turn sunlight into DC power", "Inverter converts it to AC for your home", "Extra power goes to the grid — meter runs backwards"],
    hotspots: [
      { x: 58, y: 36, label: "Rooftop solar panels", sub: "Tier-1 Mono PERC", step: 0 },
      { x: 84, y: 62, label: "Grid-tie inverter", sub: "DC → AC for the home", step: 1 },
      { x: 94, y: 80, label: "Net meter → grid", sub: "Exports extra power", step: 2 },
    ],
    flows: [
      { d: "M62 38 L82 38 L82 62", color: SOLAR, when: "day" },
      { d: "M82 64 L82 72 L58 72", color: AC },
      { d: "M84 64 L94 64 L94 80", color: BATT, when: "day" },
      { d: "M94 80 L94 66 L84 66", color: GRID, when: "night" },
    ],
  },
  {
    slug: "hybrid-solar-systems",
    title: "Hybrid Solar System",
    tag: "Bill reduce + battery backup",
    photo: "/stock/hybrid.webp",
    aspect: 1.5,
    nightToggle: true,
    steps: ["Panels power your home by day", "Surplus charges the Deye lithium battery", "Battery runs your home at night & in power cuts"],
    hotspots: [
      { x: 58, y: 44, label: "Rooftop solar panels", sub: "Tier-1 Mono PERC", step: 0 },
      { x: 50, y: 76, label: "Hybrid inverter + battery", sub: "Charges by day", step: 1 },
      { x: 80, y: 76, label: "Backup to home", sub: "Night & power cuts", step: 2 },
    ],
    flows: [
      { d: "M46 50 L46 74 L50 74", color: SOLAR, when: "day" },
      { d: "M50 76 L62 76", color: BATT, when: "day" },
      { d: "M62 78 L50 78", color: BATT, when: "night" },
      { d: "M54 74 L80 74", color: AC },
    ],
  },
  {
    slug: "off-grid-solar-systems",
    title: "Off-Grid Solar System",
    tag: "Battery backup system",
    photo: "/stock/off-grid.webp",
    aspect: 1.5,
    nightToggle: true,
    steps: ["No grid needed — panels charge a battery bank", "Inverter supplies AC power to the home", "Battery keeps lights on after sunset"],
    hotspots: [
      { x: 40, y: 44, label: "Ground-mount solar array", sub: "No grid needed", step: 0 },
      { x: 68, y: 80, label: "Battery bank", sub: "Stores the day's energy", step: 1 },
      { x: 90, y: 80, label: "Off-grid inverter", sub: "Powers the home 24×7", step: 2 },
    ],
    flows: [
      { d: "M30 56 L30 80 L66 80", color: SOLAR, when: "day" },
      { d: "M70 82 L88 82", color: BATT },
      { d: "M90 78 L90 60", color: AC },
    ],
  },
  {
    slug: "rooftop-solar-systems",
    title: "Rooftop Solar System",
    tag: "RCC, tin-shed & elevated roofs",
    photo: "/stock/rooftop.webp",
    aspect: 1.333,
    nightToggle: false,
    steps: ["Elevated structure keeps the roof usable", "Panel rows are angled for maximum sun", "Power feeds the building through the inverter"],
    hotspots: [
      { x: 25, y: 72, label: "Commercial panel rows", sub: "Angled for maximum sun", step: 0 },
      { x: 48, y: 82, label: "Elevated GI structure", sub: "Roof stays usable", step: 1 },
      { x: 88, y: 90, label: "To building inverter", sub: "Feeds the whole building", step: 2 },
    ],
    flows: [
      { d: "M14 78 L62 78 L62 90 L88 90", color: SOLAR },
    ],
  },
  {
    slug: "solar-energy-storage-battery-systems",
    title: "Solar Energy Storage",
    tag: "Lithium battery storage",
    photo: "/products/showcase/battery.webp",
    aspect: 1.333,
    nightToggle: false,
    steps: ["Inverter sends spare solar power to storage", "Battery box protects and routes the charge", "Lithium stack stores it for whenever you need it"],
    hotspots: [
      { x: 88, y: 38, label: "Hybrid inverter", sub: "Manages charge & discharge", step: 0 },
      { x: 20, y: 30, label: "Lithium battery module", sub: "LiFePO4 · smart BMS", step: 1 },
      { x: 20, y: 70, label: "Expandable stack", sub: "Add modules anytime", step: 2 },
    ],
    flows: [
      { d: "M88 0 L88 16", color: SOLAR },
      { d: "M80 40 L46 40 L46 30 L30 30", color: BATT },
      { d: "M46 40 L46 70 L30 70", color: BATT },
      { d: "M88 58 L88 66", color: AC },
    ],
  },
  {
    slug: "solar-vfd-system",
    title: "Solar VFD System",
    tag: "Run existing pumps on solar",
    photo: "/stock/vfd.webp",
    aspect: 1.333,
    nightToggle: false,
    steps: ["Panels feed DC power to the solar drive", "Drive converts it to variable-frequency AC", "Your existing motor runs on sunlight — no diesel"],
    hotspots: [
      { x: 40, y: 48, label: "Solar array", sub: "DC power from the field", step: 0 },
      { x: 62, y: 80, label: "Solar VFD", sub: "MPPT · soft start", step: 1 },
      { x: 86, y: 88, label: "To your pump motor", sub: "Speed follows the sun", step: 2 },
    ],
    flows: [
      { d: "M30 62 L30 80 L60 80", color: SOLAR },
      { d: "M64 82 L64 88 L86 88", color: AC },
    ],
  },
  {
    slug: "solar-pumping-system",
    title: "Solar Pumping System",
    tag: "Solar water pumps · PM-KUSUM",
    photo: "/solutions/pumping.webp",
    aspect: 1.594,
    nightToggle: false,
    steps: ["Panels power the pump controller", "Pump lifts water from the source", "Water irrigates the field all day — zero diesel"],
    hotspots: [
      { x: 82, y: 70, label: "Solar pump controller", sub: "Runs on sunlight", step: 0 },
      { x: 56, y: 56, label: "Pump outlet", sub: "Surface / submersible", step: 1 },
      { x: 24, y: 42, label: "Free irrigation", sub: "PM-KUSUM subsidy", step: 2 },
    ],
    flows: [
      { d: "M82 70 Q70 62 56 56", color: SOLAR },
      { d: "M56 56 Q44 40 30 38 Q20 38 12 42", color: WATER },
    ],
  },
  {
    slug: "solar-street-light",
    title: "Solar Street Light",
    tag: "Roads, campuses & societies",
    photo: "/solutions/street-light.webp",
    aspect: 1.5,
    nightToggle: true,
    steps: ["Top panel charges the battery by day", "Light sensor switches on at dusk", "LED lights the road all night, no wiring"],
    hotspots: [
      { x: 66, y: 40, label: "Solar panel", sub: "Charges by day", step: 0 },
      { x: 67, y: 62, label: "Lithium battery", sub: "Inside the pole box", step: 1 },
      { x: 48, y: 56, label: "LED lamp", sub: "Auto dusk-to-dawn", step: 2 },
    ],
    flows: [
      { d: "M96 4 Q82 18 67 38", color: SOLAR, when: "day" },
      { d: "M66 46 Q60 50 50 56", color: BATT, when: "night" },
    ],
  },
  {
    slug: "solar-water-heater",
    title: "Solar Water Heater",
    tag: "Hot water from the sun",
    photo: "/solutions/water-heater.webp",
    aspect: 1.5,
    nightToggle: false,
    steps: ["Evacuated tubes absorb solar heat", "Hot water rises into the insulated tank", "Hot water flows to your taps, no electricity"],
    hotspots: [
      { x: 62, y: 62, label: "Evacuated tubes", sub: "Absorb heat even in winter", step: 0 },
      { x: 66, y: 46, label: "Insulated tank", sub: "Keeps water hot overnight", step: 1 },
      { x: 90, y: 88, label: "Hot water outlet", sub: "To bathroom & kitchen", step: 2 },
    ],
    flows: [
      { d: "M60 70 Q62 58 66 48", color: HOT },
      { d: "M72 46 Q86 64 92 92", color: HOT },
    ],
  },
];
