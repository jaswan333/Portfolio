import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import { TbCode } from "react-icons/tb";

function useCounter(target, inView) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      v += step;
      if (v >= target) { setN(target); clearInterval(t); }
      else setN(v);
    }, 18);
    return () => clearInterval(t);
  }, [inView, target]);
  return n;
}

function StatBox({ label, value, suffix = "", color }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const n = useCounter(value, inView);
  return (
    <div ref={ref} style={{ textAlign: "center", padding: "1.25rem 0.75rem", borderRadius: 14, background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
      <p style={{ fontSize: "1.6rem", fontWeight: 900, color, margin: 0, lineHeight: 1 }}>{n.toLocaleString()}{suffix}</p>
      <p style={{ color: "#64748B", fontSize: "0.72rem", fontWeight: 600, marginTop: "0.375rem" }}>{label}</p>
    </div>
  );
}

const profiles = [
  {
    name: "LeetCode", Icon: SiLeetcode, color: "#F59E0B",
    link: "https://leetcode.com/jaswan",
    description: "Data Structures & Algorithms",
    stats: [
      { label: "Contest Rating", value: 1477 },
      { label: "Problems Solved", value: 150, suffix: "+" },
      { label: "Global Rank", value: 410238 },
    ],
  },
  {
    name: "Skillrack", Icon: TbCode, color: "#2563EB",
    link: "https://www.skillrack.com/jaswan",
    description: "Competitive Programming",
    stats: [
      { label: "Problems Solved", value: 1000, suffix: "+" },
      { label: "Bronze Medals", value: 304 },
      { label: "Rank", value: 19602 },
    ],
  },
];

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Competitive Programming</p>
          <h2 className="section-title">Coding Profiles</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.75rem", maxWidth: 860, margin: "0 auto" }}>
          {profiles.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.75rem" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: `${p.color}15`, border: `1px solid ${p.color}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p.Icon size={24} style={{ color: p.color }} />
                </div>
                <div>
                  <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "1.05rem", margin: 0 }}>{p.name}</h3>
                  <p style={{ color: "#64748B", fontSize: "0.8rem", margin: 0 }}>{p.description}</p>
                </div>
                <a href={p.link} target="_blank" rel="noreferrer" className="btn-secondary"
                  style={{ marginLeft: "auto", padding: "0.4rem 0.875rem", fontSize: "0.8rem" }}>Visit ↗</a>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
                {p.stats.map(s => <StatBox key={s.label} {...s} color={p.color} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
