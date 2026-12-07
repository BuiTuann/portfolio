"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, useContext, useState } from "react";
import Smooth from "./Smooth";
import Cursor from "./Cursor";
import Curtain from "./Curtain";
import TLink from "./TLink";
import { me } from "@/lib/data";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const ReadyCtx = createContext(false);
export const useReady = () => useContext(ReadyCtx);
export const tel = (s: string) => `tel:${s.replace(/\s/g, "")}`;

export default function Shell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const home = usePathname() === "/";
  return (
    <ReadyCtx.Provider value={ready}>
      <Smooth /><Cursor /><Curtain />
      <Scene dim={!home} onReady={() => setReady(true)} />
      <nav>
        <TLink href="/">{me.name}</TLink>
        <span><TLink href="/#work">Work</TLink> &nbsp; <TLink href="/#contact">Contact</TLink> &nbsp; <a href={tel(me.phone)}>{me.phone}</a></span>
      </nav>
      {children}
    </ReadyCtx.Provider>
  );
}
