"use client";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { me } from "@/lib/data";
import { useLang } from "@/lib/lang";
import "./Portrait.css";

const ROLES = ["Website designer", "Full-stack developer"];
const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

// Types a role, pauses, deletes it, types the next one, forever.
function Typing() {
  const { t: tr } = useLang();
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = tr(ROLES[i]).normalize("NFC");
  useEffect(() => {
    const full = !deleting && n === word.length;
    const empty = deleting && n === 0;
    const t = setTimeout(() => {
      if (full) setDeleting(true);
      else if (empty) { setDeleting(false); setI((v) => (v + 1) % ROLES.length); }
      else setN((v) => v + (deleting ? -1 : 1));
    }, full ? 1600 : empty ? 350 : deleting ? 45 : 90);
    return () => clearTimeout(t);
  }, [n, deleting, word]);
  return (
    <p className="id-typing" aria-label={ROLES.map(tr).join(", ")}>
      <span aria-hidden>{word.slice(0, n)}</span><i aria-hidden />
    </p>
  );
}

// ID badge on a lanyard: a pendulum pushed by the cursor, and draggable.
export default function Portrait() {
  const { t, lang } = useLang();
  const anchor = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const angle = useMotionValue(0);
  const twist = useMotionValue(0);
  const transform = useTransform(() => `rotate(${angle.get()}deg)`);
  const s = useRef({ v: 0, target: 0, drag: false });

  useAnimationFrame((_, ms) => {
    if (reduce) return;
    const dt = Math.min(ms / 1000, 0.033), p = s.current;
    const a = angle.get();
    // stiffer and more damped while held, loose when free
    p.v += ((p.target - a) * (p.drag ? 160 : 28) - p.v * (p.drag ? 18 : 1.8)) * dt;
    angle.set(a + p.v * dt);
    twist.set(clamp(p.v * 0.04, 8));
  });

  useEffect(() => {
    if (reduce) return;
    let lastX: number | null = null;
    const move = (e: PointerEvent) => {
      const p = s.current;
      const dx = lastX === null ? 0 : e.clientX - lastX;
      lastX = e.clientX;
      if (!anchor.current || !card.current) return;
      if (p.drag) {
        const a = anchor.current.getBoundingClientRect();
        const deg = Math.atan2(e.clientX - (a.left + a.width / 2), Math.max(e.clientY - a.top, 40)) * 180 / Math.PI;
        p.target = clamp(-deg, 60);
        return;
      }
      const r = card.current.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      const near = Math.max(0, 1 - Math.hypot(x, y) / 380); // reach in px
      p.target = clamp(x / 60, 1) * near * 14; // leans away from the cursor
      p.v = clamp(p.v - clamp(dx, 40) * near * 1.4, 260); // faster mouse, bigger swing
    };
    const up = () => { s.current.drag = false; s.current.target = 0; lastX = null; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [reduce]);

  return (
    <div className="portrait-wrap id-hero">
      <div className="id-anchor" ref={anchor}>
        <div className="id-peg" />
        <motion.div className="id-swing" style={{ transform }}>
          <svg className="id-lanyard" width="100" height="130" viewBox="0 0 100 130" aria-hidden>
            <g fill="none" strokeLinecap="round">
              <path d="M50 2 C30 20 30 80 47 124 M50 2 C70 20 70 80 53 124" stroke="#3d4aa8" strokeWidth="11" />
              <path d="M50 2 C30 20 30 80 47 124 M50 2 C70 20 70 80 53 124" stroke="#7b8cff" strokeWidth="7" />
              <path d="M50 2 C30 20 30 80 47 124 M50 2 C70 20 70 80 53 124" stroke="#dfe3ff" strokeWidth="1" strokeDasharray="3 4" />
            </g>
          </svg>
          <div className="id-clip" />
          <motion.div ref={card} className="id-card" style={{ rotateY: twist }}
            onPointerDown={(e) => { e.preventDefault(); s.current.drag = true; }}>
            {me.photo
              ? <img src={me.photo} alt={me.name} draggable={false} />
              : <div className="id-empty">{t("Your photo here")}</div>}
            <strong>{me.name}</strong>
            <span>{t("Open to new projects")}</span>
          </motion.div>
        </motion.div>
      </div>
      <Typing key={lang} />
    </div>
  );
}
