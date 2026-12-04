import React from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import { trackCtaClick } from '../utils/analytics';

export const SocialConnectBar: React.FC = () => {
  const { siteSettings } = useSiteContent();

  return (
    <section className="social-connect-bar-section" aria-label="Official Social Channels">
      <div className="editorial-container">
        <div className="social-connect-inner">
          <div className="social-connect-lead">
            <span className="social-connect-kicker">OFFICIAL CHANNELS &amp; PATIENT EDUCATION</span>
            <p className="social-connect-copy">
              Follow Dr. Jem Kalathil for short clinical explainers, oncology myth-busting, and surgical updates:
            </p>
          </div>

          <div className="social-connect-links">
            <a
              href={siteSettings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-connect-card"
              onClick={() => trackCtaClick('top_social_instagram', '@dr.jemkalathil')}
            >
              <span className="social-connect-icon social-icon-ig" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </span>
              <span className="social-connect-meta">
                <span className="social-connect-cta">Follow my reels on Instagram &rarr;</span>
                <span className="social-connect-handle">@dr.jemkalathil</span>
              </span>
            </a>

            <a
              href={siteSettings.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-connect-card"
              onClick={() => trackCtaClick('top_social_youtube', '@Dr.JemKalathil')}
            >
              <span className="social-connect-icon social-icon-yt" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="social-connect-meta">
                <span className="social-connect-cta">Watch explainers on YouTube &rarr;</span>
                <span className="social-connect-handle">@Dr.JemKalathil</span>
              </span>
            </a>

            <a
              href={siteSettings.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-connect-card"
              onClick={() => trackCtaClick('top_social_facebook', 'fb.com/drjemkalathil')}
            >
              <span className="social-connect-icon social-icon-fb" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <span className="social-connect-meta">
                <span className="social-connect-cta">Follow updates on Facebook &rarr;</span>
                <span className="social-connect-handle">fb.com/drjemkalathil</span>
              </span>
            </a>

            <a href="#social-reels" className="social-connect-jump-btn">
              <span>Watch Featured Reels</span>
              <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
