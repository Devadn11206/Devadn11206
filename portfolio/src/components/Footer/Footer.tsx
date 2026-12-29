import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2, Briefcase, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { FooterBotanicals } from './FooterBotanicals';
import './Footer.css';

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
        {/* Top Archival Cue */}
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

        {/* Large Closing Statement */}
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

        {/* Personal Signature & Contact Invitation */}
        <div className="footer-middle-grid">
          <div className="footer-signature-area">
            <div className="footer-signature-row">
              <span className="footer-sig-dot" />
              <span className="footer-sig-name">D. DEVANANDU</span>
            </div>
            <svg className="footer-sig-stroke" viewBox="0 0 260 16" fill="none" aria-hidden="true">
              <motion.path
                d="M 2 10 Q 90 2, 180 9 T 258 7"
                stroke="#244BFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          <div className="footer-invitation">
            <span className="footer-invite-kicker">HAVE AN INTERESTING IDEA?</span>
            <p className="footer-invite-copy">
              Whether it&apos;s a research collaboration, an AI project, or an opportunity to build
              something meaningful, let&apos;s connect.
            </p>
            <div className="footer-actions-row">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="footer-contact-cta">
                <span>CONTACT ME</span>
                <ArrowUpRight size={16} />
              </a>

              <nav className="footer-social-links" aria-label="Social Links">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="GitHub"
                >
                  <Code2 size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="LinkedIn"
                >
                  <Briefcase size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="footer-social-link"
                  aria-label="Email"
                >
                  <Mail size={16} />
                  <span>Email</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="footer-bottom-strip">
        <div className="container footer-bottom-inner">
          <span>© 2026 {PERSONAL_INFO.name}.</span>
          <span className="footer-status-note">
            <span className="footer-status-dot" />
            OPEN TO RESEARCH &amp; COLLABORATION
          </span>
        </div>
      </div>
    </footer>
  );
};
