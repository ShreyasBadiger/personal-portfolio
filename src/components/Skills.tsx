import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, Code2, Database, Layers, Sparkles, Terminal } from 'lucide-react';
import { skillGroups } from '../data/content';
import { Reveal, SectionLabel, SparkMark } from './ui';

const skillIcons = {
  sparkles: Sparkles,
  layers: Layers,
  code: Code2,
  database: Database,
  terminal: Terminal,
  brain: Brain,
} as const;

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = skillGroups[activeIndex];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (index + 1) % skillGroups.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (index - 1 + skillGroups.length) % skillGroups.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = skillGroups.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <SectionLabel>Toolkit</SectionLabel>
            <h2 className="section-title">The stack behind the agents.</h2>
          </Reveal>
          <Reveal className="section-head-copy" delay={0.08}>
            <p>
              The tools I reach for to take an AI system from a promising demo to dependable
              production software.
            </p>
          </Reveal>
        </div>

        <Reveal className="skills-panel" y={22} amount={0.12}>
          <div
            className="skills-tabs"
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
          >
            <span className="skills-tabs-label mini-label">Capabilities</span>
            <div className="skills-tab-list">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[group.icon as keyof typeof skillIcons];
                const selected = index === activeIndex;
                return (
                  <button
                    key={group.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${group.id}`}
                    aria-selected={selected}
                    aria-controls="skill-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`skill-tab ${selected ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                  >
                    <span className="skill-tab-icon">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="skill-tab-name">{group.name}</span>
                    <span className="skill-tab-short">{group.shortName}</span>
                    <span className="skill-tab-count">
                      {String(group.skills.length).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="skills-tabs-note">Pick a capability to explore</span>
          </div>

          <div
            className="skill-panel"
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active.id}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className="skill-content"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3>{active.title}</h3>
                <p className="skill-blurb">{active.blurb}</p>
                <div className="skill-chips" role="list" aria-label={`${active.name} skills`}>
                  {active.skills.map((skill, index) => (
                    <motion.span
                      className="skill-chip"
                      key={skill}
                      role="listitem"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.05 + index * 0.03, duration: 0.3, ease: 'easeOut' }}
                    >
                      <span className="chip-dot" aria-hidden="true" />
                      {skill}
                    </motion.span>
                  ))}
                </div>
                <div className="skill-proof">
                  <span className="skill-proof-icon" aria-hidden="true">
                    <SparkMark />
                  </span>
                  <div>
                    <span className="mini-label mini-label--light">Applied in</span>
                    <strong>{active.proof}</strong>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
