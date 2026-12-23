/** Single source of truth: corporate identity, metrics, people, compliance and network. */
export const COMPANY = {
  legalName: "Kurra Greenfield Merchants Limited",
  shortName: "KGM",
  url: "https://kgmlimited.com",
  rc: "RC 1539036",
  incorporated: "6 November 2018",
  tagline: "A Multi-Sector Digital Economy Powerhouse",
  headline: "Transforming Africa's Digital Landscape through Integrated Solutions.",
  positioning:
    "Kurra Greenfield Merchants Limited (KGM) specializes in delivering end-to-end digital economy solutions across critical sectors—bridging the gap between high-level policy and grassroots execution.",
  email: "Info@kgmlimited.com",
  registryEmail: "kurragreenfieldmerchantsltd@gmail.com",
  phoneNg: "+234 802 222 0247",
  phoneSa: "+966 566 630 610",
  whatsapp: "2348022220247",
  hoursNg: "Mon–Sat · 08:00–18:00 WAT",
  hoursSa: "Sun–Thu · 09:00–18:00 AST",
  /** Set NEXT_PUBLIC_PORTAL_URL once the portal address is confirmed. */
  portalUrl: process.env.NEXT_PUBLIC_PORTAL_URL || "/compliance#associations",
} as const;

export interface Metric { value: number; prefix?: string; suffix?: string; raw?: string; label: string }

/** Every KPI strip on the site reads from this constant. */
export const COMPANY_METRICS = {
  years: { value: 7, suffix: "+", label: "Years of Impact" },
  projects: { value: 31, suffix: "+", label: "Projects Delivered" },
  states: { value: 4, suffix: "+", label: "States & FCT Covered" },
  verticals: { value: 4, label: "Core Verticals" },
  activities: { value: 300, suffix: "+", label: "Registered Business Activities" },
  awards: { value: 15, label: "Awards & Recognition" },
  transactions: { value: 10, suffix: "k+", label: "Daily Transactions" },
  satisfaction: { value: 98, suffix: "%", label: "Client Satisfaction Rate" },
  retention: { value: 90, suffix: "%", label: "Client Retention Rate" },
  response: { value: 24, prefix: "<", suffix: "h", label: "Average Response Time" },
  support: { value: 24, raw: "24/7", label: "Support Availability" },
} satisfies Record<string, Metric>;

export interface Office {
  id: string; name: string; role: string; address: string; phone: string; tel: string;
  hours: string; mapQuery: string; desk: "ng" | "sa";
}
export const OFFICES: Office[] = [
  { id: "kano", name: "Kano", role: "Operational Head Office", address: "Plot C8/C9 Zaria Road, Gidan Halima, Kano State, Nigeria", phone: COMPANY.phoneNg, tel: "+2348022220247", hours: COMPANY.hoursNg, mapQuery: "Zaria Road Gidan Halima Kano Nigeria", desk: "ng" },
  { id: "abuja-registered", name: "Abuja (Life Camp)", role: "Registered Corporate Office (CAC / NCC)", address: "House No. 11, Road 39, Second Avenue, EFAB Estate, Life Camp, Abuja FCT, Nigeria", phone: COMPANY.phoneNg, tel: "+2348022220247", hours: COMPANY.hoursNg, mapQuery: "EFAB Estate Life Camp Abuja", desk: "ng" },
  { id: "abuja-branch", name: "Abuja (Gwarimpa)", role: "Regional Branch", address: "Anafara Plaza Suite F3, 3rd Floor, 1st Avenue, Gwarimpa, Abuja.", phone: COMPANY.phoneNg, tel: "+2348022220247", hours: COMPANY.hoursNg, mapQuery: "Anafara Plaza 1st Avenue Gwarimpa Abuja", desk: "ng" },
  { id: "maiduguri", name: "Maiduguri", role: "Regional Branch", address: "No. B20 Muzdalifa Shopping Complex, Lagos Street, Maiduguri, Borno State.", phone: COMPANY.phoneNg, tel: "+2348022220247", hours: COMPANY.hoursNg, mapQuery: "Muzdalifa Shopping Complex Lagos Street Maiduguri", desk: "ng" },
  { id: "makkah", name: "Makkah", role: "Kingdom of Saudi Arabia Desk", address: "Makkah – Al-Nuzha, Makkah Neighborhood, Centers Association Building – Fourth Floor.", phone: COMPANY.phoneSa, tel: "+966566630610", hours: COMPANY.hoursSa, mapQuery: "Al Nuzha Makkah Saudi Arabia", desk: "sa" },
];

export const CEO = {
  name: "Lukman Suleiman Kura",
  title: "Founder & Chief Executive Officer",
  image: "/images/team/ceo.jpg",
  messageTitle: "Driving Progress with Integrity",
  quote:
    "\"Our journey at KGM is fueled by a commitment to innovation and customer success. By bridging the gap between national policy and grassroots delivery, we aren't just building infrastructure; we are building the future of West Africa's digital economy.\"",
  background:
    "Leads KGM's multi-sector corporate strategy and cross-border expansion into Saudi Arabia, with an executive background in telecoms and fintech spanning MTN Nigeria, Airtel Nigeria, 9 Payment Service Bank (9PSB) and satellite connectivity provider TSAT.",
  bio: [
    "Lukman Suleiman Kura is a Nigerian business development and commercial strategy executive, entrepreneur and international business consultant with extensive experience spanning telecommunications, fintech, digital services, sales and distribution, retail expansion, business planning, strategic partnerships and international market development.",
    "With more than 20 years of progressive professional experience, Lukman has built his career across leading organisations including MTN Nigeria, Airtel Nigeria, ntel, FETS and 9 Payment Service Bank, progressing through commercial, sales, regional management and executive leadership positions. His experience has given him strong expertise in market penetration, distribution, business partnerships, retail expansion, agency banking, digital financial services and commercial strategy.",
    "Lukman served as Chief Commercial Officer of TSAT/Thuraya from October 2024 and subsequently served as Managing Director of TSAT from June 2025 to March 2026, providing executive leadership during a significant phase of the company's commercial and strategic development.",
  ],
  career: [
    { org: "MTN Nigeria", role: "Marketing, Customer Care & Data Sales" },
    { org: "Airtel Nigeria", role: "Territory Sales Manager → Acting Area Business Manager, Kano/Jigawa" },
    { org: "ntel Nigeria", role: "Commercial Operations" },
    { org: "FETS & 9PSB", role: "Senior Regional Management — Northern Region" },
    { org: "KGM Ltd", role: "Founder & Chief Executive Officer" },
    { org: "TSAT / Thuraya", role: "Chief Commercial Officer (Oct 2024) → Managing Director (Jun 2025 – Mar 2026)" },
  ],
  saudi: [
    "Lukman's professional activities have expanded internationally, particularly into the Kingdom of Saudi Arabia, where he is currently based as a business consultant and entrepreneur.",
    "He is a business partner with First Class Refreshments Ltd (FCR) in Saudi Arabia, supporting business development, market-entry and commercial expansion in the Kingdom. He also operates through a registered company in Saudi Arabia and holds a valid Saudi residency permit, enabling him to operate directly within the Saudi market.",
    "His Saudi focus includes business consulting, market development, strategic partnerships, investment opportunities, international trade and connecting Nigerian businesses with opportunities in the Saudi market.",
  ],
  awards: [
    "National Best Performing Territory Sales Manager — ERC Penetration (Airtel, 2014)",
    "Zaki Challenge Contest Winner & War Cry National Winner (Airtel)",
    "Best Data Salesman for the Zone & Best Salesman — Northern Region (Airtel)",
    "Data Salesman of the Month — 6 times (MTN Nigeria, 2011)",
  ],
  education: [
    "Master's degree in Economics — Nasarawa State University",
    "Postgraduate Diploma in Economics",
    "B.Sc. Geography — Bayero University Kano",
  ],
  expertise: [
    "Executive & Commercial Leadership", "Business Development & Commercial Strategy", "Telecommunications & Digital Connectivity",
    "Fintech & Digital Financial Services", "Sales & Distribution Management", "Retail & Market Expansion", "Strategic Partnerships",
    "International Business Development", "Nigeria–Saudi Arabia Business Relations", "SME & Enterprise Development",
    "Investment & Market Entry", "Business Consulting", "Project Management", "Training & Facilitation",
  ],
};

export const CTO = {
  name: "Mujahid Yakub Baita",
  title: "CTO / Head of Technology",
  image: "/images/team/baita.jpg",
  experience: "10+ Years in Tech Services",
  bio: "Mujahid is a Senior Full Stack Developer with over 10 years of experience in technology services, combining deep engineering expertise with AI-driven innovation and business strategy.",
  specialties: [
    { title: "Full Stack Engineering", text: "Architecting and shipping end-to-end web platforms, APIs and digital products across the complete technology stack." },
    { title: "AI Automation Engineering", text: "Building intelligent automation pipelines and AI-driven workflows that streamline operations and cut costs." },
    { title: "Senior Prompt Engineering", text: "Expert in designing and optimizing LLM prompts and AI systems for reliable, production-grade outcomes." },
    { title: "UI/UX Design", text: "Crafting user-centric interfaces and experiences that blend aesthetics with measurable usability." },
    { title: "Business Consultancy", text: "Deep business consulting experience translating technology into growth strategy, digital transformation and operational excellence." },
  ],
};

export const VISION = "To be the most trusted and innovative multi-sector digital economy partner in West Africa.";
export const MISSION = "To empower organizations and individuals with cutting-edge digital solutions, seamless financial services, smart infrastructure, and strategic business optimization built on innovation, integrity, and customer success.";
export const IDENTITY = [
  "Kurra Greenfield Merchants Limited (KGM) is a leading Nigerian multi-service conglomerate founded in 2018. We have evolved into a diversified powerhouse specializing in end-to-end digital economy solutions across critical sectors of the Nigerian economy.",
  "We are uniquely recognized for our capability to design, deploy, and manage large-scale, complex digital payment ecosystems, robust government revenue platforms, and sustainable infrastructure projects.",
];
export const HERITAGE = [
  { year: "2018", place: "Abuja", text: "Incorporated on 6 November 2018 as a private company limited by shares." },
  { year: "2019", place: "Kano", text: "Operations grow from Kano, starting with cash disbursement programmes across northern Nigeria." },
  { year: "2026", place: "Makkah", text: "Saudi investment registration issued on 16 August 2026, opening the Makkah desk to cross-border work." },
];

export interface ComplianceRecord {
  id: string; code: string; name: string; summary: string; icon: string;
  fields: { label: string; value: string }[];
}
export const COMPLIANCE_NG: ComplianceRecord[] = [
  { id: "cac", code: "CAC", icon: "landmark", name: "Corporate Affairs Commission", summary: "Incorporated as a private company limited by shares.", fields: [{ label: "RC Number", value: "1539036" }, { label: "Date", value: "6th November 2018" }, { label: "Status", value: "Active" }] },
  { id: "firs", code: "FIRS", icon: "receipt", name: "Federal Inland Revenue Service", summary: "Up-to-date with income tax, VAT, and education tax returns.", fields: [{ label: "TIN", value: "21121845-0001" }, { label: "Tax Clearance", value: "Current TCC Valid" }] },
  { id: "bpp", code: "BPP", icon: "file", name: "Bureau of Public Procurement", summary: "Registered in the National Database of Contractors and Consultants.", fields: [{ label: "Status", value: "Fully Compliant" }, { label: "Validity on file", value: "31 December 2025 (renewal copy on request)" }] },
  { id: "pencom", code: "PenCom", icon: "users", name: "National Pension Commission", summary: "Verified employer code for staff retirement savings.", fields: [{ label: "Status", value: "Compliant (2025)" }] },
  { id: "itf", code: "ITF", icon: "graduation", name: "Industrial Training Fund", summary: "Compliance with statutory training contributions.", fields: [{ label: "Status", value: "Compliant (2025)" }] },
  { id: "nsitf", code: "NSITF", icon: "shield", name: "Nigeria Social Insurance Trust Fund", summary: "Compliant with the Employees' Compensation Act.", fields: [{ label: "Status", value: "Compliant (2025)" }] },
  { id: "scuml", code: "SCUML", icon: "scale", name: "EFCC Special Control Unit Against Money Laundering", summary: "Anti-money laundering registration for transparency.", fields: [{ label: "Status", value: "Registered" }] },
];
export const COMPLIANCE_SECTOR: ComplianceRecord[] = [
  { id: "ncc", code: "NCC", icon: "radio", name: "Nigerian Communications Commission", summary: "Class licence for telecommunications sales and installation.", fields: [{ label: "Licence No.", value: "CL/S&I/222/23" }, { label: "Category", value: "Sales & Installation" }] },
  { id: "esbc", code: "ESBC", icon: "globe", name: "ECOWAS Small Business Coalition", summary: "Listed member in the ECOWAS Small Business Coalition directory.", fields: [{ label: "Status", value: "Listed member" }] },
];
export const MISA: ComplianceRecord = {
  id: "misa", code: "MISA", icon: "badge", name: "Ministry of Investment of Saudi Arabia",
  summary: "KGM holds an active Investment Registration Certificate issued by the Ministry of Investment (MISA) of the Kingdom of Saudi Arabia, enabling the company to operate and invest across the Kingdom.",
  fields: [
    { label: "Entity Name", value: "Kurra Greenfield Merchants Ltd" },
    { label: "Investment Registration Number (IR)", value: "24926271382" },
    { label: "Entity ID", value: "1659683" },
    { label: "Investor Number", value: "1659674" },
    { label: "Issue Date", value: "16 August 2026" },
    { label: "Update Date", value: "16 August 2027" },
    { label: "Registration Status", value: "Active" },
    { label: "Capital", value: "25,000 SAR" },
    { label: "Shareholder", value: "Kurra Greenfield Merchants Ltd" },
    { label: "Nationality", value: "Nigeria" },
    { label: "Ownership Percentage", value: "100.0%" },
    { label: "Email", value: "hellokgm22@gmail.com" },
  ],
};

export const ECOSYSTEM = [
  { name: "BellBank", detail: "BellBank Microfinance", icon: "wallet", text: "Financial inclusion, automated digital payment ecosystems and a nationwide agency banking network." },
  { name: "TSAT", detail: "Telecommunications", icon: "satellite", text: "Telecommunications, satellite connectivity and high-speed backbone infrastructure." },
  { name: "Hard Bell Ltd (Hardbell)", detail: "Construction", icon: "hardhat", text: "Smart infrastructure, construction and real estate development." },
  { name: "Hajaj Estate", detail: "Development partner", icon: "building", text: "Construction & real estate development.", logo: "/images/clients/hajaj.png" },
  { name: "MGM Limited", detail: "Revenue collection", icon: "receipt", text: "Specialized tenement and market revenue collection.", logo: "/images/clients/mgm.png" },
  { name: "StartGate Business Services", detail: "Saudi delivery partner", icon: "handshake", text: "Strategic Saudi delivery partner powering KGM's Makkah business setup and compliance desk." },
];

export const CLIENTS: { name: string; logo?: string }[] = [
  { name: "UNICEF", logo: "unicef" }, { name: "Kano State Internal Revenue Service (KIRS)", logo: "kano" }, { name: "Nigerian Army", logo: "army" },
  { name: "Airtel", logo: "airtel" }, { name: "Dangote", logo: "dangote" }, { name: "National Assembly (NASS)" }, { name: "Galaxy Backbone" }, { name: "ECOWAS" },
  { name: "Kano State Housing Corporation" }, { name: "Ministry of Rural & Community Development" }, { name: "Northwest Industries" }, { name: "Maxcare Pharmacy" },
  { name: "OPay" }, { name: "Hajaj Estate", logo: "hajaj" }, { name: "MGM Limited", logo: "mgm" },
];

export const WHY_KGM = [
  { icon: "workflow", title: "End-to-End Delivery", text: "One accountable partner from policy design to grassroots execution — strategy, systems and infrastructure under a single roof." },
  { icon: "chart", title: "Measurable Business Impact", text: "Every engagement is benchmarked on ROI, adoption and revenue outcomes — not just deliverables." },
  { icon: "shield", title: "Certified Compliance", text: "Registered across CAC, FIRS, BPP, PenCom, ITF, NSITF, SCUML and NCC — plus Saudi MISA registration." },
  { icon: "bot", title: "AI-Driven Efficiency", text: "AI automation and intelligent engineering cut operational costs and accelerate delivery timelines." },
  { icon: "headset", title: "24/7 Dedicated Support", text: "Responsive account teams and a hotline that keep your operations running without interruption." },
  { icon: "globe", title: "Cross-Border Reach", text: "Nigeria-wide coverage from Kano, Abuja and Maiduguri — with an active base in Makkah, Saudi Arabia." },
];

export const POSITION_NOTE = "Certified copies of every registration are available to procurement teams on request.";
