import type { Metadata } from "next";
import { Bricolage_Grotesque, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";

const display = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], variable: "--font-display" });
const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = { title: "Bui Anh Tuan – Websites for businesses", description: "Websites for businesses, by Bui Anh Tuan" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
