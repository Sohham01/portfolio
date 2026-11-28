"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import GlareHover from "@/components/reactbits/GlareHover";
import Magnet from "@/components/reactbits/Magnet";
import { FLAGSHIPS, type FlagshipProject } from "@/data/portfolio";
import { MetricFigure } from "./MetricFigure";

function FlagshipPlate({
  project,
  reversed,
}: {
  project: FlagshipProject;
  reversed: boolean;
}) {
  const [screenIndex, setScreenIndex] = useState(0);
  const currentScreen = project.screens[screenIndex] ?? project.screens[0];

  return (
    <article
      className={reversed ? "flagship-plate flagship-plate--reversed" : "flagship-plate"}
      aria-labelledby={`flagship-${project.id}`}
      data-reveal
    >
      <div className="flagship-plate__media" data-media-reveal>
        <figure className="flagship-frame">
          <GlareHover
            width="100%"
            height="auto"
            borderRadius="16px"
            borderColor="rgba(246, 244, 240, 0.12)"
            glareColor={project.id === "rci" ? "#a7b4ff" : "#f6bc85"}
            glareOpacity={0.22}
            variant="sheen"
            rimGlint
            className="flagship-glare"
          >
            <div className="flagship-frame__img-wrap">
              <Image
                src={currentScreen.src}
                alt={currentScreen.alt}
                width={1440}
                height={900}
                sizes="(max-width: 960px) 100vw, 58vw"
                priority
              />
            </div>
          </GlareHover>
          <figcaption className="flagship-frame__caption">
            <span>{currentScreen.caption}</span>
          </figcaption>
        </figure>

        {project.screens.length > 1 && (
          <div
            className="screen-switcher"
            role="tablist"
            aria-label={`${project.name} views`}
          >
            {project.screens.map((screen, index) => (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={index === screenIndex}
                className={
                  index === screenIndex ? "screen-pill is-active" : "screen-pill"
                }
                onClick={() => setScreenIndex(index)}
              >
                {screen.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flagship-plate__content">
        <div className="flagship-plate__meta">
          <span className="status-chip">
            <span className="status-chip__dot" aria-hidden="true" />
            {project.status}
          </span>
          <span className="flagship-plate__role">{project.role}</span>
        </div>

        <h3 id={`flagship-${project.id}`}>{project.name}</h3>
        <p className="flagship-plate__subtitle">{project.subtitle}</p>
        <p className="flagship-plate__story">{project.story}</p>

        <dl className="flagship-stats">
          {project.highlights.map((item) => (
            <div key={item.label} className="flagship-stat">
              <dd>
                <MetricFigure value={item.value} />
              </dd>
              <dt>{item.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="stack-chips" aria-label={`${project.name} technology stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="flagship-actions">
          <Magnet padding={36} magnetStrength={5} maxOffset={8} scale={1.015}>
            <Link className="btn btn--primary" href={project.caseStudyHref}>
              <span>Read case study</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Magnet>

          {project.demoRoute ? (
            <Link className="btn btn--glass" href={project.demoRoute}>
              <span>Try live demo</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <a
              className="btn btn--glass"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>{project.liveLabel}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}

          <a
            className="text-action"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function FlagshipsShowcase() {
  return (
    <section id="flagships" className="section-flagships">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Two flagship systems in production</h2>
          <BlurText
            text="Reddit Community Intelligence and SalesMindAI are the deepest end-to-end builds I have shipped — one focused on zero-leakage multilingual NLP research, the other on full-stack AI CRM software."
            animateBy="words"
            direction="bottom"
            delay={24}
            blur={5}
            distance={12}
            stepDuration={0.28}
            trigger="view"
            className="section-lead"
          />
        </div>

        <div className="flagship-stack">
          {FLAGSHIPS.map((project, index) => (
            <FlagshipPlate key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
