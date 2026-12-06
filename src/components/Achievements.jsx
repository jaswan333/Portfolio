import { motion } from "framer-motion";
import achievements from "../data/achievements";
import HackathonBanner from "./HackathonBanner";
import { onSpot } from "../lib/onSpot";

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="achievements-glow" aria-hidden="true" />
      <div className="container achievements-inner">
        <div className="section-head">
          <p className="kicker">Proof of pressure</p>
          <h2 className="section-title">Hackathons I survived.</h2>
          <p className="section-sub achievements-quote">
            <span className="achievements-quote-mark">“</span>
            Deadlines compress ideas into demos — these are the rounds where building under pressure became a habit.
            <span className="achievements-quote-mark">”</span>
          </p>
        </div>

        <HackathonBanner />

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-24px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className={`achievement-card spot${a.featured ? " achievement-card--featured" : ""}`}
              style={{ "--card-accent": a.color }}
              onMouseMove={onSpot}
            >
              <motion.span
                className="achievement-rank"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 + 0.1 }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <div className="achievement-card-bar" aria-hidden="true" />
              <div className="achievement-media">
                <img src={a.image} alt={a.title} loading="lazy" />
              </div>
              <div className="achievement-body">
                <div className="achievement-tags">
                  {a.featured && <span className="achievement-pill achievement-pill--highlight">Highlight</span>}
                  <span className="achievement-pill">{a.year}</span>
                  <span className="achievement-pill achievement-pill--type">{a.type}</span>
                </div>
                <h3 className="achievement-title">{a.title}</h3>
                <p className="achievement-org">{a.org}</p>
                <p className="achievement-desc">{a.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}