"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, useContext, useState } from "react";
import Smooth from "./Smooth";
import Cursor from "./Cursor";
import Curtain from "./Curtain";
import TLink from "./TLink";
import { me } from "@/lib/data";
import { LangProvider, T, useLang } from "@/lib/lang";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const ReadyCtx = createContext(false);
export const useReady = () => useContext(ReadyCtx);
export const tel = (s: string) => `tel:${s.replace(/\s/g, "")}`;

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <button type="button" onClick={() => setLang(lang === "en" ? "vi" : "en")}
      style={{ font: "inherit", color: "inherit", background: "none", border: "1px solid", borderRadius: 99, padding: "2px 10px", cursor: "pointer" }}>
      {lang === "en" ? "Tiếng Việt" : "English"}
    </button>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const home = usePathname() === "/";
  return (
    <ReadyCtx.Provider value={ready}>
      <LangProvider>
      <Smooth /><Cursor /><Curtain />
      <Scene dim={!home} onReady={() => setReady(true)} />
      <nav>
        <TLink href="/">{me.name}</TLink>
        <span><TLink href="/#work"><T>Work</T></TLink> &nbsp; <TLink href="/#top"><T>Contact</T></TLink> &nbsp; <a href={tel(me.phone)}>{me.phone}</a> &nbsp; <LangSwitch /></span>
      </nav>
      {children}
      </LangProvider>
    </ReadyCtx.Provider>
  );
}
