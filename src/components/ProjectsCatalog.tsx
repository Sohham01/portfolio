"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { CATALOG_PROJECTS, type ProjectTrack } from "@/data/portfolio";

const FILTERS: Array<{ id: "all" | ProjectTrack; label: string }> = [
  { id: "all", label: "All builds" },
  { id: "ai", label: "AI & ML" },
  { id: "data", label: "Data & analytics" },
  { id: "software", label: "Software" },
  { id: "product", label: "Product" },
];

export function ProjectsCatalog() {
  const [filter, setFilter] = useState<"all" | ProjectTrack>("all");

  const visibleProjects = CATALOG_PROJECTS.filter((project) => {
    if (filter === "all") return !project.featuredFlagship;
    return project.tracks.includes(filter);
  });

  return (
    <section id="projects" className="section-projects">
      <div className="container">
        <div className="section-head section-head--row" data-reveal>
          <div>
            <h2>More builds and experiments</h2>
            <p className="section-lead">
              Analytics apps, applied NLP utilities, computer vision pipelines, and mathematical computing studies across GitHub.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by discipline">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={filter === item.id ? "filter-pill is-active" : "filter-pill"}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="catalog-grid">
          {visibleProjects.map((project, idx) => (
            <SpotlightCard
              key={project.id}
              spotlightColor={
                idx % 2 === 0
                  ? "rgba(167, 180, 255, 0.24)"
                  : "rgba(246, 188, 133, 0.22)"
              }
              intensity={0.22}
              spotlightSize={280}
              borderGlow={0.55}
              theme="dark"
              className="catalog-card"
            >
              <div className="catalog-card__top">
                <span className="catalog-card__domain">{project.domain}</span>
                <div className="catalog-card__icons">
                  {project.caseStudyHref && (
                    <Link className="inline-pill" href={project.caseStudyHref}>
                      <span>Case study</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                  {project.liveUrl && (
                    <a
                      className="inline-pill"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{project.liveLabel ?? "Live"}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    className="icon-link"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} source on GitHub`}
                  >
                    <Github size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <h3>{project.title}</h3>
              <p className="catalog-card__summary">{project.summary}</p>

              <dl className="catalog-card__notes">
                <div>
                  <dt>Approach</dt>
                  <dd>{project.approach}</dd>
                </div>
                <div>
                  <dt>Result</dt>
                  <dd>{project.outcome}</dd>
                </div>
              </dl>

              <ul className="stack-chips" aria-label={`${project.title} stack`}>
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
