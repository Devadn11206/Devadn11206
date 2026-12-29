import React from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-brand">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}
        </span>
        <span className="footer-note">
          Built with React, TypeScript &amp; Framer Motion
        </span>
      </div>
    </footer>
  );
};
