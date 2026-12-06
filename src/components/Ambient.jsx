import { useEffect, useRef, useState } from "react";

const TRAIL = 8;

export default function Ambient() {
  const [fine, setFine] = useState(false);
  const coreRef = useRef(null);
  const ringRef = useRef(null);
  const diamondRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!fine) return;

    let mx = -80, my = -80, rx = -80, ry = -80, hot = false;
    const history = Array.from({ length: TRAIL }, () => ({ x: -80, y: -80 }));
    let raf;

    const isHot = (node) => {
      if (!node || node === document.body) return false;
      const tag = node.tagName;
      if (tag === "A" || tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA" || tag === "LABEL") return true;
      if (node.getAttribute?.("role") === "button") return true;
      return isHot(node.parentElement);
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      hot = isHot(e.target);
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) scale(${hot ? 0.35 : 1})`;
      }
      if (ringRef.current) {
        ringRef.current.classList.toggle("is-hot", hot);
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${hot ? 1.7 : 1})`;
      }
      if (diamondRef.current) {
        const spin = (performance.now() / 28) % 360;
        diamondRef.current.classList.toggle("is-hot", hot);
        diamondRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) rotate(${45 + spin}deg) scale(${hot ? 0 : 1})`;
      }

      history.pop();
      history.unshift({ x: mx, y: my });
      sparksRef.current.forEach((el, i) => {
        if (!el) return;
        const p = history[Math.min(i + 1, history.length - 1)];
        const fade = 1 - i / TRAIL;
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${0.55 * fade})`;
        el.style.opacity = String(0.45 * fade);
      });

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  return (
    <>
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="grain" aria-hidden="true" />
      {fine && (
        <div className="cursor-layer" aria-hidden="true">
          {Array.from({ length: TRAIL }, (_, i) => (
            <span
              key={i}
              className="cursor-spark"
              ref={(el) => { sparksRef.current[i] = el; }}
            />
          ))}
          <div ref={diamondRef} className="cursor-diamond" />
          <div ref={ringRef} className="cursor-ring" />
          <div ref={coreRef} className="cursor-dot" />
        </div>
      )}
    </>
  );
}