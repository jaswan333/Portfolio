import { motion } from "framer-motion";
import {
  SiPython, SiJavascript, SiHtml5, SiCss, SiCplusplus, SiC,
  SiReact, SiExpress, SiNodedotjs, SiFastapi,
  SiScikitlearn, SiPandas, SiNumpy, SiPlotly,
  SiMongodb, SiMysql, SiGit, SiGithub, SiCanva,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbApi, TbChartLine, TbBrain, TbChartBar } from "react-icons/tb";
import { BiLogoVisualStudio } from "react-icons/bi";
import { RiFileExcel2Line } from "react-icons/ri";

const categories = [
  {
    label: "Programming Languages", color: "#2563EB",
    skills: [
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: FaJava },
      { name: "C", Icon: SiC },
      { name: "C++", Icon: SiCplusplus },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: SiCss },
    ],
  },
  {
    label: "Frameworks & Libraries", color: "#7C3AED",
    skills: [
      { name: "ReactJS", Icon: SiReact },
      { name: "ExpressJS", Icon: SiExpress },
      { name: "NodeJS", Icon: SiNodedotjs },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "REST APIs", Icon: TbApi },
    ],
  },
  {
    label: "AI / Machine Learning", color: "#059669",
    skills: [
      { name: "ML", Icon: TbBrain },
      { name: "Scikit-Learn", Icon: SiScikitlearn },
      { name: "Pandas", Icon: SiPandas },
      { name: "NumPy", Icon: SiNumpy },
      { name: "Matplotlib", Icon: SiPlotly },
      { name: "Regression", Icon: TbChartLine },
      { name: "RAG Systems", Icon: TbBrain },
    ],
  },
  {
    label: "Databases", color: "#DC2626",
    skills: [
      { name: "MongoDB", Icon: SiMongodb },
      { name: "MySQL", Icon: SiMysql },
    ],
  },
  {
    label: "Tools & Platforms", color: "#D97706",
    skills: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "Power BI", Icon: TbChartBar },
      { name: "VS Code", Icon: BiLogoVisualStudio },
      { name: "Excel", Icon: RiFileExcel2Line },
      { name: "Canva", Icon: SiCanva },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="section-header">
          <p className="section-label">Technical Expertise</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">A comprehensive toolkit built through projects, internships, and continuous learning.</p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
          {categories.map((cat, ci) => (
            <motion.div key={cat.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: ci * 0.07 }}>

              {/* Category label */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
                <div style={{ width: 4, height: 20, background: cat.color, borderRadius: 2 }} />
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0F172A" }}>{cat.label}</h3>
                <div style={{ flex: 1, height: 1, background: "#E2E8F0" }} />
              </div>

              {/* Skills grid */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                {cat.skills.map((s, si) => (
                  <motion.div key={s.name}
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: si * 0.04 }}
                    whileHover={{ translateY: -3, boxShadow: `0 4px 16px ${cat.color}18` }}
                    style={{
                      display: "flex", alignItems: "center", gap: "0.625rem",
                      padding: "0.625rem 1.125rem", borderRadius: 12,
                      background: "#FFFFFF", border: "1px solid #E2E8F0",
                      transition: "all 0.22s", cursor: "default",
                    }}
                  >
                    <s.Icon size={18} style={{ color: cat.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1E293B", whiteSpace: "nowrap" }}>{s.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
