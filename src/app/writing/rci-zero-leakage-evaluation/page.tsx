import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VantaDuskFog } from "@/components/VantaDuskFog";
import { RCI_BENCHMARKS } from "@/data/portfolio";

export default function RciZeroLeakageArticlePage() {
  return (
    <>
      <SiteHeader home={false} />

      <main id="main-content" className="article-main">
        <header className="article-hero">
          <div className="dusk-mesh dusk-mesh--sub" aria-hidden="true" />
          <VantaDuskFog lens="ai" subtle />
          <div className="dusk-scrim" aria-hidden="true" />

          <div className="container article-container">
            <Link className="back-link" href="/projects/rci">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to RCI case study</span>
            </Link>

            <h1>
              Catching Data Leakage in Multilingual Reddit NLP: Zero Test-Thread DAPT Overlap &amp; 64.62% 5-Task Macro F1
            </h1>

            <p className="article-subtitle">
              How strict post_id grouping, inductive domain-adaptive pretraining (0/44 overlap), honest out-of-fold selection, and Platt calibration shaped Reddit Community Intelligence.
            </p>

            <div className="article-meta">
              <span>By Sohham Choudhary</span>
              <span>B.S. Data Science &amp; AI, IIM Sambalpur</span>
              <span>Technical Write-Up</span>
            </div>

            <div className="article-links">
              <a
                className="btn btn--primary"
                href="https://rci-ten.vercel.app/app/"
                target="_blank"
                rel="noreferrer"
              >
                <span>Explore Live RCI Studio</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <a
                className="btn btn--glass"
                href="https://github.com/Sohham01/RCI"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} aria-hidden="true" />
                <span>View GitHub Repo</span>
              </a>
            </div>
          </div>
        </header>

        <article className="container article-container article-body">
          <p className="article-lead">
            When I started building <strong>Reddit Community Intelligence (RCI)</strong> — a multilingual NLP research studio analyzing public Indian MBA and CAT discussions across eight subreddits (<code>r/IIMSambalpurUG</code>, <code>r/MBAIndia</code>, <code>r/CATpreparation</code>, and peer communities) — the hardest problem wasn&apos;t picking a bigger Transformer. It was catching all the subtle ways evaluation metrics lie to you on threaded social media text.
          </p>

          <p>
            By <code>v6.1.0</code>, enforcing strict inductive isolation, honest out-of-fold (OOF) model selection, and probability calibration lifted 5-task Macro F1 on untouched real Reddit threads from <strong>59.48% (historical transductive V5)</strong> to <strong>64.62% strict 3-seed OOF mean</strong> (<code>65.01%</code> V6.0 pure neural) — while keeping <strong>0 out of 44</strong> test threads inside domain-adaptive pretraining and cutting calibration error by <strong>12× to 22×</strong>.
          </p>

          <figure className="flagship-frame article-figure">
            <div className="flagship-frame__img-wrap">
              <Image
                src="/screens/rci-models.png"
                alt="RCI Studio Models and dataset provenance screen displaying strict OOF evaluation governance and topic model benchmarks"
                width={1440}
                height={900}
                priority
                sizes="(max-width: 960px) 100vw, 820px"
              />
            </div>
            <figcaption className="flagship-frame__caption">
              <span>Live RCI Studio governance panel separating strict out-of-fold benchmarks from diagnostic checks.</span>
            </figcaption>
          </figure>

          <h2>1. Random splits leak thread context — group everything by post_id</h2>
          <p>
            Reddit comments are never independent documents. Replies inside the same discussion share vocabulary, program acronyms, inside jokes, and immediate conversational context. A naive stratified split scatters comments from the same post across train and test, letting models memorize thread-level cues instead of learning generalizable signals.
          </p>
          <ul>
            <li><strong>Labeled corpus (<code>real_reddit_labeled_v1</code>):</strong> 459 curator-reviewed real Reddit comments across 200 threads (0 synthetic rows).</li>
            <li><strong>Train/Val:</strong> 367 comments across 163 threads evaluated strictly with <strong>5-fold <code>post_id</code>-grouped CV</strong>.</li>
            <li><strong>Frozen held-out test:</strong> 92 untouched real comments across 37 completely unseen threads.</li>
          </ul>

          <h2>2. Transductive DAPT is silent leakage — isolate test threads before pretraining</h2>
          <p>
            Domain-Adaptive Pretraining (DAPT) via Masked Language Modeling on unlabeled forum posts works remarkably well for Hinglish and campus slang — until your unlabeled corpus accidentally contains comments from held-out test threads or cross-posted threads sharing the same title.
          </p>
          <p>
            To make RCI <code>v6.0+</code> <strong>strictly inductive</strong>, I excluded all <strong>44 frozen-test and same-title threads (749 comments)</strong> before running 8 epochs of continued Whole-Word Masking (<code>##</code>-aligned WWM) MLM on <code>google/muril-base-cased</code> over 2,135 unlabeled texts. Even with zero peeking at test threads (<code>0/44</code> overlap verified programmatically on every CI run), held-out unseen-thread validation perplexity dropped from <strong>88.32 → 25.23</strong> on 347 disjoint texts.
          </p>
          <p>
            That domain adaptation gave MuRIL reliable traction on Romanized Hindi (<code>hi-en</code>, 9.6% of the corpus) and domain shorthand where off-the-shelf language detectors struggled (<code>langdetect</code> produced a 60.6% Indic error rate versus 0 bogus European tags in our custom <code>IndianRedditLID</code>).
          </p>

          <h2>3. One backbone didn&apos;t win every task — let strict OOF pick per task</h2>
          <p>
            Rather than forcing one architecture across all five supervised tasks, I benchmarked four model families apples-to-apples on the exact same 5-fold <code>post_id</code>-grouped splits:
          </p>

          <div className="glass-table-wrap article-table">
            <table className="glass-table">
              <thead>
                <tr>
                  <th scope="col">Architecture (5-Fold Group CV)</th>
                  <th scope="col">Held-Out Test F1</th>
                  <th scope="col">Mean 5-Bin ECE</th>
                  <th scope="col">Latency</th>
                </tr>
              </thead>
              <tbody>
                {RCI_BENCHMARKS.map((row) => (
                  <tr key={row.architecture} className={row.highlight ? "is-winner" : undefined}>
                    <td>{row.architecture}</td>
                    <td className="tabular">{row.testF1}</td>
                    <td className="tabular">{row.ece}</td>
                    <td className="tabular">{row.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Per-task out-of-fold selection uncovered a clear split in inductive bias: <strong>MuRIL-DAPT-WWM</strong> won Issue Taxonomy (<code>60.83%</code>, 8-label with <code>parent_pair</code> reply context + Asymmetric Loss), Sentiment (<code>65.11%</code>), and Emotion (<code>61.04%</code>, ASL), while <strong>XLM-RoBERTa-base</strong> (with zero DAPT) won Solution Detection (<code>84.57%</code>) and 6-class Response Role (<code>56.42%</code>). Pairing Asymmetric Loss with monotonic out-of-fold Platt calibration reduced Issue ECE to <code>0.012</code> and Emotion ECE to <code>0.007</code> without touching test labels.
          </p>

          <h2>4. Saying &ldquo;no&rdquo; to your own expansion data</h2>
          <p>
            Midway through development, I built an expanded label set (Track B V2) and ran a 50-item blind human inter-annotator review comparing a human reviewer against the Pass-1 rubric. It failed <strong>0 / 5</strong> threshold gates.
          </p>
          <p>
            Instead of quietly blending those rows in to report a bigger dataset, I blocked Track B V2 in code, documented the failure in <code>V5_HUMAN_IAA_REPORT.md</code>, kept production strictly pinned to Track A V1, and built a loopback-only local Annotation Studio (<code>127.0.0.1:8765</code>) plus an 80-item blind two-annotator Round-2 package to establish genuine multi-human IAA before promoting new labels.
          </p>

          <h2>5. Offline GPU training, zero-ML serverless serving under 10 ms</h2>
          <p>
            Running PyTorch weights cold inside serverless functions is slow and costly. RCI cleanly separates offline GPU batch inference from production serving:
          </p>
          <ul>
            <li>Offline pipelines compile calibrated 5-fold predictions, dual topic maps (10-factor NMF + 35 human-reviewed Multilingual-E5 BERTopic clusters), and E5 issue-solution links (<strong>86.57% F1</strong> across 951 links) into pseudonymized zero-PII JSON artifacts.</li>
            <li>A slim FastAPI entrypoint (<code>api/index.py</code>) serves the studio with GZip and CDN caching (<code>11.8×</code> payload reduction) in under 10 ms on Vercel and Docker Compose.</li>
            <li><strong>2,238 offline tests</strong> and <strong>7 automated Pipeline Integrity Checks</strong> enforce split isolation, non-sharpening calibration (<code>T ≥ 1.0</code>), confusion-matrix reconciliation, and zero-PII hygiene on every push.</li>
          </ul>

          <div className="article-footer-cta">
            <div>
              <h3>Explore the code and live studio</h3>
              <p>
                Alongside the pinned Studio release (365 threads / 3,557 comments), the V6.3–V6.7 research track expands leak-free coverage to 1,824 threads / 25,160 comments under a 6:1 thread-grouped split (67.31% 7-fold OOF).
              </p>
            </div>
            <div className="case-callout__actions">
              <a
                className="btn btn--primary"
                href="https://rci-ten.vercel.app/app/"
                target="_blank"
                rel="noreferrer"
              >
                <span>Open Live Studio</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <a
                className="btn btn--glass"
                href="https://github.com/Sohham01/RCI"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} aria-hidden="true" />
                <span>Sohham01/RCI</span>
              </a>
            </div>
          </div>
        </article>
      </main>

      <SiteFooter home={false} />
    </>
  );
}
