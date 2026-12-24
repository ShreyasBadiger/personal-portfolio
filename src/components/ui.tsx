import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

type SparkMarkProps = {
  className?: string;
  style?: CSSProperties;
};

export function SparkMark({ className, style }: SparkMarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <path
        d="M12 1.2c.52 5.92 4.88 10.28 10.8 10.8-5.92.52-10.28 4.88-10.8 10.8C11.48 16.88 7.12 12.52 1.2 12 7.12 11.48 11.48 7.12 12 1.2Z"
        fill="currentColor"
      />
      <circle cx="19.2" cy="4.8" r="1.5" fill="currentColor" />
    </svg>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
};

export function Reveal({ children, className, delay = 0, y = 16, amount = 0.18 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({
  children,
  tone = 'ink',
}: {
  children: ReactNode;
  tone?: 'ink' | 'dark' | 'lime';
}) {
  return (
    <div className={`section-label section-label--${tone}`}>
      <span className="section-label-dot" aria-hidden="true" />
      <span className="section-label-text">{children}</span>
    </div>
  );
}

export function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!active || done.current) return;
    done.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, target]);

  return value;
}

export function CountUp({
  value,
  suffix = '',
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const current = useCountUp(value, inView);
  return (
    <span ref={ref} className={className}>
      {current}
      {suffix}
    </span>
  );
}
