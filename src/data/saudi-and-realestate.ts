export const SAUDI_VALUES = [
  { ar: "الأمانة", title: "Amanah — Trust", text: "We safeguard your interests as our own — the foundation of every engagement." },
  { ar: "إحسان", title: "Ihsan — Excellence", text: "We pursue perfection in every document, deadline and detail." },
  { ar: "شورى", title: "Shura — Consultation", text: "We advise through dialogue — the Gulf tradition of seeking counsel before acting." },
  { ar: "كرم", title: "Karam — Hospitality", text: "We welcome every partner like a guest — with warmth, generosity and respect." },
];

export const SAUDI_PILLARS = [
  { icon: "file", image: "/images/saudi/formation.jpg", title: "Company Formation & Licensing", text: "Full incorporation for local and foreign investors, with up to 100% foreign ownership in eligible activities.", items: ["Drafting and notarisation of Articles of Association", "Commercial Registration (CR) and MISA investment licenses", "National Address registration and municipal permits", "Management of executive offices and administrative incubators."] },
  { icon: "landmark", image: "/images/saudi/government.jpg", title: "Government Relations & Compliance", text: "Day-to-day liaison with every agency your business touches.", items: ["Moqeem and Qiwa platform management", "ZATCA registration: Zakat, VAT and income tax", "GOSI, payroll and Saudization (Nitaqat) compliance", "Chamber of Commerce membership and attestations", "Coordination with the Ministry of Foreign Affairs and the Ministry of Investment."] },
  { icon: "compass", image: "/images/saudi/advisory.jpg", title: "Business Advisory & Consultancy", text: "Strategy and analysis that de-risk your Saudi entry.", items: ["Market entry strategy and feasibility studies", "Administrative, legal and accounting consulting", "Marketing plans and corporate identity for startups and existing companies."] },
  { icon: "idcard", image: "/images/saudi/culture.jpg", title: "PRO & Concierge Services", text: "Personal, attentive handling of every administrative matter.", items: ["Work visas, Iqama issuance and renewals", "Family visit services and dependents' affairs", "Medical and vehicle insurance arrangements"] },
  { icon: "ship", image: "/images/saudi/trade.jpg", title: "Trade, Import & Export", text: "Moving goods into and out of the Kingdom, without friction.", items: ["Customs clearance and documentation", "Logistics and freight coordination", "SABER product conformity and import permits", "Sector solutions across construction and industry"] },
  { icon: "users", image: "/images/saudi/hero.jpg", title: "General Consultancy", text: "One dedicated consultant across the lifetime of your engagement.", items: ["End-to-end guidance across setup, licensing and growth", "Coordinated advice across ministries and agencies", "Single point of contact, in Arabic, English or French"] },
];

export const SAUDI_JOURNEY = [
  { title: "Initial Consultation", text: "A majlis-style discovery session over Arabic coffee — objectives, activity and structure." },
  { title: "Document Preparation", text: "We prepare, translate and notarise every document to Saudi standards." },
  { title: "Government Submission", text: "Applications filed with MISA, CR, ZATCA and the Chamber — tracked daily." },
  { title: "License Issuance", text: "We collect your registrations and hand you a complete, compliant file." },
  { title: "Account Setup", text: "Bank accounts, payroll, GOSI, Moqeem, Qiwa and national address activation." },
  { title: "Ongoing Support", text: "Continuous compliance, renewals and advisory for as long as you operate." },
];

export const SAUDI_DRIVERS = [
  { icon: "chart", title: "MENA's Largest Economy", text: "The Kingdom anchors the region's trade, energy and investment flows." },
  { icon: "compass", title: "Vision 2030 Transformation", text: "Unprecedented reforms opening sector after sector to international capital." },
  { icon: "badge", title: "100% Foreign Ownership Reforms", text: "Full ownership is now permitted in most sectors — without a local partner." },
  { icon: "globe", title: "Gateway to Three Continents", text: "A strategic hub linking the markets of Asia, Europe and Africa." },
  { icon: "moon", title: "Hajj & Umrah Economy", text: "A year-round visitor economy welcoming millions of pilgrims to Makkah and Madinah." },
  { icon: "building", title: "Giga-Projects Era", text: "NEOM, Qiddiya, Diriyah Gate and more are reshaping the investment landscape." },
];

export const GULF_ETIQUETTE = [
  { icon: "sofa", title: "Majlis & Hospitality", text: "Business begins with relationships — unhurried conversation over Arabic coffee and dates." },
  { icon: "coffee", title: "Gahwa & Dates", text: "Serving gahwa is a gesture of welcome; accepting it honours your host." },
  { icon: "calendar", title: "Business Week & Ramadan", text: "The Gulf workweek runs Sunday to Thursday, and rhythms adapt during Ramadan." },
  { icon: "handshake", title: "Relationship First", text: "Trust is earned before contracts are signed — patience is a virtue in negotiation." },
];

/**
 * CEO briefing. Set `media.src` to a file in /public (or a CDN URL) and the
 * card automatically shows a player ahead of the written chapters.
 */
export const CEO_BRIEFING: { media: { kind: "video" | "audio"; src: string; poster?: string } | null; takeaways: string[]; chapters: { title: string; text: string }[] } = {
  media: null,
  takeaways: ["Company formation & 100% ownership", "Government relations & PRO services", "Trade, customs & logistics solutions", "General consultancy for your full journey"],
  chapters: [
    { title: "Entering the market", text: "Foreign investors can hold up to 100% of a Saudi company in eligible activities. The route runs through a MISA registration, a commercial registration and a National Address, and we prepare each file from Makkah." },
    { title: "Staying compliant", text: "Once licensed, a company answers to ZATCA, GOSI, Qiwa and Moqeem. We manage those platforms, payroll and Saudization reporting so renewals are never missed." },
    { title: "Moving goods and people", text: "Work visas, Iqama and family visits sit alongside customs clearance, freight and SABER conformity. One consultant coordinates both." },
    { title: "Working the Saudi way", text: "Relationships come before contracts. We begin with a conversation over gahwa, agree the objective, then move quickly on paperwork." },
  ],
};

export const RE_BENCHMARKS = [
  { value: 8, suffix: "+", label: "Cities Covered" },
  { value: 1.2, prefix: "SAR ", suffix: "B", label: "Portfolio Value" },
  { value: 50, suffix: "+", label: "Projects" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const RE_SERVICES = [
  { icon: "compass", title: "Property Advisory & Brokerage", text: "Majlis-style consultations where we listen first — then match you with homes that fit your family, budget and ambitions." },
  { icon: "chart", title: "Investment & Market Entry", text: "Structured guidance for Saudi and international investors — from opportunity screening and feasibility to acquisition." },
  { icon: "building", title: "Property Management", text: "Complete care for your asset — maintenance, tenants and reporting — as if it were our own home." },
  { icon: "gauge", title: "Rental & Yield Management", text: "We optimise occupancy and rental returns while preserving your privacy and your tenants' comfort." },
  { icon: "file", title: "Documentation & Government Liaison", text: "Title, tenancy and registration paperwork handled end-to-end with the relevant authorities — with clarity at every step." },
  { icon: "sofa", title: "Design & Furnishing Curation", text: "Majlis, courtyard and interior curation that honours Saudi heritage with contemporary comfort." },
];
export const RE_SELL = [
  { title: "Professional Valuation", text: "Market-based valuation prepared by our Saudi desk, subject to physical assessment." },
  { title: "Premium Marketing", text: "Photography, film and listing placement across KGM's channels and partner network." },
  { title: "Qualified Buyers", text: "We match your asset to vetted buyers and investors — protecting your privacy throughout." },
  { title: "Negotiation & Closing", text: "Structured negotiation and transaction coordination with the relevant authorities." },
];
export const RE_VALUES = [
  { title: "KGM Verified Listings", text: "A property is marked verified only after our document and ownership review." },
  { title: "Majlis-Style Advisory", text: "Every engagement begins the Saudi way — we listen first, then guide with honesty." },
  { title: "Investment Intelligence", text: "Yield analysis, market data and clearly-labelled estimates on every investment asset." },
  { title: "Cross-Border Reach", text: "MISA-registered Saudi desk in Makkah with international investor relations." },
  { title: "End-to-End Delivery", text: "From discovery and viewing to transaction, handover and ongoing management." },
  { title: "Trust & Transparency", text: "Clear property IDs, listing status, verification dates and advisor accountability." },
];

export const CITIES = [
  { id: "riyadh", name: "Riyadh", count: 24, image: "dev-tower", match: ["riyadh"], note: "Corporate demand around KAFD and the northern districts." },
  { id: "jeddah", name: "Jeddah", count: 16, image: "dev-coastal", match: ["jeddah"], note: "Red Sea frontage, from the corniche to Obhur." },
  { id: "dammam", name: "Dammam & Khobar", count: 11, image: "architecture", match: ["dammam", "khobar"], note: "Eastern Province offices and Gulf-side homes." },
  { id: "makkah", name: "Makkah & Madinah", count: 9, image: "majlis", match: ["makkah", "madinah"], note: "The holy cities, with specific ownership conditions." },
  { id: "neom", name: "NEOM & AlUla", count: 6, image: "dev-future", match: ["neom"], note: "Long-horizon northwest projects with revised phasing." },
  { id: "diriyah", name: "Diriyah", count: 5, image: "community", match: ["diriyah"], note: "Najdi heritage quarter on the edge of the capital." },
];
export const CITY_NAMES: Record<string, string> = { riyadh: "Riyadh", jeddah: "Jeddah", dammam: "Dammam", khobar: "Khobar", makkah: "Makkah", madinah: "Madinah", neom: "NEOM", diriyah: "Diriyah" };
export const PROPERTY_TYPES = [
  { id: "villa", label: "Villa" }, { id: "apartment", label: "Apartment" }, { id: "townhouse", label: "Townhouse" },
  { id: "penthouse", label: "Penthouse" }, { id: "land", label: "Land" }, { id: "office", label: "Office" },
];
export const BUDGETS = [1_000_000, 2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000];
export const LIFESTYLES = [
  { id: "majlis", label: "Homes with Majlis" }, { id: "garden", label: "Private Gardens" }, { id: "family", label: "Family Compounds" },
  { id: "holy", label: "Holy Cities" }, { id: "executive", label: "Furnished Executive" },
];
export const AMENITIES: Record<string, string> = {
  pool: "Swimming Pool", smart: "Smart Home", parking: "Private Parking", maid: "Maid Room", driver: "Driver Room", garden: "Garden", majlis: "Majlis",
  security: "24/7 Security", gym: "Gym", elevator: "Elevator", balcony: "Balcony", rooftop: "Rooftop", ac: "Central A/C",
};
export const STATUS: Record<string, string> = { ready: "Ready", offplan: "Off-Plan", construction: "Under Construction", coming: "Coming Soon", selling: "Selling" };

export interface Property {
  id: string; title: string; district: string; city: string; type: string; purpose: string; price: number; perYear: boolean;
  beds: number; baths: number; area: number; grossYield: number | null; score: number | null; rent: number | null; status: string;
  featured: boolean; highlight: string; description: string; amenities: string[]; image: string;
}
/** Illustrative listings carried over from the legacy Al-Aqar catalogue. Not live offers. */
export const PROPERTIES: Property[] = [
  { id: "KGM-RYD-000123", title: "Contemporary Family Villa in Al Malqa", district: "Al Malqa", city: "riyadh", type: "villa", purpose: "buy", price: 5250000, perYear: false, beds: 5, baths: 7, area: 650, grossYield: 6.29, score: 8.7, rent: 330000, status: "ready", featured: true, highlight: "Private Garden & Smart Home", description: "A refined contemporary villa in the prestigious Al Malqa district of north Riyadh, designed around family privacy with an internal courtyard, formal majlis, private garden and full smart-home integration. Moments from King Salman Park and major business corridors.", amenities: ["pool","smart","parking","maid","driver","garden","majlis","security","ac"], image: "villa-golden" },
  { id: "KGM-RYD-000125", title: "Diriyah Heritage Villa", district: "Diriyah Gate", city: "riyadh", type: "villa", purpose: "buy", price: 6800000, perYear: false, beds: 6, baths: 8, area: 780, grossYield: 5.4, score: 8.9, rent: 367000, status: "construction", featured: true, highlight: "Najdi-Inspired Architecture", description: "An exceptional villa within the Diriyah Gate masterplan, blending Najdi architectural heritage with contemporary luxury — internal courtyards, mashrabiya screens, rooftop majlis and views toward At-Turaif.", amenities: ["pool","garden","majlis","maid","driver","security","rooftop","parking","ac"], image: "community" },
  { id: "KGM-KHO-00045", title: "Khobar Corniche Penthouse", district: "Al Corniche", city: "khobar", type: "penthouse", purpose: "buy", price: 4200000, perYear: false, beds: 4, baths: 5, area: 310, grossYield: 5.9, score: 8, rent: 248000, status: "ready", featured: true, highlight: "Full-Floor Gulf Views", description: "A full-floor penthouse on the Khobar corniche with wrap-around Gulf views, private elevator lobby, entertainment majlis and premium Italian kitchen.", amenities: ["elevator","majlis","smart","parking","security","balcony","ac"], image: "penthouse-interior" },
  { id: "KGM-RYD-000124", title: "KAFD Skyline Suite — Investment Grade", district: "KAFD", city: "riyadh", type: "apartment", purpose: "invest", price: 1850000, perYear: false, beds: 2, baths: 3, area: 140, grossYield: 7.1, score: 9.1, rent: 131000, status: "offplan", featured: false, highlight: "Financial District Views", description: "Premium two-bedroom suite in King Abdullah Financial District with strong corporate rental demand, concierge services and direct access to the KAFD metro hub. Off-plan with staged payment plan.", amenities: ["gym","smart","parking","security","elevator","ac"], image: "dev-tower" },
  { id: "KGM-JED-00087", title: "Red Sea Corniche Residence", district: "Al Shati", city: "jeddah", type: "apartment", purpose: "buy", price: 2450000, perYear: false, beds: 3, baths: 4, area: 210, grossYield: 5.8, score: 8.2, rent: 142000, status: "ready", featured: false, highlight: "Direct Sea View", description: "Elegant corniche-front residence in Jeddah's Al Shati district with panoramic Red Sea views, private beach club membership and hotel-grade building services.", amenities: ["pool","gym","parking","security","elevator","balcony","ac"], image: "dev-coastal" },
  { id: "KGM-NEO-00012", title: "NEOM Horizon Townhouse", district: "The Line District", city: "neom", type: "townhouse", purpose: "invest", price: 2900000, perYear: false, beds: 3, baths: 4, area: 260, grossYield: 8.2, score: 9.4, rent: 238000, status: "coming", featured: false, highlight: "Vision 2030 Giga-Project", description: "Early-access opportunity in a NEOM residential precinct. High projected capital appreciation aligned with giga-project delivery milestones. Registration of interest phase.", amenities: ["smart","gym","security","ac"], image: "dev-future" },
  { id: "KGM-DMM-00033", title: "Dammam Business Plaza — Grade A Offices", district: "Al Shatea", city: "dammam", type: "office", purpose: "invest", price: 5200000, perYear: false, beds: 0, baths: 4, area: 620, grossYield: 8.8, score: 8.5, rent: 458000, status: "ready", featured: false, highlight: "Fully Leased — 94% Occupancy", description: "Grade A commercial floor in Dammam's business corridor, fully leased to corporate tenants with staggered lease maturities and professional facilities management in place.", amenities: ["parking","security","elevator","ac"], image: "architecture" },
  { id: "KGM-MAK-00077", title: "Makkah Gateway Residence", district: "Al Nuzha", city: "makkah", type: "apartment", purpose: "rent", price: 68000, perYear: true, beds: 2, baths: 2, area: 120, grossYield: null, score: null, rent: null, status: "ready", featured: false, highlight: "10 Minutes to Al Haram", description: "Comfortable family residence in Al Nuzha with elegant majlis, close to Al Haram transport links. Annual family lease.", amenities: ["majlis","parking","security","elevator","ac"], image: "majlis" },
  { id: "KGM-RYD-000126", title: "Executive Compound Villa — Hittin", district: "Hittin", city: "riyadh", type: "villa", purpose: "rent", price: 280000, perYear: true, beds: 4, baths: 5, area: 480, grossYield: null, score: null, rent: null, status: "ready", featured: false, highlight: "Gated Community + Clubhouse", description: "Executive villa within a gated Hittin compound offering clubhouse, pools, gym and 24/7 security — ideal for families and corporate relocations.", amenities: ["pool","gym","garden","maid","security","parking","smart","ac"], image: "dev-villa" },
  { id: "KGM-JED-00088", title: "Obhur North Development Land", district: "Obhur North", city: "jeddah", type: "land", purpose: "invest", price: 9500000, perYear: false, beds: 0, baths: 0, area: 4200, grossYield: null, score: 8.8, rent: null, status: "ready", featured: false, highlight: "Mixed-Use Zoning", description: "Prime development parcel in Obhur North with mixed-use zoning, sea proximity and strong land-value momentum on the Jeddah coastal corridor.", amenities: [], image: "dev-coastal" },
  { id: "KGM-MDN-00021", title: "Madinah Serenity Apartments", district: "Qurban", city: "madinah", type: "apartment", purpose: "buy", price: 980000, perYear: false, beds: 3, baths: 3, area: 165, grossYield: 6, score: 7.6, rent: 59000, status: "ready", featured: false, highlight: "Family Community", description: "Well-appointed three-bedroom apartment in a family-oriented Qurban community with landscaped courtyards and nearby schools and mosques.", amenities: ["parking","security","elevator","balcony","ac"], image: "community" },
  { id: "KGM-RYD-000127", title: "Olaya Furnished Executive Apartment", district: "Al Olaya", city: "riyadh", type: "apartment", purpose: "rent", price: 145000, perYear: true, beds: 2, baths: 2, area: 135, grossYield: null, score: null, rent: null, status: "ready", featured: false, highlight: "Fully Furnished + Serviced", description: "Fully furnished serviced apartment in the heart of Olaya's business district — walking distance to Kingdom Centre, with housekeeping and concierge options.", amenities: ["gym","pool","smart","security","elevator","ac"], image: "penthouse-interior" },
];

export const DEVELOPMENTS = [
  { id: "al-noor", image: "villa-golden", name: "Al Noor Residences", city: "Riyadh", types: "Villas & Townhouses", from: 2_400_000, grossYield: null, score: null, status: "selling", completion: "Q4 2026", units: 184, text: "A gated villa community in north Riyadh designed around family privacy, shaded courtyards and a residents' club.", note: null },
  { id: "kafd-skyline", image: "dev-tower", name: "KAFD Skyline Suites", city: "Riyadh · KAFD", types: "Apartments & Penthouses", from: 1_850_000, grossYield: 7.1, score: 9.1, status: "selling", completion: "Q2 2027", units: 312, text: "Premium residences in King Abdullah Financial District with corporate leasing demand and metro connectivity.", note: null },
  { id: "red-sea-breeze", image: "dev-coastal", name: "Red Sea Breeze", city: "Jeddah", types: "Coastal Apartments", from: 1_450_000, grossYield: null, score: null, status: "construction", completion: "Q1 2027", units: 240, text: "Coastal living on the Jeddah corniche — beach club, marina promenade and resort amenities.", note: null },
  { id: "neom-horizon", image: "dev-future", name: "Horizon at NEOM", city: "NEOM · The Line District", types: "Townhouses & Apartments", from: 2_900_000, grossYield: 8.2, score: 9.4, status: "coming", completion: "2028+", units: 520, text: "Future-forward residences within the NEOM vision — registration of interest now open.", note: "Work on The Line has been reported as paused until after 2030. Treat this date as provisional." },
];

export const ADVISORS = [
  { initials: "FA", name: "Faisal Al-Harbi", role: "Head of Saudi Desk — Makkah Office", focus: "Investment & Market Entry", languages: "Arabic · English", areas: "Riyadh · Makkah · Jeddah", years: 12 },
  { initials: "NS", name: "Noura Al-Subaie", role: "Senior Property Advisor", focus: "Luxury Residential & Family Homes", languages: "Arabic · English", areas: "Riyadh · Diriyah", years: 9 },
  { initials: "IK", name: "Ibrahim Kura", role: "International Investor Relations", focus: "Cross-Border Acquisition & Advisory", languages: "English · Arabic · Hausa", areas: "Kingdom-wide · NEOM", years: 10 },
  { initials: "SA", name: "Sarah Al-Amoudi", role: "Property & Client Advisory", focus: "Leasing, Yield & Asset Care", languages: "Arabic · English", areas: "Jeddah · Dammam · Khobar", years: 8 },
];

export interface Insight { id: string; category: string; date: string; read: number; image: string; title: string; excerpt: string; body: { h: string; p: string }[]; sources: { label: string; url: string }[] }
const REGA_RENT = { label: "Real Estate General Authority: Riyadh rent provisions (Sept 2025)", url: "https://rega.gov.sa/en/media-center/news-announcements/in-line-with-hrh-crown-prince-s-directive-to-take-several-measures-to-achieve-balance-in-the-real-estate-sector-in-riyadh-approval-has-been-issued-for-regulatory-provisions-aimed-at-regulating-the-relationship-between-landlords-and-tenants/" };
const OWNERSHIP_LAW = { label: "Mondaq: New foreign ownership law in the Kingdom (July 2026)", url: "https://www.mondaq.com/saudiarabia/real-estate/1817672/new-foreign-ownership-law-in-the-kingdom-of-saudi-arabia" };
export const INSIGHTS: Insight[] = [
  {
    id: "riyadh-2027", category: "Riyadh", date: "2026-08-10", read: 8, image: "dev-tower", title: "Riyadh Residential Market: Momentum Into 2027",
    excerpt: "Population growth, corporate relocations and Vision 2030 infrastructure continue to support demand across north Riyadh districts.",
    body: [
      { h: "What is holding demand up", p: "Riyadh keeps drawing people for work. Regional headquarters, government entities and the financial district all pull salaried households toward the north of the city, where Al Malqa, Hittin and the districts around KAFD sit close to employment and schools. Metro access has added a second reason to pay for location." },
      { h: "Rents are frozen, so entry price matters more", p: "On 25 September 2025 the regulator suspended annual rent increases inside Riyadh's urban boundary for five years, for both homes and commercial space. A vacant unit that was let before is held at its last registered Ejar rent. A buyer can no longer rely on rental growth to repair a weak entry yield." },
      { h: "Foreign buyers now have a defined route", p: "The law on ownership by non-Saudis took effect in January 2026, and its regulations followed in mid-2026. Ownership is allowed inside designated zones, including parts of Riyadh. Non-Saudi transactions in the city carry a 2% regulator fee on top of the 5% transaction tax." },
      { h: "What we would check first", p: "Ask for the registered Ejar rent, not the asking rent. Confirm the plot falls inside an approved zone if the buyer is not Saudi. Compare completion dates with neighbouring launches, because several schemes reach handover in the same quarters of 2027." },
    ],
    sources: [REGA_RENT, OWNERSHIP_LAW],
  },
  {
    id: "rental-yields", category: "Investment", date: "2026-07-28", read: 11, image: "dev-coastal", title: "Understanding Rental Yields in Saudi Arabia",
    excerpt: "Gross versus net yield, occupancy assumptions and the operating costs investors most often underestimate.",
    body: [
      { h: "Gross yield is only a first filter", p: "Gross yield is annual rent divided by purchase price. A SAR 5,250,000 villa let at SAR 330,000 a year shows 6.29%. The figure is useful for ranking options, but it assumes a full year of rent and no costs." },
      { h: "Net yield is the decision number", p: "Take the same villa at 92% occupancy with an 8% management fee and SAR 25,000 of annual upkeep. Income falls to about SAR 254,000 and the net yield to roughly 4.8%. That gap is normal, and it is wider for furnished or serviced units." },
      { h: "Costs that are missed", p: "Investors tend to underestimate service charges in towers, air-conditioning replacement, void periods between family leases and the cost of refurnishing. Transaction tax and, for non-Saudi buyers, the regulator fee also belong in the purchase cost rather than in a footnote." },
      { h: "Rules that change the model", p: "Riyadh rents cannot be raised until September 2030 under the current freeze, so a five-year model for the capital should hold rent flat. Leases across the Kingdom renew automatically unless one party gives 60 days' notice, which affects any plan to sell with vacant possession." },
    ],
    sources: [REGA_RENT, OWNERSHIP_LAW],
  },
  {
    id: "giga-projects", category: "Market Trends", date: "2026-07-12", read: 9, image: "dev-future", title: "Giga-Projects and the New Saudi Property Map",
    excerpt: "How NEOM, Diriyah and the Red Sea destinations are reshaping long-horizon investment strategy.",
    body: [
      { h: "The map has been re-sequenced", p: "Giga-projects are no longer moving at one speed. Capital is being directed to schemes with fixed deadlines, above all Expo 2030 and World Cup 2034 infrastructure, while the longest-horizon elements have been slowed." },
      { h: "NEOM needs a longer clock", p: "Reports in May 2026 said work on The Line would not resume until after 2030, with spending shifted to the Oxagon port and data infrastructure. Any residential interest in the area should be treated as an option on the future, not an income asset with a delivery date." },
      { h: "Diriyah and Qiddiya sit closer to demand", p: "Both are extensions of Riyadh, which means residents, employers and roads already exist around them. For most private investors that proximity is worth more than architectural ambition." },
      { h: "How to position", p: "Separate the portfolio into income today and growth later. Hold cash-generating assets in established districts, and limit giga-project exposure to an amount that can wait. Read the developer's escrow terms and delay clauses before the brochure." },
    ],
    sources: [{ label: "Semafor: NEOM halts work on The Line until after 2030 (May 2026)", url: "https://www.semafor.com/article/05/22/2026/saudis-neom-halts-work-on-the-line-until-after-2030" }],
  },
  {
    id: "privacy-luxury", category: "Saudi Real Estate", date: "2026-06-30", read: 7, image: "majlis", title: "Designing for the Saudi Family: Privacy as Luxury",
    excerpt: "Courtyards, majlis placement and why family-centred layouts command a premium in the Saudi market.",
    body: [
      { h: "The plan begins at the door", p: "In a well-planned Saudi home a guest can arrive, be received and leave without crossing the family's private rooms. A separate entrance to the majlis, with its own washroom, does more for value than an extra bedroom." },
      { h: "Courtyards earn their space", p: "An inward-facing courtyard gives light, shade and outdoor life without overlooking. It is an old Najdi answer to climate and privacy, and buyers recognise it. High boundary walls around an exposed garden do not have the same effect." },
      { h: "Service rooms are not optional", p: "Driver and maid rooms, a second kitchen for heavy cooking and covered parking are expected in family villas. Their absence narrows the pool of buyers and tenants, and is hard to correct later." },
      { h: "What to look for on a viewing", p: "Stand in the majlis and see what is visible. Check sight lines from neighbouring windows into the garden and roof. Ask how the family moves between floors when guests are present. Good answers here tend to last longer than finishes." },
    ],
    sources: [],
  },
];
export const RE_REPORTS = ["Riyadh Property Market Report", "Jeddah Property Market Report", "Saudi Residential Investment Outlook"];
export const FAQ_REALESTATE = [
  { q: "Can foreigners buy property in Saudi Arabia?", a: "Yes, within zones designated by the Real Estate General Authority. Individual ownership in the Makkah and Madinah zones is limited to Muslims. We confirm eligibility for each property before you commit." },
  { q: "Are the listings on this page real?", a: "They are illustrative. They show the type, location and pricing of property our desk advises on, and are not live offers. Tell us what you need and an advisor will share current availability." },
  { q: "Do you provide financing guidance?", a: "We provide general financing information and connect you with qualified financial institutions. We do not provide financial advice." },
  { q: "How do I book a viewing?", a: "Send an enquiry from any property card or message the Saudi desk on WhatsApp. An advisor will confirm availability and a time." },
];

/** Saudi Entry Checklist. After editing, rebuild the PDFs: see README, "Saudi Entry Checklist". */
export const SAUDI_CHECKLIST = {
  title: "Saudi Entry Checklist",
  intro: "What a foreign investor normally prepares before opening a company in Saudi Arabia. Requirements vary by activity and nationality, so confirm your list with the Makkah desk before you pay for anything.",
  groups: [
    { title: "Before you apply", items: ["Define your business activity and match it to an ISIC code", "Confirm the activity is open to foreign ownership", "Choose the entity: limited liability company, branch or regional headquarters", "Agree shareholders, share split and who will act as general manager"] },
    { title: "Documents to gather", items: ["Parent company commercial registration, legalised for use in Saudi Arabia", "Most recent audited financial statements of the parent company", "Passport copies for shareholders and the general manager", "Board resolution approving the Saudi entity and naming a representative", "Certified Arabic translations of every foreign document"] },
    { title: "Registration", items: ["MISA investment registration", "Trade name and articles of association", "Commercial registration (CR) with the Ministry of Commerce", "National Address", "Chamber of Commerce membership"] },
    { title: "Tax, labour and banking", items: ["ZATCA registration for tax, zakat and VAT where it applies", "GOSI, Qiwa and Moqeem accounts", "Corporate bank account", "Payroll and Saudization plan"] },
    { title: "People and premises", items: ["General manager work visa and Iqama", "Office lease and municipal licence for the premises", "Family visas and dependants, if relocating"] },
    { title: "Working the Saudi way", items: ["Plan meetings Sunday to Thursday, around prayer times", "Allow for shorter working hours in Ramadan", "Accept the gahwa: conversation comes before business", "Only Muslims may enter Makkah, so arrange virtual sessions for other guests"] },
  ],
};
