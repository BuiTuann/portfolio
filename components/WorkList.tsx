"use client";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import TLink from "./TLink";
import type { Project } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

// Animated project list with the cursor-following preview card.
// Each row opens the business's real website (live) in a new tab, or the project page if no link is set yet.
export default function WorkList({ items }: { items: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 24 });
  const y = useSpring(my, { stiffness: 220, damping: 24 });
  const rotate = useSpring(useTransform(useVelocity(x), [-1500, 1500], [-14, 14]), { stiffness: 200, damping: 20 });
  const p = active !== null ? items[active] : null;

  return (
    <>
      <div className="list" onMouseMove={(e) => { mx.set(e.clientX + 28); my.set(e.clientY - 115); }} onMouseLeave={() => setActive(null)}>
        {items.map((it, i) => {
          const props = {
            className: "row", style: { "--c": it.from } as React.CSSProperties,
            onMouseEnter: () => setActive(i), onFocus: () => setActive(i), onBlur: () => setActive(null),
          };
          const inner = (
            <>
              <h3>{it.title} <ArrowUpRight size={44} style={{ verticalAlign: "-0.05em" }} /></h3>
              <span>{it.tags}<br />{it.year}</span>
            </>
          );
          return (
            <motion.div key={it.slug} initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease }}>
              {it.live
                ? <a href={it.live} target="_blank" rel="noreferrer" {...props}>{inner}</a>
                : <TLink href={`/work/${it.slug}`} {...props}>{inner}</TLink>}
            </motion.div>
          );
        })}
      </div>
      <AnimatePresence>
        {p && (
          <motion.div key="preview" className="preview"
            style={{ x, y, rotate, background: p.image ? `center / cover url(${p.image})` : `linear-gradient(135deg, ${p.from}, ${p.to})` }}
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}>
            {p.video && <video src={p.video} autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", borderRadius: 16 }} />}
            <div className="bar"><i /><i /><i /></div>
            <strong className="pt">{p.title}</strong>
            <span className="ptag">{p.live ? "Visit live site" : p.tags}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
