import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaExternalLinkAlt } from "react-icons/fa";
import certifications from "../data/certifications";
import { onSpot } from "../lib/onSpot";

export default function Certifications() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="certifications" className="section certs-section">
      <div className="certs-glow" aria-hidden="true" />
      <div className="container certs-inner">
        <div className="section-head">
          <p className="kicker">Credentials</p>
          <h2 className="section-title">Receipts, not badges.</h2>
          <p className="section-sub certs-quote">
            <span className="certs-quote-mark">“</span>
            A certificate marks the checkpoint — the projects after it are how you prove you kept going.
            <span className="certs-quote-mark">”</span>
          </p>
        </div>

        <div className="certs-grid">
          {certifications.map((c, i) => (
            <motion.button
              key={c.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-24px" }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              whileHover={{ y: -5 }}
              onClick={() => setOpen(c)}
              onMouseMove={onSpot}
              className={`cert-card spot${c.featured ? " cert-card--featured" : ""}`}
              style={{ "--card-accent": c.accent }}
            >
              <span className="cert-rank">{String(i + 1).padStart(2, "0")}</span>
              <div className="cert-card-bar" aria-hidden="true" />
              <div className="cert-media">
                <img src={c.image} alt="" loading="lazy" />
              </div>
              <div className="cert-body">
                <div className="cert-tags">
                  {c.featured && (
                    <span className="cert-pill cert-pill--highlight">On resume</span>
                  )}
                  <span className="cert-pill cert-pill--issuer">{c.issuer}</span>
                  <span className="cert-pill">{c.year}</span>
                </div>
                <h3 className="cert-title">{c.title}</h3>
                <p className="cert-hint">Click to view credential</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="cert-modal"
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{ "--card-accent": open.accent }}
            >
              <div className="cert-modal-head">
                <div>
                  <p className="cert-modal-issuer">{open.issuer} · {open.year}</p>
                  <h3 className="cert-modal-title">{open.title}</h3>
                </div>
                <button type="button" onClick={() => setOpen(null)} className="btn-ghost cert-modal-close" aria-label="Close">
                  <FaTimes />
                </button>
              </div>
              <div className="cert-modal-media">
                <img src={open.image} alt={open.title} />
              </div>
              <div className="cert-modal-foot">
                <div className="cert-modal-skills">
                  {open.skills.map((s) => (
                    <span key={s} className="cert-pill">{s}</span>
                  ))}
                </div>
                <div className="cert-modal-actions">
                  {open.verifyId && (
                    <span className="cert-verify">ID {open.verifyId}</span>
                  )}
                  {open.credentialUrl && (
                    <a
                      href={open.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-modal-link"
                    >
                      Verify
                      <FaExternalLinkAlt size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}