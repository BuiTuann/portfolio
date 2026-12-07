import { ArrowLeft } from "lucide-react";
import TLink from "@/components/TLink";
import WorkGrid from "@/components/WorkGrid";
import { projects } from "@/lib/data";

export const metadata = { title: "All work – Bui Anh Tuan" };

export default function AllWork() {
  return (
    <main className="case">
      <TLink href="/#work" className="back"><ArrowLeft size={18} /> Back</TLink>
      <h1>All work</h1>
      <p className="lede">{projects.length} websites built for real businesses. Click one to visit the live site.</p>
      <div style={{ marginTop: "3.5rem" }}><WorkGrid items={projects} /></div>
    </main>
  );
}
