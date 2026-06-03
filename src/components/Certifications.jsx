import { motion } from "framer-motion";
import certificates from "../data/certificates";

const issuerColor = { NPTEL: "#F59E0B", Udemy: "#7C3AED" };
const issuerBg    = { NPTEL: "#FEF3C7", Udemy: "#F5F3FF" };

export default function Certifications() {
  return (
    <section id="certifications" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.5rem" }}>
          {certificates.map((c, i) => {
            const col = issuerColor[c.issuer] || "#2563EB";
            const bg  = issuerBg[c.issuer]    || "#EFF6FF";
            return (
              <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.38, delay: i * 0.07 }} className="project-card">
                <div style={{ height: 160, overflow: "hidden", background: "#F8FAFC", position: "relative" }}>
                  <img src={`${import.meta.env.BASE_URL}${c.image}`} alt={c.title} className="project-image"
                    style={{ height: "100%", width: "100%" }}
                    onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(c.issuer)}&background=${bg.replace("#","")}&color=${col.replace("#","")}&size=400&font-size=0.3&bold=true`; }}
                  />
                  <span style={{ position: "absolute", top: 10, left: 10, fontSize: "0.72rem", fontWeight: 700, padding: "0.25rem 0.65rem", borderRadius: 999, color: col, background: bg, border: `1px solid ${col}30` }}>
                    {c.issuer}
                  </span>
                </div>
                <div style={{ padding: "1.25rem" }}>
                  <h3 style={{ color: "#0F172A", fontSize: "0.875rem", fontWeight: 700, lineHeight: 1.4 }}>{c.title}</h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
