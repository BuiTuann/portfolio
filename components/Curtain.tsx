"use client";
import { motion, useAnimationControls } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const ease = [0.76, 0, 0.24, 1] as const;

export default function Curtain() {
  const c = useAnimationControls();
  const path = usePathname();
  useEffect(() => {
    const h = () => { c.set({ y: "100%" }); c.start({ y: "0%", transition: { duration: 0.6, ease } }); };
    window.addEventListener("curtain", h);
    return () => window.removeEventListener("curtain", h);
  }, [c]);
  useEffect(() => { c.start({ y: "-100%", transition: { duration: 0.7, ease, delay: 0.1 } }); }, [path, c]);
  return <motion.div className="curtain" initial={{ y: "-100%" }} animate={c} aria-hidden />;
}
