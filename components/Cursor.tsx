"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const dx = useSpring(x, { stiffness: 600, damping: 40 }), dy = useSpring(y, { stiffness: 600, damping: 40 });
  const rx = useSpring(x, { stiffness: 140, damping: 18 }), ry = useSpring(y, { stiffness: 140, damping: 18 });
  const [fine, setFine] = useState(false);
  const [big, setBig] = useState(false);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    setFine(true);
    document.documentElement.classList.add("has-cursor");
    const mv = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); setBig(!!(e.target as Element).closest?.("a, button")); };
    window.addEventListener("pointermove", mv);
    return () => { window.removeEventListener("pointermove", mv); document.documentElement.classList.remove("has-cursor"); };
  }, [x, y]);
  if (!fine) return null;
  return (
    <>
      <motion.div className="cursor-ring" style={{ x: rx, y: ry }} animate={{ scale: big ? 2.4 : 1 }} />
      <motion.div className="cursor-dot" style={{ x: dx, y: dy }} />
    </>
  );
}
