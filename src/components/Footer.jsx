import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "2rem", marginBottom: "2rem" }}>
          <div>
            <p style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
              Jaswan<span style={{ color: "#2563EB" }}>.</span>
            </p>
            <p style={{ color: "#94A3B8", fontSize: "0.875rem", maxWidth: 320, lineHeight: 1.65 }}>
              AI Engineer & MERN Developer building intelligent, production-ready software systems.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <p style={{ color: "#475569", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.25rem" }}>Links</p>
            {["#about", "#skills", "#projects", "#contact"].map(href => (
              <a key={href} href={href} className="footer-link" style={{ fontSize: "0.875rem" }}>
                {href.replace("#", "").charAt(0).toUpperCase() + href.replace("#", "").slice(1)}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <p style={{ color: "#475569", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.25rem" }}>Connect</p>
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
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1E293B", paddingTop: "1.75rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <p style={{ color: "#475569", fontSize: "0.825rem" }}>© 2025 Jaswan L. All rights reserved.</p>
          <p style={{ color: "#475569", fontSize: "0.825rem" }}>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
