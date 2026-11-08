import "./globals.css";
import { Sora, DM_Sans } from "next/font/google";
import Link from "next/link";

const head = Sora({ subsets: ["latin"], variable: "--fh", weight: ["500", "600", "700"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--fb", weight: ["400", "500", "700"] });

export const metadata = {
  title: "Al Shaharia | Junior Full Stack Web Developer",
  description: "Portfolio of Al Shaharia, a junior full stack web developer from Bogura, Bangladesh.",
};

const links = [["About", "about"], ["Skills", "skills"], ["Education", "education"], ["Experience", "experience"], ["Projects", "projects"], ["Contact", "contact"]];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable}`}>
        <header className="top">
          <div className="wrap bar">
            <Link href="/" className="logo">Al Shaharia</Link>
            <input type="checkbox" id="nav" className="tg" aria-label="Toggle menu" />
            <label htmlFor="nav" className="burger" aria-hidden="true"><i /><i /><i /></label>
            <nav>{links.map(([n, id]) => <a key={id} href={`/#${id}`}>{n}</a>)}</nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap foot">
            <p>&copy; {new Date().getFullYear()} Al Shaharia. Built with Next.js.</p>
            <p><a href="/#about">About</a> <a href="/#projects">Projects</a> <a href="/#contact">Contact</a></p>
          </div>
        </footer>
        <script dangerouslySetInnerHTML={{ __html: "document.addEventListener('click',function(e){if(e.target.closest('nav a')){document.getElementById('nav').checked=false}})" }} />
      </body>
    </html>
  );
}
