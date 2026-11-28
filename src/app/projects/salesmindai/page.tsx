import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import GlareHover from "@/components/reactbits/GlareHover";
import Magnet from "@/components/reactbits/Magnet";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { MetricFigure } from "@/components/MetricFigure";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VantaDuskFog } from "@/components/VantaDuskFog";
import { SALESMIND_LAYERS, SALESMIND_METRICS } from "@/data/portfolio";

export default function SalesMindAICaseStudyPage() {
  return (
    <>
      <SiteHeader home={false} />

      <main id="main-content" className="case-main">
        <section className="case-hero">
          <div className="dusk-mesh dusk-mesh--sub" aria-hidden="true" />
          <VantaDuskFog lens="software" subtle />
          <div className="dusk-scrim" aria-hidden="true" />

          <div className="container case-hero__grid">
            <div className="case-hero__copy">
              <Link className="back-link" href="/#flagships" data-hero-stagger>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to portfolio</span>
              </Link>

              <h1 data-hero-stagger>SalesMindAI</h1>

              <p className="case-hero__lead" data-hero-stagger>
                Full-stack AI CRM centralizing customer pipelines, tasks, analytics, and resilient multi-provider sales intelligence.
              </p>

              <p className="case-hero__body" data-hero-stagger>
                Built with React 19, Material UI, FastAPI, and Neon PostgreSQL so small sales teams get instant pipeline clarity, automated lead scoring, and dependable AI assistance without vendor lock-in.
              </p>

              <div className="case-hero__actions" data-hero-stagger>
                <Magnet padding={36} magnetStrength={4.5} maxOffset={8} scale={1.015}>
                  <Link className="btn btn--primary" href="/projects/salesmindai/demo">
                    <span>Open live demo</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </Magnet>

                <a
                  className="btn btn--glass"
                  href="https://github.com/Sohham01/SalesMindAI"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>Source on GitHub</span>
                </a>
              </div>
            </div>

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
                    src="/screens/salesmind-charts.png"
                    alt="SalesMindAI analytics view displaying task completion, lead sources, and stage conversion funnel"
                    width={1440}
                    height={900}
                    priority
                    sizes="(max-width: 960px) 100vw, 52vw"
                  />
                </div>
              </GlareHover>
              <figcaption className="flagship-frame__caption">
                <span>Conversion funnel, lead source distribution, and task completion telemetry across 750 sample accounts.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>Codebase and API footprint</h2>
              <p className="section-lead">
                Verified figures directly from the deployed repository, database schema, and FastAPI surface.
              </p>
            </div>

            <dl className="case-kpi-grid" data-reveal-group>
              {SALESMIND_METRICS.map((item) => (
                <div key={item.label} className="case-kpi" data-reveal-item>
                  <dd><MetricFigure value={item.value} /></dd>
                  <dt>{item.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>React, FastAPI, Neon and four LLMs</h2>
              <p className="section-lead">
                Request flow from the React 19 interface through FastAPI and Neon PostgreSQL, protected by sequential multi-provider LLM fallback.
              </p>
            </div>

            <div className="arch-cards" data-reveal-group>
              {SALESMIND_LAYERS.map((layer) => (
                <SpotlightCard
                  key={layer.title}
                  spotlightColor="rgba(246, 188, 133, 0.2)"
                  intensity={0.2}
                  spotlightSize={220}
                  borderGlow={0.48}
                  theme="dark"
                  className="arch-card"
                  data-reveal-item
                >
                  <h3>{layer.title}</h3>
                  <p>{layer.detail}</p>
                  <p className="arch-card__spec">{layer.deployment}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>AI insights right inside customer records</h2>
              <p className="section-lead">
                Deterministic lead scoring runs automatically on every record update, paired with on-demand LLM health analysis and tailored email drafting.
              </p>
            </div>

            <div className="case-gallery">
              <figure className="flagship-frame" data-media-reveal>
                <div className="flagship-frame__img-wrap">
                  <Image
                    src="/screens/salesmind-ai.png"
                    alt="SalesMindAI customer drawer offering lead scoring, customer health checks, next-action suggestions, and follow-up email drafting"
                    width={1440}
                    height={900}
                    priority
                    sizes="(max-width: 960px) 100vw, 48vw"
                  />
                </div>
                <figcaption className="flagship-frame__caption">
                  <span>Customer AI drawer exposing lead score, health analysis, next action, and tailored outreach drafting.</span>
                </figcaption>
              </figure>

              <figure className="flagship-frame" data-media-reveal>
                <div className="flagship-frame__img-wrap">
                  <Image
                    src="/screens/salesmind-tasks.png"
                    alt="SalesMindAI task workspace organizing calls, emails, meetings, and priorities"
                    width={1440}
                    height={900}
                    priority
                    sizes="(max-width: 960px) 100vw, 48vw"
                  />
                </div>
                <figcaption className="flagship-frame__caption">
                  <span>Task board linking follow-up calls, meetings, and emails directly to customer pipeline stages.</span>
                </figcaption>
              </figure>
            </div>

            <div className="case-callout" data-reveal>
              <div className="case-callout__copy">
                <h3>Try the pre-seeded workspace</h3>
                <p>
                  Sign in with the public demo credentials to explore 750 synthetic customer records, interactive charts, task workflows, and live AI recommendations.
                </p>
              </div>
              <div className="case-callout__actions">
                <Link className="btn btn--glass" href="/projects/salesmindai/demo">
                  <span>Get demo credentials</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link className="btn btn--glass" href="/projects/rci">
                  <span>Next: RCI case study</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter home={false} />
    </>
  );
}
