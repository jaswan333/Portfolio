const GITHUB = "https://github.com/jaswan333";

const projects = [
  {
    id: 1,
    title: "Voice4Farmers",
    description:
      "AI-powered multilingual voice assistant helping farmers access agricultural information through voice calls. Supports multiple regional languages using RAG-based retrieval and text-to-speech synthesis.",
    tech: ["Python", "FastAPI", "Twilio", "RAG", "gTTS"],
    category: ["AI"],
    image: "projects/voice4farmers.png",
    github: GITHUB,
    demo: null,
  },
  {
    id: 2,
    title: "AI YouTube Tutorial Recommender",
    description:
      "Intelligent recommendation engine that suggests educational YouTube videos using sentiment analysis, engagement metrics, trend prediction, and personalized user preferences.",
    tech: ["Python", "Flask", "Scikit Learn", "Linear Regression"],
    category: ["AI", "ML"],
    image: "projects/youtube-ai.png",
    github: GITHUB,
    demo: null,
  },
  {
    id: 3,
    title: "Hospital Management System",
    description:
      "Full-stack hospital management platform with patient registration, doctor scheduling, appointment booking, online pharmacy, and role-based access control.",
    tech: ["React", "NodeJS", "ExpressJS", "MongoDB"],
    category: ["Full Stack"],
    image: "projects/hospital.png",
    github: GITHUB,
    demo: null,
  },
  {
    id: 4,
    title: "Book Finder",
    description:
      "Modern book discovery platform using Google Books API allowing users to search books, explore categories, view covers, and access detailed information.",
    tech: ["React", "Google Books API"],
    category: ["Full Stack"],
    image: "projects/bookfinder.png",
    github: GITHUB,
    demo: null,
  },
];

export default projects;
