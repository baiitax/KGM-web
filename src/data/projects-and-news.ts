export const PROJECT_FILTERS = [
  { id: "all", label: "All" }, { id: "fintech", label: "FinTech & Revenue" }, { id: "govtech", label: "GovTech & Consulting" }, { id: "telecoms", label: "Telecoms" },
  { id: "infrastructure", label: "Infrastructure & Defense" }, { id: "social", label: "Social Impact & Education" }, { id: "crossborder", label: "Cross-Border" },
] as const;
export type ProjectTag = Exclude<(typeof PROJECT_FILTERS)[number]["id"], "all">;

export interface Project {
  id: string; year: string; sort: number; title: string; client: string; place: string; tags: ProjectTag[]; summary: string; news?: boolean;
  study?: { challenge: string; approach: string; results: string[] };
}
export const PROJECTS: Project[] = [
  { id: "misa", year: "16 Aug 2026", sort: 2026, title: "KGM Secures Saudi Arabia Investment Registration", client: "Ministry of Investment (MISA)", place: "Makkah, Saudi Arabia", tags: ["crossborder"], news: true, summary: "KGM is now registered with Saudi Arabia's Ministry of Investment (MISA), opening new horizons for cross-border operations from Makkah." },
  { id: "tsat", year: "2025", sort: 2025, title: "Business & Strategic Consultancy to TSAT", client: "TSAT", place: "Nigeria", tags: ["telecoms", "govtech"], summary: "Serving as Business and Strategic Consultant to TSAT." },
  { id: "zaria", year: "2025", sort: 2025, title: "Zaria Army Depot Quarters Renovation", client: "Nigerian Army, Zaria Depot", place: "Zaria, Kaduna State", tags: ["infrastructure"], summary: "Renovation of 2-bedroom semi-detached Non-commissioned quarters at Zaria Army Depot.",
    study: { challenge: "Non-commissioned quarters required renovation to modern, dignified living standards.", approach: "Renovation of 2-bedroom semi-detached non-commissioned quarters, executed under strict quality and safety control.", results: ["Non-commissioned quarters renovated (2025)", "Improved living conditions for personnel", "On-schedule delivery with safety compliance"] } },
  { id: "tvet", year: "2025", sort: 2025, title: "ECOWAS TVET Internship Program Executed in Kano", client: "ECOWAS", place: "Kano State", tags: ["social"], news: true, summary: "KGM delivered the ECOWAS TVET internship program, equipping young professionals with practical technical and vocational skills." },
  { id: "nass", year: "2024", sort: 2024, title: "Digital Platform Established for the National Assembly", client: "National Assembly (NASS), Nigeria", place: "Abuja, FCT", tags: ["govtech"], news: true, summary: "The NASS digital platform marks a milestone in modernising legislative workflows with reliable digital infrastructure.",
    study: { challenge: "The National Assembly needed a reliable digital platform to support legislative workflows and stakeholder engagement.", approach: "KGM designed and established the platform end-to-end, aligning delivery with national policy objectives and institutional requirements.", results: ["Digital platform established for the National Assembly (2024)", "Digital workflows enabled for legislative operations", "Scalable foundation for future modules"] } },
  { id: "tarauni", year: "2024", sort: 2024, title: "Tarauni Shopping Complex Redevelopment", client: "Kano State Housing Corporation", place: "Kano State", tags: ["infrastructure"], summary: "Redevelopment project in partnership with Kano State Housing Corporation." },
  { id: "airtel", year: "2024", sort: 2024, title: "Northern Camp Airtel Activations", client: "Airtel", place: "Northern Nigeria", tags: ["telecoms"], summary: "Execution of the Northern Camp Airtel Activation." },
  { id: "jtb", year: "2023", sort: 2023, title: "JTB Sticker Automated Revenue Collection", client: "JTB, KIRS & OPay", place: "Kano State", tags: ["fintech"], summary: "Implementation of the JTB Sticker Revenue Collection system." },
  { id: "galaxy", year: "2023", sort: 2023, title: "Galaxy Backbone Stakeholder Forum", client: "Galaxy Backbone", place: "Kano State", tags: ["telecoms"], summary: "Organization of the Stakeholders and Customers Forum in Kano." },
  { id: "bellbank", year: "2022", sort: 2022, title: "BellBank Powers Nationwide Agency Banking", client: "BellBank Microfinance", place: "Nationwide, Nigeria", tags: ["fintech"], news: true, summary: "Through BellBank, KGM aggregates agency banking across Nigeria and drives financial inclusion with automated payment systems." },
  { id: "unicef", year: "2022", sort: 2022, title: "UNICEF Children Disbursement — Kano", client: "UNICEF, Kano", place: "Kano State", tags: ["fintech", "social"], summary: "UNICEF Children disbursement in Kano.",
    study: { challenge: "Ensuring every child beneficiary receives funds accurately, transparently and on schedule.", approach: "KGM led the disbursement project using its agency banking network, with beneficiary verification and full reporting.", results: ["Children disbursement project led in Kano (2022)", "Reliable, verified beneficiary payouts", "Transparent tracking and reporting"] } },
  { id: "kirs", year: "2022", sort: 2022, title: "KIRS/OPAY Payment Collection Systems", client: "State Revenue Operations (KIRS) & Partners", place: "Kano State", tags: ["fintech"], summary: "Provision of KIRS/OPAY payment collection systems.",
    study: { challenge: "State revenue collection relied on manual processes that slowed collections and limited transparency.", approach: "Provision of automated KIRS/OPAY payment collection systems, backed by our nationwide agency banking aggregation.", results: ["Automated payment collection deployed for state revenue", "Faster, traceable revenue flows", "Nationwide agency banking network leveraged"] } },
  { id: "restructuring", year: "2022", sort: 2022, title: "Management Restructuring", client: "Northwest Industries & Maxcare Pharmacy", place: "Nigeria", tags: ["govtech"], summary: "Reform of Northwest Industries & Maxcare Pharmacy." },
  { id: "platinum", year: "2022", sort: 2022, title: "Hospitality Restructuring", client: "Platinum Cinema and Restaurant", place: "Nigeria", tags: ["govtech"], summary: "Restructuring of Platinum Cinema and Restaurant." },
  { id: "kwari", year: "2022", sort: 2022, title: "Market & Tenement Revenue Collection", client: "MGM Limited", place: "Kano State", tags: ["fintech"], summary: "Kwari Market service & Sabon Gari tenement collection." },
  { id: "classrooms", year: "2021", sort: 2021, title: "Rural Classroom Block Construction", client: "Danhaasan & D Town communities", place: "Nigeria", tags: ["infrastructure", "social"], summary: "Construction of classrooms in Danhaasan village and D Town." },
  { id: "aarano", year: "2021", sort: 2021, title: "AA Rano Refuel Card", client: "AA Rano", place: "Nigeria", tags: ["fintech"], summary: "Refuel Card production and deployment." },
  { id: "disbursement", year: "2019–2021", sort: 2020, title: "National Cash Disbursement Programmes", client: "National Cash Disbursement Programme", place: "Kano, Jigawa, Borno and Abuja", tags: ["fintech", "social"], summary: "Managed national cash disbursement programs in Kano, Jigawa, Abuja, and Maiduguri (2019-2021)." },
  { id: "promotions", year: "2019–2020", sort: 2019, title: "Sales Promotions & Brand Activations", client: "Airtel & Dangote Salt", place: "Nigeria", tags: ["telecoms"], summary: "Sales Promotions for Airtel LTD and Dangote Salt." },
  { id: "inec", year: "2019", sort: 2019, title: "Election Staff Training", client: "INEC", place: "Nigeria", tags: ["govtech", "social"], summary: "INEC Adhoc Staff Training (2019)." },
];

export const MILESTONES = [
  { year: "2026", title: "Saudi Market Entry", text: "Secured Saudi Ministry of Investment (MISA) registration and opened cross-border operations from Makkah." },
  { year: "2025", title: "Security & Strategic Consultancy", text: "Business consultant to TSAT, renovation of Army Depot quarters in Zaria, and ECOWAS TVET execution." },
  { year: "2024", title: "National Platforms & Retail", text: "Established NASS digital platform and redeveloped Tarauni shopping complex with Kano Housing Corp." },
  { year: "2023", title: "Revenue & Stakeholder Engagement", text: "Launched JTB Sticker Revenue collections and organized the Galaxy Backbone forum in Kano." },
];

export const TESTIMONIALS = [
  { quote: "KGM managed our state-wide disbursement programme flawlessly — accurate, transparent and delivered on schedule. They set the standard for programme delivery.", by: "Operations Lead — National Cash Disbursement Programme" },
  { quote: "Their automated revenue collection systems measurably increased our collection efficiency. Professional, data-driven and always available.", by: "Revenue Operations — State Internal Revenue Service" },
  { quote: "From strategy to grassroots activation, KGM executed our northern campaign end-to-end with outstanding coordination and reporting.", by: "Brand Activation Manager — Telecoms Partner" },
  { quote: "KGM organised a first-class stakeholder forum for us. The attention to detail and stakeholder management were exceptional.", by: "Stakeholder Engagement — Galaxy Backbone Forum" },
];

export interface Faq { q: string; a: string }
export const FAQ_CORPORATE: Faq[] = [
  { q: "What sectors does KGM serve?", a: "We operate across the digital economy, fintech and agency banking, telecommunications, construction, agriculture and professional services — with 300+ registered business activities." },
  { q: "How quickly can KGM start a project?", a: "We typically mobilize within days once requirements are scoped. Every engagement begins with a discovery session and a clear delivery roadmap." },
  { q: "Is KGM compliant for government and international contracts?", a: "Yes. KGM holds Nigerian federal registrations (CAC, FIRS, BPP, PenCom, ITF, NSITF, SCUML, NCC) plus active Saudi MISA investment registration." },
  { q: "Do you provide support after delivery?", a: "Every engagement includes post-delivery support, 24/7 assistance and regular performance reviews." },
  { q: "How can we partner with KGM?", a: "Use the contact and proposal page, message us on WhatsApp at +234 802 222 0247, or visit our offices in Kano, Abuja, Maiduguri and Makkah." },
];
export const FAQ_SERVICES: Faq[] = [
  { q: "How do we engage KGM?", a: "Choose from consultancy, project delivery, managed services or partnerships — or start with a discovery conversation via the contact page or WhatsApp." },
  { q: "Can services be combined?", a: "Yes — most engagements blend verticals. For example, a digital platform paired with revenue collection systems and supporting infrastructure." },
  { q: "What post-delivery SLA applies to managed verticals?", a: "24/7 technical and operational assistance, an average response time under 24 hours, and scheduled ROI reviews." },
  { q: "Which compliance certificates apply to service tenders?", a: "CAC (RC 1539036), FIRS, BPP, PenCom, ITF, NSITF, SCUML and NCC (CL/S&I/222/23) in Nigeria, plus Saudi MISA registration." },
];
export const FAQ_SAUDI: Faq[] = [
  { q: "How long does company formation take in Saudi Arabia?", a: "Timelines vary by activity. With complete documents, most commercial registrations are issued within weeks — we track every application daily." },
  { q: "Can foreign investors own 100% of their Saudi company?", a: "Yes — most commercial activities allow full foreign ownership under an investment license from the Ministry of Investment (MISA)." },
  { q: "Do you handle visas and Iqama?", a: "Yes — through our PRO services: work visas, Iqama issuance and renewals, family visits and insurance arrangements." },
  { q: "Why choose KGM for Saudi entry?", a: "An active Makkah office, MISA registration, the StartGate Business Services partnership, and trilingual support in Arabic, English and French." },
];
