"use client";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Work from "@/components/Work";
import Portrait from "@/components/Portrait";
import About from "@/components/About";
import { tel, useReady } from "@/components/Shell";
import { me } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Home() {
  const ready = useReady();
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-text">
        <h1>
          {me.name.split(" ").map((w, i) => (
            <span className="word" key={w} style={{ marginRight: "0.25em" }}>
              <motion.span style={{ display: "inline-block" }} initial={{ y: "110%" }} animate={{ y: ready ? 0 : "110%" }} transition={{ duration: 1.1, delay: 0.15 * i, ease }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.7, duration: 1 }}>
          <p className="lede">{me.role}</p>
          <div className="actions">
            <a className="btn" href={tel(me.phone)}><Phone size={18} /> {me.phone}</a>
            <a className="btn" href={`mailto:${me.email}`}><Mail size={18} /> {me.email}</a>
            <a className="btn ghost" href="#work">See my work</a>
          </div>
        </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 50, scale: ready ? 1 : 0.95 }} transition={{ delay: 0.5, duration: 1.2, ease }}>
          <Portrait />
        </motion.div>
      </section>
      <Work />
      <About />
      <section id="contact" className="contact">
        <h2>Need a website for your business?</h2>
        <a className="mail" href={tel(me.phone)}>{me.phone} <ArrowUpRight size={48} /></a>
        <a className="mail small" href={`mailto:${me.email}`}>{me.email}</a>
      </section>
    </main>
  );
}
