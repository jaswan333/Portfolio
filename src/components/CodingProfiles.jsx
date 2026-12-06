import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import { TbCode } from "react-icons/tb";
import { FaArrowRight } from "react-icons/fa";
import codingProfiles from "../data/codingProfiles";
import { onSpot } from "../lib/onSpot";

const ICONS = {
  leetcode: SiLeetcode,
  skillrack: TbCode,
};

function formatStat(n, compact) {
  if (!compact || n < 10_000) return n.toLocaleString();
  if (n < 1_000_000) return `${(n / 1000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, "")}K`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
}

function useCounter(target, inView) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = Math.max(1, Math.ceil(target / 50));
    const t = setInterval(() => {
      v += step;
      if (v >= target) {
        setN(target);
        clearInterval(t);
      } else setN(v);
    }, 16);
    return () => clearInterval(t);
  }, [inView, target]);
  return n;
}

function ProfileStat({ label, value, suffix = "", compact }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setInView(true);
    }, { threshold: 0.45 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const n = useCounter(value, inView);
  return (
    <div ref={ref} className="profile-stat">
      <strong>{formatStat(n, compact)}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section profiles-section">
      <div className="profiles-glow profiles-glow-a" aria-hidden="true" />
      <div className="profiles-glow profiles-glow-b" aria-hidden="true" />
      <div className="container profiles-inner">
        <div className="section-head">
          <p className="kicker">Competitive programming</p>
          <h2 className="section-title">Numbers that compound.</h2>
          <p className="section-sub profiles-quote">
            <span className="profiles-quote-mark">“</span>
            Wrong answers are cheap in practice — under a contest clock, you only ship what you already drilled.
            <span className="profiles-quote-mark">”</span>
          </p>
        </div>

        <div className="profiles-grid">
          {codingProfiles.map((p, i) => {
            const Icon = ICONS[p.id] ?? TbCode;
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-24px" }}
                transition={{ delay: i * 0.08, duration: 0.42 }}
                whileHover={{ y: -5 }}
                className="profile-card spot"
                style={{ "--card-accent": p.accent }}
                onMouseMove={onSpot}
              >
                <span className="profile-rank">{String(i + 1).padStart(2, "0")}</span>
                <div className="profile-card-bar" aria-hidden="true" />
                <div className="profile-card-head">
                  <div className="profile-icon-wrap" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div className="profile-head-copy">
                    <div className="profile-tags">
                      <span className="profile-pill profile-pill--accent">{p.platform}</span>
                    </div>
                    <h3 className="profile-name">{p.name}</h3>
                    <p className="profile-tagline">{p.tagline}</p>
                  </div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="profile-visit"
                  >
                    Visit
                    <FaArrowRight size={11} aria-hidden="true" />
                  </a>
                </div>
                <div className="profile-stats">
                  {p.stats.map((s) => (
                    <ProfileStat key={s.label} {...s} />
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}