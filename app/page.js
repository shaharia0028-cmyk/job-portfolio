import Link from "next/link";
import { me, skills, projects } from "../lib/data";
import Cover from "./Cover";


const edu = [
  ["B.Sc. (Honours) in Physics, 3rd year", "Bogura Govt. Azizul Haque College, Bogura", "Present"],
  ["Higher Secondary Certificate (HSC)", "Bogura Govt. Azizul Haque College, Bogura", "GPA 5.00"],
  ["Secondary School Certificate (SSC)", "Bogura Cantonment Public School and College, Bogura", "GPA 5.00"],
];

export default function Home() {
  return (
    <main>
      <section className="wrap hero">
        <div>
          <p className="hi">Hello, I am</p>
          <h1>{me.name}</h1>
          <h2 className="role">{me.title}</h2>
          <p className="lead">I build complete web applications with Next.js, Node.js and MongoDB, from the database and API to the interface and the deployment. Based in Bogura, Bangladesh.</p>
          <div className="btns">
            <a className="btn" href="/resume.pdf" download="Al-Shaharia-Resume.pdf">Download resume</a>
            <a className="btn ghost" href="/resume.pdf" target="_blank" rel="noopener noreferrer">View resume</a>
          </div>
          <div className="soc">
            <a href={me.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={me.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={me.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={`https://wa.me/${me.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={`mailto:${me.email}`}>Email</a>
          </div>
        </div>
        <div className="avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photo.jpg" alt="Photo of Al Shaharia" width="340" height="340" />
        </div>
      </section>

      <section id="about"><div className="wrap">
        <h2 className="st">About me</h2>
        <div className="two">
          <div className="prose">
            <p>I am a Physics Honours student who got hooked on building things for the web. I taught myself JavaScript and then the rest of the stack: React and Next.js on the front, Node.js and Express behind them, and MongoDB, PostgreSQL and Supabase for data.</p>
            <p>I enjoy end-to-end work like learning platforms, online stores and utility tools, and I like the stubborn part of the job: tracking down why something works locally but breaks in production. I use AI-assisted coding to move faster, then read, debug and deploy until the product genuinely works.</p>
            <p>I enjoy design work such as posters, color palettes and visual identity. Studying physics taught me to break big problems into small, testable pieces, and I bring that habit to every project.</p>
            {/* EDIT: add your own hobbies here (sports, reading, drawing, and so on). */}
          </div>
          <ul className="facts">
            <li><b>Location</b>Bogura, Bangladesh</li>
            <li><b>Studying</b>B.Sc. Honours in Physics</li>
            <li><b>Focus</b>Full stack web development</li>
            <li><b>Looking for</b>Junior full stack developer role</li>
          </ul>
        </div>
      </div></section>

      <section id="skills" className="alt"><div className="wrap">
        <h2 className="st">Skills</h2>
        <div className="grid">
          {Object.entries(skills).map(([cat, list]) => (
            <div className="card pad" key={cat}>
              <h3>{cat}</h3>
              {list.map(([n, lv]) => (
                <div className="sk" key={n}>
                  <div className="row"><span>{n}</span></div>
                  <div className="meter"><i style={{ width: `${lv * 20}%` }} /></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div></section>

      <section id="education"><div className="wrap">
        <h2 className="st">Education</h2>
        <ol className="tl">
          {edu.map(([t, s, d]) => <li key={t}><h3>{t}</h3><p>{s}</p><small>{d}</small></li>)}
        </ol>
      </div></section>

      <section id="experience" className="alt"><div className="wrap">
        <h2 className="st">Experience</h2>
        <ol className="tl">
          <li>
            <h3>Web Developer (short-term), Cyber Developer BD</h3>
            <small>June 2026, 15 days</small>
            <p>Worked on live development tasks in a professional team, implemented features and fixed bugs under guidance, and learned how real project workflows run.</p>
          </li>
          <li>
            <h3>Self-directed learning and personal projects</h3>
            <small>Ongoing</small>
            <p>Building practical web applications with React, Next.js, TypeScript and Node.js, practicing version control with Git and GitHub, taking part in online coding challenges, and exploring modern development practices.</p>
          </li>
        </ol>
      </div></section>

      <section id="projects"><div className="wrap">
        <h2 className="st">Projects</h2>
        <div className="grid">
          {projects.map((p) => (
            <article className="card" key={p.slug}>
              <Cover slug={p.slug} name={p.name} />
              <div className="pad">
                <h3>{p.name}</h3>
                <p className="mu">{p.short}</p>
                <div className="chips">{p.stack.slice(0, 3).map((s) => <span key={s}>{s}</span>)}</div>
                <Link className="btn sm" href={`/projects/${p.slug}`}>View details</Link>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section id="contact" className="alt"><div className="wrap">
        <h2 className="st">Contact</h2>
        <p className="sub">Open to junior full stack developer roles. Reach me any of these ways.</p>
        <div className="grid">
          <a className="card pad ct" href={`mailto:${me.email}`}><b>Email</b><span>{me.email}</span></a>
          <a className="card pad ct" href={`tel:${me.phone}`}><b>Phone</b><span>{me.phone}</span></a>
          <a className="card pad ct" href={`https://wa.me/${me.whatsapp}`} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>{me.phone}</span></a>
          <a className="card pad ct" href={me.linkedin} target="_blank" rel="noopener noreferrer"><b>LinkedIn</b><span>linkedin.com/in/a-s-ovie-b68baa429</span></a>
          <a className="card pad ct" href={me.github} target="_blank" rel="noopener noreferrer"><b>GitHub</b><span>github.com/shaharia0028-cmyk</span></a>
        </div>
      </div></section>
    </main>
  );
}
