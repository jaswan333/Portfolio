import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

const GITHUB = "https://github.com/jaswan333";
const LINKEDIN = "https://www.linkedin.com/in/jaswan-l-28b6a5333";
const RESUME = "https://drive.google.com/file/d/1GX0Yb0SeTpUuEW1lyxIxLhv8Mp55_xn2/view?usp=drive_link";

const fu = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay: d, ease: [0.22, 1, 0.36, 1] },
});

const stats = [
  { val: "1000+", label: "Problems Solved" },
  { val: "4+",    label: "Projects Built"  },
  { val: "8.27",  label: "CGPA"            },
  { val: "Top 10",label: "Hackathon Rank"  },
];

export default function Hero() {
  return (
    <section id="hero" style={{ background: "#FFFFFF", padding: "5rem 0 6rem", overflow: "hidden" }}>
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4rem", justifyContent: "space-between" }}>

          {/* LEFT */}
          <div style={{ flex: 1, minWidth: 320 }}>
            {/* Available badge */}
            <motion.div {...fu(0.05)} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.375rem 0.875rem", borderRadius: 999, background: "#F0FDF4", border: "1px solid #BBF7D0", marginBottom: "1.5rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", flexShrink: 0 }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#15803D" }}>Available for opportunities</span>
            </motion.div>

            <motion.h1 {...fu(0.12)} style={{ fontSize: "clamp(2.4rem, 5vw, 3.75rem)", fontWeight: 900, lineHeight: 1.08, color: "#0F172A", marginBottom: "1.25rem", letterSpacing: "-0.03em" }}>
              Jaswan L<br />
              <span style={{ color: "#2563EB" }}>AI Engineer &</span>
              <br />MERN Developer
            </motion.h1>

            <motion.div {...fu(0.2)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
              <HiOutlineLocationMarker style={{ color: "#64748B" }} size={15} />
              <span style={{ fontSize: "0.9rem", color: "#64748B", fontWeight: 500 }}>Sri Eshwar College of Engineering, Tamil Nadu</span>
            </motion.div>

            <motion.p {...fu(0.27)} style={{ fontSize: "1.05rem", color: "#64748B", lineHeight: 1.75, maxWidth: 520, marginBottom: "2rem" }}>
              Building intelligent software systems using <strong style={{ color: "#0F172A", fontWeight: 600 }}>AI, Machine Learning,</strong> Agentic Workflows and <strong style={{ color: "#0F172A", fontWeight: 600 }}>Full Stack Development.</strong>
            </motion.p>

            <motion.div {...fu(0.33)} style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2.5rem" }}>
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

            {/* Stats */}
            <motion.div {...fu(0.42)} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", paddingTop: "2rem", borderTop: "1px solid #E2E8F0" }}>
              {stats.map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "1.5rem", fontWeight: 900, color: "#0F172A", margin: 0, letterSpacing: "-0.02em" }}>{s.val}</p>
                  <p style={{ fontSize: "0.75rem", color: "#64748B", fontWeight: 500, marginTop: "0.2rem" }}>{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ flexShrink: 0 }}
          >
            <div style={{ position: "relative" }}>
              <div className="profile-wrapper">
                <img
                  src={`${import.meta.env.BASE_URL}profile.jpg`}
                  alt="Jaswan L"
                  className="profile-img"
                  onError={e => { e.target.src = "https://ui-avatars.com/api/?name=Jaswan+L&background=EFF6FF&color=1D4ED8&size=320&font-size=0.33&bold=true"; }}
                />
              </div>
              {/* Decorative rings */}
              <div style={{ position: "absolute", inset: -16, borderRadius: "50%", border: "1px dashed #E2E8F0", pointerEvents: "none" }} />
              <div style={{ position: "absolute", inset: -32, borderRadius: "50%", border: "1px dashed #F1F5F9", pointerEvents: "none" }} />
              {/* Floating tag */}
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3.5 }}
                style={{ position: "absolute", bottom: 16, right: -16, background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: "0.625rem 1rem", boxShadow: "0 8px 24px rgba(15,23,42,0.1)", fontSize: "0.8rem", fontWeight: 700, color: "#0F172A", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                🤖 <span>AI Engineer</span>
              </motion.div>
              <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 0.7 }}
                style={{ position: "absolute", top: 24, left: -20, background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: "0.625rem 1rem", boxShadow: "0 8px 24px rgba(15,23,42,0.1)", fontSize: "0.8rem", fontWeight: 700, color: "#0F172A", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                ⚡ <span>MERN Dev</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
