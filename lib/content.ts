/**
 * All page content in one place. Sections, JSON-LD and /llms.txt read from here,
 * so facts stay consistent everywhere (important for SEO and AI answer engines).
 */

export const img = (name: string) => `/images/${name}`;
export const vid = (name: string) => `/video/${name}`;

export const nav = [
  { href: "#overview", label: "Overview" },
  { href: "#residences", label: "Residences" },
  { href: "#masterplan", label: "Master Plan" },
  { href: "#floorplans", label: "Floor Plans" },
  { href: "#amenities", label: "Amenities" },
  { href: "#location", label: "Location" },
] as const;

/** Hero stats bar (land area, units and sizes as registered with TS RERA) */
export const heroStats = [
  { value: "4.05", label: "Acres" },
  { value: "456", label: "Residences" },
  { value: "G+64", label: "Twin towers" },
  { value: "3,600+", label: "Sq. ft homes" },
  { value: "2.4 Lakh", label: "Sq. ft amenities" },
];

export const marquee = [
  "Hyderabad's first signature branded residence",
  "Twin 65-storey towers · approx. 800 ft",
  "Sky bridge at the 28th floor",
  "The Trump Club",
  "Floating cantilever sky deck",
  "All corner residences",
  "Facing the 3.29-acre HMDA park",
  "TS RERA approved",
];

export const overviewFacts = [
  { value: "4.05", label: "Acres" },
  { value: "G+64", label: "Floors" },
  { value: "456", label: "Homes" },
  { value: "270°", label: "Park views" },
];

export const highlights = [
  { icon: "Building2", title: "South India's tallest twin towers", text: "Two 65-storey glass towers, approx. 800 ft, crowned in gold over the Financial District skyline." },
  { icon: "SquareStack", title: "Sky bridge & Trump Club", text: "A suspended sky bridge at the 28th floor, with the Trump Club — a landscaped club floor spanning both towers." },
  { icon: "LayoutGrid", title: "All corner residences", text: "Every home is a corner unit with floor-to-ceiling glass façades on two sides." },
  { icon: "Trees", title: "270° green vistas", text: "Unobstructed views across the 3.29-acre HMDA park and the city beyond." },
  { icon: "MoveVertical", title: "Private lift foyers", text: "A private elevator landing opens directly into each residence's entrance foyer." },
  { icon: "Gem", title: "Italian marble · 12 & 24-ft ceilings", text: "Imported Italian marble throughout, with grand 12-ft and double-height 24-ft volumes." },
];

/** Master plan pins — positions are % of the plan image. Re-position once the brochure master plan is supplied. */
export const masterPlan = [
  { n: 1, label: "Tower A", x: 22, y: 50 },
  { n: 2, label: "Tower B", x: 78, y: 50 },
  { n: 3, label: "Sky bridge (28th floor) & Trump Club", x: 50, y: 44 },
  { n: 4, label: "Clubhouse", x: 36, y: 30 },
  { n: 5, label: "Arrival plaza & drop-off", x: 50, y: 84 },
  { n: 6, label: "Landscaped podium", x: 63, y: 28 },
  { n: 7, label: "HMDA park (3.29 ac)", x: 88, y: 16 },
  { n: 8, label: "Golden Mile Road", x: 10, y: 88 },
];

export const masterPlanStats = [
  { value: "4.05", label: "Acres" },
  { value: "2", label: "Towers · G+64" },
  { value: "456", label: "Residences" },
  { value: "2.4 L", label: "Sq. ft amenities" },
  { value: "3.29", label: "Acre park frontage" },
];

/** Residence types as registered with TS RERA (P02400010871): saleable sizes and unit counts. */
export const residences = [
  {
    key: "3.5bhk",
    tag: "3.5 BHK Residence",
    name: "3.5 BHK",
    em: "Residence",
    from: 3600,
    to: 3600,
    units: 96,
    clip: "bedroom",
    alt: "3.5 BHK residence master bedroom with skyline view",
    line: "Corner residence · dual glass façade",
    points: ["Corner unit with dual-side floor-to-ceiling glass", "Cantilevered balcony with skyline views", "Imported Italian marble throughout", "Multi-zone climate control"],
  },
  {
    key: "4bhk",
    tag: "4 BHK Suite",
    name: "4 BHK",
    em: "Suite",
    from: 4200,
    to: 4200,
    units: 100,
    clip: "suite",
    alt: "4 BHK suite bedroom with floor-to-ceiling glass",
    line: "Private lift foyer · high-floor vistas",
    points: ["Private elevator landing foyer", "Dual-side glass façade", "Master suite with walk-in wardrobe", "Panoramic Financial District views"],
  },
  {
    key: "4.5bhk",
    tag: "4.5 BHK Grand Residence",
    name: "4.5 BHK",
    em: "Grand Residence",
    from: 4800,
    to: 5800,
    units: 227,
    clip: "living",
    alt: "4.5 BHK grand residence double-height living room",
    line: "Grand living volumes · sunset vistas",
    points: ["Grand double-height living volume", "Bespoke designer kitchens & baths", "Family lounge and study", "Panoramic sunset views over the district"],
  },
  {
    key: "6bhk",
    tag: "6 BHK Sky Duplex",
    name: "6 BHK",
    em: "Sky Duplex",
    from: 5300,
    to: 12250,
    units: 33,
    clip: "skyline",
    alt: "6 BHK sky duplex living room overlooking the skyline",
    line: "Duplex living · only 33 residences",
    points: ["Duplex layouts with private open terrace", "Dual-height living & formal dining", "Custom spatial architecture & finishes", "Only 33 sky duplexes"],
  },
] as const;

export const commonFeatures = ["All corner units", "Private lift foyer", "Italian marble", "12-ft & 24-ft ceilings", "Skyline vistas", "Dual glass façade"];

/**
 * Floor plans. Sizes and unit counts are as registered with TS RERA.
 * Room lists are INDICATIVE — replace with brochure plans (images go in /public/images/plans/).
 */
export const floorPlans = [
  {
    name: "3.5 BHK",
    em: "Residence",
    size: 3600,
    sizeLabel: "3,600",
    units: 96,
    meta: "Corner residence · park side",
    rooms: ["Private lift foyer", "Living & dining", "Cantilevered balcony", "Master suite + walk-in", "2 bedrooms with baths", "Study (0.5)", "Kitchen + utility", "Staff room"],
    svg: '<rect x="10" y="10" width="380" height="280"/><path d="M10 130h140M150 10v170M150 180H10M240 10v120M240 130h150M310 130v160M150 230h100M240 180v110"/><path d="M60 290v-14M110 290v-14" stroke-width="3"/>',
  },
  {
    name: "4 BHK",
    em: "Suite",
    size: 4200,
    sizeLabel: "4,200",
    units: 100,
    meta: "Private lift foyer · 12-ft ceilings",
    rooms: ["Private lift foyer", "Living & dining", "Cantilevered balcony", "Master suite + walk-in", "3 bedrooms with baths", "Kitchen + utility", "Staff room", "Powder room"],
    svg: '<rect x="10" y="10" width="380" height="280"/><path d="M10 120h150M160 10v180M160 190H10M250 10v120M250 130h140M300 130v160M160 240h140M200 190v100"/><path d="M60 290v-14M110 290v-14" stroke-width="3"/>',
  },
  {
    name: "4.5 BHK",
    em: "Grand Residence",
    size: 4800,
    sizeLabel: "4,800–5,800",
    units: 227,
    meta: "Grand living · sunset side",
    rooms: ["Private lift foyer", "Grand living & formal dining", "Family lounge", "Master suite + dressing", "3 bedrooms with baths", "Study (0.5)", "Bespoke kitchen + utility", "Staff room"],
    svg: '<rect x="10" y="10" width="380" height="280"/><path d="M10 100h120M130 10v280M130 200H10M220 10v90M220 100h170M300 100v190M130 160h170M220 160v130M10 250h120"/><path d="M60 290v-14M260 290v-14" stroke-width="3"/>',
  },
  {
    name: "6 BHK",
    em: "Sky Duplex",
    size: 5300,
    sizeLabel: "5,300–12,250",
    units: 33,
    meta: "Duplex · private sky terrace",
    rooms: ["Private lift foyer", "Dual-height living", "Formal dining", "Private sky terrace", "Master suite + lounge", "5 bedrooms with baths", "Show kitchen + prep kitchen", "Home office / library"],
    svg: '<rect x="10" y="10" width="380" height="280"/><path d="M10 90h110M120 10v280M120 180H10M210 10v170M210 180h180M290 10v170M120 230h90M210 180v110M300 180v110"/><path d="M330 30h40v40h-40z" stroke-dasharray="4 4"/><path d="M60 290v-14M250 290v-14" stroke-width="3"/>',
  },
];


/** Pricing calculator: saleable sizes registered with TS RERA, per residence type (sq. ft) */
export const calcConfigs = [
  { key: "3.5bhk", label: "3.5 BHK", sub: "Residence", sizes: [3600] },
  { key: "4bhk", label: "4 BHK", sub: "Suite", sizes: [4200] },
  { key: "4.5bhk", label: "4.5 BHK", sub: "Grand Residence", sizes: [4800, 5000, 5800, 6600] },
  { key: "6bhk", label: "6 BHK", sub: "Sky Duplex", sizes: [5300, 6200, 6250, 6500, 7500, 8500, 8600, 8750, 9000, 10000, 10650, 10750, 12000, 12250] },
];

export const paymentPlan = [
  { pct: 10, label: "EOI booking" },
  { pct: 10, label: "Within 30 days" },
  { pct: 10, label: "Foundation" },
  { pct: 50, label: "Slabs" },
  { pct: 10, label: "Façade" },
  { pct: 10, label: "Handover" },
];

export const clubIcons = [
  { icon: "Waves", label: "Infinity pool" },
  { icon: "Layers", label: "Sky deck" },
  { icon: "Dumbbell", label: "Fitness centre" },
  { icon: "Flower2", label: "Spa & wellness" },
  { icon: "Utensils", label: "Sky dining" },
  { icon: "Film", label: "Private theatre" },
  { icon: "PartyPopper", label: "Banquet hall" },
  { icon: "Gamepad2", label: "Indoor games" },
  { icon: "ToyBrick", label: "Kids' play" },
];

export const amenities = [
  "Floating cantilever sky deck",
  "Temperature-controlled infinity pool",
  "5-star double-height lobby",
  "Sky lounge & dining",
  "Glass observation deck",
  "Fitness centre",
  "Spa & wellness",
  "Private theatre",
  "Banquet hall",
  "Indoor games",
  "Kids' play area",
  "Landscaped podium",
];

export const signature = [
  { icon: "SquareStack", title: "Cantilever sky lounges", text: "Private lounges suspended above the city." },
  { icon: "CircleDot", title: "Glass observation decks", text: "Uninterrupted views to the horizon." },
  { icon: "Wine", title: "Luxury sky dining", text: "Private dining with the skyline at your table." },
];

export const travelTiers = [
  { time: "Next door", sub: "Immediate", places: ["Golden Mile Road", "Neopolis SEZ", "Kokapet commercial hub"] },
  { time: "10–15", sub: "Minutes", places: ["Financial District, Nanakramguda", "Gachibowli IT corridor", "ORR Junction"] },
  { time: "15–25", sub: "Minutes", places: ["Oakridge & Rockwell international schools", "Continental & AIG hospitals", "Knowledge City, Raidurg"] },
  { time: "30–35", sub: "Minutes", places: ["Rajiv Gandhi International Airport", "HITEC City & Inorbit Mall", "Jubilee Hills / Banjara Hills"] },
];

export const legacy = [
  { year: 2014, city: "Mumbai", area: "Worli", text: "78-storey golden glass oceanfront tower.", image: "legacy-mumbai.jpg" },
  { year: 2016, city: "Pune", area: "Kalyani Nagar", text: "India's pioneer Trump residence, twin black glass towers.", image: "legacy-pune.jpg" },
  { year: 2021, city: "Delhi NCR", area: "Golf Course Ext. Road", text: "Twin 50-storey towers with a glass-walled sky club.", image: "legacy-gurgaon.jpg" },
  { year: 2023, city: "Kolkata", area: "EM Bypass", text: "38-storey bronze glass tower with rooftop infinity pool.", image: "legacy-kolkata.jpg" },
  { year: 2026, city: "Hyderabad", area: "Kokapet", text: "Twin 65-storey flagship joined by a sky bridge at the 28th floor.", image: "legacy-hyderabad.jpg", now: true },
];

export const values = [
  { title: "Globally recognised", text: "A signature branded residence carrying global prestige and international architecture." },
  { title: "Prime location", text: "Golden Mile Road, Kokapet — among Hyderabad's highest-performing micro-markets." },
  { title: "Limited inventory", text: "Only 456 ultra-luxury residences across twin towers — privacy and scarcity value." },
  { title: "High appreciation", text: "Investment potential driven by Kokapet–Neopolis growth and trophy-property status." },
];

export const faqs = [
  {
    q: "Where is Trump Towers Hyderabad located?",
    a: "On Golden Mile Road, Kokapet, Hyderabad, Telangana 500075 — in the high-growth corridor next to Neopolis SEZ and ORR Junction, minutes from the Financial District and Gachibowli.",
  },
  {
    q: "What is the starting price?",
    a: "Residences start from ₹5.83 Cr onwards — a 3,600 sq. ft 3.5 BHK at the priority EOI rate of ₹16,200/sq. ft, against a standard launch price of ₹17,000/sq. ft. Prices exclude statutory charges and taxes.",
  },
  {
    q: "Has Trump Towers Hyderabad launched?",
    a: "Yes. Trump Towers Hyderabad was launched on Golden Mile Road, Kokapet in August 2026 by Tribeca Developers in collaboration with Ira Realty, after receiving TS RERA registration. Expressions of Interest are open, with early registrants getting priority allocation ahead of the formal sales launch.",
  },
  {
    q: "Is the project TS RERA approved?",
    a: "Yes. Trump Towers Hyderabad is registered with TS RERA under registration no. P02400010871 (promoter: IRA The Edge Developers LLP), with HMDA plan approval no. 003115/HMDA/00896/SWBP/SKP1/2025. Details are available on rera.telangana.gov.in.",
  },
  {
    q: "When is the possession / completion date?",
    a: "As registered with TS RERA, the proposed date of completion is 15 September 2031. The project comprises two 65-storey towers with four basement levels.",
  },
  {
    q: "What configurations and sizes are available?",
    a: "As registered with TS RERA: 3.5 BHK residences of 3,600 sq. ft (96 homes), 4 BHK suites of 4,200 sq. ft (100), 4.5 BHK grand residences of 4,800–5,800 sq. ft (227) and 6 BHK sky duplexes of 5,300–12,250 sq. ft (33) — 456 residences in all.",
  },
  {
    q: "What amenities are offered?",
    a: "A 2.4 lakh sq. ft clubhouse and sky-amenity programme, including Hyderabad's first floating cantilever sky deck, a temperature-controlled infinity pool, a 5-star double-height lobby, sky lounge and dining, fitness, spa and more.",
  },
  {
    q: "How do I submit an Expression of Interest (EOI)?",
    a: "Register your interest using the enquiry form. Our team will share the EOI process; the EOI amount is adjusted against your final booking.",
  },
];

/** Enquiry form options — unit types with TS RERA sizes, and budget bands (EOI values span ₹5.83–19.84 Cr) */
export const unitOptions = ["3.5 BHK · 3,600 SFT", "4 BHK · 4,200 SFT", "4.5 BHK · 4,800–5,800 SFT", "6 BHK Duplex · 5,300–12,250 SFT"];
export const budgetOptions = ["₹5.5 – 7 Cr", "₹7 – 9 Cr", "₹9 – 12 Cr", "₹12 – 16 Cr", "₹16 Cr +"];

/** ₹ formatting used by the EOI calculator */
export function inr(v: number) {
  return v >= 1e7 ? `₹${(v / 1e7).toFixed(2)} Cr` : `₹${Math.round(v / 1e5)} L`;
}
export const fmt = (n: number) => n.toLocaleString("en-IN");
