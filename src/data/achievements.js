const BASE = import.meta.env.BASE_URL;

const achievements = [
  {
    id: 1,
    title: "Top 10 Finalist — PEC Hacks 3.0",
    org: "Panimalar Engineering College",
    type: "National-Level Hackathon",
    year: "2025",
    description: "Secured a Top 10 finalist position in a national-level hackathon by developing and presenting a working technical solution.",
    image: `${BASE}assets/achievements/pec-placeholder.svg`,
  },
  {
    id: 2,
    title: "Finalist — FixForward Ideathon",
    org: "HYRUP",
    type: "Ideathon",
    year: "2026",
    description: "Selected as a finalist in the FixForward Ideathon, demonstrating innovative problem-solving and technical execution.",
    image: `${BASE}assets/achievements/fixforward-placeholder.svg`,
  },
  {
    id: 3,
    title: "Finalist — AI for Bharat Hackathon",
    org: "Hack2Skill & AWS",
    type: "National Hackathon",
    year: "2026",
    description: "Built and submitted a qualified prototype demonstrating technical execution using generative AI and AWS technologies to address a real-world challenge for India.",
    image: `${BASE}assets/achievements/ai-for-bharat-placeholder.svg`,
  },
  {
    id: 4,
    title: "Final Round Shortlisted — EY Techathon 6.0",
    org: "Ernst & Young",
    type: "Technology Challenge",
    year: "2025",
    description: "Advanced to the final stage and developed a functional prototype for the assigned technology challenge.",
    image: `${BASE}assets/achievements/ey-techathon-placeholder.svg`,
  },
  {
    id: 5,
    title: "Runner-up — Creatathon",
    org: "Sri Eshwar College of Engineering",
    type: "Inter-College Hackathon",
    year: "2024",
    description: "Achieved Runner-up position at Creatathon, demonstrating creative problem-solving and technical execution under competition pressure.",
    image: `${BASE}assets/achievements/creatathon-placeholder.svg`,
  },
];

export default achievements;
