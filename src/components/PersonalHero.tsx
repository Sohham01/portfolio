"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import Magnet from "@/components/reactbits/Magnet";
import { PRACTICE_LENSES, PROFILE, type PracticeLensId } from "@/data/portfolio";
import { ResumeTransitionTrigger } from "./ResumeTransitionTrigger";
import { VantaDuskFog } from "./VantaDuskFog";

export function PersonalHero() {
  const [activeId, setActiveId] = useState<PracticeLensId>("data");
  const activeLens =
    PRACTICE_LENSES.find((lens) => lens.id === activeId) ?? PRACTICE_LENSES[0];

  const handleTabKey = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActiveId(PRACTICE_LENSES[(index + 1) % PRACTICE_LENSES.length].id);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveId(
        PRACTICE_LENSES[(index - 1 + PRACTICE_LENSES.length) % PRACTICE_LENSES.length].id,
      );
    }
  };

  return (
    <section id="top" className="hero-dusk">
      <div className="dusk-mesh" aria-hidden="true" />
      <VantaDuskFog lens={activeLens.id} />
      <div className="dusk-scrim" aria-hidden="true" />

      <div className="container hero-stage">
        <div className="hero-copy">
          <p className="availability-pill" role="status" data-hero-stagger>
            <span className="availability-pill__dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </p>

          <h1 data-hero-stagger>{PROFILE.heroHeadline}</h1>

          <div data-hero-stagger>
            <BlurText
              text={PROFILE.heroBio}
              animateBy="words"
              direction="bottom"
              delay={32}
              blur={6}
              distance={14}
              stepDuration={0.32}
              trigger="load"
              className="hero-bio"
            />
          </div>

          <div className="hero-actions" data-hero-stagger>
            <Magnet padding={42} magnetStrength={4.5} maxOffset={9} scale={1.015}>
              <a className="btn btn--primary" href="#flagships">
                <span>Explore flagships</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </Magnet>

            <ResumeTransitionTrigger className="btn btn--glass">
              <span>View resume</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </ResumeTransitionTrigger>

            <a className="hero-text-link" href={`mailto:${PROFILE.socials.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>Say hello</span>
            </a>
          </div>

          <dl className="hero-meta" data-hero-stagger>
            <div>
              <dt>Program</dt>
              <dd>{PROFILE.degree}</dd>
            </div>
            <div>
              <dt>Based at</dt>
              <dd>{PROFILE.institution}</dd>
            </div>
          </dl>
        </div>

        <aside
          className="studio-glass"
          aria-label="Interactive practice lenses"
          data-hero-stagger
        >
          <div className="studio-glass__top">
            <span className="studio-glass__title">How I work</span>
            <span className="studio-glass__hint">Switch lens to shift atmosphere</span>
          </div>

          <div className="lens-tabs" role="tablist" aria-label="Practice lenses">
            {PRACTICE_LENSES.map((lens, index) => {
              const selected = lens.id === activeLens.id;
              return (
                <button
                  key={lens.id}
                  id={`lens-tab-${lens.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="lens-panel"
                  className={selected ? "lens-tab is-active" : "lens-tab"}
                  onClick={() => setActiveId(lens.id)}
                  onKeyDown={(event) => handleTabKey(index, event)}
                >
                  {lens.label}
                </button>
              );
            })}
          </div>

          <div
            id="lens-panel"
            role="tabpanel"
            aria-labelledby={`lens-tab-${activeLens.id}`}
            className="studio-glass__body"
          >
            <div className="lens-flow" aria-label="Workflow steps">
              {activeLens.flowSteps.map((step, idx) => (
                <span key={step} className="lens-flow__item">
                  <span className="lens-flow__step">{step}</span>
                  {idx < activeLens.flowSteps.length - 1 && (
                    <ArrowRight size={13} className="lens-flow__sep" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>

            <p className="studio-glass__tagline">{activeLens.tagline}</p>
            <p className="studio-glass__detail">{activeLens.detail}</p>

            <ul className="artifact-chips" aria-label="Related work">
              {activeLens.sampleArtifacts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="studio-glass__foot">
            <span className="studio-glass__swatch" data-lens={activeLens.id} aria-hidden="true" />
            <span>{activeLens.moodLabel}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
