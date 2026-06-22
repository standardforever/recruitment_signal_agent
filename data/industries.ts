import type { Industry } from "@/types";

export const INDUSTRIES: Industry[] = [
  {
    name: "Technology & SaaS",
    description:
      "From seed-stage startups to enterprise software firms. Funding signals, CTO changes, and product launch indicators.",
    signals: ["Series A–C funding", "CTO appointments", "Tech stack migrations", "Product launches", "Developer headcount spikes"],
    icon: "💻",
    example: {
      company: "Arcflow Technologies",
      signal: "Series B closed — engineering expansion expected",
      score: 94,
    },
  },
  {
    name: "Financial Services",
    description:
      "Banks, fintechs, asset managers, and insurers. Regulatory signals, license approvals, and compliance hiring triggers.",
    signals: ["FCA authorisations", "M&A activity", "Compliance regime changes", "New product launches", "Board appointments"],
    icon: "🏦",
    example: {
      company: "Meridian Capital",
      signal: "FCA Part 4A permission granted for new asset class",
      score: 88,
    },
  },
  {
    name: "Healthcare & Life Sciences",
    description:
      "NHS Trusts, private health, pharma, and medtech. MHRA approvals, contract wins, and clinical expansion signals.",
    signals: ["MHRA approvals", "NHS contract awards", "Clinical trial phases", "Site expansions", "Executive appointments"],
    icon: "⚕️",
    example: {
      company: "Vantage Health Systems",
      signal: "NHS framework contract awarded — clinical staffing expected",
      score: 91,
    },
  },
  {
    name: "Engineering & Manufacturing",
    description:
      "Industrial, aerospace, automotive, and precision engineering. Plant expansions, contract wins, and capex signals.",
    signals: ["Planning applications", "Contract announcements", "Equipment procurement", "Site expansions", "ISO certifications"],
    icon: "⚙️",
    example: {
      company: "Kinetic Group",
      signal: "£12M manufacturing facility planning approval granted",
      score: 83,
    },
  },
  {
    name: "Legal & Professional Services",
    description:
      "Law firms, accountancies, consultancies. Mergers, practice area growth, and regulatory change signals.",
    signals: ["Firm mergers", "Practice area launches", "Partner departures", "Regulatory changes", "Litigation spikes"],
    icon: "⚖️",
    example: {
      company: "Fortis Legal",
      signal: "Merger with Bristol-based firm — integration roles expected",
      score: 85,
    },
  },
  {
    name: "Construction & Real Estate",
    description:
      "Developers, contractors, and property companies. Planning signals, contract awards, and site commencement triggers.",
    signals: ["Planning permissions", "Contract awards", "Land acquisitions", "Site starts", "Pre-application enquiries"],
    icon: "🏗️",
    example: {
      company: "Whitmore Developments",
      signal: "1,200-unit residential scheme planning approved",
      score: 79,
    },
  },
  {
    name: "Sales, Marketing & Commercial",
    description:
      "Revenue-focused teams at scale-ups and enterprises. Revenue triggers, reorg signals, and commercial expansion indicators.",
    signals: ["ARR milestones", "Sales leadership changes", "Market entry announcements", "Partnership deals", "Funding events"],
    icon: "📈",
    example: {
      company: "Prism Analytics",
      signal: "New VP Sales appointed from Salesforce — SDR build expected",
      score: 87,
    },
  },
  {
    name: "Energy & Utilities",
    description:
      "Traditional energy, renewables, and infrastructure. Licence awards, project approvals, and capital programme signals.",
    signals: ["Ofgem licences", "NSIP consents", "Grid connection agreements", "Project finance closures", "JV formations"],
    icon: "⚡",
    example: {
      company: "Verdant Energy",
      signal: "Offshore wind development consent granted — 340MW project",
      score: 92,
    },
  },
];
