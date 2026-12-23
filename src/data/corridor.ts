/** Hubs on the corridor map. Coordinates are city centres, not office positions. `officeIds` refer to OFFICES in company.ts. */
export const HUBS = [
  { id: "kano", desk: "nigeria", officeIds: ["kano"], city: "Kano", name: "Kano Operational HQ", coords: "12.00° N, 8.52° E",
    text: "Day-to-day delivery for Nigeria runs from here: field teams, agency banking and state programmes.",
    capabilities: ["Agency banking and disbursements", "State and market revenue collection", "Construction and redevelopment"],
    projects: [{ title: "KIRS/OPAY Payment Collection Systems", year: "2022", ref: "kirs" }, { title: "Tarauni Shopping Complex Redevelopment", year: "2024", ref: "tarauni" }] },
  { id: "abuja", desk: "nigeria", officeIds: ["abuja-registered", "abuja-branch"], city: "Abuja", name: "Abuja Federal & Registered Office", coords: "9.06° N, 7.49° E",
    text: "Our registered corporate office for CAC and NCC, and the point of contact for federal institutions.",
    capabilities: ["Federal procurement and tenders", "GovTech platforms and consulting", "Regulatory correspondence"],
    projects: [{ title: "Digital Platform Established for the National Assembly", year: "2024", ref: "nass" }, { title: "Galaxy Backbone Stakeholder Forum", year: "2023", ref: "galaxy" }] },
  { id: "maiduguri", desk: "nigeria", officeIds: ["maiduguri"], city: "Maiduguri", name: "Maiduguri Regional Hub", coords: "11.83° N, 13.15° E",
    text: "Our base for the north-east, set up around humanitarian and social payment programmes.",
    capabilities: ["Cash disbursement programmes", "Beneficiary verification", "North-east field coordination"],
    projects: [{ title: "National Cash Disbursement Programmes", year: "2019–2021", ref: "disbursement" }] },
  { id: "makkah", desk: "saudi", officeIds: ["makkah"], city: "Makkah", name: "Makkah Saudi Desk", coords: "21.42° N, 39.83° E",
    text: "A MISA-registered branch that helps investors set up in the Kingdom and advises on property.",
    capabilities: ["MISA registration and company setup", "PRO, Iqama and government relations", "Al-Aqar property advisory"],
    projects: [{ title: "KGM Secures Saudi Arabia Investment Registration", year: "2026", ref: "misa" }, { title: "Al-Aqar Saudi Real Estate", year: "", ref: "" }] },
];
