import { useState } from 'react';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied('done');
    } catch {
      setCopied('failed');
    }
    window.setTimeout(() => setCopied('idle'), 2200);
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <p className="eyebrow mono">06 — Contact</p>
      <h2 id="contact-title" className="contact-title">
        <span className="contact-line">Have a good idea?</span>
        <span className="contact-line contact-line--accent">Let’s make it real.</span>
      </h2>

      <div className="contact-row">
        <a href={`mailto:${profile.contact.email}`} className="contact-email" data-cursor="hover">
          {profile.contact.email}
        </a>
        <button type="button" className="btn btn--ghost" onClick={copyEmail} data-cursor="hover">
          {copied === 'done' ? 'Copied ✓' : copied === 'failed' ? 'Copy failed' : 'Copy email'}
        </button>
      </div>

      <div className="contact-links">
        <a href={profile.resumeFile} download="Saloni_Singh_Resume.pdf" className="btn btn--accent" data-cursor="hover">
          Download resume <span aria-hidden="true">↓</span>
        </a>
        <a href={profile.contact.github} target="_blank" rel="noreferrer noopener" className="contact-link" data-cursor="hover">GitHub <span aria-hidden="true">↗</span></a>
        <a href={profile.contact.linkedin} target="_blank" rel="noreferrer noopener" className="contact-link" data-cursor="hover">LinkedIn <span aria-hidden="true">↗</span></a>
        <a href={profile.contact.instagram} target="_blank" rel="noreferrer noopener" className="contact-link" data-cursor="hover">Instagram <span aria-hidden="true">↗</span></a>
      </div>

      <footer className="footer">
        <p className="mono">{profile.name}</p>
        <p className="mono">{profile.location}</p>
        <p className="mono">© {new Date().getFullYear()}</p>
      </footer>
    </section>
  );
}
