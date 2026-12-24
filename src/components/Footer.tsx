import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SparkMark } from './ui';

function getBengaluruTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function Footer() {
  const [time, setTime] = useState(getBengaluruTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getBengaluruTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <a href="#home" className="brand brand--footer" aria-label="Shreyas Badiger — back to top">
            <span className="brand-mark brand-mark--lime">
              <SparkMark />
            </span>
            <span className="brand-name">
              shreyas<span className="brand-dot">.</span>
            </span>
          </a>
          <p className="footer-tagline">AI engineer building agents that ship.</p>
          <a href="#home" className="footer-top-btn">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Shreyas Shankar Badiger.</span>
          <span className="footer-meta">
            <span className="footer-live">
              <span className="pulse-dot" aria-hidden="true" /> Bengaluru {time} IST
            </span>
            <span>Built with React &amp; TypeScript</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
