import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";

const KB = `
JASWAN L — PORTFOLIO KNOWLEDGE BASE

NAME: Jaswan L
ROLE: AI Engineer | MERN Developer | Problem Solver
EMAIL: jaswan.l2024aids@sece.ac.in
PHONE: +91 9342984498
GITHUB: https://github.com/jaswan333
LINKEDIN: https://www.linkedin.com/in/jaswan-l-28b6a5333

EDUCATION:
- Sri Eshwar College of Engineering — B.E Electronics and Communication Engineering (2024–2028) — CGPA: 8.27
- KSR Matric Public Higher Secondary School — Class XII — 95.2%
- IVL Matric Higher Secondary School — Class X — 91.1%

SKILLS:
Languages: Python, Java, C, C++, JavaScript, HTML5, CSS3
Frameworks: ReactJS, ExpressJS, NodeJS, FastAPI, REST APIs
AI/ML: Machine Learning, Scikit-Learn, Pandas, NumPy, Matplotlib, Linear Regression, RAG Systems
Databases: MongoDB, MySQL
Tools: Git, GitHub, Power BI, VS Code, Excel, Canva

EXPERIENCE:
MERN Stack Developer Intern (2024) — Built React frontends, Express APIs, MongoDB collections, full-stack integration.

PROJECTS:
1. Voice4Farmers — AI-powered multilingual voice assistant for farmers. Tech: Python, FastAPI, Twilio, RAG, gTTS. Category: AI
2. AI YouTube Tutorial Recommender — Recommends educational videos using ML. Tech: Python, Flask, Scikit-Learn, Linear Regression. Category: AI, ML
3. Hospital Management System — Full-stack hospital platform. Tech: React, NodeJS, ExpressJS, MongoDB. Category: Full Stack
4. Book Finder — Book discovery using Google Books API. Tech: React, Google Books API. Category: Full Stack

ACHIEVEMENTS:
- Top 10 Finalist at PEC Hacks 3.0 (2025)
- EY Techathon 6.0 Round 2 Shortlisted (2025)
- Runner Up at Creatathon (2024)
- LeetCode 100+ Problems Solved, Rating: 1477, Global Rank: 410238
- Skillrack 1000+ Problems Solved, 304 Bronze Medals, Rank: 19602

CERTIFICATIONS:
- Data Science For Engineers — NPTEL
- Basic Java Programming — Udemy
- Database Management using SQL — Udemy
- Machine Learning Bootcamp — Udemy
- Advanced Python Programming — Udemy
`;

function getAnswer(q) {
  const query = q.toLowerCase();

  if (/name|who (is|are) (you|jaswan)|introduce/i.test(query))
    return "Jaswan L is an AI Engineer and MERN Developer, currently pursuing B.E in Electronics and Communication Engineering at Sri Eshwar College of Engineering (2024–2028).";

  if (/email|contact|reach/i.test(query))
    return "You can reach Jaswan at jaswan.l2024aids@sece.ac.in or call +91 9342984498.";

  if (/github/i.test(query))
    return "Jaswan's GitHub: https://github.com/jaswan333";

  if (/linkedin/i.test(query))
    return "Jaswan's LinkedIn: https://www.linkedin.com/in/jaswan-l-28b6a5333";

  if (/skill|tech|language|framework|tool/i.test(query))
    return "Jaswan's tech stack includes Python, JavaScript, React, Node.js, Express, FastAPI, MongoDB, MySQL, Machine Learning, Scikit-Learn, Pandas, NumPy, Git, and more.";

  if (/project/i.test(query))
    return "Jaswan has built: (1) Voice4Farmers — AI voice assistant for farmers using RAG & FastAPI, (2) AI YouTube Recommender — ML-based video recommendation, (3) Hospital Management System — Full MERN stack platform, (4) Book Finder — React + Google Books API.";

  if (/voice4farm/i.test(query))
    return "Voice4Farmers is an AI-powered multilingual voice assistant helping farmers access agricultural information through voice calls, built with Python, FastAPI, Twilio, RAG, and gTTS.";

  if (/hospital/i.test(query))
    return "Hospital Management System is a full-stack platform with patient registration, doctor scheduling, appointment booking, online pharmacy, and role-based access, built with React, NodeJS, ExpressJS, and MongoDB.";

  if (/youtube|recommender/i.test(query))
    return "The AI YouTube Tutorial Recommender suggests educational videos using sentiment analysis, engagement metrics, and trend prediction, built with Python, Flask, and Scikit-Learn.";

  if (/book/i.test(query))
    return "Book Finder is a book discovery platform using Google Books API, built with React. Users can search books, explore categories, and view details.";

  if (/education|college|university|school|degree|cgpa|gpa/i.test(query))
    return "Jaswan is studying B.E Electronics and Communication Engineering at Sri Eshwar College of Engineering (2024–2028) with a CGPA of 8.27. Completed Class XII with 95.2% and Class X with 91.1%.";

  if (/experience|intern|work/i.test(query))
    return "Jaswan completed a MERN Stack Developer Internship in 2024, working on React frontends, Express APIs, MongoDB database design, and full-stack integration.";

  if (/achiev|hackathon|award|win|leetcode|skillrack|competi/i.test(query))
    return "Key achievements: Top 10 at PEC Hacks 3.0, EY Techathon 6.0 Round 2 shortlisted, Runner Up at Creatathon, LeetCode 100+ problems (rating 1477), Skillrack 1000+ problems with 304 bronze medals.";

  if (/certif/i.test(query))
    return "Certifications: Data Science For Engineers (NPTEL), Basic Java Programming, Database Management using SQL, Machine Learning Bootcamp, and Advanced Python Programming — all from Udemy/NPTEL.";

  if (/resume|cv/i.test(query))
    return "You can download or view Jaswan's resume from the Resume section of this portfolio, or directly via the Google Drive link.";

  if (/ai|machine learning|ml/i.test(query))
    return "Jaswan specializes in AI & ML using Python, Scikit-Learn, Pandas, NumPy, and RAG systems. He has built real-world AI applications including Voice4Farmers and the YouTube Recommender.";

  if (/mern|fullstack|full.?stack|react|node/i.test(query))
    return "Jaswan is a MERN stack developer proficient in React, Node.js, Express.js, and MongoDB — with real project experience in Hospital Management System and Book Finder.";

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
