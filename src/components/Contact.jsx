import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaCopy, FaCheck } from "react-icons/fa";

const GITHUB = "https://github.com/jaswan333";
const LINKEDIN = "https://www.linkedin.com/in/jaswan-l-28b6a5333";
const EMAIL = "jaswan.l2024aids@sece.ac.in";
const PHONE = "+91 9342984498";

const preferredAreas = ["AI/ML Engineering", "Generative AI", "Agentic AI", "Computer Vision", "Full-Stack AI Applications"];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button onClick={copy} style={{ background: "none", border: "none", cursor: "pointer", color: copied ? "#16A34A" : "#64748B", padding: "0.25rem", borderRadius: 6, transition: "color 0.2s" }}
      aria-label={`Copy ${text}`}>
      {copied ? <FaCheck size={13} /> : <FaCopy size={13} />}
    </button>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", _honey: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "loading" | "success"

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim() || form.message.length < 10) e.message = "Message must be at least 10 characters.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form._honey) return; // honeypot
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    if (endpoint) {
      setStatus("loading");
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
        .then(r => { if (r.ok) setStatus("success"); else setStatus(null); })
        .catch(() => setStatus(null));
    } else {
      // mailto fallback
      const body = encodeURIComponent(`Name: ${form.name}\n\n${form.message}`);
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    }
  };

  const field = (key, label, type = "text", rows) => (
    <div style={{ marginBottom: "1.25rem" }}>
      <label htmlFor={key} style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#0F172A", marginBottom: "0.4rem" }}>{label}</label>
      {rows ? (
        <textarea id={key} rows={rows} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: 12, border: `1px solid ${errors[key] ? "#DC2626" : "#E2E8F0"}`, fontSize: "0.9rem", color: "#0F172A", background: "#FFFFFF", resize: "vertical", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
      ) : (
        <input id={key} type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: 12, border: `1px solid ${errors[key] ? "#DC2626" : "#E2E8F0"}`, fontSize: "0.9rem", color: "#0F172A", background: "#FFFFFF", outline: "none", boxSizing: "border-box" }} />
      )}
      {errors[key] && <p style={{ color: "#DC2626", fontSize: "0.78rem", marginTop: "0.3rem" }}>{errors[key]}</p>}
    </div>
  );

  return (
    <section id="contact" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Let's Connect</p>
          <h2 className="section-title">Let's Build Something Intelligent</h2>
          <p className="section-subtitle">Open to AI/ML internships, research collaborations, hackathons, and projects involving practical AI systems.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", maxWidth: 1100, margin: "0 auto" }}>

          {/* LEFT */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            {/* Availability */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.375rem 0.875rem", borderRadius: 999, background: "#F0FDF4", border: "1px solid #BBF7D0", marginBottom: "1.5rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E" }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#15803D" }}>Available for opportunities</span>
            </div>

            {/* Preferred areas */}
            <div style={{ marginBottom: "1.75rem" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>Preferred Areas</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {preferredAreas.map(a => <span key={a} className="badge">{a}</span>)}
              </div>
            </div>

            {/* Contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "1.75rem" }}>
              {[
                { Icon: FaEnvelope, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, color: "#2563EB", bg: "#EFF6FF" },
                { Icon: FaPhone, label: "Phone", value: PHONE, href: `tel:+919342984498`, color: "#16A34A", bg: "#F0FDF4" },
                { Icon: FaGithub, label: "GitHub", value: "github.com/jaswan333", href: GITHUB, color: "#1E293B", bg: "#F8FAFC" },
                { Icon: FaLinkedin, label: "LinkedIn", value: "Jaswan L", href: LINKEDIN, color: "#2563EB", bg: "#EFF6FF" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: "1rem", background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: "1rem 1.25rem" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <c.Icon size={17} style={{ color: c.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ color: "#64748B", fontSize: "0.72rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.1rem" }}>{c.label}</p>
                    <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      style={{ color: "#0F172A", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "block" }}>
                      {c.value}
                    </a>
                  </div>
                  {(c.label === "Email" || c.label === "Phone") && <CopyButton text={c.value} />}
                </div>
              ))}
            </div>

            <p style={{ color: "#64748B", fontSize: "0.82rem" }}>Typically responds within 24 hours.</p>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="card" style={{ padding: "2rem" }}>
              {status === "success" ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✅</div>
                  <h3 style={{ color: "#0F172A", fontWeight: 700, marginBottom: "0.5rem" }}>Message Sent!</h3>
                  <p style={{ color: "#64748B", fontSize: "0.9rem" }}>Thanks for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot */}
                  <input type="text" name="_honey" value={form._honey} onChange={e => setForm(f => ({ ...f, _honey: e.target.value }))} style={{ display: "none" }} tabIndex={-1} aria-hidden="true" />

                  {field("name", "Your Name")}
                  {field("email", "Email Address", "email")}
                  {field("subject", "Subject")}
                  {field("message", "Message", "text", 5)}

                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }} disabled={status === "loading"}>
                    {status === "loading" ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
