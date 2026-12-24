import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  CornerDownLeft,
  Database,
  Inbox,
  Lock,
  Package,
  Play,
  Plug,
  RotateCcw,
  Route,
  Search,
  Send,
  ShieldCheck,
  Siren,
  Ticket,
  Workflow,
  Zap,
} from 'lucide-react';
import {
  architectureCards,
  pipelineStages,
  scenarios,
  type Scenario,
} from '../data/content';
import { Reveal, SectionLabel } from './ui';

const STEP_MS = 800;

const scenarioIcons = {
  ticket: Ticket,
  package: Package,
  siren: Siren,
  book: BookOpen,
} as const;

const stageIcons = {
  inbox: Inbox,
  route: Route,
  search: Search,
  shield: ShieldCheck,
  zap: Zap,
  send: Send,
} as const;

const archIcons = {
  workflow: Workflow,
  database: Database,
  plug: Plug,
  shield: ShieldCheck,
} as const;

const traceLabels = pipelineStages.map((stage) => stage.label.toUpperCase());

export function Playground() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [runToken, setRunToken] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const traceBodyRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const inView = useInView(sectionRef, { once: true, amount: 0.18 });
  const reducedMotion = useReducedMotion();

  const scenario: Scenario = scenarios[scenarioIndex];
  const totalStages = pipelineStages.length;
  const isDone = hasStarted && step >= totalStages;
  const isRunning = hasStarted && !isDone;
  const safeStep = Math.min(step, totalStages - 1);
  const currentStage = pipelineStages[safeStep];

  useEffect(() => {
    if (inView) setHasStarted(true);
  }, [inView]);

  useEffect(() => {
    if (!hasStarted) return;
    setStep(0);
    const timers: number[] = [];
    for (let next = 1; next <= totalStages; next += 1) {
      timers.push(window.setTimeout(() => setStep(next), next * STEP_MS));
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [hasStarted, runToken, scenarioIndex, totalStages]);

  useEffect(() => {
    const body = traceBodyRef.current;
    if (!body) return;
    body.scrollTo({ top: body.scrollHeight, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [step, scenarioIndex, reducedMotion]);

  const replay = () => {
    setStep(0);
    setHasStarted(true);
    setRunToken((token) => token + 1);
  };

  const selectScenario = (index: number) => {
    if (index === scenarioIndex) {
      replay();
      return;
    }
    setStep(0);
    setHasStarted(true);
    setScenarioIndex(index);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = (index + direction + scenarios.length) % scenarios.length;
    selectScenario(next);
    tabRefs.current[next]?.focus();
  };

  const visibleCount = isDone ? totalStages : hasStarted ? Math.min(step + 1, totalStages) : 0;
  const statusText = !hasStarted
    ? 'Ready'
    : isDone
      ? 'Complete'
      : step === 0
        ? 'Routing…'
        : `Stage ${Math.min(step + 1, totalStages)}/${totalStages}`;

  return (
    <section className="work" id="work" ref={sectionRef}>
      <div className="container">
        <div className="work-head">
          <Reveal>
            <SectionLabel tone="dark">Flagship project</SectionLabel>
            <h2 className="section-title section-title--light">
              Eleven specialists.
              <br />
              One coordinator.
            </h2>
          </Reveal>
          <Reveal className="work-head-copy" delay={0.08}>
            <p>
              The <strong>ITSM AI Agents Suite</strong> automates ticketing, knowledge, service
              catalog and major-incident workflows on ServiceNow. Pick a request below and watch how
              the system handles it.
            </p>
            <div className="work-head-meta">
              <span>
                <strong>11</strong> agents
              </span>
              <span>
                <strong>32</strong> tools
              </span>
              <span>
                <strong>34</strong> REST endpoints
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal className="console-shell" delay={0.05} y={36} amount={0.08}>
          <div className="console-head">
            <div className="console-head-left">
              <span className="console-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <div className="console-head-titles">
                <span className="console-head-title">ITSM Agent Console</span>
                <span className="console-head-sub">Interactive workflow simulation</span>
              </div>
            </div>
            <div className="console-head-right">
              <span className={`console-status ${isDone ? 'is-done' : ''}`}>
                <span className={`pulse-dot ${isRunning || isDone ? '' : 'is-idle'}`} aria-hidden="true" />
                {statusText}
              </span>
              <button type="button" className="replay-btn" onClick={replay}>
                <RotateCcw size={13} className={isRunning ? 'is-spinning' : ''} aria-hidden="true" />
                Replay
              </button>
            </div>
          </div>

          <div className="scenario-tabs" role="tablist" aria-label="Example workflows">
            {scenarios.map((item, index) => {
              const Icon = scenarioIcons[item.icon];
              const selected = index === scenarioIndex;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`scenario-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="console-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`scenario-tab ${selected ? 'is-active' : ''}`}
                  onClick={() => selectScenario(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <Icon size={14} aria-hidden="true" />
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            className="console-panel"
            id="console-panel"
            role="tabpanel"
            aria-labelledby={`scenario-tab-${scenario.id}`}
          >
            <div className="pipeline-stepper" aria-hidden="true">
              {pipelineStages.map((stage, index) => {
                const Icon = stageIcons[stage.icon];
                const state = !hasStarted
                  ? 'pending'
                  : index < step
                    ? 'done'
                    : index === step
                      ? 'active'
                      : 'pending';
                return (
                  <div className="pipeline-step-group" key={stage.label}>
                    <div className={`step-node is-${state}`}>
                      <span className="step-icon">
                        <Icon size={13} />
                      </span>
                      <span className="step-label">{stage.label}</span>
                    </div>
                    {index < totalStages - 1 && (
                      <span className={`step-link ${index < step ? 'is-done' : ''}`} />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="console-main">
              <div className="console-left">
                <div className="console-block-head">
                  <span className="mini-label">Incoming request</span>
                  <span className="sample-pill">Sample</span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={scenario.id}
                    className="request-bubble"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    <div className="request-top">
                      <span className="request-avatar" aria-hidden="true">
                        {scenario.request.initials}
                      </span>
                      <div>
                        <strong>{scenario.request.from}</strong>
                        <span>{scenario.request.meta}</span>
                      </div>
                    </div>
                    <h3 className="request-subject">{scenario.request.subject}</h3>
                    <p className="request-body">{scenario.request.body}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="route-row" aria-label={`Routed from Coordinator to ${scenario.agent}`}>
                  <span className="route-node">Coordinator</span>
                  <ArrowRight size={13} aria-hidden="true" />
                  <span className="route-node route-node--agent">
                    <Bot size={12} aria-hidden="true" />
                    {scenario.agent}
                  </span>
                </div>

                <div className="console-block-head console-block-head--response">
                  <span className="mini-label">Agent response</span>
                  <span className="mini-agent">{scenario.agentTagline}</span>
                </div>

                <div className="response-zone">
                  <AnimatePresence mode="wait" initial={false}>
                    {isDone ? (
                      <motion.div
                        key={`response-${scenario.id}`}
                        className="response-card"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="response-title-row">
                          <span className="response-check" aria-hidden="true">
                            <Check size={14} />
                          </span>
                          <h3>{scenario.output.title}</h3>
                        </div>
                        <p>{scenario.output.body}</p>
                        <div className="response-tags">
                          {scenario.output.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`waiting-${scenario.id}`}
                        className="response-wait"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="wait-head">
                          <span className={`wait-icon ${isRunning ? 'is-working' : ''}`}>
                            <Bot size={16} aria-hidden="true" />
                          </span>
                          <div>
                            <strong>
                              {hasStarted
                                ? `${scenario.agentShort} agent is working…`
                                : 'Ready to run.'}
                            </strong>
                            <span>
                              {hasStarted
                                ? `Stage ${Math.min(step + 1, totalStages)} of ${totalStages} · ${currentStage.label}`
                                : 'This simulation starts automatically when it scrolls into view.'}
                            </span>
                          </div>
                        </div>
                        <div className="skeleton-lines" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        {!hasStarted && (
                          <button type="button" className="run-btn" onClick={replay}>
                            <Play size={13} aria-hidden="true" /> Run workflow
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="console-trace">
                <div className="trace-head">
                  <span className="trace-file">
                    <span className="trace-file-dot" aria-hidden="true" />
                    execution_trace.log
                  </span>
                  <span className="trace-counter">
                    {hasStarted ? `${isDone ? totalStages : step}/${totalStages} stages` : 'awaiting input'}
                  </span>
                </div>
                <div
                  className="trace-body"
                  ref={traceBodyRef}
                  role="log"
                  aria-label="Workflow execution trace"
                >
                  {!hasStarted && (
                    <div className="trace-line trace-line--ready">
                      <span className="trace-step">READY</span>
                      <span className="trace-text">
                        {scenario.tab} queued. Run the workflow to see the trace.
                      </span>
                    </div>
                  )}
                  {hasStarted &&
                    scenario.stages.slice(0, visibleCount).map((text, index) => {
                      const done = index < step;
                      const active = index === step && !isDone;
                      return (
                        <motion.div
                          key={`${scenario.id}-${index}`}
                          className={`trace-line ${done ? 'is-done' : ''} ${active ? 'is-active' : ''}`}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                        >
                          <span className="trace-step">{traceLabels[index]}</span>
                          <span className="trace-text">
                            {text}
                            {active && <span className="trace-caret" aria-hidden="true" />}
                          </span>
                          <span className="trace-state" aria-hidden="true">
                            {done ? '✓' : '···'}
                          </span>
                        </motion.div>
                      );
                    })}
                  {isDone && (
                    <motion.div
                      className="trace-line trace-line--complete"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="trace-step">DONE</span>
                      <span className="trace-text">
                        ✓ workflow complete — {totalStages}/{totalStages} stages · trace sent to
                        Langfuse
                      </span>
                    </motion.div>
                  )}
                </div>
                <div className="trace-foot" aria-hidden="true">
                  <span className="trace-prompt">›</span>
                  <span className="trace-cmd">run {scenario.id}_workflow --guarded</span>
                  <span className="console-cursor" />
                </div>
                <span className="sr-only" role="status">
                  {!hasStarted
                    ? 'Workflow simulation ready.'
                    : isDone
                      ? `Workflow complete. ${scenario.output.title}`
                      : `Running workflow stage ${Math.min(step + 1, totalStages)} of ${totalStages}.`}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={scenario.id}
                className="console-meta"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="meta-block">
                  <span className="mini-label">Assigned agent</span>
                  <span className="meta-value">
                    <Bot size={13} aria-hidden="true" />
                    {scenario.agent}
                  </span>
                </div>
                <div className="meta-block meta-block--grow">
                  <span className="mini-label">Tools in play</span>
                  <div className="meta-tools">
                    {scenario.tools.map((tool) => (
                      <span className="meta-tool" key={tool}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="meta-block">
                  <span className="mini-label">Guardrail</span>
                  <span
                    className={`meta-value ${
                      scenario.guardrailKind === 'write' ? 'is-write' : 'is-read'
                    }`}
                  >
                    {scenario.guardrailKind === 'write' ? (
                      <Lock size={12} aria-hidden="true" />
                    ) : (
                      <ShieldCheck size={12} aria-hidden="true" />
                    )}
                    {scenario.guardrail}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="console-foot">
            <span>
              <CornerDownLeft size={12} aria-hidden="true" />
              Illustrative simulation of the production architecture — runs entirely in your browser.
            </span>
            <span>Sample requests, simulated trace</span>
          </div>
        </Reveal>

        <div className="arch-head">
          <span className="mini-label mini-label--light">Under the hood</span>
          <span className="arch-line" aria-hidden="true" />
        </div>

        <div className="arch-grid">
          {architectureCards.map((card, index) => {
            const Icon = archIcons[card.icon as keyof typeof archIcons];
            return (
              <Reveal className="arch-card" key={card.title} delay={index * 0.05} y={16}>
                <span className="arch-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
