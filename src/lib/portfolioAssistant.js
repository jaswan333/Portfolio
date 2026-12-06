import { EMAIL, PHONE, GITHUB, LINKEDIN, RESUME_URL } from "../data/links";

const FALLBACK =
  "I don't have that in Jaswan's portfolio yet. Try skills, projects, internships, hackathons, certifications, LeetCode, or how to contact him.";

const RULES = [
  {
    test: /name|who (is|are) (you|jaswan)|introduce/i,
    answer:
      "Jaswan L is an AI/ML engineer and B.Tech Artificial Intelligence & Data Science student at Sri Eshwar College of Engineering (2024–2028), CGPA 8.27/10 through IV semester.",
  },
  {
    test: /email|contact|reach|phone|call/i,
    answer: `Reach Jaswan at ${EMAIL} or ${PHONE}. LinkedIn: ${LINKEDIN} · GitHub: ${GITHUB}`,
  },
  {
    test: /github/i,
    answer: `Jaswan's GitHub: ${GITHUB}`,
  },
  {
    test: /linkedin/i,
    answer: `Jaswan's LinkedIn: ${LINKEDIN}`,
  },
  {
    test: /resume|cv|download/i,
    answer: `Resume (Google Drive): ${RESUME_URL}`,
  },
  {
    test: /open|hire|intern|collab|availability|available/i,
    answer:
      "Jaswan is open to AI/ML internships, research collaborations, and agentic / production ML work. Use the contact form or email — focus areas include AI/ML engineering, Generative AI, Agentic AI, CV, and full-stack AI.",
  },
  {
    test: /skill|tech|language|framework|tool|stack/i,
    answer:
      "Stack: Python, Java, C/C++, FastAPI, Streamlit, LangChain, LangGraph, Groq, Scikit-learn, XGBoost, SHAP, Pandas, NumPy, RAG, AI agents, LLMs, FAISS, ChromaDB, MongoDB, MySQL, Git, AWS — plus DSA, deployment, and feature engineering.",
  },
  {
    test: /rag|langchain|agent|generat|llm|embed/i,
    answer:
      "Generative & agentic focus: LangChain, LangGraph, Groq, RAG pipelines, AI agents, LLMs, embeddings, semantic search, ChromaDB, and Sentence Transformers — used in ScholarAI, DataSentinel, and Voice4Farmers.",
  },
  {
    test: /main project|resume project|highlight|best project|top project/i,
    answer:
      "Resume-flagged builds: Predictive Maintenance & RUL (0.889 ROC-AUC, 0.785 R²), DataSentinel (92% quarantine recall; attack success 99.64% → 6.18%), and Voice4Farmers (multilingual farmer assistant).",
  },
  {
    test: /project/i,
    answer:
      "Projects: Predictive Maintenance, DataSentinel, Voice4Farmers (resume highlights), plus ScholarAI, Industrial Digital Twin, Dr. ML, Plant Disease Detection, YouTube Recommender, Hospital Management, and Book Finder. Ask about any by name.",
  },
  {
    test: /voice4farm/i,
    answer:
      "Voice4Farmers — multilingual voice + web platform for farmers: RAG, speech, gTTS, Twilio, FastAPI, React; Tamil, Hindi, and English.",
  },
  {
    test: /scholar/i,
    answer:
      "ScholarAI — agentic scholarship & government-scheme recommendations with LangChain, Groq, RAG, ChromaDB, and Sentence Transformers (Algotutor internship).",
  },
  {
    test: /dr.?ml|medical|health|diabetes|heart/i,
    answer: "Dr. ML — diabetes & heart disease risk prediction with Scikit-learn, FastAPI, Streamlit, on AWS EC2.",
  },
  {
    test: /plant|disease|crop|vision/i,
    answer: "Plant Disease Detection — OpenCV / CV pipeline for crop disease class images and plant health scoring.",
  },
  {
    test: /digital.?twin|industrial|edge/i,
    answer:
      "Edge AI Industrial Digital Twin — failure probability, health, energy use, and AI maintenance tips via XGBoost + FastAPI.",
  },
  {
    test: /hospital/i,
    answer: "Hospital Management — MERN app: patients, doctors, appointments, online pharmacy.",
  },
  {
    test: /youtube|recommender/i,
    answer: "AI YouTube Tutorial Recommender — sentiment, engagement, trends; Python, Flask, Scikit-learn.",
  },
  {
    test: /book/i,
    answer: "Book Finder — React + Google Books API discovery UI.",
  },
  {
    test: /datasentinel|poison|backdoor/i,
    answer:
      "DataSentinel (Aspire Code AI) — agentic dataset security: poisoning/backdoor detection, 92% quarantine recall, ResNet-18 + LangGraph agents.",
  },
  {
    test: /predictive|rul|maintenance/i,
    answer:
      "Predictive Maintenance & RUL — XGBoost / Random Forest, SHAP, 0.889 ROC-AUC classification, 0.785 R² RUL, Streamlit dashboard.",
  },
  {
    test: /education|college|university|school|degree|cgpa|gpa/i,
    answer:
      "B.Tech AI & DS, Sri Eshwar College of Engineering (2024–2028), CGPA 8.27/10 (IV sem). XII: 95.2% (KSR Matric). X: 91.1% (IVL Matric).",
  },
  {
    test: /experience|intern|work|algotutor|aspire|aptitude|mern/i,
    answer:
      "Internships: (1) AI/ML — Aspire Code AI (AICTE), DataSentinel. (2) Agentic AI — Algotutor, ScholarAI. (3) MERN — Aptitude Guru Hem (2024).",
  },
  {
    test: /achiev|hackathon|award|win|pec|ey|creatathon|fixforward|bharat|cih|neoverse/i,
    answer:
      "Hackathons: Top 10 — PEC Hacks 3.0; Top 50 — CIH'26 & Neoverse'26; Runner-up — SECE Creatathon; Finalist — AI for Bharat, FixForward, EY Techathon 6.0.",
  },
  {
    test: /leetcode|skillrack|coding|competi/i,
    answer: "CP: LeetCode peak 1650, 150+ problems. Skillrack 1000+ problems, 304 bronzes, rank ~19.6K.",
  },
  {
    test: /certif|claude|anthropic|linguaskill|cambridge|design thinking/i,
    answer:
      "Certs (priority): ML Bootcamp, Claude Certified Developer — Professional, NPTEL Data Science for Engineers, Udemy Gen AI (RAG & agents), Linguaskill Business B1, Python, SQL, NPTEL Design Thinking (Elite), Oracle Java (gallery).",
  },
];

export function getPortfolioAnswer(query) {
  const q = query.trim();
  if (!q) return FALLBACK;
  for (const rule of RULES) {
    if (rule.test.test(q)) return rule.answer;
  }
  return FALLBACK;
}

const URL_RE = /(https?:\/\/[^\s]+)/g;

export function renderMessageParts(text) {
  return text.split(URL_RE).filter(Boolean).map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      let label = part.replace(/^https?:\/\/(www\.)?/, "");
      if (label.length > 42) label = `${label.slice(0, 39)}…`;
      return { type: "link", href: part, label, key: `l-${i}` };
    }
    return { type: "text", value: part, key: `t-${i}` };
  });
}

export const QUICK_PROMPTS = [
  { label: "Resume projects", query: "What are his main resume projects?" },
  { label: "Tech stack", query: "What is his skills and tech stack?" },
  { label: "Hackathons", query: "Tell me about hackathon achievements" },
  { label: "Internships", query: "What internships has he done?" },
  { label: "Certifications", query: "List his certifications" },
  { label: "Contact", query: "How can I contact Jaswan?" },
];

export function typingDelayMs(text) {
  return Math.min(1400, 380 + text.length * 6);
}