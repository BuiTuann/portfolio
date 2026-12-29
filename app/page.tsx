"use client";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle, Phone, ShieldCheck, Wallet, Zap } from "lucide-react";
import Work from "@/components/Work";
import Portrait from "@/components/Portrait";
import About from "@/components/About";
import { tel, useReady } from "@/components/Shell";
import { useLang } from "@/lib/lang";
import { me } from "@/lib/data";
import "@/components/home.css";

const ease = [0.16, 1, 0.3, 1] as const;

const points = [
  "Professional and fast work",
  "I see the whole process through until your site is up and working",
  "Design first, pay later",
];
const icons = [Zap, ShieldCheck, Wallet];
const stats = [["2+", "Years experience"], ["4", "Projects"], ["2", "Clients"]];

export default function Home() {
  const ready = useReady();
  const { t } = useLang();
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
          <ul className="points">
            {points.map((p, i) => {
              const Icon = icons[i];
              return (
                <motion.li key={p} initial={{ opacity: 0, x: -40 }} animate={{ opacity: ready ? 1 : 0, x: ready ? 0 : -40 }} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 220, damping: 22, delay: ready ? 0.1 * i : 0 }}>
                  <b><Icon size={22} aria-hidden /></b>{t(p)}
                </motion.li>
              );
            })}
          </ul>
          <dl className="stats">
            {stats.map(([n, label]) => <div key={label}><dt>{t(label)}</dt><dd>{n}</dd></div>)}
          </dl>
          <div className="actions">
            <a className="btn" href={tel(me.phone)}><Phone size={18} /> {me.phone}</a>
            <a className="btn" href={`mailto:${me.email}`}><Mail size={18} /> {me.email}</a>
            <a className="btn" href={`https://zalo.me/${me.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> {t("Chat on Zalo")}</a>
            <a className="btn ghost" href="#work">{t("See my work")}</a>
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
        <h2>{t("Need a website for your business?")}</h2>
        <a className="mail" href={tel(me.phone)}>{me.phone} <ArrowUpRight size={48} /></a>
        <a className="mail small" href={`mailto:${me.email}`}>{me.email}</a>
        <a className="mail small" href={`https://zalo.me/${me.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">{t("Chat on Zalo")}</a>
      </section>
    </main>
  );
}