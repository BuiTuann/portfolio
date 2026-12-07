import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/data";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export default function Case({ params }: { params: { slug: string } }) {
  const i = projects.findIndex((p) => p.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  return (
    <main className="case">
      <Link href="/#work" className="back"><ArrowLeft size={18} /> All work</Link>
      <h1>{p.title}</h1>
      <p className="lede">{p.blurb}</p>
      <dl className="meta">
        <div><dt>Client</dt><dd>{p.client}</dd></div>
        <div><dt>Year</dt><dd>{p.year}</dd></div>
        <div><dt>Scope</dt><dd>{p.tags}</dd></div>
      </dl>
      <div className="media" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
        {p.video ? <video src={p.video} autoPlay muted loop playsInline />
          : p.image ? <img src={p.image} alt={`${p.title} website`} />
          : <p>Add a screenshot: put it in /public/work and set image in lib/data.ts</p>}
      </div>
      <h2>Result</h2>
      <p className="body">{p.result}</p>
      {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={20} /></a>}
      <Link href={`/work/${next.slug}`} className="next"><span>Next project</span><strong>{next.title}</strong></Link>
    </main>
  );
}
