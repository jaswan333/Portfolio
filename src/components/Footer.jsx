import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

const RESUME = "https://drive.google.com/file/d/1GX0Yb0SeTpUuEW1lyxIxLhv8Mp55_xn2/view?usp=drive_link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "2rem", marginBottom: "2rem" }}>
          <div>
            <p style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em", marginBottom: "0.4rem" }}>
              Jaswan<span style={{ color: "#2563EB" }}>.</span>
            </p>
            <p style={{ color: "#94A3B8", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.75rem" }}>AI/ML Engineer</p>
            <p style={{ color: "#64748B", fontSize: "0.85rem", maxWidth: 300, lineHeight: 1.7 }}>
              Designed and developed by Jaswan L.<br />
              Building practical AI systems with measurable real-world impact.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <p style={{ color: "#475569", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.25rem" }}>Navigate</p>
            {["#about", "#skills", "#projects", "#achievements", "#contact"].map(href => (
              <a key={href} href={href} className="footer-link" style={{ fontSize: "0.875rem" }}>
                {href.replace("#", "").charAt(0).toUpperCase() + href.replace("#", "").slice(1)}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <p style={{ color: "#475569", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.25rem" }}>Connect</p>
            {[
              { Icon: FaGithub, label: "GitHub", href: "https://github.com/jaswan333" },
              { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jaswan-l-28b6a5333" },
              { Icon: FaEnvelope, label: "Email", href: "mailto:jaswan.l2024aids@sece.ac.in" },
            ].map(l => (
              <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                className="footer-link" style={{ display: "flex", alignItems: "center", gap: "0.625rem", fontSize: "0.875rem" }}>
                <l.Icon size={15} /> {l.label}
              </a>
            ))}
            <a href={RESUME} target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: "0.875rem" }}>📄 Resume</a>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1E293B", paddingTop: "1.75rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <p style={{ color: "#475569", fontSize: "0.825rem" }}>© 2025 Jaswan L. All rights reserved.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "#1E293B", border: "none", borderRadius: 10, padding: "0.5rem 1rem", color: "#94A3B8", fontSize: "0.8rem", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#FFFFFF"; e.currentTarget.style.background = "#2563EB"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#94A3B8"; e.currentTarget.style.background = "#1E293B"; }}
            aria-label="Back to top">
            <FaArrowUp size={12} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
