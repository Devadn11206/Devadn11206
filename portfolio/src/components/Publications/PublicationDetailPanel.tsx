import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { ArchivePublication } from './publicationData';
import { PublisherIdentity } from './PublisherIdentity';
import { JournalIdentity } from './JournalIdentity';

interface PublicationDetailPanelProps {
  publication: ArchivePublication | null;
  onClose: () => void;
}

export const PublicationDetailPanel: React.FC<PublicationDetailPanelProps> = ({
  publication,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    setCopied(false);
    if (!publication) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [publication, onClose]);

  const handleCopyDoi = async () => {
    if (!publication) return;
    try {
      await navigator.clipboard.writeText(publication.doi);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {publication && (
        <motion.div
          className="pub-modal-backdrop"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
        >
          <motion.div
            className="pub-modal-sheet"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pub-modal-topbar">
              <span className="pub-modal-ref">
                ARCHIVE ENTRY · {publication.num} / {publication.year}
              </span>
              <button
                type="button"
                className="pub-modal-close"
                onClick={onClose}
                aria-label="Close publication details"
              >
                <X size={18} />
                <span>CLOSE</span>
              </button>
            </div>

            <div className="pub-modal-badges">
              <span
                className="pub-status-badge"
                style={{
                  backgroundColor:
                    publication.status === 'PUBLISHED' ? '#244BFF' : '#FF593D',
                  color: publication.status === 'PUBLISHED' ? '#FFFFFF' : '#292929',
                }}
              >
                {publication.status}
              </span>
              <span className="pub-modal-area">{publication.researchArea}</span>
            </div>

            <div className="pub-branding-bar pub-branding-bar--modal">
              <PublisherIdentity publisher={publication.publisher} />
              <JournalIdentity journal={publication.journal} id={publication.id} />
            </div>

            <h3 id="pub-modal-title" className="pub-modal-title">
              {publication.title}
            </h3>

            <dl className="pub-modal-grid">
              <div>
                <dt>JOURNAL</dt>
                <dd>{publication.journal}</dd>
              </div>
              <div>
                <dt>PUBLISHER</dt>
                <dd>{publication.publisher}</dd>
              </div>
              <div>
                <dt>YEAR</dt>
                <dd>{publication.year}</dd>
              </div>
              <div>
                <dt>STATUS</dt>
                <dd>{publication.status}</dd>
              </div>
            </dl>

            <div className="pub-modal-doi-box">
              <span className="pub-modal-doi-label">DIGITAL OBJECT IDENTIFIER (DOI)</span>
              <code className="pub-modal-doi-url">{publication.doi}</code>
            </div>

            <div className="pub-modal-actions">
              <a
                href={publication.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="pub-modal-primary-btn"
              >
                <span>OPEN JOURNAL ARTICLE</span>
                <ArrowUpRight size={16} />
              </a>

              <button
                type="button"
                className="pub-modal-copy-btn"
                onClick={handleCopyDoi}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'DOI COPIED' : 'COPY DOI'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
