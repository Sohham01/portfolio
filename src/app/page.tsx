import { ArrowUpRight, Briefcase, GraduationCap, Github, Linkedin, Mail } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import Magnet from "@/components/reactbits/Magnet";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { CopyAction } from "@/components/CopyAction";
import { FlagshipsShowcase } from "@/components/FlagshipsShowcase";
import { PersonalHero } from "@/components/PersonalHero";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { ResumeTransitionTrigger } from "@/components/ResumeTransitionTrigger";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { NOW_TRACKS, PILLARS, PROFILE, TOOLBOX } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <SiteHeader home />

      <main id="main-content">
        <PersonalHero />

        <FlagshipsShowcase />

        <ProjectsCatalog />

        <section id="about" className="section-well">
          <div className="container">
            <div className="well-head" data-reveal>
              <h2>{PROFILE.aboutHeading}</h2>
              <BlurText
                text={PROFILE.aboutIntro}
                animateBy="words"
                direction="bottom"
                delay={22}
                blur={4}
                distance={10}
                stepDuration={0.28}
                trigger="view"
                className="well-intro"
              />
            </div>

            <div className="well-grid">
              <div className="well-story" data-reveal>
                {PROFILE.aboutStory.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={idx === 0 ? "well-story__lead" : "well-story__body"}
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="well-cards" data-reveal-group>
                  <div className="well-card" data-reveal-item>
                    <div className="well-card__icon" aria-hidden="true">
                      <GraduationCap size={18} />
                    </div>
                    <div className="well-card__body">
                      <p className="well-card__label">Currently studying</p>
                      <h3>{PROFILE.degree}</h3>
                      <p className="well-card__meta">
                        {PROFILE.institution} ({PROFILE.period})
                      </p>
                    </div>
                  </div>

                  <div className="well-card" data-reveal-item>
                    <div className="well-card__icon" aria-hidden="true">
                      <Briefcase size={18} />
                    </div>
                    <div className="well-card__body">
                      <p className="well-card__label">
                        {PROFILE.experience.period} · {PROFILE.experience.location}
                      </p>
                      <h3>
                        {PROFILE.experience.role}, {PROFILE.experience.organization}
                      </h3>
                      <p className="well-card__meta">{PROFILE.experience.summary}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pillar-list" data-reveal-group>
                {PILLARS.map((pillar) => (
                  <div key={pillar.id} className="pillar-row" data-reveal-item>
                    <div className="pillar-row__head">
                      <h3>{pillar.title}</h3>
                      <span className="pillar-row__flow">{pillar.flow}</span>
                    </div>
                    <p>{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="now" className="section-now">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>What has my attention right now</h2>
              <p className="section-lead">
                A live snapshot of what I am building, studying, and refining — plus the tools I reach for day to day.
              </p>
            </div>

            <div className="now-layout">
              <div className="coordinates-glass" data-reveal>
                <div className="coordinates-glass__top">
                  <h3>Current coordinates</h3>
                  <span className="status-chip">
                    <span className="status-chip__dot" aria-hidden="true" />
                    Active 2026
                  </span>
                </div>

                <dl className="coordinates-list">
                  {PROFILE.currentState.map((item) => (
                    <div key={item.label} className="coordinates-row">
                      <dt>{item.label}</dt>
                      <dd>
                        <strong>{item.value}</strong>
                        <span>{item.note}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="tracks-grid" data-reveal-group>
                {NOW_TRACKS.map((track, idx) => (
                  <SpotlightCard
                    key={track.id}
                    spotlightColor={
                      idx % 2 === 0
                        ? "rgba(167, 180, 255, 0.22)"
                        : "rgba(246, 188, 133, 0.2)"
                    }
                    intensity={0.2}
                    spotlightSize={230}
                    borderGlow={0.5}
                    theme="dark"
                    className="track-glass"
                    data-reveal-item
                  >
                    <div className="track-glass__head">
                      <h3>{track.title}</h3>
                      <span className="track-glass__tag">{track.focus}</span>
                    </div>
                    <p>{track.description}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            <div className="toolbox-strip" data-reveal-group>
              {TOOLBOX.map((group) => (
                <div key={group.category} className="toolbox-group" data-reveal-item>
                  <p className="toolbox-group__label">{group.category}</p>
                  <ul className="stack-chips">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-contact">
          <div className="container">
            <div className="contact-dusk" data-reveal>
              <div className="contact-dusk__mesh" aria-hidden="true" />

              <div className="contact-dusk__inner">
                <div className="contact-dusk__copy">
                  <h2>Let&apos;s build something thoughtful together</h2>
                  <p>
                    I&apos;m open to 2026 internships across software engineering, data science, and applied machine learning — and always happy to talk about interesting projects.
                  </p>

                  <div className="contact-dusk__actions">
                    <Magnet padding={40} magnetStrength={4.5} maxOffset={9} scale={1.015}>
                      <a
                        className="btn btn--primary"
                        href={`mailto:${PROFILE.socials.email}`}
                      >
                        <Mail size={16} aria-hidden="true" />
                        <span>Email me</span>
                      </a>
                    </Magnet>

                    <CopyAction
                      value={PROFILE.socials.email}
                      label="Copy email"
                      copiedLabel="Email copied"
                    />

                    <ResumeTransitionTrigger className="btn btn--glass">
                      <span>Watch resume transition</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </ResumeTransitionTrigger>
                  </div>
                </div>

                <div className="contact-dusk__side">
                  <div className="contact-links">
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-link-row"
                    >
                      <Github size={17} aria-hidden="true" />
                      <span>github.com/Sohham01</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>

                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-link-row"
                    >
                      <Linkedin size={17} aria-hidden="true" />
                      <span>LinkedIn profile</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>

                    <a href="/resume.pdf" className="contact-link-row">
                      <ArrowUpRight size={17} aria-hidden="true" />
                      <span>Direct resume PDF</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter home />
    </>
  );
}
