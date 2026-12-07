"use client";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps } from "react";

// Link that plays the curtain transition before navigating to another page.
export default function TLink({ href, children, ...p }: ComponentProps<"a"> & { href: string }) {
  const router = useRouter();
  const path = usePathname();
  return (
    <a href={href} {...p} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || href.split("#")[0] === path) return; // same page: normal anchor scroll
      e.preventDefault();
      window.dispatchEvent(new Event("curtain"));
      setTimeout(() => router.push(href), 650);
    }}>{children}</a>
  );
}
