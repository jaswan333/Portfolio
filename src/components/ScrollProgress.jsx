import { useEffect, useState } from "react";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [w, setW] = useState(0);
  useEffect(() => scrollYProgress.on("change", v => setW(v * 100)), [scrollYProgress]);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 3 }}>
      <motion.div style={{ height: "100%", width: `${w}%`, background: "#2563EB", transition: "width 0.1s" }} />
    </div>
  );
}
