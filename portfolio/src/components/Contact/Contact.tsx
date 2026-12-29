import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import './Contact.css';

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  PERSONAL_INFO.email
)}&su=${encodeURIComponent('Collaboration / Inquiry from Portfolio')}`;

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">08 · Contact</span>
          <h2 className="contact-headline">
            Open to research collaborations, AI/ML engineering roles, and scientific computing
            conversations.
          </h2>

          <div className="contact-links">
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill contact-pill--primary"
            >
              <img src="https://cdn.simpleicons.org/gmail/FFFFFF" alt="" width={18} height={18} />
              <span>{PERSONAL_INFO.email}</span>
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              className="contact-pill"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <img src="https://cdn.simpleicons.org/github/181717" alt="" width={18} height={18} />
              <span>GitHub</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PERSONAL_INFO.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <img src="https://cdn.simpleicons.org/googlescholar/4285F4" alt="" width={18} height={18} />
              <span>Google Scholar</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PERSONAL_INFO.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <img src="https://cdn.simpleicons.org/orcid/A6CE39" alt="" width={18} height={18} />
              <span>ORCID</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
