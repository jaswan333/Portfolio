import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";
import { GITHUB, LINKEDIN, RESUME_URL } from "../data/links";
import heroProfile from "../assets/images/hero-profile.jpg";

const roles = ["AI Engineer", "Generative AI Developer", "Agentic AI Builder", "Machine Learning Developer"];
const stats = [
  { val: "1000+", label: "Problems" },
  { val: "10+", label: "Projects" },
  { val: "8.27", label: "CGPA" },
  { val: "Top 10", label: "Hackathon" },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="hero">
      <img
        className="hero-photo"
        src={heroProfile}
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
      />
      <div className="hero-veil" aria-hidden="true" />
      <div className="container">
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-pill"
          >
            <span className="hero-pill-dot" />
            <span>Available for internships and AI roles</span>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="kicker hero-kicker">
            AI / ML Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="display hero-name"
          >
            Jaswan
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="serif hero-role"
          >
            {roles[roleIdx]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="hero-bio"
          >
            B.Tech in Artificial Intelligence and Data Science at Sri Eshwar College of Engineering.
            I design and deploy end-to-end AI systems — predictive maintenance, RAG agents, multilingual
            voice platforms, and dataset security — from model development through APIs and production dashboards.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="hero-actions">
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-primary hero-resume">
              <FaDownload size={13} /> Resume
            </a>
            <a href="#projects" className="btn-ghost">
              View projects <FaArrowRight size={12} />
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="btn-ghost hero-icon-btn" aria-label="GitHub"><FaGithub size={16} /></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn-ghost hero-icon-btn" aria-label="LinkedIn"><FaLinkedin size={16} /></a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="stat-grid hero-stats">
            {stats.map((s) => (
              <div key={s.label} className="stat-cell">
                <strong>{s.val}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}