import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/data";
import Cover from "../../Cover";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.name} | Al Shaharia` : "Project not found" };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <main className="wrap proj">
      <Link href="/#projects" className="back">Back to projects</Link>
      <h1>{p.name}</h1>
      <Cover slug={p.slug} name={p.name} />
      <div className="btns">
        <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Live project</a>
        <a className="btn ghost" href={p.repo} target="_blank" rel="noopener noreferrer">GitHub repository</a>
      </div>
      <h3>Tech stack</h3>
      <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
      <h3>About the project</h3>
      <p className="prose">{p.description}</p>
      <h3>Key features</h3>
      <ul className="list">{p.features.map((c) => <li key={c}>{c}</li>)}</ul>
      <h3>Challenges faced</h3>
      <ul className="list">{p.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
      <h3>Future plans</h3>
      <ul className="list">{p.future.map((c) => <li key={c}>{c}</li>)}</ul>
    </main>
  );
}