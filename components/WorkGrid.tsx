"use client";
import { useLang } from "@/lib/lang";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

// Uniform grid: every project is an identical card. Add projects in lib/projects.ts.
export default function WorkGrid({ items }: { items: Project[] }) {
  const { t } = useLang();
  return (
    <div className="grid">
      {items.map((p, i) => {
        const props = { className: "card", style: { "--c": p.from } as React.CSSProperties };
        const inner = (
          <>
            <div className="thumb-wrap">
              <div className="thumb" style={{ background: p.image ? `center / cover url(${p.image})` : `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
                {p.video && <video src={p.video} autoPlay muted loop playsInline />}
                <div className="bar"><i /><i /><i /></div>
                <span className="badge">{t(p.live ? "Live site" : "Link coming soon")}</span>
              </div>
            </div>
            <div className="cmeta">
              <div><h3>{t(p.title)}</h3><span>{t(p.tags)}, {p.year}</span></div>
              <ArrowUpRight size={30} />
            </div>
          </>
        );
        return (
          <motion.div key={p.live || `soon-${i}`} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-6% 0px" }} transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease }}>
            {p.live
              ? <a href={p.live} target="_blank" rel="noreferrer" {...props}>{inner}</a>
              : <div {...props}>{inner}</div>}
          </motion.div>
        );
      })}
    </div>
  );
}
