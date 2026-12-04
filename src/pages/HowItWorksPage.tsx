import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { CLINICAL_DOCTOR_INFO } from '../constants/content';
import { useSiteContent } from '../context/SiteContentContext';

export interface HowItWorksPageProps {
  onRequestSecondOpinion: () => void;
}

interface ChecklistItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  essentialFor: string;
}

const DOSSIER_CHECKLIST: ChecklistItem[] = [
  {
    id: 'pathology',
    number: '01',
    title: 'Histopathology & Immunohistochemistry (IHC) Reports',
    subtitle: 'CELLULAR DIAGNOSIS & RECEPTOR STATUS',
    description:
      'Formal biopsy pathology reports verifying cell differentiation, tumor grade, and molecular receptor markers (e.g., ER, PR, HER2, Ki-67 for breast lesions; MSI/MMR for colorectal and peritoneal malignancies).',
    essentialFor: 'Confirming disease biology and re-evaluating surgical aggressiveness.',
  },
  {
    id: 'scans',
    number: '02',
    title: 'High-Resolution Cross-Sectional Imaging (PET-CT, MRI, CT)',
    subtitle: 'ANATOMICAL BOUNDARIES & VASCULAR MAPPING',
    description:
      'Radiology scan reports and original imaging series (DICOM CDs or cloud links). PET-CT scans rule out distant metastases; contrast-enhanced MRI provides precise local soft-tissue and vascular mapping.',
    essentialFor: 'Determining organ preservation feasibility, R0 margin assessment, and Sugarbaker Peritoneal Cancer Index (PCI) distribution.',
  },
  {
    id: 'op_notes',
    number: '03',
    title: 'Prior Operative Notes & Histopathology Re-Excisions',
    subtitle: 'IF PRIOR INTERVENTIONS OCCURRED',
    description:
      'Detailed surgical descriptions if a previous lumpectomy, laparoscopic evaluation, or exploratory laparotomy was performed at another institution.',
    essentialFor: 'Assessing residual anatomical planes, prior scars, and true margin clearances.',
  },
  {
    id: 'treatment_summary',
    number: '04',
    title: 'Current Medical Oncology & Systemic Therapy Plan',
    subtitle: 'SYSTEMIC TREATMENT & NEOADJUVANT PROTOCOLS',
    description:
      'Details of completed or ongoing chemotherapy, targeted therapy, or hormonal agents, including cycle dates and response evaluation scans.',
    essentialFor: 'Timing surgical resection for the window of maximum biological tumor response.',
  },
  {
    id: 'prior_imaging',
    number: '05',
    title: 'Prior Imaging Series for Tumour Response Comparison',
    subtitle: 'PRE- AND POST-CHEMOTHERAPY EVOLUTION',
    description:
      'Baseline pre-treatment CT or MRI scans alongside post-neoadjuvant chemotherapy scans to evaluate downstaging and tumor biology response.',
    essentialFor: 'Assessing tumor regression margins and identifying window for optimal surgical resection.',
  },
];

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onRequestSecondOpinion }) => {
  const { patientJourneyPage, siteSettings } = useSiteContent();
  const location = useLocation();
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    pathology: true,
  });

  useEffect(() => {
    if (location.hash === '#memorandum') {
      const target = document.getElementById('memorandum');
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (patientJourneyPage.seo?.title) {
      document.title = patientJourneyPage.seo.title;
    }
    if (patientJourneyPage.seo?.description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', patientJourneyPage.seo.description);
    }
  }, [patientJourneyPage]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedIds).filter(Boolean).length;
  const totalCount = DOSSIER_CHECKLIST.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const whatsappMessage = encodeURIComponent(
    'Hello Dr. Jem Kalathil’s Clinical Desk, I would like guidance on preparing my medical records for a second opinion consultation.'
  );
  const whatsappUrl = `https://wa.me/${siteSettings.whatsappPhone.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`;

  return (
    <div className="subpage-wrapper">
      {/* 1. Page Editorial Header */}
      <section className="subpage-editorial-hero" aria-label="Patient Pathway Introduction">
        <div className="editorial-container">
          <div className="subpage-breadcrumb">
            <span className="crumb-item">HOME</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-item">SECOND OPINION PROTOCOL</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">THE PATIENT PATHWAY</span>
          </div>

          <div className="subpage-hero-meta">
            <div className="hero-crest-badge">
              <img src="/images/clinical_crystal_emblem.png" alt="Clinical Emblem" className="hero-crest-img" />
              <span>QUATERNARY SURGICAL ONCOLOGY · STRUCTURED SECOND OPINION PROTOCOL</span>
            </div>
            <h1 className="subpage-title">
              The Clinical Pathway: <span className="hero-title-accent">From Diagnostic Uncertainty to Calm Certainty</span>
            </h1>
            <p className="subpage-lead">
              A cancer diagnosis demands decisive action. Hurried decisions made under pressure lead to irreversible regret. This structured pathway gives you unhurried evaluation, complete scientific scrutiny, and clear surgical direction — before anything is cut.
            </p>
          </div>

          <div className="subpage-stats-strip">
            <div className="subpage-stat-item">
              <span className="subpage-stat-val">24–48 hrs</span>
              <span className="subpage-stat-label">Initial Review Turnaround</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-val">1-on-1</span>
              <span className="subpage-stat-label">Direct Surgeon Consultation</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-val">Written</span>
              <span className="subpage-stat-label">Signed Clinical Memorandum</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-val">Gulf &amp; Global</span>
              <span className="subpage-stat-label">International Concierge Desk</span>
            </div>
          </div>

          <div className="subpage-hero-visual-card">
            <img
              src="/images/clinical_gynec_specialists.jpg"
              alt="Surgical oncology specialists conducting diagnostic imaging and pathology evaluation"
              className="subpage-hero-visual-img"
              loading="eager"
            />
            <span className="subpage-hero-visual-caption">Quaternary Surgical Case Evaluation · High-Resolution Scrutiny</span>
          </div>
        </div>
      </section>

      {/* 2. Visual 4-Stage Pathway Timeline (Dark Luxury Theme) */}
      <section className="subpage-pathway-interactive-section">
        <div className="editorial-container">
          <div className="pathway-track-header">
            <span className="editorial-gold-kicker">A RIGOROUS 4-STAGE PROTOCOL</span>
            <h2 className="pathway-track-title">How Your Case is Processed</h2>
            <p className="pathway-track-lead">
              Every dossier submitted to Dr. Jem Kalathil moves through four strict clinical milestones designed to ensure rigorous multi-stage clinical scrutiny designed to minimise diagnostic gaps.
            </p>
          </div>

          <div className="pathway-stages-stack">
            {/* Stage 1 */}
            <div className="pathway-stage-row">
              <div className="stage-num-column">
                <span className="stage-badge-large stage-accent-sky">01</span>
                <span className="stage-timeframe">Within 24 Hours</span>
              </div>
              <div className="stage-info-column">
                <div className="stage-header-row">
                  <span className="stage-kicker">STAGE 1 · MEDICAL DOSSIER INTAKE &amp; VERIFICATION</span>
                  <span className="stage-status-indicator">● CLINICAL DESK INTAKE</span>
                </div>
                <h3 className="stage-heading">Comprehensive Record Gathering &amp; Specialized Triage</h3>
                <p className="stage-text">
                  Your medical dossier (biopsy reports, PET-CT/MRI scans, operative notes, and treatment summaries) is securely uploaded or submitted via our clinical secretary. A designated oncology nurse verifies imaging resolutions and coordinates missing parameters so Dr. Jem Kalathil receives a complete, chronological clinical timeline.
                </p>
                <div className="stage-checklist-inline">
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Histopathology &amp; IHC Receptor Markers</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> High-Resolution Radiology Scans &amp; DICOM CDs</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Primary Oncologist&apos;s Current Treatment Proposal</span>
                </div>
              </div>
              <div className="stage-media-thumb">
                <div className="stage-panel-thumb">
                  <span className="stage-panel-kicker">TRIAGE &amp; INTAKE</span>
                  <span className="stage-panel-title">Chronological Clinical Dossier</span>
                  <span className="stage-panel-meta">Biopsy · DICOM · Notes</span>
                </div>
                <span className="stage-thumb-caption">Clinical Intake Desk</span>
              </div>
            </div>

            {/* Stage 2 */}
            <div className="pathway-stage-row">
              <div className="stage-num-column">
                <span className="stage-badge-large stage-accent-violet">02</span>
                <span className="stage-timeframe">48 Hours</span>
              </div>
              <div className="stage-info-column">
                <div className="stage-header-row">
                  <span className="stage-kicker">STAGE 2 · MULTIDISCIPLINARY SCRUTINY</span>
                  <span className="stage-status-indicator">● TUMOR BOARD SCRUTINY</span>
                </div>
                <h3 className="stage-heading">Independent Surgical Staging &amp; Tumor Board Evaluation</h3>
                <p className="stage-text">
                  Dr. Jem Kalathil re-evaluates surgical resectability from a quaternary perspective. In complex borderline cases—such as exploring organ preservation where mastectomy was advised, or calculating Sugarbaker PCI feasibility for peritoneal spread—scans are cross-examined within a multidisciplinary oncology panel framework.
                </p>
                <div className="stage-checklist-inline">
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Independent Staging &amp; Margin Validation</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Organ-Preserving Feasibility Analysis</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Complete Resection (R0 / CC-0) Feasibility</span>
                </div>
              </div>
              <div className="stage-media-thumb">
                <img
                  src="/images/clinical_mdt_tumor_board.jpg"
                  alt="Multidisciplinary Tumor Board (MDT) physicians evaluating surgical scans"
                  className="stage-thumb-img"
                  loading="lazy"
                />
                <span className="stage-thumb-caption">MDT Scan Cross-Verification</span>
              </div>
            </div>

            {/* Visual Oncology Scrutiny Interstitial */}
            <div className="pathway-visual-interstitial">
              <div className="interstitial-media">
                <img
                  src="/images/clinical_areas_hero_team.jpg"
                  alt="Surgical oncology specialists conducting multidisciplinary imaging scrutiny"
                  className="interstitial-img"
                  loading="lazy"
                />
                <div className="interstitial-badge">
                  <span>● MULTIDISCIPLINARY SURGICAL SCRUTINY</span>
                </div>
              </div>
              <div className="interstitial-copy">
                <span className="interstitial-kicker">ONCOLOGICAL SAFEGUARD</span>
                <h4 className="interstitial-title">Zero Guesswork. Complete Histological Validation.</h4>
                <p className="interstitial-text">
                  Before any surgical pathway is confirmed, imaging slices and pathology receptor markers (ER, PR, HER2, Ki-67, MSI/MMR) are cross-examined to verify clean margin possibilities and prevent premature organ sacrifice.
                </p>
              </div>
            </div>

            {/* Stage 3 */}
            <div className="pathway-stage-row">
              <div className="stage-num-column">
                <span className="stage-badge-large stage-accent-teal">03</span>
                <span className="stage-timeframe">Scheduled Appointment</span>
              </div>
              <div className="stage-info-column">
                <div className="stage-header-row">
                  <span className="stage-kicker">STAGE 3 · UNHURRIED CONSULTATION</span>
                  <span className="stage-status-indicator">● 1-ON-1 SURGEON DIALOGUE</span>
                </div>
                <h3 className="stage-heading">Detailed 1-on-1 Discussion with Dr. Jem Kalathil</h3>
                <p className="stage-text">
                  You and your family meet directly with Dr. Jem Kalathil—either in person at our clinical consultation suite in Kochi or via encrypted video teleconsultation. Dr. Jem translates intricate clinical data into transparent, plain language, reviews surgical alternatives, and answers every question without time pressure.
                </p>
                <div className="stage-checklist-inline">
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Direct 1-on-1 Consultation Time</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Transparent, Jargon-Free Clarifications</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Direct Review of Scans on Screen</span>
                </div>
              </div>
              <div className="stage-media-thumb">
                <img
                  src="/images/clinical_breast_consultation.jpg"
                  alt="Unhurried 1-on-1 Consultation with Dr. Jem Kalathil"
                  className="stage-thumb-img"
                  loading="lazy"
                />
                <span className="stage-thumb-caption">Clinical Consultation</span>
              </div>
            </div>

            {/* WhatsApp Access After Stage 3 */}
            <div className="stage-whatsapp-callout">
              <span className="stage-whatsapp-callout-text">Have questions before your appointment? WhatsApp Our Clinical Desk</span>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-opinion-whatsapp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.2" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp Our Clinical Desk</span>
              </a>
            </div>

            {/* Stage 4 */}
            <div id="memorandum" className="pathway-stage-row">
              <div className="stage-num-column">
                <span className="stage-badge-large stage-accent-gold">04</span>
                <span className="stage-timeframe">Written Delivery</span>
              </div>
              <div className="stage-info-column">
                <div className="stage-header-row">
                  <span className="stage-kicker">STAGE 4 · FORMAL CLINICAL MEMORANDUM</span>
                  <span className="stage-status-indicator">● EMPOWERED DIRECTION</span>
                </div>
                <h3 className="stage-heading">Formal Signed Memorandum & Actionable Treatment Roadmap</h3>
                <p className="stage-text">
                  You receive a formal written Clinical Memorandum detailing Dr. Jem Kalathil's findings, alternative surgical options, and recommended timelines. You are empowered to proceed with absolute clarity—whether returning to your primary local oncologist with Dr. Jem's written assessment, or transitioning to Kochi for surgical admission if indicated.
                </p>
                <div className="stage-memorandum-caveat" style={{ marginTop: '0.75rem', padding: '0.625rem 0.875rem', background: 'rgba(200, 169, 106, 0.05)', borderLeft: '2px solid rgba(200, 169, 106, 0.4)', borderRadius: '4px', fontSize: '0.75rem', lineHeight: '1.5', color: '#a0a5aa' }}>
                  <em>The Second Opinion Clinical Memorandum is an independent surgical assessment prepared solely for patient education and clinical guidance. It does not establish a formal doctor-patient relationship, replace in-person clinical examination, or constitute a legally binding prescription.</em>
                </div>
                <div className="stage-checklist-inline" style={{ marginTop: '1rem' }}>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Signed Written Clinical Assessment</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Collaborative Respect for Local Doctors</span>
                  <span className="checklist-item"><span className="checklist-check-dot" aria-hidden="true">✓</span> Dedicated International / Gulf Concierge</span>
                </div>
              </div>
              <div className="stage-media-thumb">
                <div className="stage-panel-thumb stage-panel-memorandum">
                  <span className="stage-panel-kicker">WRITTEN DELIVERABLE</span>
                  <span className="stage-panel-title">Signed Clinical Memorandum</span>
                  <span className="stage-panel-meta">Dr. Jem Kalathil · MS, FRCS (Edin) · UICC Fellow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Diagnostic Dossier Preparation Checklist (Native Dark Luxury) */}
      <section className="subpage-checklist-dark-section" aria-label="Diagnostic Records Preparation Checklist">
        <div className="editorial-container">
          <div className="checklist-dark-header">
            <div className="checklist-header-text">
              <span className="editorial-gold-kicker">STANDARDIZED CLINICAL INTAKE</span>
              <h2 className="checklist-dark-headline">What Dr. Jem Kalathil Needs to Give You a Definitive Surgical Opinion</h2>
              <p className="checklist-dark-lead">
                A surgical oncologist operates on precise anatomical landmarks and microscopic cellular pathology. These records allow Dr. Jem to evaluate margins with millimetre accuracy, re-stage your disease independently, and determine what is truly resectable.
              </p>
            </div>

            {/* Interactive Progress Meter */}
            <div className="checklist-progress-card">
              <div className="meter-label-row">
                <span className="meter-title">DOSSIER READINESS</span>
                <span className="meter-counter">{completedCount} OF {totalCount} READY ({progressPercent}%)</span>
              </div>
              <div className="meter-track">
                <div
                  className="meter-bar"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="meter-tip">
                {progressPercent === 100
                  ? '✨ Your dossier is 100% complete for direct surgical triage!'
                  : 'Click each record type below to track what you have ready for review.'}
              </span>
            </div>
          </div>

          <div className="checklist-dark-grid">
            {DOSSIER_CHECKLIST.map((item) => {
              const isChecked = !!checkedIds[item.id];
              return (
                <div
                  key={item.id}
                  className={`checklist-dark-card ${isChecked ? 'is-checked' : ''}`}
                  onClick={() => toggleCheck(item.id)}
                  role="checkbox"
                  aria-checked={isChecked}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      toggleCheck(item.id);
                    }
                  }}
                >
                  <div className="card-check-box">
                    {isChecked ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <span className="check-placeholder" />
                    )}
                  </div>

                  <div className="card-content-area">
                    <div className="card-meta-line">
                      <span className="card-item-num">RECORD {item.number}</span>
                      <span className="card-essential-badge">{item.subtitle}</span>
                    </div>
                    <h3 className="card-item-title">{item.title}</h3>
                    <p className="card-item-desc">{item.description}</p>
                    <div className="card-why-row">
                      <span className="why-label">Clinical Relevance:</span>
                      <span className="why-text">{item.essentialFor}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bridge CTA Section */}
          <div className="subpage-bridge-cta">
            <div className="bridge-cta-content">
              <span className="bridge-cta-kicker">READY TO SUBMIT YOUR DOSSIER?</span>
              <h3 className="bridge-cta-title">Ready to Submit Your Medical Dossier?</h3>
              <p className="bridge-cta-desc">
                Upload your diagnostic reports, imaging scans, or histopathology now to initiate Dr. Jem Kalathil's structured second-opinion evaluation.
              </p>
            </div>
            <div className="bridge-cta-actions">
              <Button variant="primary" size="md" onClick={onRequestSecondOpinion}>
                <span>Upload Medical Records &rarr;</span>
              </Button>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-opinion-whatsapp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.2" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp Our Clinical Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Comparison Table: Standard Practice vs Dr. Jem Kalathil's Pathway */}
      <section className="subpage-comparison-section">
        <div className="editorial-container">
          <div className="comparison-intro-header">
            <span className="simple-section-tag">THE SECOND OPINION DIFFERENCE</span>
            <h2 className="comparison-headline">Why This Structured Pathway Matters</h2>
            <p className="comparison-lead">
              Comparing conventional rushed second opinions with our thorough, quaternary hospital-backed standard.
            </p>
          </div>

          <div className="comparison-table-wrapper">
            <table className="comparison-editorial-table">
              <thead>
                <tr>
                  <th className="col-aspect">Evaluation Aspect</th>
                  <th className="col-standard">Conventional Second Opinion</th>
                  <th className="col-jem">Dr. Jem Kalathil's Pathway</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="row-aspect">Consultation Duration</td>
                  <td className="row-standard">Rushed 5 to 10-minute outpatient visit without scan deep-dive.</td>
                  <td className="row-jem">Unhurried, dedicated 1-on-1 session reviewing scans slice-by-slice.</td>
                </tr>
                <tr>
                  <td className="row-aspect">Histopathology Review</td>
                  <td className="row-standard">Summary review without independent re-analysis of raw histopathology.</td>
                  <td className="row-jem">Rigorous re-examination of IHC markers, margins, and tumor grade.</td>
                </tr>
                <tr>
                  <td className="row-aspect">Organ Preservation</td>
                  <td className="row-standard">Default acceptance of radical surgery (e.g., total mastectomy).</td>
                  <td className="row-jem">Proactive planning of oncoplastic & tissue-sparing options where safe.</td>
                </tr>
                <tr>
                  <td className="row-aspect">Multidisciplinary Backup</td>
                  <td className="row-standard">Single clinician perspective without tumor board scrutiny.</td>
                  <td className="row-jem">Quaternary Multidisciplinary Tumor Board (MDT) Scrutiny.</td>
                </tr>
                <tr>
                  <td className="row-aspect">Deliverable to Patient</td>
                  <td className="row-standard">Verbal comments or handwritten prescription notes.</td>
                  <td className="row-jem">Formal Signed Written Clinical Memorandum with clear options.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Gulf & Regional Patient Travel Support Strip */}
      <section className="subpage-gulf-concierge-section">
        <div className="editorial-container">
          <div className="gulf-concierge-card">
            <div className="gulf-concierge-left">
              <span className="gulf-badge-gold">DEDICATED INTERNATIONAL LIAISON</span>
              <h2 className="gulf-concierge-title">Traveling from the Gulf Region to Kochi?</h2>
              <p className="gulf-concierge-desc">
                Patients from UAE, Oman, Qatar, Saudi Arabia, Kuwait, and Bahrain receive direct coordination before boarding a flight. We review your dossier remotely and confirm surgical suitability before you book your travel. No unnecessary journeys.
              </p>
              <div className="gulf-services-grid">
                <div className="gulf-service-item">
                  <span className="service-dot">●</span>
                  <span>Cochin International Airport (COK) — 45 minutes to the consultation centre</span>
                </div>
                <div className="gulf-service-item">
                  <span className="service-dot">●</span>
                  <span>Direct Arabic, English, and Malayalam bilingual patient coordinators</span>
                </div>
                <div className="gulf-service-item">
                  <span className="service-dot">●</span>
                  <span>Priority fast-track pre-operative assessment and admission booking</span>
                </div>
              </div>
            </div>

            <div className="gulf-concierge-right">
              <div className="gulf-contact-box">
                <span className="box-kicker">DIRECT INTERNATIONAL DESK</span>
                <span className="box-phone">{CLINICAL_DOCTOR_INFO.secretaryPhone}</span>
                <span className="box-hours">Mon – Sat, 09:00 AM – 04:00 PM IST</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gulf-whatsapp-btn"
                >
                  <span>WhatsApp Gulf Liaison</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Conversion Banner */}
      <section className="subpage-bottom-cta">
        <div className="editorial-container">
          <div className="subpage-cta-inner">
            <span className="subpage-cta-kicker">COMMENCE YOUR EVALUATION WITH COMPLETE CONFIDENCE</span>
            <h2 className="subpage-cta-title">Your Case Deserves This Level of Scrutiny.</h2>
            <p className="subpage-cta-text">
              Most patients who come to Dr. Jem Kalathil arrive with a plan already given to them. The question is whether that plan has been tested against every alternative.
            </p>
            <div className="subpage-cta-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={onRequestSecondOpinion}
              >
                <span>Request a Surgical Second Opinion</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={onRequestSecondOpinion}
              >
                <span>Upload Your Scans &amp; Records</span>
              </Button>
            </div>
            <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.85rem', color: '#c8a96a' }}>
              <span>💬 {siteSettings.secretaryPhone} · Clinical Desk, available 09:00–17:00 IST</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
