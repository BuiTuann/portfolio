"use client";
import { useLang } from "@/lib/lang";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import TLink from "./TLink";
import WorkList from "./WorkList";
import { projects } from "@/lib/data";

const FEATURED = 5; // the home page shows up to 5 projects marked featured: true in lib/projects.ts

export default function Work() {
  const { t } = useLang();
  return (
    <section id="work">
      <h2>{t("Selected work")}</h2>
      <WorkList items={projects.filter((p) => p.featured).slice(0, FEATURED)} />
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
        <TLink href="/work" className="all">{t("See all work")} <ArrowRight size={56} /></TLink>
      </motion.div>
    </section>
  );
}
