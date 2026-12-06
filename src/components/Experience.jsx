import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import experience from "../data/experience";
import { onSpot } from "../lib/onSpot";

export default function Experience() {
  const [cert, setCert] = useState(null);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") setCert(null);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  return (
    <section id="experience" className="section experience-section">
      <div className="exp-section-glow" aria-hidden="true" />
      <div className="container exp-inner">
        <div className="section-head">
          <p className="kicker">Internships</p>
          <h2 className="section-title exp-section-title">Industry experience.</h2>
          <p className="section-sub exp-section-sub">
            AI/ML and agentic application work — from capstone security systems to scholarship intelligence and full-stack delivery.
          </p>
        </div>

        <div className="exp-list">
          {experience.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`exp-role-card spot${exp.certificate ? " exp-role-card--has-cert" : ""}`}
              style={{ "--card-accent": exp.color }}
              onMouseMove={onSpot}
            >
              <div className="exp-role-bar" aria-hidden="true" />

              <div className={exp.certificate ? "exp-role-layout" : undefined}>
                <div className="exp-role-body">
                  <div className="exp-role-tags">
                    {exp.featured && <span className="exp-tag exp-tag--featured">Featured</span>}
                    <span className="exp-tag">{exp.year}</span>
                    {exp.project && <span className="exp-tag">Project · {exp.project}</span>}
                  </div>
                  <h3 className="exp-role-title">{exp.role}</h3>
                  <p className="exp-role-org">{exp.org}</p>
                  {exp.program && <p className="exp-role-program">{exp.program}</p>}
                  <p className="exp-role-desc">{exp.description}</p>
                  <ul className="exp-role-points">
                    {exp.responsibilities.slice(0, 4).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="exp-tech-row">
                    {exp.technologies.map((t) => (
                      <span key={t} className="exp-tech">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {exp.certificate && (
                  <button
                    type="button"
                    className="exp-cert-side"
                    onClick={() => setCert(exp)}
                    aria-label={`Open ${exp.org} certificate`}
                  >
                    <span className="exp-cert-frame">
                      <img src={exp.certificate} alt={`${exp.org} internship certificate`} />
                    </span>
                    <span className="exp-cert-hint">Tap to enlarge</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {cert && (
          <motion.div
            className="modal-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCert(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="exp-cert-modal"
            >
              <div className="exp-cert-modal-head">
                <p>{cert.org} · Certificate</p>
                <button type="button" onClick={() => setCert(null)} className="btn-ghost exp-cert-close">
                  <FaTimes />
                </button>
              </div>
              <img
                src={cert.certificate}
                alt=""
                style={{ maxHeight: "70vh", objectFit: "contain", background: "#fff" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}