const BASE = import.meta.env.BASE_URL;

const experience = [
  {
    id: 1,
    role: "AI/ML Intern",
    org: "Aspire Code AI",
    year: "Aug – Oct 2026",
    dates: "10 Aug 2026 – 16 Oct 2026",
    featured: true,
    color: "#c9a46a",
    program: "AICTE Internship Program in Artificial Intelligence and Machine Learning",
    description:
      "Completed a six-week AICTE AI/ML internship covering machine learning, deep learning, NLP, Generative AI, AI agents, RAG, and model deployment. Built DataSentinel as the capstone project.",
    responsibilities: [
      "Designed and shipped DataSentinel: Agentic Dataset Trust, Poisoning and Backdoor Detection Platform.",
      "Translated a real-world security problem into architecture, implementation, evaluation, and presentation.",
      "Integrated machine learning, deep learning, and LangGraph agentic workflows.",
      "Evaluated quarantine recall and attack-success reduction, then presented the final system.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "ResNet-18",
      "LangGraph",
      "RAG",
      "AI Agents",
    ],
    certificate: `${BASE}assets/experience/aspire-intern.png`,
    project: "DataSentinel",
  },
  {
    id: 2,
    role: "Agentic AI Intern",
    org: "Algotutor",
    year: "2026",
    dates: "2026",
    featured: false,
    color: "#4da3ff",
    description:
      "Worked on Generative AI and Agentic AI application development using LLMs, retrieval-augmented generation, semantic search, embeddings, and vector databases.",
    responsibilities: [
      "Developed ScholarAI, an AI-powered scholarship and government-scheme recommendation system.",
      "Implemented profile-based eligibility matching and personalised recommendations.",
      "Built grounded question-answering workflows using RAG and semantic retrieval.",
      "Integrated LangChain, Groq API, ChromaDB, and Sentence Transformers.",
      "Designed modular Python backend workflows for maintainable AI applications.",
    ],
    technologies: ["Python", "LangChain", "Groq API", "LLMs", "RAG", "AI Agents", "ChromaDB", "Sentence Transformers"],
    certificate: null,
    project: "ScholarAI",
  },
  {
    id: 3,
    role: "MERN Stack Developer Intern",
    org: "Aptitude Guru Hem",
    year: "2024",
    dates: "2024",
    featured: false,
    color: "#8fd4c4",
    description:
      "Built full-stack web applications using the MERN stack with clean REST APIs, responsive UIs, and robust database architectures.",
    responsibilities: [
      "Built responsive React interfaces using reusable components.",
      "Developed REST APIs using Node.js and Express.js.",
      "Designed and queried MongoDB collections.",
      "Integrated frontend, backend, and database workflows.",
    ],
    technologies: ["ReactJS", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    certificate: null,
    project: "Hospital Management System",
  },
];

export default experience;