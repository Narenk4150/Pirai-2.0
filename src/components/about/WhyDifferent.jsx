import React, { useEffect, useRef, useState } from 'react';
import { ABOUT_ASSETS } from '../../data/aboutAssets';

const CARDS = [
  {
    title: 'Business-first engineering',
    text: 'We start with your goals and operating realities.',
    icon: ABOUT_ASSETS.whyDifferent[0].icon,
    photo: ABOUT_ASSETS.whyDifferent[0].photo,
  },
  {
    title: (
      <>
        Built for the
        <br />
        long term
      </>
    ),
    titleKey: 'Built for the long term',
    text: 'We design for maintainability, reliability and scalability.',
    icon: ABOUT_ASSETS.whyDifferent[1].icon,
    photo: ABOUT_ASSETS.whyDifferent[1].photo,
  },
  {
    title: 'Accountable partnership',
    text: 'We stay with you from planning through delivery.',
    icon: ABOUT_ASSETS.whyDifferent[2].icon,
    photo: ABOUT_ASSETS.whyDifferent[2].photo,
  },
];

function progressToIndex(progress) {
  const steps = CARDS.length;
  if (progress >= 1) return steps - 1;
  return Math.min(steps - 1, Math.floor(progress * steps));
}

export default function WhyDifferent() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollMode, setScrollMode] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  // Desktop layout (cards in a row) vs stacked mobile layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 991px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-driven sticky mode: the section stays fixed while each card opens in turn.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 991px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setScrollMode(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!scrollMode) {
      setActiveIndex(0);
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const pin = pinRef.current;
      if (!section || !pin) return;
      const travel = section.offsetHeight - pin.offsetHeight;
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel));
      setActiveIndex(progressToIndex(progress));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [scrollMode]);

  // Clicking a card scrolls to the point where that card is open.
  const goToCard = (index) => {
    if (!scrollMode) return;
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;
    const travel = section.offsetHeight - pin.offsetHeight;
    const target = window.scrollY + section.getBoundingClientRect().top
      + travel * ((index + 0.5) / CARDS.length);
    const lenis = window.__piraiLenis;
    if (lenis) lenis.scrollTo(target, { duration: 0.9 });
    else window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section
      className={`why-different-section${scrollMode ? ' is-scroll-mode' : ''}`}
      ref={sectionRef}
    >
      <div className="why-diff-pin" ref={pinRef}>
        <div className="container">
          <div className="why-diff-header">
            <div className="section-pill">
              <span className="dot" />
              <span>What makes Pirai different</span>
            </div>
            <h2 className="why-diff-title">
              <span className="blue">A partner </span>
              accountable for the outcome.
            </h2>
          </div>

          <div className={`why-diff-grid${isDesktop ? ' is-desktop' : ''}`}>
            {CARDS.map(({ title, titleKey, text, icon, photo }, index) => {
              const isActive = !isDesktop ? true : index === activeIndex;

              return (
                <article
                  key={titleKey || title}
                  className={`why-diff-card${isActive ? ' is-active' : ''}`}
                  onClick={() => goToCard(index)}
                >
                  <div className="why-diff-icon">
                    <img src={icon} alt="" width={100} height={100} draggable={false} />
                  </div>

                  <div className="why-diff-copy">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>

                  {photo ? (
                    <div className="why-diff-photo" aria-hidden={!isActive}>
                      <img src={photo} alt="" width={140} height={140} draggable={false} />
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
      {scrollMode ? (
        <div className="why-diff-spacer" style={{ height: `${CARDS.length * 60}vh` }} aria-hidden="true" />
      ) : null}

      <style>{`
        .why-different-section {
          background: #FFFFFF;
          position: relative;
          z-index: 2;
        }
        .why-diff-pin {
          padding: 80px 0;
          background: #FFFFFF;
        }
        .why-different-section.is-scroll-mode .why-diff-pin {
          position: sticky;
          top: 0;
          z-index: 1;
        }
        .why-different-section.is-scroll-mode .why-diff-card { cursor: pointer; }
        .why-diff-header {
          margin-bottom: 48px;
        }
        .section-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 24px;
          padding: 0 10px;
          border: 1px solid var(--border);
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          color: var(--body);
          margin-bottom: 32px;
        }
        .section-pill .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }
        .why-diff-title {
          font-size: 48px;
          line-height: 60px;
          font-weight: 500;
          color: var(--heading);
          margin: 0;
          max-width: 810px;
        }
        .why-diff-title .blue { color: var(--primary); }

        .why-diff-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .why-diff-grid.is-desktop {
          flex-direction: row;
          align-items: stretch;
        }

        .why-diff-card {
          position: relative;
          background: #EEF0F4;
          border-radius: 36px;
          padding: 28px;
          min-height: 352px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
          overflow: hidden;
          min-width: 0;
          flex: 1 1 auto;
          transition: flex-grow 0.75s cubic-bezier(0.45, 0, 0.2, 1);
        }
        .why-diff-grid.is-desktop .why-diff-card {
          flex: 1 1 0;
        }
        .why-diff-grid.is-desktop .why-diff-card.is-active {
          flex: 2.1 1 0;
        }

        .why-diff-icon {
          width: 100px;
          height: 100px;
          flex-shrink: 0;
          border-radius: 50%;
          overflow: hidden;
          background: transparent;
        }
        .why-diff-icon img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .why-diff-copy {
          position: relative;
          z-index: 1;
          max-width: 224px;
          margin-top: auto;
        }
        .why-diff-copy h3 {
          font-size: 20px;
          line-height: 30px;
          font-weight: 400;
          color: var(--heading);
          margin: 0 0 12px;
        }
        .why-diff-copy p {
          font-size: 14px;
          line-height: 20px;
          color: var(--body);
          margin: 0;
        }

        .why-diff-photo {
          position: absolute;
          right: 28px;
          bottom: 28px;
          width: 140px;
          height: 140px;
          border-radius: 20px;
          overflow: hidden;
          background: #DCE3EC;
          opacity: 0;
          transform: scale(0.92) translateY(8px);
          pointer-events: none;
          z-index: 0;
          transition:
            opacity 0.4s cubic-bezier(0.45, 0, 0.2, 1),
            transform 0.4s cubic-bezier(0.45, 0, 0.2, 1);
        }
        .why-diff-card.is-active .why-diff-photo {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
        .why-diff-photo img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        /* Desktop pinned frame: exactly one viewport tall, content centred
           below the fixed navbar so all three cards stay fully visible. */
        @media (min-width: 991px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
          .why-diff-pin {
            height: 100vh;
            height: 100svh;
            box-sizing: border-box;
            padding: 124px 0 40px;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .why-diff-pin > .container { width: 100%; }
          .why-diff-grid.is-desktop .why-diff-card {
            min-height: clamp(260px, calc(100svh - 420px), 352px);
          }
        }
        @media (min-width: 991px) and (max-height: 820px) and (prefers-reduced-motion: no-preference) {
          .why-diff-pin { padding-top: 112px; padding-bottom: 24px; }
          .why-diff-header { margin-bottom: 28px; }
          .section-pill { margin-bottom: 16px; }
          .why-diff-title { font-size: 40px; line-height: 50px; }
          .why-diff-grid.is-desktop .why-diff-card {
            min-height: clamp(240px, calc(100svh - 340px), 352px);
          }
        }

        @media (max-width: 1100px) and (min-width: 991px) {
          .why-diff-grid.is-desktop .why-diff-card.is-active {
            flex: 1.7 1 0;
          }
          .why-diff-photo {
            width: 120px;
            height: 120px;
          }
        }

        @media (max-width: 990px) {
          .why-diff-pin {
            padding: 64px 0;
          }
          .why-diff-card {
            min-height: 240px;
            flex: 1 1 auto;
          }
          .why-diff-title {
            font-size: 36px;
            line-height: 46px;
          }
          .why-diff-photo {
            position: absolute;
            width: 120px;
            height: 120px;
            border-radius: 16px;
            opacity: 1;
            transform: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-diff-card,
          .why-diff-photo {
            transition: none !important;
          }
          .why-diff-grid.is-desktop .why-diff-card {
            flex: 1 1 0;
          }
          .why-diff-grid.is-desktop .why-diff-card.is-active {
            flex: 2.1 1 0;
          }
          .why-diff-photo {
            opacity: 0;
            transform: scale(0.92);
          }
          .why-diff-card.is-active .why-diff-photo {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
