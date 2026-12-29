"use client";
import { useLang } from "@/lib/lang";
import { AnimatePresence, motion } from "motion/react";
import { me } from "@/lib/data";
import "@/components/About.css"

// Put your image in /public, then write its path here, e.g. "/about.jpg"
const PHOTO = "me2.jpeg";

const ease = [0.16, 1, 0.3, 1] as const;
export default function About() {
  const { lang, t } = useLang();
  return (
    <section className="about">
      <div className="about-grid">
      <div>
      <div className="about-head">
        <motion.h2 key={lang} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>{t("About")}</motion.h2>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={lang}
          lang={lang}
          className="about-text"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25, ease }}
        >
          {t(me.about)}
        </motion.p>
      </AnimatePresence>
      </div>
      <figure className="about-photo">
        {PHOTO ? <img src={PHOTO} alt={me.name} /> : <div>{t("Your photo here")}</div>}
      </figure>
      </div>
    </section>
  );
}