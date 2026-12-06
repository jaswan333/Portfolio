import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp, FaDownload } from "react-icons/fa";
import { RESUME_URL, GITHUB, LINKEDIN, EMAIL } from "../data/links";
import { onSpot } from "../lib/onSpot";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL = [
  { Icon: FaGithub, label: "GitHub", href: GITHUB, accent: "#e6e0d4" },
  { Icon: FaLinkedin, label: "LinkedIn", href: LINKEDIN, accent: "#38bdf8" },
  { Icon: FaEnvelope, label: "Email", href: `mailto:${EMAIL}`, accent: "#c9a46a" },
];

const MARQUEE = ["AI/ML", "Agentic systems", "RAG", "Production ML", "Full-stack AI", "Hackathons", "Open to collab"];

export default function Footer() {
  const [topHover, setTopHover] = useState(false);

  return (
    <footer className="footer">
      <div className="footer-top-band" aria-hidden="true" />
      <div className="footer-marquee-wrap" aria-hidden="true">
        <div className="footer-marquee">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={`${item}-${i}`} className="footer-marquee-item">
              {item}
              <span className="footer-marquee-sep">◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container footer-inner">
        <div className="footer-grid">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#hero" className="footer-logo">
              Jaswan
            </a>
            <p className="footer-role">AI/ML Engineer</p>
            <p className="footer-tagline">
              Systems with receipts — designed, built, and shipped by Jaswan L.
            </p>
          </motion.div>

          <motion.nav
            className="footer-nav"
            aria-label="Footer"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            <p className="footer-col-title">Explore</p>
            <ul className="footer-nav-list">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-nav-link">
                    <span className="footer-nav-dot" aria-hidden="true" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div
            className="footer-connect"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p className="footer-col-title">Connect</p>
            <div className="footer-social-grid">
              {SOCIAL.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") || s.href.startsWith("mailto") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="footer-social spot"
                  style={{ "--card-accent": s.accent }}
                  onMouseMove={onSpot}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <s.Icon size={18} />
                  <span>{s.label}</span>
                </motion.a>
              ))}
            </div>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="footer-resume">
              <FaDownload size={12} aria-hidden="true" />
              Resume
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#contact"
          className="footer-cta spot"
          style={{ "--card-accent": "#4da3ff" }}
          onMouseMove={onSpot}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -3 }}
        >
          <motion.span
            className="footer-cta-shimmer"
            aria-hidden="true"
            animate={{ x: ["-120%", "220%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
          />
          <span className="footer-cta-copy">
            <strong>Have a build in mind?</strong>
            <span>Jump to contact — let&apos;s scope it.</span>
          </span>
          <span className="footer-cta-arrow" aria-hidden="true">→</span>
        </motion.a>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Jaswan L</p>
          <motion.button
            type="button"
            className="footer-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            onHoverStart={() => setTopHover(true)}
            onHoverEnd={() => setTopHover(false)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Back to top"
          >
            <motion.span
              animate={{ y: topHover ? -3 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <FaArrowUp size={12} />
            </motion.span>
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}