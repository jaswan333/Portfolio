import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";

function getAnswer(q) {
  const query = q.toLowerCase();

  if (/name|who (is|are) (you|jaswan)|introduce/i.test(query))
    return "Jaswan L is an AI/ML Engineer and B.Tech Artificial Intelligence and Data Science student at Sri Eshwar College of Engineering (2024–2028), maintaining a CGPA of 8.40.";

  if (/email|contact|reach/i.test(query))
    return "You can reach Jaswan at jaswan.l2024aids@sece.ac.in or call +91 9342984498.";

  if (/github/i.test(query))
    return "Jaswan's GitHub: https://github.com/jaswan333";

  if (/linkedin/i.test(query))
    return "Jaswan's LinkedIn: https://www.linkedin.com/in/jaswan-l-28b6a5333";

  if (/skill|tech|language|framework|tool/i.test(query))
    return "Jaswan's tech stack: Python, JavaScript, Java, C, C++, React, Node.js, Express, FastAPI, Streamlit, LangChain, Scikit-learn, Pandas, NumPy, RAG, AI Agents, LLMs, ChromaDB, MongoDB, MySQL, Git, AWS EC2, and more.";

  if (/project/i.test(query))
    return "Jaswan has built 8 projects: (1) Edge AI Industrial Digital Twin, (2) Voice4Farmers — multilingual AI for farmers, (3) ScholarAI — Agentic AI scholarship assistant, (4) Dr. ML — medical risk prediction, (5) Plant Disease Detection — computer vision, (6) AI YouTube Recommender, (7) Hospital Management System, (8) Book Finder.";

  if (/voice4farm/i.test(query))
    return "Voice4Farmers is a multilingual AI voice and web platform for farmers using RAG, speech recognition, gTTS, Twilio, FastAPI, and React. Supports Tamil, Hindi, and English.";

  if (/scholar/i.test(query))
    return "ScholarAI is an Agentic AI scholarship and government-scheme recommendation platform using LangChain, Groq API, RAG, ChromaDB, and Sentence Transformers.";

  if (/dr.?ml|medical|health|diabetes|heart/i.test(query))
    return "Dr. ML is a healthcare risk-prediction platform for Diabetes and Heart Disease using Scikit-learn, FastAPI, Streamlit, and AWS EC2.";

  if (/plant|disease|crop|vision/i.test(query))
    return "Plant Disease Detection uses computer vision and OpenCV to classify crop diseases from uploaded images and provide a plant health score.";

  if (/digital.?twin|industrial|edge/i.test(query))
    return "The Edge AI Industrial Digital Twin predicts machine failure probability, equipment health, energy consumption, and provides AI-generated maintenance recommendations using XGBoost and FastAPI.";

  if (/hospital/i.test(query))
    return "Hospital Management System is a full-stack MERN platform with patient registration, doctor scheduling, appointment booking, and online pharmacy.";

  if (/youtube|recommender/i.test(query))
    return "The AI YouTube Tutorial Recommender suggests educational videos using sentiment analysis, engagement metrics, and trend prediction, built with Python, Flask, and Scikit-learn.";

  if (/book/i.test(query))
    return "Book Finder is a responsive book-discovery app using Google Books API, built with React.";

  if (/education|college|university|school|degree|cgpa|gpa/i.test(query))
    return "Jaswan is studying B.Tech Artificial Intelligence and Data Science at Sri Eshwar College of Engineering (2024–2028), CGPA 8.40. Class XII: 95.2% (KSR Matric). Class X: 91.1% (IVL Matric).";

  if (/experience|intern|work|algotutor/i.test(query))
    return "Jaswan has two internships: (1) Agentic AI Intern at Algotutor (2026) — built ScholarAI using LangChain, RAG, ChromaDB. (2) MERN Stack Developer Intern (2024) — React, Node.js, Express, MongoDB.";

  if (/achiev|hackathon|award|win|pec|ey|creatathon|fixforward|bharat/i.test(query))
    return "Achievements: Top 10 at PEC Hacks 3.0 (2025), Finalist at FixForward Ideathon (2026), Finalist at AI for Bharat Hackathon by Hack2Skill & AWS (2026), Final Round at EY Techathon 6.0 (2025), Runner-up at Creatathon (2024).";

  if (/leetcode|skillrack|coding|competi/i.test(query))
    return "LeetCode: Rating 1477, 150+ problems solved, Global Rank 410,238. Skillrack: 1000+ problems, 304 Bronze Medals, Rank 19,602.";

  if (/certif/i.test(query))
    return "Certifications: ML Bootcamp (Udemy), Complete Generative AI Course — RAG & AI Agents (Udemy), Data Science for Engineers (NPTEL), Basic Java (Oracle), Database Management SQL (Udemy), Python Programming (Udemy).";

  if (/resume|cv/i.test(query))
    return "You can download Jaswan's resume from the Download Resume button in the hero section or the footer.";

  if (/rag|langchain|agent|generat|llm|embed/i.test(query))
    return "Jaswan works with LangChain, Groq API, RAG, AI Agents, LLMs, Embeddings, Semantic Search, ChromaDB, and Sentence Transformers for Generative and Agentic AI development.";

  return "I couldn't find that information in Jaswan's portfolio. Try asking about his skills, projects, education, experience, achievements, or certifications!";
}

const SUGGESTIONS = ["What projects has Jaswan built?", "What are his skills?", "Tell me about his education", "Any achievements?"];

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm Jaswan's portfolio assistant 👋 Ask me anything about his skills, projects, experience, or achievements." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (q) => {
    const text = (q || input).trim();
    if (!text) return;
    setMessages(m => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { from: "bot", text: getAnswer(text) }]);
    }, 700);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, type: "spring" }}
        onClick={() => setOpen(o => !o)}
        style={{
          position: "fixed", bottom: "2rem", right: "2rem", zIndex: 999,
          width: 56, height: 56, borderRadius: "50%",
          background: "#2563EB", color: "#fff", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 24px rgba(37,99,235,0.4)",
          fontSize: "1.5rem",
        }}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
      >
        {open ? <IoClose size={24} /> : <IoChatbubbleEllipses size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.22 }}
            style={{
              position: "fixed", bottom: "5.5rem", right: "2rem", zIndex: 998,
              width: 360, height: 500, borderRadius: 20,
              background: "#FFFFFF", border: "1px solid #E2E8F0",
              boxShadow: "0 24px 60px rgba(15,23,42,0.14)",
              display: "flex", flexDirection: "column", overflow: "hidden",
            }}
          >
            {/* Header */}
            <div style={{ background: "#0F172A", padding: "1.125rem 1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>🤖</div>
              <div>
                <p style={{ color: "#FFFFFF", fontWeight: 700, fontSize: "0.9rem", margin: 0 }}>Ask About Jaswan</p>
                <p style={{ color: "#94A3B8", fontSize: "0.75rem", margin: 0 }}>Portfolio Assistant</p>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.375rem" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E" }} />
                <span style={{ color: "#94A3B8", fontSize: "0.72rem" }}>Online</span>
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "82%", padding: "0.75rem 1rem", borderRadius: m.from === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                    background: m.from === "user" ? "#2563EB" : "#F8FAFC",
                    color: m.from === "user" ? "#FFFFFF" : "#1E293B",
                    fontSize: "0.85rem", lineHeight: 1.6,
                    border: m.from === "bot" ? "1px solid #E2E8F0" : "none",
                  }}>
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div style={{ display: "flex", gap: 4, padding: "0.75rem 1rem", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "14px 14px 14px 4px", width: "fit-content" }}>
                  {[0, 1, 2].map(i => (
                    <motion.span key={i} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }}
                      style={{ width: 7, height: 7, borderRadius: "50%", background: "#94A3B8", display: "block" }} />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div style={{ padding: "0 1rem 0.75rem", display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => send(s)}
                    style={{ fontSize: "0.72rem", padding: "0.3rem 0.75rem", borderRadius: 999, background: "#EFF6FF", color: "#2563EB", border: "1px solid #DBEAFE", cursor: "pointer", fontWeight: 600 }}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div style={{ padding: "0.875rem 1rem", borderTop: "1px solid #E2E8F0", display: "flex", gap: "0.625rem" }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send()}
                placeholder="Ask about skills, projects..."
                style={{
                  flex: 1, padding: "0.6rem 0.875rem", borderRadius: 10, border: "1px solid #E2E8F0",
                  fontSize: "0.85rem", color: "#0F172A", outline: "none", fontFamily: "inherit",
                  background: "#F8FAFC",
                }}
              />
              <button onClick={() => send()}
                style={{ width: 38, height: 38, borderRadius: 10, background: "#2563EB", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <IoSend size={16} color="#fff" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
