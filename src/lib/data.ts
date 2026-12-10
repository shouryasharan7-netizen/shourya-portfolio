// All the facts. Kept exactly as they are. No buzzwords.

export const meta = {
  name:     "Shourya Sharan",
  location: "Nagpur, India",
  email:    "shouryasharan27@gmail.com",
  github:   "https://github.com/shouryasharan7-netizen",
  phone:    "+91 76666 56784",
};

// What I'm doing right now
export const status: { org: string; role: string; url?: string }[] = [
  { org: "Zo Initiative",        role: "Software Engineering Lead"         },
  { org: "bits&bytes Nagpur",    role: "Fork Lead, City Operations"        },
  { org: "The Walnut Initiative",role: "Chief Science Officer"             },
  { org: "ThinkEconomics Club",  role: "Head of Tech & Operations"         },
];

// Projects — real ones, with real links where they exist
export const projects: {
  num:    string;
  title:  string;
  desc:   string;
  tech:   string[];
  link?:  string;
  year:   string;
  note?:  string;
}[] = [
  {
    num:   "01",
    title: "MCP Middleware Gateway",
    desc:  "Open-source secure MCP gateway with RBAC, deterministic DLP redaction, Redis/SQLite sessions, OpenTelemetry tracing, and REST/gRPC virtualization.",
    tech:  ["Python", "Redis", "OpenTelemetry", "Kubernetes"],
    link:  "https://github.com/shouryasharan7-netizen/mcpmiddleware",
    year:  "2026",
  },
  {
    num:   "02",
    title: "TerraShield",
    desc:  "Environmental risk command center combining NASA FIRMS satellite feeds, OpenAQ air quality, Random Forest fire risk scoring (R² = 0.93), and safe evacuation routing.",
    tech:  ["FastAPI", "Next.js", "Scikit-Learn", "TypeScript"],
    link:  "https://terrashield-five.vercel.app",
    year:  "2026",
  },
  {
    num:   "03",
    title: "BridgeLearn",
    desc:  "Adaptive accessibility study studio (ADHD, dyslexia, ESL) with Socratic checkpoints, concept dependency mapping, and a burnout-aware syllabus pacer.",
    tech:  ["React", "TypeScript", "Tailwind CSS", "Vitest"],
    link:  "https://bridgelearn-omega.vercel.app",
    year:  "2026",
  },
  {
    num:   "04",
    title: "LLM Cybersecurity Threat Detection",
    desc:  "Co-authoring a research paper on using LLMs for real-time network threat classification. Part of STEMinate's computational research track.",
    tech:  ["Python", "TensorFlow", "Scikit-Learn", "LLM Integration"],
    year:  "2026",
  },
  {
    num:   "05",
    title: "SAT Vocabulary Platform",
    desc:  "Offline-capable spaced-repetition PWA for SAT vocab. Built solo — 6-box Leitner SRS, active recall, gamified streaks. 350+ active users.",
    tech:  ["React", "TypeScript", "Vite", "Tailwind CSS"],
    link:  "https://satvocab.xyz",
    year:  "2025",
  },
  {
    num:   "06",
    title: "Ignicion App",
    desc:  "Interactive Indian cultural heritage platform with AR craft masterclasses, IoT museum telemetry, and GI provenance. Pitched at IGNICION Innovation Conclave 2025 in Mumbai.",
    tech:  ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link:  "https://ignicion-app.vercel.app",
    year:  "2025",
  },
  {
    num:   "07",
    title: "Production Web Platforms",
    desc:  "Full-stack platforms for Shourya Roof, Descreened, and The Walnut Initiative. Built with React and Next.js, using Anthropic Claude MCP for internal workflows.",
    tech:  ["React", "Next.js", "Anthropic MCP", "TypeScript", "Vercel"],
    year:  "2025–26",
  },
  {
    num:   "08",
    title: "Project Cenquity",
    desc:  "AR wearables concept aimed at making smart glasses viable for budget-constrained markets. Pitched at Cenference 2025.",
    tech:  ["Product Strategy", "AR/XR Concepts", "Hardware Ideation"],
    year:  "2025",
    note:  "conceptual",
  },
  {
    num:   "09",
    title: "TGELF Biosand Filter",
    desc:  "Low-cost biosand water filters deployed to households in Nagpur. No electricity required. National Finalist — top 3% of 130 teams.",
    tech:  ["Community Engineering", "Social Impact", "Field Deployment"],
    year:  "2024",
  },
];

// Academic record
export const academics: { label: string; value: string; detail: string }[] = [
  {
    label:  "CBSE Class X",
    value:  "97%",
    detail: "Sanskrit Merit · IT Merit · Centre Point School, 2023",
  },
  {
    label:  "CBSE Class XI",
    value:  "87%",
    detail: "50% Merit Scholarship · AI & Math Merit · 2024",
  },
  {
    label:  "IIT Madras School Connect",
    value:  "Certified",
    detail: "Data Science & AI under Prof. Andrew Thangaraj",
  },
];

// Recognitions that are worth mentioning
export const recognitions: { what: string; detail: string }[] = [
  {
    what:   "National Heritage Quiz — Rank 2 & Rank 5",
    detail: "CBSE Heritage India Quiz · 2,300+ schools · Televised on History TV18",
  },
  {
    what:   "Published Author — 'A Soldier's Story'",
    detail: "Selected at the National Young Author's Fair from 200,000+ submissions",
  },
  {
    what:   "3× DSO U-19 Chess Representative",
    detail: "Consecutive years · also U-19 Football Player",
  },
  {
    what:   "Resera Hackathon — Runner-Up (2nd Place)",
    detail: "2026",
  },
];

// Certifications
export const certifications: string[] = [
  "IIT Madras — Data Science & AI",
  "Anthropic Claude 101",
  "Anthropic Claude Platform 101",
  "Anthropic Intro to MCP",
  "HackerRank Python (Gold)",
  "HackerRank CSS (Gold)",
  "Lighthouse Pathways 2.0 AI Bootcamp",
];

// Skills — just list them, no levels, no graphs
export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "AI & Data",
    items: ["TensorFlow", "Scikit-Learn", "Pandas", "LLM Integration", "Anthropic MCP"],
  },
  {
    category: "Tools",
    items: ["Git", "Figma", "Vercel", "VS Code", "Claude"],
  },
];
