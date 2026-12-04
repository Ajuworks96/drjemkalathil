import React from 'react';
import { Link } from 'react-router-dom';
import { trackCtaClick } from '../utils/analytics';

interface ClinicalMemorandumSectionProps {
  onRequestSecondOpinion?: () => void;
}

export const ClinicalMemorandumSection: React.FC<ClinicalMemorandumSectionProps> = ({
  onRequestSecondOpinion,
}) => {
  return (
    <section
      className="memorandum-highlight-section"
      aria-labelledby="memorandum-highlight-heading"
    >
      <div className="editorial-container">
        <div className="memorandum-standalone-tile">
          <div className="memorandum-tile-icon" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 6h14l8 8v20a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
              <polyline points="24 6 24 14 32 14" />
              <line x1="13" y1="20" x2="27" y2="20" />
              <line x1="13" y1="25" x2="22" y2="25" />
              <path d="M14 30.5c2-1.5 3.2-1.5 4.2 0 .8 1.2 2 .8 3.3-.5l1.5 1.5" />
            </svg>
          </div>

          <div className="memorandum-tile-body">
            <span className="memorandum-tile-eyebrow">
              Signed Clinical Deliverable
            </span>
            <h2 id="memorandum-highlight-heading" className="memorandum-tile-title">
              Every second opinion concludes with a signed written clinical memorandum.
            </h2>
            <p className="memorandum-tile-desc">
              Prepared directly after case review, documenting Dr. Jem Kalathil’s surgical assessment, treatment pathway comparisons, and staging guidance in a clear format your family can review and share with your local oncology team.
            </p>
            <div className="memorandum-tile-stamps" role="list" aria-label="Clinical memorandum attributes">
              <span className="memorandum-stamp" role="listitem">
                Signed · MS, FRCS (Edin) · UICC Fellow
              </span>
              <span className="memorandum-stamp" role="listitem">
                Written Operative &amp; Staging Clarity
              </span>
              <span className="memorandum-stamp" role="listitem">
                NMC-Compliant Educational Opinion
              </span>
            </div>
            <div className="memorandum-link-row">
              <Link
                to="/patient-journey#memorandum"
                className="memorandum-read-link"
                onClick={() => trackCtaClick('memorandum_tile_read', 'Read the Memorandum')}
              >
                A formal clinical commitment to every patient — read the memorandum &rarr;
              </Link>
            </div>
          </div>

          {onRequestSecondOpinion && (
            <div className="memorandum-tile-action">
              <button
                type="button"
                className="memorandum-action-btn"
                onClick={() => {
                  trackCtaClick('memorandum_tile_cta', 'Request Second Opinion');
                  onRequestSecondOpinion();
                }}
              >
                Request Case Review
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
