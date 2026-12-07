"use client";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { me } from "@/lib/data";

// Photo frame that tilts in 3D toward the cursor.
export default function Portrait() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 18 });
  return (
    <div className="portrait-wrap"
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <motion.div className="portrait" style={{ rotateX: rx, rotateY: ry }}>
        {me.photo
          ? <img src={me.photo} alt={me.name} />
          : <div className="ph"><strong>Your photo here</strong><span>Save it as public/me.jpg, then set photo in lib/data.ts</span></div>}
        <div className="chip">Open to new projects</div>
      </motion.div>
    </div>
  );
}
