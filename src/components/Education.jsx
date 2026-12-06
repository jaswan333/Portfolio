import { motion } from "framer-motion";
import { FaGraduationCap, FaSchool } from "react-icons/fa";
import { onSpot } from "../lib/onSpot";
import asset from "../data/media";

const edu = [
  {
    Icon: FaGraduationCap,
    institution: "Sri Eshwar College of Engineering",
    degree: "B.Tech Artificial Intelligence and Data Science",
    duration: "2024 – 2028",
    score: "CGPA 8.27/10 · IV sem",
    color: "#c9a46a",
    note: "Undergraduate",
  },
  {
    Icon: FaSchool,
    institution: "KSR Matric Public Higher Secondary School",
    degree: "Higher Secondary — Class XII",
    duration: "2022 – 2024",
    score: "95.2%",
    color: "#4da3ff",
    note: "Higher secondary",
  },
  {
    Icon: FaSchool,
    institution: "IVL Matric Higher Secondary School",
    degree: "Secondary — Class X",
    duration: "2021 – 2022",
    score: "91.1%",
    color: "#8fd4c4",
    note: "Secondary",
  },
];

export default function Education() {
  return (
    <section id="education" className="section edu-section">
      <div className="edu-glow" aria-hidden="true" />
      <div className="container edu-inner">
        <div className="section-head">
          <p className="kicker">Academic track</p>
          <h2 className="section-title">Where the math happened.</h2>
          <p className="section-sub edu-sub">
            A focused path through AI &amp; Data Science — from school scores to a working engineering degree.
          </p>
        </div>

        <div className="edu-layout">
          <motion.aside
            className="edu-portrait"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="edu-portrait-stage">
              <span className="edu-portrait-orb edu-portrait-orb-a" aria-hidden="true" />
              <span className="edu-portrait-orb edu-portrait-orb-b" aria-hidden="true" />
              <motion.img
                src={asset("education/academic-cutout.png")}
                alt="Jaswan L, B.Tech Artificial Intelligence and Data Science student"
                className="edu-portrait-img"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.035, y: -6 }}
              />
            </div>
            <div className="edu-portrait-meta">
              <p className="serif edu-portrait-name">Jaswan L</p>
              <p>B.Tech AI &amp; Data Science</p>
            </div>
          </motion.aside>

          <div className="edu-cards">
            {edu.map((e, i) => (
              <motion.article
                key={e.institution}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{ y: -4, x: 4 }}
                className="edu-card spot"
                style={{ "--card-accent": e.color }}
                onMouseMove={onSpot}
              >
                <div className="edu-card-icon" aria-hidden="true">
                  <e.Icon size={16} />
                </div>
                <div className="edu-card-body">
                  <div className="edu-card-top">
                    <h3>{e.institution}</h3>
                    <span className="edu-score">{e.score}</span>
                  </div>
                  <p className="edu-degree">{e.degree}</p>
                  <p className="edu-duration">
                    {e.note} · {e.duration}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
