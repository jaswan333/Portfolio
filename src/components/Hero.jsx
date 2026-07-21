import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

const GITHUB = "https://github.com/jaswan333";
const LINKEDIN = "https://www.linkedin.com/in/jaswan-l-28b6a5333";
const RESUME = "https://drive.google.com/file/d/1GX0Yb0SeTpUuEW1lyxIxLhv8Mp55_xn2/view?usp=drive_link";

const roles = ["AI Engineer", "Generative AI Developer", "Agentic AI Builder", "Machine Learning Developer"];

const fu = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay: d, ease: [0.22, 1, 0.36, 1] },
});

const stats = [
  { val: "1000+", label: "Problems Solved" },
  { val: "8+",    label: "Projects Built"  },
  { val: "8.40",  label: "CGPA"            },
  { val: "Top 10",label: "Hackathon Rank"  },
];

const floatingTags = [
  { label: "AI Agents", top: "18%", left: "-14%", delay: 0 },
  { label: "ML Systems", top: "72%", right: "-14%", delay: 0.6 },
  { label: "RAG", top: "82%", left: "-10%", delay: 1.1 },
  { label: "Computer Vision", top: "12%", right: "-16%", delay: 0.3 },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx(i => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" style={{ background: "#FFFFFF", padding: "5rem 0 6rem", overflow: "hidden" }}>
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4rem", justifyContent: "space-between" }}>

          {/* LEFT */}
          <div style={{ flex: 1, minWidth: 300 }}>
            <motion.div {...fu(0.05)} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.375rem 0.875rem", borderRadius: 999, background: "#F0FDF4", border: "1px solid #BBF7D0", marginBottom: "1.5rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", flexShrink: 0 }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#15803D" }}>Available for internships and opportunities</span>
            </motion.div>

            <motion.h1 {...fu(0.12)} style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", fontWeight: 900, lineHeight: 1.1, color: "#0F172A", marginBottom: "0.75rem", letterSpacing: "-0.03em" }}>
              Jaswan L
            </motion.h1>

            <motion.div {...fu(0.18)} style={{ marginBottom: "1rem", minHeight: "2.5rem" }}>
              <span style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, color: "#2563EB", letterSpacing: "-0.02em" }}>
                AI/ML Engineer
              </span>
            </motion.div>

            <motion.div {...fu(0.22)} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.3rem 0.875rem", borderRadius: 999, background: "#EFF6FF", border: "1px solid #BFDBFE", marginBottom: "1.25rem" }}>
              <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#2563EB" }}>{roles[roleIdx]}</span>
            </motion.div>

            <motion.div {...fu(0.25)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
              <HiOutlineLocationMarker style={{ color: "#64748B" }} size={15} />
              <span style={{ fontSize: "0.875rem", color: "#64748B", fontWeight: 500 }}>B.Tech AI & Data Science · Sri Eshwar College of Engineering, Tamil Nadu</span>
            </motion.div>

            <motion.p {...fu(0.3)} style={{ fontSize: "1rem", color: "#64748B", lineHeight: 1.8, maxWidth: 520, marginBottom: "2rem" }}>
              Building intelligent, deployable systems across <strong style={{ color: "#0F172A", fontWeight: 600 }}>Machine Learning, Generative AI, Agentic AI, Computer Vision,</strong> and Full-Stack Engineering.
            </motion.p>

            <motion.div {...fu(0.36)} style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2.5rem" }}>
              <a href={RESUME} target="_blank" rel="noreferrer" className="btn-primary">
                <FaDownload size={13} /> Download Resume
              </a>
              <a href="#projects" className="btn-secondary">
                View Projects <FaArrowRight size={13} />
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: "0.75rem 1.125rem" }}>
                <FaGithub size={17} />
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: "0.75rem 1.125rem" }}>
                <FaLinkedin size={17} />
              </a>
            </motion.div>

            <motion.div {...fu(0.44)} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", paddingTop: "2rem", borderTop: "1px solid #E2E8F0" }}>
              {stats.map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "1.4rem", fontWeight: 900, color: "#0F172A", margin: 0, letterSpacing: "-0.02em" }}>{s.val}</p>
                  <p style={{ fontSize: "0.72rem", color: "#64748B", fontWeight: 500, marginTop: "0.2rem" }}>{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ flexShrink: 0, position: "relative" }}
          >
            <div style={{ position: "relative" }}>
              {/* Slow orbit rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                style={{ position: "absolute", inset: -20, borderRadius: "50%", border: "1px dashed #BFDBFE", pointerEvents: "none" }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
                style={{ position: "absolute", inset: -40, borderRadius: "50%", border: "1px dashed #E2E8F0", pointerEvents: "none" }}
              />

              <div className="profile-wrapper">
                <img
                  src={`${import.meta.env.BASE_URL}profile.jpg`}
                  alt="Jaswan L — AI/ML Engineer"
                  className="profile-img"
                  onError={e => { e.target.src = "https://ui-avatars.com/api/?name=Jaswan+L&background=EFF6FF&color=1D4ED8&size=320&font-size=0.33&bold=true"; }}
                />
              </div>

              {/* Floating tags */}
              {floatingTags.map((tag, i) => (
                <motion.div
                  key={tag.label}
                  animate={{ y: [0, i % 2 === 0 ? -7 : 7, 0] }}
                  transition={{ repeat: Infinity, duration: 3.2 + i * 0.4, delay: tag.delay }}
                  style={{
                    position: "absolute",
                    top: tag.top, left: tag.left, right: tag.right,
                    background: "#FFFFFF", border: "1px solid #E2E8F0",
                    borderRadius: 10, padding: "0.45rem 0.875rem",
                    boxShadow: "0 4px 16px rgba(15,23,42,0.08)",
                    fontSize: "0.75rem", fontWeight: 700, color: "#0F172A",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tag.label}
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
