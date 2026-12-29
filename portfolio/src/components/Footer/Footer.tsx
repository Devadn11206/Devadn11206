import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { FooterBotanicals } from './FooterBotanicals';
import { VisitorCounter } from './VisitorCounter';
import signatureImg from './assets/signature.png';
import './Footer.css';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: PERSONAL_INFO.github,
    iconSrc: 'https://cdn.simpleicons.org/github/181717',
    external: true,
  },
  {
    name: 'LinkedIn',
    href: PERSONAL_INFO.linkedin,
    isLinkedIn: true,
    external: true,
  },
  {
    name: 'Google Scholar',
    href: PERSONAL_INFO.googleScholar,
    iconSrc: 'https://cdn.simpleicons.org/googlescholar/4285F4',
    external: true,
  },
  {
    name: 'ORCID',
    href: PERSONAL_INFO.orcid,
    iconSrc: 'https://cdn.simpleicons.org/orcid/A6CE39',
    external: true,
  },
  {
    name: 'Email',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PERSONAL_INFO.email
    )}&su=${encodeURIComponent('Collaboration / Inquiry from Portfolio')}`,
    iconSrc: 'https://cdn.simpleicons.org/gmail/EA4335',
    external: true,
  },
];

export const Footer: React.FC = () => {
  const [topHovered, setTopHovered] = useState(false);
  const reduced = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <FooterBotanicals />

      <div className="container footer-container">
        <div className="footer-top-cue">
          <span className="footer-end-tag">THE END? NOT REALLY.</span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={handleBackToTop}
            onMouseEnter={() => setTopHovered(true)}
            onMouseLeave={() => setTopHovered(false)}
            aria-label="Back to top"
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="-14 -14 28 28"
              fill="none"
              animate={
                reduced
                  ? undefined
                  : { rotate: topHovered ? 90 : 0, scale: topHovered ? 1.15 : 1 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <path
                d="M0,-2 C2,-9 7,-9 4.5,-2 C10,-4.5 11,1.5 4.5,2.5 C7.5,8 2,10 0,4.5 C-2,10 -7.5,8 -4.5,2.5 C-11,1.5 -10,-4.5 -4.5,-2 C-7,-9 -2,-9 0,-2 Z"
                fill="#E8F044"
                stroke="#292929"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="0" r="2.6" fill="#244BFF" stroke="#292929" strokeWidth="1" />
            </motion.svg>
            <span className="footer-top-label">BACK TO TOP ↑</span>
          </button>
        </div>

        <motion.div
          className="footer-statement-block"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="footer-closing-headline">
            <span>CURIOUS MINDS</span>
            <span className="footer-closing-italic">NEVER STOP</span>
            <span className="footer-closing-cobalt">EXPLORING.</span>
          </h2>
          <p className="footer-closing-sub">
            Always researching. Always building. Always exploring what&apos;s possible.
          </p>
        </motion.div>

        <div className="footer-middle-grid">
          <div className="footer-signature-area">
            <img
              src={signatureImg}
              alt="D. Devanandu signature"
              className="footer-signature-img"
            />
            <div className="footer-signature-row">
              <span className="footer-sig-dot" />
              <span className="footer-sig-name">D. DEVANANDU</span>
            </div>
          </div>

          <div className="footer-invitation">
            <span className="footer-invite-kicker">HAVE AN INTERESTING IDEA?</span>
            <p className="footer-invite-copy">
              Whether it&apos;s a research collaboration, an AI project, or an opportunity to build
              something meaningful, let&apos;s connect.
            </p>
            <div className="footer-actions-row">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  PERSONAL_INFO.email
                )}&su=${encodeURIComponent('Collaboration / Inquiry from Portfolio')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-cta"
              >
                <span>CONTACT ME</span>
                <ArrowUpRight size={16} />
              </a>

              <nav className="footer-social-links" aria-label="Academic and Social Links">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="footer-social-link"
                    aria-label={item.name}
                    title={item.name}
                  >
                    {item.isLinkedIn ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    ) : (
                      <img src={item.iconSrc} alt="" width={18} height={18} className="footer-social-icon" />
                    )}
                    <span>{item.name}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-strip">
        <div className="container footer-bottom-inner">
          <span>© 2026 {PERSONAL_INFO.name}.</span>
          <VisitorCounter />
          <span className="footer-status-note">
            <span className="footer-status-dot" />
            OPEN TO RESEARCH &amp; COLLABORATION
          </span>
        </div>
      </div>
    </footer>
  );
};
