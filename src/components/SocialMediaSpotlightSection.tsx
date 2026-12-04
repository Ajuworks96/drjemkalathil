import React, { useRef, useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import { trackCtaClick } from '../utils/analytics';

interface YouTubeFeedItem {
  kind: 'youtube';
  id: string;
  videoId: string;
  category: string;
  title: string;
  summary: string;
  url: string;
}

interface StaticSocialPreviewItem {
  kind: 'instagram' | 'facebook';
  id: string;
  handle: string;
  category: string;
  title: string;
  summary: string;
  ctaLabel: string;
}

type SocialFeedCard = YouTubeFeedItem | StaticSocialPreviewItem;

const SOCIAL_FEED_ITEMS: SocialFeedCard[] = [
  {
    kind: 'youtube',
    id: 'yt-lump',
    videoId: 'fgyCQD1N67Q',
    category: 'Breast & Early Detection',
    title: 'A painless lump is often the most dangerous one.',
    summary:
      'Why painless swellings in the breast, neck, armpit, or groin require structured clinical evaluation early.',
    url: 'https://www.youtube.com/shorts/fgyCQD1N67Q',
  },
  {
    kind: 'instagram',
    id: 'ig-reels',
    handle: '@dr.jemkalathil',
    category: 'Instagram Reels',
    title: 'Evidence-Based Cancer Education & Myth-Busting Reels',
    summary:
      'Short clinical briefings on early cancer signs, surgical margins, and second-opinion preparation.',
    ctaLabel: 'Follow my reels on Instagram',
  },
  {
    kind: 'youtube',
    id: 'yt-genetics',
    videoId: 'ppMgvJWdpPE',
    category: 'Hereditary & Gynaec Risk',
    title: 'Having cancer in the family doesn’t mean inheriting a diagnosis.',
    summary:
      'Understanding why only 5–10% of cancers are hereditary and when targeted breast or ovarian screening matters.',
    url: 'https://www.youtube.com/shorts/ppMgvJWdpPE',
  },
  {
    kind: 'youtube',
    id: 'yt-colorectal',
    videoId: 'R1h642c26IM',
    category: 'GI & Colorectal Science',
    title: 'Does Alfam Really Cause Cancer? The Science of Charcoal Grilling',
    summary:
      'How HCAs and PAHs form on open flame and what evidence actually shows for long-term colorectal health.',
    url: 'https://www.youtube.com/shorts/R1h642c26IM',
  },
  {
    kind: 'facebook',
    id: 'fb-briefings',
    handle: 'facebook.com/drjemkalathil',
    category: 'Facebook Updates',
    title: 'Clinical Guidance & Oncology Awareness Briefings',
    summary:
      'Follow surgical oncology advisories, awareness series, and patient-focused updates shared for families across Kerala and the Gulf.',
    ctaLabel: 'Follow drjemkalathil on Facebook',
  },
  {
    kind: 'youtube',
    id: 'yt-chemo',
    videoId: '3V3LK_frYEk',
    category: 'Patient Support & Recovery',
    title: 'Does Chemotherapy Always Cause Permanent Hair Loss?',
    summary:
      'Understanding follicle recovery cycles, scalp cooling options, and realistic timelines after treatment cycles.',
    url: 'https://www.youtube.com/shorts/3V3LK_frYEk',
  },
];

const YouTubeGlyph: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
  </svg>
);

const InstagramGlyph: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookGlyph: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const SocialMediaSpotlightSection: React.FC = () => {
  const { siteSettings } = useSiteContent();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeEmbeds, setActiveEmbeds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleProfiles = [
    {
      id: 'instagram',
      platform: 'Instagram',
      handleText: '@dr.jemkalathil',
      copyValue: '@dr.jemkalathil',
      url: siteSettings.instagramUrl,
      icon: <InstagramGlyph />,
    },
    {
      id: 'youtube',
      platform: 'YouTube',
      handleText: '@Dr.JemKalathil',
      copyValue: '@Dr.JemKalathil',
      url: siteSettings.youtubeUrl,
      icon: <YouTubeGlyph />,
    },
    {
      id: 'facebook',
      platform: 'Facebook',
      handleText: 'fb.com/drjemkalathil',
      copyValue: 'https://www.facebook.com/drjemkalathil',
      url: siteSettings.facebookUrl,
      icon: <FacebookGlyph />,
    },
  ];

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; handle remains selectable text
    }
  };

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const distance = direction === 'next' ? 380 : -380;
    trackRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="social-reels"
      className="social-spotlight-section"
      aria-labelledby="social-spotlight-heading"
    >
      <div className="editorial-container">
        <div className="social-spotlight-header">
          <div className="social-spotlight-title-col">
            <span className="editorial-gold-kicker">OFFICIAL PATIENT EDUCATION CHANNELS</span>
            <h2 id="social-spotlight-heading" className="social-spotlight-title">
              Recent Briefings &amp; Clinical Reels
            </h2>
            <p className="social-spotlight-subtitle">
              Watch concise, evidence-based surgical oncology explainers from Dr. Jem Kalathil—addressing early screening signs, hereditary risks, and common cancer misconceptions.
            </p>
          </div>

          <div className="social-spotlight-nav-controls" aria-label="Scroll social briefings">
            <button
              type="button"
              className="social-scroll-btn"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll previous briefings"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className="social-scroll-btn"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll next briefings"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Visible, Recognisable & Copyable Handle Bar */}
        <div className="social-handles-strip" role="region" aria-label="Official copyable social media handles">
          {handleProfiles.map((profile) => {
            const isCopied = copiedId === profile.id;
            return (
              <div key={profile.id} className="social-handle-pill">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-handle-link"
                  onClick={() => trackCtaClick(`social_handle_${profile.id}`, profile.handleText)}
                >
                  <span className="social-handle-icon">{profile.icon}</span>
                  <span className="social-handle-meta">
                    <span className="social-handle-platform">{profile.platform}</span>
                    <span className="social-handle-text">{profile.handleText}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className={`social-copy-btn${isCopied ? ' copied' : ''}`}
                  onClick={() => handleCopy(profile.id, profile.copyValue)}
                  aria-label={`Copy ${profile.platform} handle ${profile.handleText}`}
                  title={`Copy ${profile.handleText}`}
                >
                  {isCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Horizontal Scroll Showcase: Real YouTube Embeds + Static IG/FB Preview Cards */}
        <div
          ref={trackRef}
          className="social-carousel-track"
          role="list"
          aria-label="Recent clinical videos and social channel previews"
        >
          {SOCIAL_FEED_ITEMS.map((item) => {
            if (item.kind === 'youtube') {
              const isPlaying = Boolean(activeEmbeds[item.id]);
              return (
                <article key={item.id} className="social-feed-card social-feed-card-youtube" role="listitem">
                  <div className="social-card-media">
                    {isPlaying ? (
                      <iframe
                        className="social-youtube-iframe"
                        src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0`}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        className="social-thumbnail-trigger"
                        onClick={() => {
                          trackCtaClick('social_yt_play', item.title);
                          setActiveEmbeds((prev) => ({ ...prev, [item.id]: true }));
                        }}
                        aria-label={`Play YouTube explainer: ${item.title}`}
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
                          alt={item.title}
                          loading="eager"
                          decoding="async"
                          className="social-thumbnail-img"
                        />
                        <span className="social-thumbnail-scrim" aria-hidden="true" />
                        <span className="social-play-badge" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="7 4 20 12 7 20 7 4" />
                          </svg>
                        </span>
                        <span className="social-media-handle-tag">@Dr.JemKalathil</span>
                      </button>
                    )}
                  </div>

                  <div className="social-card-body">
                    <span className="social-card-category">
                      <YouTubeGlyph />
                      <span>{item.category}</span>
                    </span>
                    <h3 className="social-card-title">{item.title}</h3>
                    <p className="social-card-summary">{item.summary}</p>
                    <div className="social-card-footer">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-card-ext-link"
                        onClick={() => trackCtaClick('social_yt_ext', item.title)}
                      >
                        Watch on YouTube &rarr;
                      </a>
                    </div>
                  </div>
                </article>
              );
            }

            const profileUrl =
              item.kind === 'instagram' ? siteSettings.instagramUrl : siteSettings.facebookUrl;

            return (
              <article
                key={item.id}
                className={`social-feed-card social-feed-card-static social-feed-card-${item.kind}`}
                role="listitem"
              >
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-static-poster"
                  onClick={() => trackCtaClick(`social_card_${item.kind}`, item.title)}
                >
                  <div className="social-static-poster-top">
                    <span className="social-static-badge">
                      {item.kind === 'instagram' ? <InstagramGlyph /> : <FacebookGlyph />}
                      <span>{item.category}</span>
                    </span>
                    <span className="social-static-arrow" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </div>

                  <div className="social-static-monogram" aria-hidden="true">
                    {item.kind === 'instagram' ? 'Reels' : 'Feed'}
                  </div>

                  <div className="social-static-handle-display">
                    {item.handle}
                  </div>
                </a>

                <div className="social-card-body">
                  <span className="social-card-category">
                    {item.kind === 'instagram' ? <InstagramGlyph /> : <FacebookGlyph />}
                    <span>{item.category}</span>
                  </span>
                  <h3 className="social-card-title">{item.title}</h3>
                  <p className="social-card-summary">{item.summary}</p>
                  <div className="social-card-footer">
                    <a
                      href={profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-card-ext-link"
                      onClick={() => trackCtaClick(`social_card_footer_${item.kind}`, item.handle)}
                    >
                      {item.ctaLabel} &rarr;
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
