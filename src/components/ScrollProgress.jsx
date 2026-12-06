import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 3 }}>
      <motion.div style={{ height: "100%", scaleX: scrollYProgress, transformOrigin: "0% 50%", background: "linear-gradient(90deg, var(--teal), var(--violet), var(--pink))" }} />
    </div>
  );
}