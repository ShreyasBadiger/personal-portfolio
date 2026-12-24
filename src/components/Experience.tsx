import { Cloud, Download, Gauge, GraduationCap, MapPin, PenTool, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { certifications, education, experiencePillars, profile } from '../data/content';
import { Reveal, SectionLabel } from './ui';

const pillarIcons = {
  workflow: Workflow,
  pen: PenTool,
  gauge: Gauge,
  shield: ShieldCheck,
} as const;

const certIcons = {
  ai: Sparkles,
  cloud: Cloud,
} as const;

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <SectionLabel>Experience</SectionLabel>
            <h2 className="section-title">One role. Real ownership.</h2>
          </Reveal>
          <Reveal className="section-head-copy" delay={0.08}>
            <p>
              I work across the whole agent lifecycle — design, orchestration, integration,
              guardrails and evaluation — for the ITSM AI Agents Suite at Harman Connected Services.
            </p>
          </Reveal>
        </div>

        <div className="exp-grid">
          <Reveal className="exp-role" y={22}>
            <div className="exp-role-top">
              <div className="exp-identity">
                <span className="exp-logo" aria-hidden="true">
                  H
                </span>
                <div>
                  <span className="mini-label">Current role</span>
                  <span className="exp-company">
                    Harman Connected Services <span>(Wipro)</span>
                  </span>
                </div>
              </div>
              <span className="exp-date">Jul 2025 — Present</span>
            </div>

            <h3 className="exp-title">
              Junior Software Engineer <span>— Data Science</span>
            </h3>
            <div className="exp-meta">
              <span>
                <MapPin size={14} aria-hidden="true" /> Bengaluru, India
              </span>
              <span className="exp-meta-dot" aria-hidden="true" />
              <span>Production GenAI &amp; agentic AI</span>
            </div>

            <p className="exp-summary">
              I design and ship agentic AI workflows that automate IT service management — owning
              everything from prompt engineering and orchestration to guardrails, CI/CD and LLM
              observability.
            </p>

            <div className="pillars">
              {experiencePillars.map((pillar) => {
                const Icon = pillarIcons[pillar.icon as keyof typeof pillarIcons];
                return (
                  <div className="pillar" key={pillar.title}>
                    <span className="pillar-icon">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="exp-side">
            <Reveal className="exp-card exp-edu" delay={0.06} y={20}>
              <div className="card-top">
                <span className="card-kicker">Education</span>
                <span className="card-icon card-icon--light">
                  <GraduationCap size={18} aria-hidden="true" />
                </span>
              </div>
              {education.map((item, index) => (
                <div className={`edu-row ${index > 0 ? 'edu-row--second' : ''}`} key={item.degree}>
                  <div className="edu-main">
                    <h3 className="edu-degree">{item.degree}</h3>
                    <p className="edu-school">{item.school}</p>
                  </div>
                  <div className="edu-result">
                    {item.period && <span className="edu-period">{item.period}</span>}
                    <strong className={index === 0 ? 'edu-score-pill' : 'edu-score-text'}>
                      {item.score}
                    </strong>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal className="exp-card exp-certs" delay={0.12} y={20}>
              <div className="card-top">
                <span className="card-kicker card-kicker--light">Certifications</span>
                <span className="cert-count">2× AWS</span>
              </div>
              {certifications.map((cert) => {
                const Icon = certIcons[cert.icon as keyof typeof certIcons];
                return (
                  <div className="cert-row" key={cert.title}>
                    <span className="cert-badge">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{cert.title}</strong>
                      <span>{cert.issuer}</span>
                    </div>
                  </div>
                );
              })}
            </Reveal>

            <Reveal className="exp-resume" delay={0.18} y={20}>
              <div>
                <strong>Prefer the one-page version?</strong>
                <span>Same story, recruiter-ready PDF.</span>
              </div>
              <a
                className="btn-resume-dark"
                href={profile.resume}
                download="Shreyas_Badiger_Resume.pdf"
              >
                <Download size={15} aria-hidden="true" /> Download PDF
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
