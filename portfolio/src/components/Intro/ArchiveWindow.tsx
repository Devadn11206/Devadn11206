import React from 'react';
import csfCover from '../Publications/assets/csf-cover.jpg';
import mplbCover from '../Publications/assets/mplb-cover.jpg';

export const ArchiveWindow: React.FC = () => {
  return (
    <div className="os-archive-layout">
      <div className="os-archive-section">
        <span className="os-archive-kicker">RESEARCH PUBLICATIONS</span>
        <div className="os-archive-entry os-archive-entry--with-cover">
          <img src={csfCover} alt="Chaos, Solitons & Fractals cover" className="os-archive-cover" />
          <div>
            <span className="os-status-tag os-status-tag--pub">PUBLISHED · 2026</span>
            <p className="os-archive-title">
              Analysis of nonlinear Schrödinger equations with anticubic nonlinearity in optical
              fiber systems via physics informed neural network (PINN).
            </p>
            <span className="os-archive-sub">Chaos, Solitons &amp; Fractals — Elsevier</span>
          </div>
        </div>

        <div className="os-archive-entry os-archive-entry--with-cover">
          <img src={mplbCover} alt="Modern Physics Letters B cover" className="os-archive-cover" />
          <div>
            <span className="os-status-tag os-status-tag--pub">PUBLISHED · 2026</span>
            <p className="os-archive-title">
              Physics-Informed Neural Networks for Higher-Order Nonlinear Schrödinger Equations:
              Quantitative Analysis of Activation Functions and Wave Evolution.
            </p>
            <span className="os-archive-sub">Modern Physics Letters B — World Scientific</span>
          </div>
        </div>
      </div>

      <div className="os-archive-section">
        <span className="os-archive-kicker">HACKATHON RECOGNITION</span>
        <div className="os-archive-honors">
          <span className="os-mini-chip">CSI Origin&apos;26 Finalist</span>
          <span className="os-mini-chip">India AI Impact Buildathon 2026</span>
          <span className="os-mini-chip">DeveloperWeek New York 2026</span>
          <span className="os-mini-chip">HackFest&apos;26</span>
        </div>
      </div>
    </div>
  );
};
