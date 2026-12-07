"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { me } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;
const copy = {
  en: { label: "English", title: "About", text: me.about },
  vi: { label: "Tiếng Việt", title: "Giới thiệu", text: me.aboutVi },
};

export default function About() {
  const [lang, setLang] = useState<"en" | "vi">("en");
  return (
    <section className="about">
      <div className="about-head">
        <motion.h2 key={lang} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>{copy[lang].title}</motion.h2>
        <div className="lang" role="group" aria-label="Language">
          {(Object.keys(copy) as ("en" | "vi")[]).map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? "on" : ""}>
              {lang === l && <motion.span layoutId="pill" className="pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <b>{copy[l].label}</b>
            </button>
          ))}
        </div>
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
          {copy[lang].text}
        </motion.p>
      </AnimatePresence>
    </section>
  );
}
