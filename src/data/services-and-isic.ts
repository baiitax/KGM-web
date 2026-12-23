export interface Vertical {
  id: string; icon: string; title: string; short: string; summary: string; image: string;
  capabilities: string[]; highlights: { label: string; text: string }[];
}
export const VERTICALS: Vertical[] = [
  {
    id: "digital-economy", icon: "briefcase", title: "Management & Digital Economy Services", short: "Management & Digital Economy", image: "/images/services/management.jpg",
    summary: "We empower organizations and individuals with cutting-edge digital solutions and strategic business optimization. Our team bridges the significant gap between national policy objectives and effective local execution.",
    capabilities: ["Business Restructuring", "Digital Transformation", "Marketing Strategy", "General Consultancy"],
    highlights: [
      { label: "Restructuring", text: "Management restructuring for Northwest Industries & Maxcare Pharmacy (2022)." },
      { label: "GovTech", text: "Establishment of high-impact digital platforms for NASS (2024)." },
      { label: "Advisory", text: "Technical Consultancy for the Ministry of Rural & Community Development." },
    ],
  },
  {
    id: "fintech", icon: "wallet", title: "FinTech, Agency Banking (BellBank) & Revenue Collection Systems", short: "FinTech & Revenue", image: "/images/services/fintech.jpg",
    summary: "Through BellBank, KGM designs, deploys, and manages complex digital payment ecosystems. We drive financial inclusion by providing robust financial platforms for government revenue and private sector transactions.",
    capabilities: ["Digital payment ecosystems", "Agency banking aggregation", "Cash disbursement programmes", "Automated revenue collection"],
    highlights: [
      { label: "National Disbursement", text: "Managed national cash disbursement programs in Kano, Jigawa, Abuja, and Maiduguri (2019-2021)." },
      { label: "Banking Networks", text: "Serving as national aggregators for agency banking and established BellBank Microfinance in Kano (2022)." },
      { label: "Social Impact", text: "Led the UNICEF Children disbursement project in Kano (2022)." },
      { label: "Revenue Systems", text: "Automated state and market revenue: KIRS, JTB Sticker collections, OPay provision and MGM tenement and market revenue." },
    ],
  },
  {
    id: "telecoms", icon: "radio", title: "Telecommunications, IT Infrastructure & Data Centers (TSAT)", short: "Telecoms & IT Infrastructure", image: "/images/services/telecom.jpg",
    summary: "Our telecommunications division, TSAT, provides high-speed backbone solutions and strategic technical consultancy to major stakeholders in Nigeria's network infrastructure.",
    capabilities: ["High-speed backbone solutions", "IT Infrastructure & Data Centers", "Network Solution Design", "Infrastructure Stakeholder Forums", "Nationwide Sales Promotions"],
    highlights: [
      { label: "Technical Consulting", text: "Business and strategic consultant to TSAT (2025)." },
      { label: "Stakeholder Forums", text: "Galaxy Backbone stakeholder and customer forum in Kano (2023)." },
      { label: "Brand Activation", text: "Nationwide Northern Camp Airtel Activations (2024)." },
    ],
  },
  {
    id: "construction", icon: "hardhat", title: "Construction, Smart Infrastructure & Real Estate (Hard Bell Ltd)", short: "Construction & Real Estate", image: "/images/services/construction.jpg",
    summary: "Specializing in redeveloping major commercial assets and military housing.",
    capabilities: ["Commercial redevelopment", "Military housing", "Rural classroom blocks", "Real estate development"],
    highlights: [
      { label: "Commercial", text: "Redevelopment of Tarauni shopping complex with Kano State Housing Corp (2024)." },
      { label: "Defense", text: "Renovation of Non-commissioned quarters at Zaria Army Depot (2025)." },
      { label: "Community Development", text: "Construction of classrooms in Danhaasan village and D Town (2021)." },
      { label: "Skills", text: "Execution of the ECOWAS TVET internship program in Kano (2025)." },
    ],
  },
];

export const SPECIALIST_SERVICES = [
  { icon: "receipt", title: "Revenue Collection Systems", text: "Automated payment systems for state governments and major markets, including JTB Sticker collections and KIRS/OPAY provision." },
  { icon: "server", title: "IT Infrastructure & Data Centers", text: "Network design, hosting environments and backbone connectivity for public institutions and enterprise." },
  { icon: "wheat", title: "Agro Allied Services", text: "Providing integrated digital and logistical services across the agricultural value chain." },
  { icon: "users", title: "Outsourcing & Partnerships", text: "Specialized staff management and deployment for energy sectors and international educational partnerships." },
];

export const PROCESS = [
  { title: "Discover & Diagnose", text: "We audit your needs, systems and objectives to define measurable success criteria from day one." },
  { title: "Design & Strategize", text: "Our consultants and engineers architect the solution — digital, financial or physical — with a clear ROI roadmap." },
  { title: "Deploy & Execute", text: "Dedicated teams deliver end-to-end, from policy alignment and stakeholder engagement to grassroots rollout." },
  { title: "Support & Optimize", text: "24/7 support, performance tracking and continuous improvement keep your results compounding." },
];

export const ENGAGEMENT_MODELS = [
  { icon: "compass", title: "Consultancy & Advisory", text: "Senior consultants embedded with your leadership to diagnose, strategize and roadmap transformation.", bestFor: "Policy design, restructuring, market entry", commercial: "Advisory retainer" },
  { icon: "target", title: "Project Delivery", text: "Fixed-scope, milestone-driven delivery for platforms, systems and infrastructure — on time and on budget.", bestFor: "Platforms, buildings, one-off programmes", commercial: "Fixed scope, paid by milestone" },
  { icon: "gauge", title: "Managed Services", text: "Ongoing operation and optimisation of revenue systems, digital platforms and disbursement programmes.", bestFor: "Revenue systems, disbursement, hosting", commercial: "Ongoing service agreement" },
  { icon: "handshake", title: "Partnerships & Outsourcing", text: "Long-term ventures and staff augmentation across energy, education and revenue ecosystems.", bestFor: "Joint ventures, staff deployment", commercial: "Long-term partnership" },
];

export const INDUSTRIES = [
  { icon: "landmark", name: "Government & Public Sector" }, { icon: "wallet", name: "Finance & Banking" }, { icon: "radio", name: "Telecommunications & ICT" },
  { icon: "building", name: "Construction & Real Estate" }, { icon: "wheat", name: "Agriculture & Agro-Processing" }, { icon: "graduation", name: "Education & Social Development" },
  { icon: "zap", name: "Energy" }, { icon: "store", name: "Retail & Commerce" }, { icon: "truck", name: "Transport & Logistics" }, { icon: "utensils", name: "Hospitality & Tourism" },
];

export interface IsicSector { id: string; icon: string; title: string; description: string; items: { code: string; label: string }[] }

/** 111 entries across 9 sectors, transcribed from the registration record. */
export const ISIC_SECTORS: IsicSector[] = [
  { id: "agriculture", icon: "wheat", title: "Agriculture & Agro-Processing", description: "Crop cultivation, milling and meat processing.", items: [
    { code: "0111", label: "Cultivation of cereals, leguminous crops and oilseeds" },
    { code: "0111", label: "Cultivation of bean crops" },
    { code: "0111", label: "Cultivation of grain and oil crops" },
    { code: "1061", label: "Manufacture of grain mill products" },
    { code: "1061", label: "Wheat packing and milling" },
    { code: "1061", label: "Maize packing and milling" },
    { code: "1061", label: "Packing and milling of flour" },
    { code: "1061", label: "Milling and packing of dried grains" },
    { code: "1061", label: "Manufacture of flour and dough" },
    { code: "1061", label: "Manufacture of breakfast cereals" },
    { code: "1061", label: "Production of flour from rice" },
    { code: "1010", label: "Processing and preserving of meat" },
    { code: "1010", label: "Operating slaughterhouse facilities" },
    { code: "1010", label: "Production of fresh meat" },
    { code: "1010", label: "Production of chilled and frozen meat" },
    { code: "1010", label: "Keeping and preparing meat products" },
  ] },
  { id: "construction", icon: "hardhat", title: "Construction & Engineering", description: "Buildings, site works, wiring and specialized trades.", items: [
    { code: "4100", label: "Construction of buildings" },
    { code: "4100", label: "Construction of all types of buildings" },
    { code: "4100", label: "General construction of buildings" },
    { code: "4100", label: "General construction of non-residential buildings" },
    { code: "4100", label: "Remodeling or renovating works" },
    { code: "4100", label: "Erection of prefabricated constructions" },
    { code: "4311", label: "Demolition" },
    { code: "4311", label: "Demolition or wrecking of buildings" },
    { code: "4312", label: "Site preparation" },
    { code: "4312", label: "Drilling and earth moving for construction" },
    { code: "4312", label: "Landfill operations" },
    { code: "4312", label: "Building site drainage" },
    { code: "4321", label: "Electrical installation" },
    { code: "4321", label: "Electrical wiring" },
    { code: "4321", label: "Network wiring" },
    { code: "4321", label: "Telecommunications wiring" },
    { code: "4329", label: "Other construction installation" },
    { code: "4390", label: "Other specialized construction activities" },
    { code: "4520", label: "Painting workshops (vehicles)" },
    { code: "4520", label: "Car denting workshops" },
    { code: "4520", label: "Activities of vehicle turning" },
    { code: "7730", label: "Installation and maintenance of construction machinery" },
    { code: "7730", label: "Renting of construction machinery and equipment" },
  ] },
  { id: "trade", icon: "store", title: "Trade & Commerce", description: "Vehicle sales, wholesale and warehousing.", items: [
    { code: "4510", label: "Sale of motor vehicles" },
    { code: "4520", label: "Repairing and maintenance of motor vehicles" },
    { code: "4610", label: "Wholesale on a fee or contract basis" },
    { code: "4620", label: "Wholesale of agricultural raw materials and live animals" },
    { code: "5210", label: "Warehousing and storage" },
  ] },
  { id: "transport", icon: "truck", title: "Transport & Logistics", description: "Rail, cargo, courier and transport support services.", items: [
    { code: "4912", label: "Freight rail transport" },
    { code: "4911", label: "Passenger rail transport, interurban" },
    { code: "5224", label: "Cargo handling" },
    { code: "5221", label: "Service activities incidental to land transportation" },
    { code: "5223", label: "Service activities incidental to air transportation" },
    { code: "5320", label: "Courier activities under universal service obligation" },
  ] },
  { id: "hospitality", icon: "utensils", title: "Hospitality & Food Services", description: "Accommodation, restaurants, catering and beverages.", items: [
    { code: "5510", label: "Short term accommodation activities" },
    { code: "5520", label: "Camping grounds, recreational vehicle parks and trailer parks" },
    { code: "5590", label: "Other accommodation" },
    { code: "5610", label: "Restaurants and mobile food service activities" },
    { code: "5621", label: "Event catering" },
    { code: "5629", label: "Other food service activities" },
    { code: "5630", label: "Beverage serving activities" },
  ] },
  { id: "ict", icon: "network", title: "ICT & Telecommunications", description: "Telecoms, software, data hosting and information services.", items: [
    { code: "6190", label: "Other telecommunications activities" },
    { code: "6201", label: "Computer programming activities" },
    { code: "6202", label: "Computer consultancy and computer facilities management" },
    { code: "6311", label: "Data processing, hosting and related activities" },
    { code: "6391", label: "Activities of news agencies (news syndicate, furnishing news, pictures and features to the media)" },
    { code: "6399", label: "Other information service activities n.e.c." },
  ] },
  { id: "finance", icon: "landmark", title: "Finance & Real Estate", description: "Holdings, leasing, funds and property activities.", items: [
    { code: "6420", label: "Activities of holding companies (owning controlling-levels of equity of a group of subsidiary corporations)" },
    { code: "6491", label: "Financial leasing" },
    { code: "6611", label: "Administration of financial markets" },
    { code: "6621", label: "Fund management activities" },
    { code: "6630", label: "Risk and damage evaluation" },
    { code: "6810", label: "Real estate activities with own or leased property" },
    { code: "6820", label: "Real estate activities on a fee or contract basis" },
  ] },
  { id: "professional", icon: "briefcase", title: "Professional & Business Services", description: "Consultancy, HR, security, leasing and office support.", items: [
    { code: "7010", label: "Activities of head offices (overseeing and managing other units of the company or enterprise)" },
    { code: "7020", label: "Management consultancy activities" },
    { code: "7110", label: "Architectural and engineering activities and related technical consultancy" },
    { code: "7490", label: "Other professional, scientific and technical activities n.e.c." },
    { code: "7310", label: "Advertising" },
    { code: "7320", label: "Market research and public opinion polling" },
    { code: "7420", label: "Photography activities" },
    { code: "7710", label: "Renting and leasing of motor vehicles" },
    { code: "7729", label: "Renting and leasing of personal and household goods" },
    { code: "7730", label: "Renting and leasing of machinery, equipment and goods" },
    { code: "7721", label: "Renting and leasing of recreational and sports goods" },
    { code: "7740", label: "Leasing of intellectual property and similar products, except copyrighted works" },
    { code: "7810", label: "Activities of employment placement agencies" },
    { code: "7820", label: "Temporary employment agency activities" },
    { code: "7830", label: "Provision of other human resources" },
    { code: "7911", label: "Travel agency activities" },
    { code: "7912", label: "Tour operator activities" },
    { code: "7990", label: "Other reservation service and related activities" },
    { code: "8010", label: "Private security activities" },
    { code: "8020", label: "Security systems service activities" },
    { code: "8110", label: "Combined facilities support activities" },
    { code: "8121", label: "General cleaning of buildings" },
    { code: "8120", label: "Other building and industrial cleaning activities" },
    { code: "8211", label: "Combined office administrative service activities" },
    { code: "8219", label: "Photocopying, document preparation and other specialized office support activities" },
    { code: "8130", label: "Landscape care and maintenance service activities" },
    { code: "8230", label: "Organization of conventions and trade shows" },
    { code: "8292", label: "Packaging activities" },
    { code: "8299", label: "Other business support service activities n.e.c." },
    { code: "8413", label: "Regulation of and contribution to more efficient operation of businesses" },
  ] },
  { id: "community", icon: "library", title: "Education, Culture & Community", description: "Education, social security, sports, culture and leisure.", items: [
    { code: "8430", label: "Compulsory social security activities" },
    { code: "8510", label: "Pre-primary and primary education" },
    { code: "8521", label: "General secondary education" },
    { code: "8522", label: "Technical and vocational secondary education" },
    { code: "9101", label: "Library and archives activities" },
    { code: "9102", label: "Museum activities and operation of historical sites and buildings" },
    { code: "9312", label: "Activities of sports clubs" },
    { code: "9319", label: "Other sports activities" },
    { code: "9321", label: "Activities of amusement parks and theme parks" },
    { code: "9329", label: "Other leisure, entertainment and recreation activities" },
    { code: "9412", label: "Activities of professional membership organizations" },
  ] },
];
export const ISIC_TOTAL = ISIC_SECTORS.reduce((n, s) => n + s.items.length, 0);
export const RECORD_PAGES = [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/records/activities-${n}.jpg`);
