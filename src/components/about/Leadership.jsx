import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ABOUT_ASSETS } from '../../data/aboutAssets';
import { LEADERS, getLeaderInitials } from '../../data/leaders';

const PROFILE_ICON = ABOUT_ASSETS.leaderIcons.profile;
const LINKEDIN_ICON = ABOUT_ASSETS.leaderIcons.linkedin;
const COUNT = LEADERS.length;
const AUTOPLAY_MS = 5000;

/** Signed distance from the active card, wrapped so the carousel loops. */
function getOffset(index, active) {
  let offset = (index - active) % COUNT;
  if (offset > COUNT / 2) offset -= COUNT;
  if (offset < -COUNT / 2) offset += COUNT;
  return offset;
}

export default function Leadership() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const prevOffsets = useRef(LEADERS.map((_, index) => getOffset(index, 0)));
  const touchStartX = useRef(null);

  const go = useCallback((step) => {
    setActive((current) => (current + step + COUNT) % COUNT);
  }, []);

  // Gentle autoplay, paused on hover/focus and for reduced-motion users.
  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, go]);

  const offsets = LEADERS.map((_, index) => getOffset(index, active));
  // Cards that wrap from one edge to the other jump without animating.
  const jumps = offsets.map((offset, index) => Math.abs(offset - prevOffsets.current[index]) > 1);
  useEffect(() => {
    prevOffsets.current = offsets;
  });

  const progress = ((active + 1) / COUNT) * 100;

  return (
    <section className="leadership-section" id="leadership">
      <div className="container">
        <div className="leadership-header" data-reveal>
          <div className="section-pill">
            <span className="dot" />
            <span>Leadership</span>
          </div>
          <h2 className="leadership-title">The people leading Pirai.</h2>
          <p className="leadership-sub">
            Meet the team accountable for Pirai’s direction and delivery.
          </p>
        </div>
      </div>

      <div
        className="leader-carousel"
        data-reveal
        data-reveal-y="22"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') go(-1);
          if (event.key === 'ArrowRight') go(1);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Leadership team"
      >
        <div
          className="leader-stage"
          onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (touchStartX.current == null) return;
            const dx = event.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
        >
          {LEADERS.map((person, index) => {
            const offset = offsets[index];
            const isActive = offset === 0;
            const hidden = Math.abs(offset) > 2;
            const profileTo = `/profile/${person.slug}`;
            const linkedinHref = person.linkedin && person.linkedin !== '#'
              ? person.linkedin
              : person.profileUrl || profileTo;

            return (
              <article
                key={person.slug}
                className={`leader-slide${isActive ? ' is-active' : ''}${jumps[index] ? ' no-anim' : ''}`}
                style={{
                  '--sgn': Math.sign(offset),
                  '--abs': Math.abs(offset),
                }}
                aria-hidden={hidden}
                aria-label={`${index + 1} of ${COUNT}: ${person.name}`}
              >
                <div className="leader-photo">
                  {isActive ? (
                    <Link to={profileTo} className="leader-photo-link" aria-label={`View ${person.name} profile`}>
                      {person.photo ? <img src={person.photo} alt={person.name} /> : <span>{getLeaderInitials(person.name)}</span>}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="leader-photo-link"
                      onClick={() => setActive(index)}
                      tabIndex={hidden ? -1 : 0}
                      aria-label={`Show ${person.name}`}
                    >
                      {person.photo ? <img src={person.photo} alt="" /> : <span>{getLeaderInitials(person.name)}</span>}
                    </button>
                  )}

                  <div className="leader-socials">
                    <Link
                      to={profileTo}
                      className="social-btn"
                      aria-label={`View ${person.name} profile`}
                      tabIndex={isActive ? 0 : -1}
                    >
                      <img src={PROFILE_ICON} alt="" width={16} height={16} />
                    </Link>
                    <a
                      href={linkedinHref}
                      className="social-btn"
                      aria-label={`${person.name} on LinkedIn`}
                      tabIndex={isActive ? 0 : -1}
                      target={linkedinHref.startsWith('http') ? '_blank' : undefined}
                      rel={linkedinHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      <img src={LINKEDIN_ICON} alt="" width={16} height={16} />
                    </a>
                  </div>
                </div>

                <div className="leader-caption">
                  <h3>{person.name}</h3>
                  <p>({person.role})</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="container">
          <div className="leader-controls">
            <div
              className="leader-progress"
              role="progressbar"
              aria-label="Leader position"
              aria-valuemin={1}
              aria-valuemax={COUNT}
              aria-valuenow={active + 1}
            >
              <span className="leader-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="leader-count">
              {String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
            </span>
            <div className="leader-arrows">
              <button type="button" className="leader-arrow" onClick={() => go(-1)} aria-label="Previous leader">
                <ChevronLeft size={18} strokeWidth={2} />
              </button>
              <button type="button" className="leader-arrow" onClick={() => go(1)} aria-label="Next leader">
                <ChevronRight size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .leadership-section {
          padding: 100px 0 112px;
          background: #FFFFFF;
          overflow: hidden;
        }

        .leadership-header {
          text-align: center;
          margin-bottom: 56px;
        }

        .leadership-section .section-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          height: 24px;
          padding: 0 10px;
          border: 1px solid var(--border);
          border-radius: 12px;
          font-family: 'Poppins', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: var(--body);
          margin: 0 auto 20px;
        }

        .leadership-section .section-pill .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }

        .leadership-title {
          font-family: 'Poppins', sans-serif;
          font-size: 48px;
          line-height: 60px;
          font-weight: 500;
          color: var(--heading);
          margin: 0 0 12px;
        }

        .leadership-sub {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 26px;
          color: var(--body);
          margin: 0;
        }

        /* ---- Carousel ---- */
        .leader-carousel {
          --a: 290px;   /* active card width */
          --s: 228px;   /* side card width */
          --g: 20px;    /* gap */
          --ha: 340px;  /* active photo height */
          --hs: 272px;  /* side photo height */
          outline: none;
        }

        .leader-stage {
          position: relative;
          height: calc(var(--ha) + 76px);
          max-width: 1280px;
          margin: 0 auto;
          overflow: hidden;
          touch-action: pan-y;
        }

        .leader-slide {
          position: absolute;
          left: 50%;
          top: calc((var(--ha) - var(--hs)) / 2);
          width: var(--s);
          transform: translateX(calc(-50% + var(--sgn) * (var(--a) / 2 + var(--g) + var(--s) / 2 + (var(--abs) - 1) * (var(--s) + var(--g)))));
          transition: transform .6s cubic-bezier(.22,.8,.25,1), width .6s cubic-bezier(.22,.8,.25,1), top .6s cubic-bezier(.22,.8,.25,1), opacity .4s ease;
          text-align: center;
        }

        .leader-slide.is-active {
          width: var(--a);
          top: 0;
          transform: translateX(-50%);
          z-index: 2;
        }

        .leader-slide.no-anim { transition: none; }
        .leader-slide[aria-hidden="true"] { opacity: 0; pointer-events: none; }

        .leader-photo {
          position: relative;
          height: var(--hs);
          border-radius: 24px;
          overflow: hidden;
          background: #E2E8F0;
          transition: height .6s cubic-bezier(.22,.8,.25,1), box-shadow .6s ease;
        }

        .leader-slide.is-active .leader-photo {
          height: var(--ha);
          box-shadow: 0 24px 48px rgba(15, 23, 42, 0.16);
        }

        .leader-photo-link {
          display: block;
          width: 100%;
          height: 100%;
          padding: 0;
          border: 0;
          background: none;
          cursor: pointer;
          text-decoration: none;
        }

        .leader-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          display: block;
          filter: grayscale(1) contrast(.95);
          transition: filter .6s ease, transform .6s ease;
        }

        .leader-slide:not(.is-active) .leader-photo-link:hover img { filter: grayscale(.4); }
        .leader-slide.is-active .leader-photo img { filter: none; }

        .leader-photo-link > span {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Poppins', sans-serif;
          font-size: 42px;
          font-weight: 600;
          color: var(--primary);
        }

        .leader-socials {
          position: absolute;
          left: 50%;
          bottom: 18px;
          display: flex;
          gap: 8px;
          transform: translate(-50%, 12px);
          opacity: 0;
          pointer-events: none;
          transition: opacity .35s ease, transform .35s ease;
        }

        .leader-slide.is-active .leader-socials {
          opacity: 1;
          transform: translate(-50%, 0);
          pointer-events: auto;
          transition-delay: .25s;
        }

        .social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(15, 23, 42, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.35);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color .2s ease, transform .2s ease;
        }

        .social-btn img { width: 16px; height: 16px; display: block; }
        .social-btn:hover { background: var(--primary); transform: translateY(-1px); }

        .leader-caption { padding-top: 16px; }

        .leader-caption h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 15px;
          font-weight: 500;
          line-height: 22px;
          color: var(--body);
          margin: 0;
          transition: color .4s ease, font-size .4s ease;
        }

        .leader-slide.is-active .leader-caption h3 {
          font-size: 18px;
          line-height: 26px;
          color: var(--heading);
        }

        .leader-caption p {
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          line-height: 20px;
          color: var(--muted, #64748B);
          margin: 2px 0 0;
          opacity: 0;
          transition: opacity .4s ease;
        }

        .leader-slide.is-active .leader-caption p { opacity: 1; }

        /* ---- Controls ---- */
        .leader-controls {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 36px;
        }

        .leader-progress {
          position: relative;
          flex: 1;
          height: 3px;
          border-radius: 3px;
          background: #E2E8F0;
          overflow: hidden;
        }

        .leader-progress-fill {
          position: absolute;
          inset: 0 auto 0 0;
          border-radius: inherit;
          background: linear-gradient(90deg, #7DB4FF 0%, var(--primary) 100%);
          transition: width .6s cubic-bezier(.22,.8,.25,1);
        }

        .leader-count {
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: var(--body);
          font-variant-numeric: tabular-nums;
          letter-spacing: .5px;
        }

        .leader-arrows { display: flex; gap: 10px; }

        .leader-arrow {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid #9CC2FF;
          color: #3488FF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }

        .leader-arrow:hover {
          background: #3488FF;
          border-color: #3488FF;
          color: #FFFFFF;
        }
        .leader-arrow:focus-visible,
        .leader-photo-link:focus-visible,
        .social-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 3px; }

        @media (max-width: 900px) {
          .leadership-section { padding: 88px 0 96px; }
          .leadership-header { margin-bottom: 44px; }
          .leadership-title { font-size: 40px; line-height: 50px; }
          .leader-carousel { --a: 250px; --s: 190px; --g: 16px; --ha: 300px; --hs: 236px; }
        }

        @media (max-width: 640px) {
          .leadership-title { font-size: 32px; line-height: 40px; }
          .leadership-header { margin-bottom: 36px; }
          .leader-carousel { --a: 230px; --s: 160px; --g: 14px; --ha: 280px; --hs: 210px; }
          .leader-controls { gap: 16px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .leader-slide,
          .leader-photo,
          .leader-photo img,
          .leader-socials,
          .leader-progress-fill,
          .social-btn,
          .leader-arrow { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
