import { ArrowUpRight, Copy, Download, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/content';
import { copyText } from '../lib/utils';
import { Reveal, SectionLabel, SparkMark } from './ui';

type ContactProps = {
  notify: (message: string) => void;
};

export function Contact({ notify }: ContactProps) {
  const handleCopyEmail = async () => {
    const ok = await copyText(profile.email);
    notify(ok ? 'Email copied to clipboard' : 'Couldn’t copy — email is shreyasbadiger422@gmail.com');
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-grid-bg" aria-hidden="true" />
      <SparkMark className="contact-burst" />
      <div className="container contact-container">
        <Reveal>
          <SectionLabel tone="lime">Let’s talk</SectionLabel>
          <h2 className="contact-title">
            <span className="contact-line">Got a hard problem?</span>
            <span className="contact-line contact-line--second">
              Let’s make it <span className="contact-highlight">ship.</span>
            </span>
          </h2>
        </Reveal>

        <div className="contact-lower">
          <Reveal delay={0.08}>
            <p className="contact-lead">
              I’m always up for a conversation about agentic AI, LLM systems, or building AI that
              makes it out of the notebook and into production.
            </p>
            <div className="contact-ctas">
              <button type="button" className="contact-btn contact-btn--solid" onClick={handleCopyEmail}>
                <Mail size={18} aria-hidden="true" />
                <span className="contact-btn-email">{profile.email}</span>
                <span className="contact-btn-copy">
                  <Copy size={14} aria-hidden="true" /> Copy
                </span>
              </button>
              <a
                className="contact-btn contact-btn--outline"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="contact-text-link"
                href={profile.resume}
                download="Shreyas_Badiger_Resume.pdf"
              >
                <Download size={15} aria-hidden="true" /> Download résumé
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-info" delay={0.16}>
            <div className="contact-info-item">
              <span className="contact-info-label">Email</span>
              <a href={`mailto:${profile.email}`} className="contact-info-value">
                shreyasbadiger422@gmail.com
              </a>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Phone</span>
              <a href={profile.phoneHref} className="contact-info-value">
                <Phone size={14} aria-hidden="true" /> {profile.phone}
              </a>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">LinkedIn</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-value"
              >
                {profile.linkedinLabel} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Based in</span>
              <span className="contact-info-value">
                <MapPin size={14} aria-hidden="true" /> {profile.location}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
