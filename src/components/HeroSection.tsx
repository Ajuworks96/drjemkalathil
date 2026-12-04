import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { CLINICAL_DOCTOR_INFO } from '../constants/content';
import { useSiteContent } from '../context/SiteContentContext';

export interface HeroSectionProps {
  onRequestSecondOpinion: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRequestSecondOpinion }) => {
  const { homeContent, siteSettings } = useSiteContent();

  return (
    <section 
      className="editorial-james-hero" 
      aria-label="Dr. Jem Kalathil - Surgical Oncology Consultation"
      itemScope
      itemType="https://schema.org/Physician"
    >
      {/* Hidden Structured Data for Search Engine Crawlers (Medical SEO & Local E-E-A-T) */}
      <meta itemProp="name" content={siteSettings.doctorName} />
      <meta itemProp="medicalSpecialty" content="Surgical Oncology" />
      <meta itemProp="hospitalAffiliation" content="Aster Medcity, Kochi" />
      <meta itemProp="telephone" content={siteSettings.secretaryPhone} />
      <meta itemProp="email" content={siteSettings.consultationEmail} />

      <div className="hero-stage-container">
        <div className="hero-split-grid">
          
          {/* ================= LEFT COLUMN: SEO HEADLINE & ACTIONS ================= */}
          <div className="hero-content-col">
            
            {/* Header Block (On mobile: order 1) */}
            <div className="hero-header-block">
              {/* Top Eyebrow Badge (Modeled after reference pill, fully responsive) */}
              <div className="hero-eyebrow-pill" role="status">
                <span className="pill-pulse-dot" aria-hidden="true" />
                <svg className="pill-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
                <span className="pill-text">Surgical Oncologist · Aster Medcity, Kochi</span>
              </div>

              {/* Primary SEO Heading (H1) */}
              <h1 className="hero-seo-title">
                Hope &amp; Clarity in <br />
                <span className="hero-title-accent">Cancer Surgery.</span>
              </h1>

              {/* Doctor Authority Line */}
              <div className="hero-doctor-title-line">
                <span className="doctor-primary-name" itemProp="name">{siteSettings.doctorName || 'Dr. Jem Kalathil'}</span>
                <span className="doctor-title-separator" aria-hidden="true">·</span>
                <span className="doctor-credentials-badge">MS, FRCS (Edin) · UICC Fellow</span>
              </div>
            </div>

            {/* Actions Block (On mobile: order 3) */}
            <div className="hero-actions-block">
              {/* SEO Lead Description Paragraph (Dynamic from WordPress) */}
              <p className="hero-lead-description" itemProp="description">
                {homeContent.heroSubheadline ||
                  'Three decades of specialised surgical oncology — oncoplastic breast surgery in Kochi for organ preservation, cytoreduction surgery in India and HIPEC for peritoneal surface malignancy in Kerala, and robotic precision surgery. Calm, evidence-based cancer second opinions in Kerala for patients across India and the Gulf.'}
              </p>

              {/* Signed Clinical Memorandum Trust Callout */}
              <Link to="/patient-journey#memorandum" className="hero-memorandum-callout">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="9" y1="13" x2="15" y2="13" />
                  <line x1="9" y1="17" x2="13" y2="17" />
                </svg>
                <span>A formal clinical commitment to every patient — read the memorandum &rarr;</span>
              </Link>

              {/* Action Buttons Row (Modeled after reference dual CTAs) */}
              <div className="hero-actions-group">
                <Button
                  variant="primary"
                  size="lg"
                  className="hero-primary-cta"
                  onClick={onRequestSecondOpinion}
                >
                  <span>Request Second Opinion</span>
                  <svg className="cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Button>

                <a href="/clinical-areas" className="hero-secondary-btn">
                  <span>Explore Clinical Areas</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </a>
              </div>

              {/* Trust Proof & Direct Desk Strip (NMC compliant - ratings removed) */}
              <div className="hero-social-proof-strip">
                <div className="proof-text-block">
                  <span className="proof-metric">30+ Years Experience · MS, FRCS (Edin) · UICC Fellow</span>
                  <span className="proof-sub">Senior Surgical Oncologist · Trained in Milan, UK, Singapore &amp; India</span>
                </div>

                {/* Direct Desk Line */}
                <a 
                  href={`tel:${CLINICAL_DOCTOR_INFO.secretaryPhone.replace(/\s+/g, '')}`} 
                  className="proof-call-link"
                  title="Call Clinical Desk directly"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span>Direct Desk: {CLINICAL_DOCTOR_INFO.secretaryPhone}</span>
                </a>
              </div>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: VISUAL STAGE WITH DOCTOR & FLOATING SPECIALTY CARDS ================= */}
          <div className="hero-visual-col">
            <div className="hero-visual-stage">
              
              {/* Dedicated Portrait + Frame Wrapper so cutout ALWAYS stays anchored to the backdrop box on all screen sizes */}
              <div className="stage-portrait-box">
                {/* Rounded Backdrop Frame (Obsidian Black with subtle gold hairline & radial glow) */}
                <div className="stage-backdrop-frame" aria-hidden="true">
                  <div className="frame-inner-glow" />
                </div>

                {/* Doctor Cutout Silhouette (Positioned on left side on desktop, centered on mobile) */}
                <div className="stage-doctor-cutout-wrap">
                  <img
                    src="/images/dr_jem_kalathil_cutout.png"
                    alt="Dr. Jem Kalathil, Surgical Oncologist"
                    className="stage-doctor-img"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>

              {/* 4 FLOATING SPECIALTY CARDS STACKED ON RIGHT (Exact layout matching user refined brief) */}
              <div className="hero-floating-specialties-stack" aria-label="Key Clinical Pillars">
                <a href="/clinical-areas#breast-cancer" className="floating-specialty-card">
                  <div className="specialty-card-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </div>
                  <div className="specialty-card-meta">
                    <span className="specialty-card-title">Breast Cancer &amp; Oncoplastic Surgery</span>
                    <span className="specialty-card-sub">Organ Preservation &amp; Reconstruction</span>
                  </div>
                </a>

                <a href="/clinical-areas#hipec" className="floating-specialty-card">
                  <div className="specialty-card-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                    </svg>
                  </div>
                  <div className="specialty-card-meta">
                    <span className="specialty-card-title">Advanced HIPEC &amp; CRS</span>
                    <span className="specialty-card-sub">Cytoreductive Surgery for Colorectal &amp; Gynaec Oncology</span>
                  </div>
                </a>

                <a href="/clinical-areas#robotic" className="floating-specialty-card">
                  <div className="specialty-card-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 19 8.5 19 15.5 12 22 5 15.5 5 8.5 12 2" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <div className="specialty-card-meta">
                    <span className="specialty-card-title">Robotic Surgical Oncology</span>
                    <span className="specialty-card-sub">Da Vinci Precision</span>
                  </div>
                </a>

                <a href="/clinical-areas#general" className="floating-specialty-card">
                  <div className="specialty-card-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="specialty-card-meta">
                    <span className="specialty-card-title">General Surgical Oncology</span>
                    <span className="specialty-card-sub">Comprehensive Oncological Resection</span>
                  </div>
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Baseline Clinical Authority Bar (NMC compliant - 3 Clean Tiles) */}
      <div className="container">
        <div className="hero-bottom-credentials hero-bottom-three-tiles">
          <div className="credential-item">
            <span className="credential-value">30+ Years Experience</span>
            <span className="credential-label">FRCS (Edin) · UICC Fellow (Milan) · Surgical Oncology</span>
          </div>
          <div className="credential-item">
            <span className="credential-value">Breast · HIPEC · Robotic</span>
            <span className="credential-label">Core Surgical Oncology Disciplines</span>
          </div>
          <div className="credential-item">
            <span className="credential-value">Kerala · India · GCC</span>
            <span className="credential-label">Patient Reach Across Borders</span>
          </div>
        </div>
      </div>
    </section>
  );
};
