import { motion } from "framer-motion";
import { FaBrain, FaRobot, FaCloudUploadAlt, FaCodeBranch } from "react-icons/fa";
import { onSpot } from "../lib/onSpot";
import asset from "../data/media";

const pillars = [
  {
    Icon: FaBrain,
    label: "Machine Learning",
    desc: "Model development, evaluation, SHAP explainability, and predictive systems for maintenance and healthcare.",
  },
  {
    Icon: FaRobot,
    label: "Generative & Agentic AI",
    desc: "RAG pipelines, LangChain and LangGraph agents, semantic search, embeddings, and grounded LLM applications.",
  },
  {
    Icon: FaCloudUploadAlt,
    label: "Deployment",
    desc: "FastAPI and REST services, Streamlit dashboards, AWS-ready workflows, and production-minded interfaces.",
  },
  {
    Icon: FaCodeBranch,
    label: "End-to-end delivery",
    desc: "From datasets and training to APIs and user-facing tools — systems built to be used, not just demonstrated.",
  },
];

const focusTags = [
  "Python",
  "Machine Learning",
  "Generative AI",
  "RAG",
  "AI Agents",
  "LangChain",
  "LangGraph",
  "FastAPI",
  "Streamlit",
  "SHAP",
  "FAISS",
  "Scikit-learn",
];

const pipeline = ["Data", "Model", "Explainability", "API", "Interface"];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid-bg" aria-hidden="true" />
      <div className="container about-inner">
        <div className="section-head about-head">
          <p className="kicker about-kicker">About me</p>
          <h2 className="section-title about-title">
            AI student.<br />
            Systems builder.
          </h2>
          <p className="section-sub about-sub">
            Hands-on experience across ML, Generative AI, and agentic applications — focused on work that ships.
          </p>
        </div>

        <div className="bento about-bento">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="portrait-frame about-portrait"
          >
            <img
              src={asset("education/academic-cutout.png")}
              alt="Jaswan L — AI & Data Science student"
            />
            <div className="portrait-caption about-caption">
              <p className="serif about-caption-name">Jaswan L</p>
              <p className="about-caption-meta">
                B.Tech AI & Data Science · Sri Eshwar College of Engineering
              </p>
              <p className="about-caption-meta">Coimbatore · CGPA 8.27/10</p>
            </div>
          </motion.div>

          <div className="about-content-col">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bento-card about-main-card spot"
              onMouseMove={onSpot}
            >
              <p className="about-lead">
                I am a <strong>B.Tech Artificial Intelligence and Data Science</strong> student at{" "}
                <strong>Sri Eshwar College of Engineering, Coimbatore</strong>, with practical experience in{" "}
                machine learning, Generative AI, RAG, AI agents, and Python application development.
              </p>
              <p className="about-body">
                I have built and deployed end-to-end AI/ML systems including{" "}
                <strong>predictive maintenance and RUL intelligence</strong>,{" "}
                <strong>multilingual voice AI for farmers</strong>,{" "}
                <strong>scholarship and scheme recommendation</strong>,{" "}
                <strong>industrial digital twins</strong>, and{" "}
                <strong>agentic dataset-security platforms</strong>. I work across model development,
                evaluation, explainability, semantic search, LLM integration, REST APIs, and Streamlit
                deployment.
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="about-pipeline"
                aria-label="Development workflow"
              >
                {pipeline.map((step, i) => (
                  <span key={step} className="about-pipeline-step">
                    {step}
                    {i < pipeline.length - 1 && <span className="about-pipeline-arrow" aria-hidden="true">→</span>}
                  </span>
                ))}
              </motion.div>

              <div className="about-tags">
                {focusTags.map((t) => (
                  <span key={t} className="chip about-chip">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="about-pillar-grid">
              {pillars.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="bento-card about-pillar spot"
                  onMouseMove={onSpot}
                >
                  <c.Icon className="about-pillar-icon" size={17} aria-hidden="true" />
                  <h3 className="about-pillar-title">{c.label}</h3>
                  <p className="about-pillar-desc">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}