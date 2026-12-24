import { Fragment, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Check,
  CheckCircle2,
  GitBranch,
  Layers,
  Lock,
  Package,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { Reveal, SectionLabel } from './ui';

const RING_CIRCUMFERENCE = 2 * Math.PI * 64;
const CACHE_RATE = 0.42;

const deliverySteps = [
  { label: 'Code change', icon: GitBranch },
  { label: 'Cython build', icon: Package },
  { label: 'pytest', icon: CheckCircle2 },
  { label: 'Ruff', icon: Terminal },
  { label: 'Langfuse traces', icon: Activity },
];

export function Impact() {
  const [mode, setMode] = useState<'llm' | 'smart'>('smart');
  const isSmart = mode === 'smart';

  return (
    <section className="section impact" id="impact">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <SectionLabel>Impact</SectionLabel>
            <h2 className="section-title">Measured in production.</h2>
          </Reveal>
          <Reveal className="section-head-copy" delay={0.08}>
            <p>
              Production AI only counts when it performs. These are the numbers behind the agentic
              systems I’ve shipped at Harman Connected Services.
            </p>
          </Reveal>
        </div>

        <div className="impact-grid">
          {/* Cost engineering */}
          <Reveal className="impact-card impact-card--cost" y={22}>
            <div className="card-top">
              <span className="card-kicker card-kicker--light">Cost engineering</span>
              <div className="cost-toggle" role="group" aria-label="Compare classification routing costs">
                <button
                  type="button"
                  className={!isSmart ? 'is-active' : ''}
                  onClick={() => setMode('llm')}
                  aria-pressed={!isSmart}
                >
                  LLM only
                </button>
                <button
                  type="button"
                  className={isSmart ? 'is-active' : ''}
                  onClick={() => setMode('smart')}
                  aria-pressed={isSmart}
                >
                  Smart routing
                </button>
              </div>
            </div>

            <div className="cost-main">
              <span className="cost-caption">Cost per classification call</span>
              <div className="cost-value-row">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mode}
                    className={`cost-value ${isSmart ? 'is-lime' : ''}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    {isSmart ? '$0.000003' : '$0.02'}
                  </motion.span>
                </AnimatePresence>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${mode}-badge`}
                    className={`cost-badge ${isSmart ? 'is-lime' : 'is-neutral'}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                  >
                    {isSmart ? '−99.985% per call' : 'Baseline'}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="cost-bar-block">
              <div className="cost-bar-labels">
                <span>{isSmart ? 'Decision-1 classification routing' : 'LLM-only route'}</span>
                <span>{isSmart ? '$0.000003' : '$0.020000'}</span>
              </div>
              <div
                className="cost-bar-track"
                role="img"
                aria-label={
                  isSmart
                    ? 'Smart routing cost bar: $0.000003 per call, 99.985 percent lower than the LLM-only baseline.'
                    : 'LLM-only cost bar: $0.02 per call.'
                }
              >
                <motion.div
                  className={`cost-bar-fill ${isSmart ? 'is-smart' : ''}`}
                  initial={false}
                  animate={{ width: isSmart ? '2.4%' : '100%' }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="cost-note">
                {isSmart
                  ? 'Simple classification runs through Microsoft Decision-1, with automatic LLM fallback for conversation routing.'
                  : 'Every classification request goes to a full LLM — accurate, but dramatically more expensive per call.'}
              </p>
            </div>
          </Reveal>

          {/* Caching */}
          <Reveal className="impact-card impact-card--cache" delay={0.07} y={22}>
            <div className="card-top">
              <span className="card-kicker">Caching & efficiency</span>
              <span className="card-icon card-icon--light">
                <Layers size={18} aria-hidden="true" />
              </span>
            </div>
            <div className="cache-content">
              <div className="ring-wrap">
                <svg viewBox="0 0 160 160" className="ring-svg" aria-hidden="true">
                  <circle className="ring-track" cx="80" cy="80" r="64" />
                  <motion.circle
                    className="ring-progress"
                    cx="80"
                    cy="80"
                    r="64"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                    whileInView={{ strokeDashoffset: RING_CIRCUMFERENCE * (1 - CACHE_RATE) }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="ring-center">
                  <strong>42%</strong>
                  <span>cache hit rate</span>
                </div>
              </div>
              <div className="cache-stats">
                <span className="cache-big">33%</span>
                <p className="cache-lead">lower input-token costs on cached requests</p>
                <span className="cache-divider" aria-hidden="true" />
                <p className="cache-small">Caching measured in production.</p>
              </div>
            </div>
          </Reveal>

          {/* Guardrails */}
          <Reveal className="impact-card impact-card--guard" delay={0.05} y={22}>
            <div className="card-top">
              <span className="card-kicker card-kicker--ink">Safety & guardrails</span>
              <span className="card-icon card-icon--dark">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
            </div>
            <div className="guard-head">
              <span className="guard-big">8</span>
              <div>
                <h3>write operations</h3>
                <p>behind execution guardrails before they touch enterprise systems.</p>
              </div>
            </div>
            <div className="guard-grid" role="list" aria-label="Eight guarded write operations">
              {Array.from({ length: 8 }).map((_, index) => (
                <motion.span
                  className="guard-cell"
                  key={index}
                  role="listitem"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: 0.25 + index * 0.05 }}
                >
                  <Lock size={11} aria-hidden="true" />
                  <span>0{index + 1}</span>
                </motion.span>
              ))}
            </div>
            <ul className="guard-list">
              <li>
                <Check size={15} aria-hidden="true" /> Prompt-injection detection
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Language validation via Microsoft Decision-1
              </li>
            </ul>
          </Reveal>

          {/* Delivery & observability */}
          <Reveal className="impact-card impact-card--delivery" delay={0.09} y={22}>
            <div className="card-top">
              <span className="card-kicker">Delivery & observability</span>
              <span className="card-icon card-icon--light">
                <Activity size={18} aria-hidden="true" />
              </span>
            </div>
            <h3 className="delivery-title">A feedback loop for every change.</h3>
            <p className="delivery-copy">
              CI/CD checks and LLM tracing keep each agent change testable, measurable and safer to
              ship.
            </p>
            <div
              className="pipeline"
              role="region"
              tabIndex={0}
              aria-label="Delivery and observability pipeline"
            >
              {deliverySteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Fragment key={step.label}>
                    <div className="pipe-step">
                      <span className="pipe-step-icon">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span>{step.label}</span>
                    </div>
                    {index < deliverySteps.length - 1 && (
                      <span className="pipe-link" aria-hidden="true">
                        <span className="pipe-dot" />
                      </span>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <p className="impact-footnote">
            Figures reflect production work at Harman Connected Services (Wipro). The smart-routing
            bar is drawn at a minimum visible width for legibility.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
