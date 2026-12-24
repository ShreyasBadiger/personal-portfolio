import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Cloud,
  Database,
  Download,
  Linkedin,
  Mail,
  Package,
  Route,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { heroStats, orbitNodes, profile, type OrbitNode } from '../data/content';
import { CountUp, SparkMark } from './ui';

const orbitIcons = {
  route: Route,
  book: BookOpen,
  package: Package,
  siren: Siren,
  database: Database,
  shield: ShieldCheck,
} as const;

const detailTitles: Record<string, string> = {
  triage: 'Triage agent',
  knowledge: 'Knowledge agent',
  catalog: 'Service Catalog agent',
  incident: 'Major Incident agent',
  memory: 'Memory layer',
  guard: 'Guardrails',
};

const lineTargets: Record<string, { x2: number; y2: number }> = {
  triage: { x2: 50, y2: 14 },
  knowledge: { x2: 84, y2: 33 },
  catalog: { x2: 84, y2: 69 },
  incident: { x2: 50, y2: 87 },
  memory: { x2: 16, y2: 69 },
  guard: { x2: 16, y2: 33 },
};

function OrbitCard() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const activeNode: OrbitNode = orbitNodes[activeIndex];
  const ActiveIcon = orbitIcons[activeNode.icon];

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % orbitNodes.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--ry', `${(px * 4.5).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-py * 4.5).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  };

  return (
    <div
      className="orbit-card-wrap"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => {
        setPaused(false);
        resetTilt();
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={cardRef}
        className="console-card"
        role="group"
        onPointerMove={handlePointerMove}
        aria-label="Interactive map of the multi-agent system"
      >
        <div className="console-topbar">
          <div className="console-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="console-topbar-title">agent_orchestrator.sys</span>
          <span className="console-online">
            <span className="pulse-dot" aria-hidden="true" /> System online
          </span>
        </div>

        <div className="orbit-stage">
          <div className="orbit-grid" aria-hidden="true" />
          <svg className="orbit-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {orbitNodes.map((node) => {
              const target = lineTargets[node.id];
              const isActive = node.id === activeNode.id;
              return (
                <line
                  key={node.id}
                  x1="50"
                  y1="50"
                  x2={target.x2}
                  y2={target.y2}
                  className={`orbit-line ${isActive ? 'is-active' : ''}`}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          <div className="orbit-core" aria-hidden="true">
            <span className="core-ring core-ring--outer" />
            <span className="core-ring core-ring--inner" />
            <div className="core-body">
              <SparkMark className="core-mark" />
              <span className="core-title">Coordinator</span>
              <span className="core-sub">orchestrating 11 agents</span>
            </div>
          </div>

          {orbitNodes.map((node, index) => {
            const Icon = orbitIcons[node.icon];
            const isActive = index === activeIndex;
            return (
              <div key={node.id} className={`orbit-node orbit-node--${node.position}`}>
                <button
                  type="button"
                  className={`orbit-chip ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  aria-label={`Show ${detailTitles[node.id]}`}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span className="node-label-full">{node.label}</span>
                  {node.shortLabel && <span className="node-label-short">{node.shortLabel}</span>}
                </button>
              </div>
            );
          })}
        </div>

        <div className="console-detail" aria-live="polite">
          <div className="console-detail-icon">
            <ActiveIcon size={18} aria-hidden="true" />
          </div>
          <div className="console-detail-copy">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -7 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <div className="console-detail-title">{detailTitles[activeNode.id]}</div>
                <p>{activeNode.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="console-detail-tag">
            Agent {String(activeIndex + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="console-log">
          <span className="console-log-prompt" aria-hidden="true">
            ›
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeNode.id}
              className="console-log-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {activeNode.log}
            </motion.span>
          </AnimatePresence>
          <span className="console-cursor" aria-hidden="true" />
        </div>
      </div>

      <div className="float-chip float-chip--cost" aria-hidden="true">
        <span className="float-chip-kicker">Classification cost</span>
        <div className="float-chip-value">
          <strong>−99.985%</strong>
          <span>/ call</span>
        </div>
      </div>

      <div className="float-chip float-chip--cert" aria-hidden="true">
        <span className="float-chip-badge">
          <Cloud size={16} />
        </span>
        <div>
          <strong>AWS Certified</strong>
          <span>AI Practitioner</span>
        </div>
      </div>
    </div>
  );
}

const enterEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: enterEase }}
            >
              <span className="status-dot" aria-hidden="true" />
              <span className="hero-eyebrow-role">AI/ML Engineer</span>
              <span className="eyebrow-sep" aria-hidden="true" />
              <span className="hero-eyebrow-loc">Bengaluru, India</span>
            </motion.div>

            <h1 className="hero-title">
              <span className="hero-line">
                <motion.span
                  className="hero-line-inner"
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.1, ease: enterEase }}
                >
                  AI that
                </motion.span>
              </span>
              <span className="hero-line hero-line--accent">
                <motion.span
                  className="hero-line-inner"
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.22, ease: enterEase }}
                >
                  <span className="hero-highlight">ships.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="hero-lead"
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: enterEase }}
            >
              <strong>Hi, I’m Shreyas.</strong> I turn complex enterprise workflows into reliable,
              production-grade multi-agent systems — from prompt design and RAG to guardrails and
              observability.
            </motion.p>

            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: enterEase }}
            >
              <a className="btn btn--primary" href="#work">
                Open the agent console
                <span className="btn-icon">
                  <ArrowDownRight size={18} aria-hidden="true" />
                </span>
              </a>
              <a
                className="btn btn--ghost"
                href={profile.resume}
                download="Shreyas_Badiger_Resume.pdf"
              >
                <Download size={17} aria-hidden="true" />
                Download résumé
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: enterEase }}
            >
              <span className="hero-socials-label">Reach me</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <Linkedin size={15} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="social-link">
                <Mail size={15} aria-hidden="true" />
                Email
              </a>
            </motion.div>

            <motion.div
              className="hero-current"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: enterEase }}
            >
              <span className="hero-current-label">
                <span className="status-dot status-dot--small" aria-hidden="true" />
                Currently
              </span>
              <span className="hero-current-text">
                {profile.currentRole} at <strong>{profile.currentCompany}</strong>
              </span>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: enterEase }}
          >
            <OrbitCard />
          </motion.div>
        </div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: enterEase }}
        >
          {heroStats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="hero-stat-value">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="hero-stat-copy">
                <span className="hero-stat-label">{stat.label}</span>
                <span className="hero-stat-note">{stat.note}</span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
