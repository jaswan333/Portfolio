import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaCopy, FaCheck, FaPaperPlane } from "react-icons/fa";
import { EMAIL, PHONE, PHONE_TEL, GITHUB, LINKEDIN } from "../data/links";
import { onSpot } from "../lib/onSpot";

const FOCUS_AREAS = [
  { label: "AI/ML Engineering", accent: "#9b7bff" },
  { label: "Generative AI", accent: "#2ee6c5" },
  { label: "Agentic AI", accent: "#4da3ff" },
  { label: "Computer Vision", accent: "#86efac" },
  { label: "Full-Stack AI", accent: "#c9a46a" },
];

const CHANNELS = [
  {
    id: "email",
    Icon: FaEnvelope,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    accent: "#c9a46a",
    copy: EMAIL,
  },
  {
    id: "phone",
    Icon: FaPhone,
    label: "Phone",
    value: PHONE,
    href: PHONE_TEL,
    accent: "#2ee6c5",
    copy: PHONE,
  },
  {
    id: "github",
    Icon: FaGithub,
    label: "GitHub",
    value: "github.com/jaswan333",
    href: GITHUB,
    accent: "#e6e0d4",
    external: true,
  },
  {
    id: "linkedin",
    Icon: FaLinkedin,
    label: "LinkedIn",
    value: "Jaswan L",
    href: LINKEDIN,
    accent: "#38bdf8",
    external: true,
  },
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`contact-copy${copied ? " contact-copy--done" : ""}`}
      aria-label={copied ? "Copied" : `Copy ${text}`}
    >
      {copied ? <FaCheck size={13} /> : <FaCopy size={13} />}
    </button>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", _honey: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [activeFocus, setActiveFocus] = useState(null);

  const pickFocus = (label) => {
    const next = activeFocus === label ? null : label;
    setActiveFocus(next);
    if (next && !form.subject.trim()) {
      setForm((f) => ({ ...f, subject: `Collaboration — ${label}` }));
    }
  };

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
    if (form._honey) return;
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    if (endpoint) {
      setStatus("loading");
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((r) => {
          if (r.ok) setStatus("success");
          else setStatus(null);
        })
        .catch(() => setStatus(null));
    } else {
      const body = encodeURIComponent(`Name: ${form.name}\n\n${form.message}`);
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-glow contact-glow-a" aria-hidden="true" />
      <div className="contact-glow contact-glow-b" aria-hidden="true" />
      <div className="container contact-inner">
        <div className="section-head">
          <p className="kicker">Let&apos;s connect</p>
          <h2 className="section-title">Build something sharp.</h2>
          <p className="section-sub contact-quote">
            <span className="contact-quote-mark">“</span>
            Good systems start with a clear problem — tell me what you&apos;re building and where it&apos;s stuck.
            <span className="contact-quote-mark">”</span>
          </p>
        </div>

        <div className="contact-layout">
          <motion.aside
            className="contact-aside"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              className="contact-status spot"
              style={{ "--card-accent": "#2ee6c5" }}
              onMouseMove={onSpot}
              whileHover={{ y: -2 }}
            >
              <span className="contact-status-dot" aria-hidden="true" />
              <motion.span
                className="contact-status-dot contact-status-dot--ping"
                aria-hidden="true"
                animate={{ scale: [1, 2.2], opacity: [0.55, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
              <div>
                <p className="contact-status-label">Availability</p>
                <p className="contact-status-text">Open to AI/ML internships &amp; research collabs</p>
              </div>
            </motion.div>

            <p className="contact-focus-title">What should we talk about?</p>
            <div className="contact-focus-row" role="group" aria-label="Focus areas">
              {FOCUS_AREAS.map((area) => {
                const on = activeFocus === area.label;
                return (
                  <button
                    key={area.label}
                    type="button"
                    className={`contact-focus-chip${on ? " is-active" : ""}`}
                    style={{ "--chip-accent": area.accent }}
                    onClick={() => pickFocus(area.label)}
                    aria-pressed={on}
                  >
                    {on && (
                      <motion.span
                        layoutId="contact-focus-bg"
                        className="contact-focus-chip-bg"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="contact-focus-chip-label">{area.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="contact-channels">
              {CHANNELS.map((c, i) => (
                <motion.a
                  key={c.id}
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noreferrer" : undefined}
                  className="contact-channel spot"
                  style={{ "--card-accent": c.accent }}
                  onMouseMove={onSpot}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -4, x: 2 }}
                >
                  <div className="contact-channel-bar" aria-hidden="true" />
                  <span className="contact-channel-icon">
                    <c.Icon size={17} />
                  </span>
                  <span className="contact-channel-copy">
                    <span className="contact-channel-label">{c.label}</span>
                    <span className="contact-channel-value">{c.value}</span>
                  </span>
                  {c.copy ? (
                    <CopyButton text={c.copy} />
                  ) : (
                    <span className="contact-channel-arrow" aria-hidden="true">↗</span>
                  )}
                </motion.a>
              ))}
            </div>
          </motion.aside>

          <motion.form
            className="contact-form spot"
            style={{ "--card-accent": "#4da3ff" }}
            onMouseMove={onSpot}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="contact-form-bar" aria-hidden="true" />
            <h3 className="contact-form-title">Send a message</h3>
            <p className="contact-form-sub">I usually reply within 24 hours.</p>

            {status === "success" ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="contact-success-title">Message locked in.</p>
                <p className="contact-success-sub">Thanks — I&apos;ll get back to you soon.</p>
              </motion.div>
            ) : (
              <>
                <input
                  type="text"
                  name="_honey"
                  value={form._honey}
                  onChange={(e) => setForm((f) => ({ ...f, _honey: e.target.value }))}
                  className="contact-honey"
                  tabIndex={-1}
                  aria-hidden="true"
                />
                {(["name", "email", "subject"]).map((key) => (
                  <div key={key} className="contact-field">
                    <label htmlFor={`contact-${key}`}>{key === "email" ? "Email" : key[0].toUpperCase() + key.slice(1)}</label>
                    <input
                      id={`contact-${key}`}
                      className="contact-input"
                      type={key === "email" ? "email" : "text"}
                      value={form[key]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      autoComplete={key === "email" ? "email" : key === "name" ? "name" : "off"}
                    />
                    {errors[key] && <p className="contact-error">{errors[key]}</p>}
                  </div>
                ))}
                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    className="contact-input contact-textarea"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  />
                  {errors.message && <p className="contact-error">{errors.message}</p>}
                </div>
                <motion.button
                  type="submit"
                  className="contact-submit"
                  disabled={status === "loading"}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <FaPaperPlane size={13} aria-hidden="true" />
                  {status === "loading" ? "Sending…" : "Send the signal"}
                </motion.button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}