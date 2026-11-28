import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, ShieldCheck } from "lucide-react";
import GlareHover from "@/components/reactbits/GlareHover";
import Magnet from "@/components/reactbits/Magnet";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { MetricFigure } from "@/components/MetricFigure";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VantaDuskFog } from "@/components/VantaDuskFog";
import { RCI_BENCHMARKS, RCI_TASKS } from "@/data/portfolio";

const RCI_PILLARS = [
  {
    title: "Keyless ingestion & zero-PII hygiene",
    detail:
      "Ingests public discussions across 8 Indian MBA/CAT subreddits, strips usernames, URLs, and Reddit base36 IDs into opaque surrogate keys, and removes AutoMod stickies and GIF-only noise.",
    spec: "365 studio threads · 3,557 comments (1,824 threads / 25,160 in research track)",
  },
  {
    title: "Strictly inductive WWM DAPT",
    detail:
      "Continued Whole-Word Masking MLM on google/muril-base-cased for 8 epochs over 2,135 unlabeled texts while strictly isolating all 44 frozen-test and same-title threads (749 comments).",
    spec: "0/44 test overlap · held-out perplexity 88.32 → 25.23",
  },
  {
    title: "Multi-task 5-fold ensembles & calibration",
    detail:
      "Thread-grouped 5-fold CV pairing MuRIL-DAPT-WWM (parent-pair context + Asymmetric Loss + monotonic OOF Platt) with XLM-RoBERTa-base (OOF winner on Solution and Response).",
    spec: "64.62% strict 3-seed Macro F1 · 0.059 mean 5-bin ECE",
  },
  {
    title: "Zero-ML serverless & Docker serving",
    detail:
      "Offline batch inference compiles predictions, dual NMF/BERTopic clusters, and E5 issue-solution links (86.57% F1) into read-only JSON served in under 10ms with zero runtime GPU cost.",
    spec: "2,238 offline tests · 7/7 integrity checks · strict CSP headers",
  },
];

export default function RciCaseStudyPage() {
  return (
    <>
      <SiteHeader home={false} />

      <main id="main-content" className="case-main">
        <section className="case-hero">
          <div className="dusk-mesh dusk-mesh--sub" aria-hidden="true" />
          <VantaDuskFog lens="ai" subtle />
          <div className="dusk-scrim" aria-hidden="true" />

          <div className="container case-hero__grid">
            <div className="case-hero__copy">
              <Link className="back-link" href="/#flagships" data-hero-stagger>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to portfolio</span>
              </Link>

              <h1 data-hero-stagger>Reddit Community Intelligence</h1>

              <p className="case-hero__lead" data-hero-stagger>
                Zero-leakage multilingual NLP research studio analyzing pseudonymized Indian MBA and CAT Reddit communities.
              </p>

              <p className="case-hero__body" data-hero-stagger>
                Built to turn noisy English and Hinglish forum discussions into structured issue taxonomies, response roles, topic maps, and explicit resolution evidence without leaking test threads into domain pretraining.
              </p>

              <div className="case-hero__actions" data-hero-stagger>
                <Magnet padding={36} magnetStrength={4.5} maxOffset={8} scale={1.015}>
                  <a
                    className="btn btn--primary"
                    href="https://rci-ten.vercel.app/app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Open live studio</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </Magnet>

                <a
                  className="btn btn--glass"
                  href="https://github.com/Sohham01/RCI"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>Source on GitHub</span>
                </a>

                <Link
                  className="btn btn--glass"
                  href="/writing/rci-zero-leakage-evaluation"
                >
                  <span>Read technical article</span>
                </Link>
              </div>
            </div>

            <figure className="flagship-frame" data-hero-stagger>
              <GlareHover
                width="100%"
                height="auto"
                borderRadius="16px"
                borderColor="rgba(246, 244, 240, 0.12)"
                glareColor="#a7b4ff"
                glareOpacity={0.22}
                variant="sheen"
                rimGlint
                className="flagship-glare"
              >
                <div className="flagship-frame__img-wrap">
                  <Image
                    src="/screens/rci-studio.png"
                    alt="Reddit Community Intelligence Studio overview tracing issue categories, response classes, and explicit resolution evidence"
                    width={1440}
                    height={900}
                    priority
                    sizes="(max-width: 960px) 100vw, 52vw"
                  />
                </div>
              </GlareHover>
              <figcaption className="flagship-frame__caption">
                <span>Live RCI Studio overview mapping issue categories through canonical response roles to resolution evidence.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>Verified production metrics</h2>
              <p className="section-lead">
                Measured strictly inductively on the frozen n=92 real Reddit test set across 37 unseen threads, backed by automated CI integrity checks.
              </p>
            </div>

            <dl className="case-kpi-grid" data-reveal-group>
              <div className="case-kpi" data-reveal-item>
                <dd><MetricFigure value="64.62%" /></dd>
                <dt>Strict 3-seed 5-task Macro F1</dt>
              </div>
              <div className="case-kpi" data-reveal-item>
                <dd><MetricFigure value="0 / 44" /></dd>
                <dt>Test-thread DAPT overlap</dt>
              </div>
              <div className="case-kpi" data-reveal-item>
                <dd><MetricFigure value="86.57%" /></dd>
                <dt>Multilingual-E5 link F1 (951 links)</dt>
              </div>
              <div className="case-kpi" data-reveal-item>
                <dd><MetricFigure value="2,238" /></dd>
                <dt>Automated offline tests (7/7 checks)</dt>
              </div>
            </dl>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>How the system works end to end</h2>
              <p className="section-lead">
                Separating offline GPU training, strict leakage governance, and lightweight serverless serving keeps latency low and reproducibility verifiable.
              </p>
            </div>

            <div className="arch-cards" data-reveal-group>
              {RCI_PILLARS.map((layer) => (
                <SpotlightCard
                  key={layer.title}
                  spotlightColor="rgba(167, 180, 255, 0.2)"
                  intensity={0.2}
                  spotlightSize={220}
                  borderGlow={0.48}
                  theme="dark"
                  className="arch-card"
                  data-reveal-item
                >
                  <h3>{layer.title}</h3>
                  <p>{layer.detail}</p>
                  <p className="arch-card__spec">{layer.spec}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>4-architecture benchmark on unseen threads</h2>
              <p className="section-lead">
                Every model trained apples-to-apples on identical 5-fold post_id-grouped splits (367 trainval / 92 untouched real test comments, zero synthetic rows).
              </p>
            </div>

            <div className="glass-table-wrap" data-reveal>
              <table className="glass-table">
                <thead>
                  <tr>
                    <th scope="col">Architecture (5-Fold Group CV)</th>
                    <th scope="col">Held-Out Test F1</th>
                    <th scope="col">54-Probe F1</th>
                    <th scope="col">Mean ECE</th>
                    <th scope="col">Latency</th>
                    <th scope="col">Parameters</th>
                  </tr>
                </thead>
                <tbody>
                  {RCI_BENCHMARKS.map((row) => (
                    <tr key={row.architecture} className={row.highlight ? "is-winner" : undefined}>
                      <td>{row.architecture}</td>
                      <td className="tabular">{row.testF1}</td>
                      <td className="tabular">{row.probeF1}</td>
                      <td className="tabular">{row.ece}</td>
                      <td className="tabular">{row.latency}</td>
                      <td className="tabular">{row.params}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="task-grid" data-reveal-group>
              {RCI_TASKS.map((item) => (
                <div key={item.task} className="task-card" data-reveal-item>
                  <div className="task-card__top">
                    <h3>{item.task}</h3>
                    <span className="task-card__f1">
                      <MetricFigure value={item.f1} />
                    </span>
                  </div>
                  <p className="task-card__setup">{item.setup}</p>
                  <p className="task-card__meta">
                    {item.winner} · {item.calibration}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-band">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>Inside the live RCI Studio</h2>
              <p className="section-lead">
                Dual topic discovery (10-factor NMF alongside 35 human-reviewed BERTopic clusters) and strict OOF governance panels rendered directly from precomputed artifacts.
              </p>
            </div>

            <div className="case-gallery">
              <figure className="flagship-frame" data-media-reveal>
                <div className="flagship-frame__img-wrap">
                  <Image
                    src="/screens/rci-models.png"
                    alt="RCI Studio Models and dataset provenance view showing OOF governance and BERTopic vs NMF audit"
                    width={1440}
                    height={900}
                    priority
                    sizes="(max-width: 960px) 100vw, 48vw"
                  />
                </div>
                <figcaption className="flagship-frame__caption">
                  <span>Strict OOF Evaluation Governance separating unbiased 3-seed means from diagnostic checks.</span>
                </figcaption>
              </figure>

              <figure className="flagship-frame" data-media-reveal>
                <div className="flagship-frame__img-wrap">
                  <Image
                    src="/screens/rci-topics.png"
                    alt="RCI Studio Topic constellation comparing NMF factors and Hinglish discourse clusters"
                    width={1440}
                    height={900}
                    priority
                    sizes="(max-width: 960px) 100vw, 48vw"
                  />
                </div>
                <figcaption className="flagship-frame__caption">
                  <span>Topic constellation surfacing Hinglish code-mixed themes (9.4% Romanized Hindi comments).</span>
                </figcaption>
              </figure>
            </div>

            <div className="case-callout" data-reveal>
              <div className="case-callout__copy">
                <div className="case-callout__badge">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>Honest epistemic governance</span>
                </div>
                <h3>Why Track B V2 stayed blocked</h3>
                <p>
                  When a 50-item blind human inter-annotator review on an expanded Track B V2 label set scored 0/5 threshold gates, I intentionally blocked it rather than inflating headline metrics. Production serves strictly verified Track A V1 while a blind two-annotator Round-2 package collects multi-human IAA.
                </p>
              </div>
              <div className="case-callout__actions">
                <a
                  className="btn btn--glass"
                  href="https://rci-ten.vercel.app/app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Explore live studio</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link className="btn btn--glass" href="/projects/salesmindai">
                  <span>Next: SalesMindAI</span>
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
