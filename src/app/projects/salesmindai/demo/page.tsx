import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import GlareHover from "@/components/reactbits/GlareHover";
import Magnet from "@/components/reactbits/Magnet";
import { CopyAction } from "@/components/CopyAction";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VantaDuskFog } from "@/components/VantaDuskFog";

export const metadata: Metadata = {
  title: "SalesMindAI Demo Access | Sohham Choudhary",
  description:
    "Pre-populated demo account credentials for exploring the live SalesMindAI CRM workspace.",
};

export default function SalesMindAIDemoPage() {
  return (
    <>
      <SiteHeader home={false} />

      <main id="main-content" className="demo-main">
        <div className="dusk-mesh dusk-mesh--sub" aria-hidden="true" />
        <VantaDuskFog lens="product" subtle />
        <div className="dusk-scrim" aria-hidden="true" />

        <div className="container demo-grid">
          <section className="demo-card" aria-labelledby="demo-title" data-hero-stagger>
            <Link className="back-link" href="/projects/salesmindai">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to SalesMindAI case study</span>
            </Link>

            <h1 id="demo-title">SalesMindAI demo access</h1>
            <p className="demo-card__lead">
              Copy the demo username and password below, then launch the hosted CRM to explore 750 pre-seeded accounts, interactive analytics, and live AI workflows.
            </p>

            <div className="cred-list">
              <div className="cred-row">
                <div>
                  <span className="cred-label">Username</span>
                  <code className="cred-value">demo</code>
                </div>
                <CopyAction value="demo" label="Copy username" copiedLabel="Copied" />
              </div>

              <div className="cred-row">
                <div>
                  <span className="cred-label">Password</span>
                  <code className="cred-value">Demo1234!</code>
                </div>
                <CopyAction value="Demo1234!" label="Copy password" copiedLabel="Copied" />
              </div>
            </div>

            <div className="demo-actions">
              <Magnet padding={36} magnetStrength={4.5} maxOffset={8} scale={1.015}>
                <a
                  className="btn btn--primary"
                  href="https://sales-mind-ai-lemon.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Launch SalesMindAI</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </Magnet>

              <a
                className="btn btn--glass"
                href="https://github.com/Sohham01/SalesMindAI"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} aria-hidden="true" />
                <span>Inspect repository</span>
              </a>
            </div>

            <p className="demo-note">
              This demo workspace runs on synthetic seeded accounts only. No personal or real customer records are stored.
            </p>
          </section>

          <figure className="flagship-frame" data-hero-stagger>
            <GlareHover
              width="100%"
              height="auto"
              borderRadius="16px"
              borderColor="rgba(246, 244, 240, 0.12)"
              glareColor="#f6bc85"
              glareOpacity={0.22}
              variant="sheen"
              rimGlint
              className="flagship-glare"
            >
              <div className="flagship-frame__img-wrap">
                <Image
                  src="/screens/salesmind-features.png"
                  alt="SalesMindAI workspace showing automated AI lead score generation and follow-up task activity timeline"
                  width={1440}
                  height={900}
                  priority
                  sizes="(max-width: 960px) 100vw, 54vw"
                />
              </div>
            </GlareHover>
            <figcaption className="flagship-frame__caption">
              <span>Live workspace preview: 750 pre-seeded customers with automated AI lead scoring and task suggestions.</span>
            </figcaption>
          </figure>
        </div>
      </main>

      <SiteFooter home={false} />
    </>
  );
}
