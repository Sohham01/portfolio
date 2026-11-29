"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import GlassSurface from "@/components/reactbits/GlassSurface";
import { PROFILE } from "@/data/portfolio";
import { ResumeTransitionTrigger } from "./ResumeTransitionTrigger";

const NAV_ITEMS = [
  { label: "Flagships", href: "#flagships" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Now", href: "#now" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);

  const resolveHref = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <header className="site-header">
      <div className="container">
        <GlassSurface
          width="100%"
          height={62}
          borderRadius={999}
          brightness={26}
          opacity={0.86}
          blur={14}
          backgroundOpacity={0.28}
          saturation={1.6}
          displace={0.5}
          distortionScale={-140}
          className="glass-nav-surface"
        >
          <div className="glass-nav-inner">
            <Link className="brand" href="/" onClick={() => setOpen(false)}>
              <span className="brand__mark" aria-hidden="true">
                {PROFILE.monogram}
              </span>
              <span className="brand__name">{PROFILE.name}</span>
            </Link>

            <nav className="nav-links" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={resolveHref(item.href)} className="nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="nav-end">
              <ResumeTransitionTrigger className="nav-resume-btn">
                Resume
              </ResumeTransitionTrigger>

              <button
                type="button"
                className="nav-toggle"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((prev) => !prev)}
              >
                {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </GlassSurface>

        {open && (
          <nav id="mobile-nav" className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={resolveHref(item.href)}
                className="mobile-drawer__link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ResumeTransitionTrigger className="btn btn--primary mobile-drawer__cta">
              View resume
            </ResumeTransitionTrigger>
          </nav>
        )}
      </div>
    </header>
  );
}
