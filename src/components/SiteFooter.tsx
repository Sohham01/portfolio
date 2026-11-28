import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function SiteFooter({ home = true }: { home?: boolean }) {
  const resolveHref = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-brand__name">{PROFILE.name}</p>
          <p className="footer-brand__desc">
            {PROFILE.degree} at {PROFILE.institution}. Designing and building applied NLP systems, data tools, and full-stack AI software.
          </p>
        </div>

        <div className="footer-col">
          <p className="footer-col__head">Explore</p>
          <ul>
            <li><Link href={resolveHref("#flagships")}>Flagships</Link></li>
            <li><Link href={resolveHref("#projects")}>Projects</Link></li>
            <li><Link href={resolveHref("#about")}>About</Link></li>
            <li><Link href={resolveHref("#now")}>Now</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col__head">Case studies</p>
          <ul>
            <li><Link href="/projects/rci">Reddit Community Intelligence</Link></li>
            <li><Link href="/projects/salesmindai">SalesMindAI</Link></li>
            <li><Link href="/projects/salesmindai/demo">SalesMindAI demo</Link></li>
            <li>
              <a href="https://f1-analysis-proj.streamlit.app/" target="_blank" rel="noreferrer">
                Formula 1 Analytics Hub
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col__head">Elsewhere</p>
          <ul>
            <li><a href={PROFILE.socials.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="/resume.pdf">Resume PDF</a></li>
            <li><a href={`mailto:${PROFILE.socials.email}`}>{PROFILE.socials.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{PROFILE.location}</span>
        <span>Built by {PROFILE.name}</span>
      </div>
    </footer>
  );
}
