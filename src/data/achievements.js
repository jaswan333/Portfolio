const BASE = import.meta.env.BASE_URL;

const achievements = [
  {
    id: 1,
    title: "Top 10 Finalist — PEC Hacks 3.0",
    org: "Panimalar Engineering College",
    type: "National-Level Hackathon",
    year: "2025",
    featured: true,
    color: "#4da3ff",
    description:
      "Secured a Top 10 finalist position by developing and presenting a working technical solution at a national hackathon.",
    image: `${BASE}assets/achievements/pec-placeholder.jpeg`,
  },
  {
    id: 2,
    title: "Top 50 Finalist — CIH Hackathon",
    org: "AIC RAISE & Rathinam Global Deemed to be University",
    type: "24-Hour Innovation Challenge",
    year: "2026",
    featured: true,
    color: "#e85d4c",
    description:
      "CIH'26 — Coimbatore Innovation Hackathon 2026, a 24-hour challenge held on 4th & 5th August 2026, organised by AIC RAISE and Rathinam Global Deemed to be University.",
    image: `${BASE}assets/achievements/cih-2026.jpg`,
  },
  {
    id: 3,
    title: "Runner-up — Creatathon",
    org: "Sri Eshwar College of Engineering",
    type: "Inter-College Hackathon",
    year: "2024",
    featured: true,
    color: "#f5c16c",
    description:
      "Achieved Runner-up at SECE Creatathon — an on-campus build sprint focused on creative problem-solving and working prototypes.",
    image: `${BASE}assets/achievements/creatathon-2024.jpg`,
  },
  {
    id: 4,
    title: "Top 50 Finalist — Neoverse'26",
    org: "Coimbatore Institute of Technology & SDC",
    type: "National AI Hackathon",
    year: "2026",
    featured: true,
    color: "#2dd4bf",
    description:
      "Neoverse'26 — 24-hour national-level AI hackathon organised by the Department of Computing — AI & ML, CIT, in collaboration with SDC, held on 7th & 8th March 2026.",
    image: `${BASE}assets/achievements/neoverse-2026.jpg`,
  },
  {
    id: 5,
    title: "Finalist — AI for Bharat Hackathon",
    org: "Hack2Skill & AWS",
    type: "National Hackathon",
    year: "2026",
    featured: true,
    color: "#3ecf9a",
    description:
      "Qualified as a finalist in a national hackathon focused on real-world AI solutions for India, powered by AWS.",
    image: `${BASE}assets/achievements/ai-for-bharat-placeholder.png`,
  },
  {
    id: 6,
    title: "Finalist — FixForward Ideathon",
    org: "HYRUP",
    type: "Ideathon",
    year: "2026",
    featured: false,
    color: "#8b9dc3",
    description:
      "Selected as a finalist in the FixForward Ideathon for innovative problem framing and technical execution.",
    image: `${BASE}assets/achievements/fixforward-placeholder.png`,
  },
  {
    id: 7,
    title: "Finalist — EY Techathon 6.0",
    org: "Ernst & Young",
    type: "Technology Challenge",
    year: "2025",
    featured: true,
    color: "#c9a46a",
    description:
      "Advanced to the final round and delivered a prototype for the assigned enterprise technology challenge.",
    image: `${BASE}assets/achievements/ey-techathon-placeholder.png`,
  },
];

export default achievements;