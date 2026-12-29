import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Cpu, DraftingCompass } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';
import { INDUSTRIES } from '../data/industries';

const LUCIDE_ICONS = { Cpu, DraftingCompass };

function DoubleCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12l5 5L18 6" />
      <path d="M8 12l5 5L22 6" />
    </svg>
  );
}

function IndustryIcon({ industry }) {
  const Icon = industry.lucideIcon ? LUCIDE_ICONS[industry.lucideIcon] : null;
  return (
    <span className="ind-icon" aria-hidden="true">
      {Icon ? <Icon size={26} color="#3488FF" strokeWidth={2} /> : <img src={industry.icon} alt="" width={26} height={26} />}
    </span>
  );
}

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__piraiLenis) window.__piraiLenis.scrollTo(el, { offset: -120 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
};

export default function IndustriesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState(INDUSTRIES[0].id);

  // Land at the top, or at the industry named in the URL hash (e.g. /industries#retail).
  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (!id) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const timer = window.setTimeout(() => scrollToId(id), 120);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  // Scroll-spy: highlight the industry currently being read.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-ind-section]'));
    if (!sections.length) return undefined;
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      sections.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const last = sections[sections.length - 1];
        if (last.getBoundingClientRect().top < window.innerHeight) current = last.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const goTo = (event, id) => {
    event.preventDefault();
    setActive(id);
    scrollToId(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  const openDemo = (industry) => {
    setSelected(industry ? { title: industry.title } : null);
    setModalOpen(true);
  };

  return (
    <div className="app-root industries-page">
      <Navbar onRequestDemo={() => openDemo(null)} />
      <main>
        <section className="ind-hero">
          <div className="container ind-grid">
            <div className="ind-eyebrow">Industries We Serve</div>
            <div className="ind-hero-main">
              <h1>
                Built for Regulated, <span className="ind-accent">Operational Industries</span>
              </h1>
              <p className="ind-intro-title">
                Deep domain understanding across seven enterprise verticals.
              </p>
              <p className="ind-intro">
                Every industry has its own systems, regulations and ways of working. Pirai combines
                engineering discipline with sector knowledge to build platforms that fit how your
                teams actually operate — from regulated financial services and healthcare to
                manufacturing floors and high-growth technology companies.
              </p>
              <p className="ind-intro">
                Explore the focus areas, challenges and business outcomes we deliver in each
                industry below.
              </p>
            </div>
          </div>
        </section>

        <section className="ind-body">
          <div className="container ind-grid">
            <nav className="ind-toc" aria-label="Industries">
              <div className="ind-toc-label">Industries</div>
              <ol>
                {INDUSTRIES.map((industry) => (
                  <li key={industry.id}>
                    <a
                      href={`#${industry.id}`}
                      className={active === industry.id ? 'is-active' : ''}
                      aria-current={active === industry.id ? 'true' : undefined}
                      onClick={(event) => goTo(event, industry.id)}
                    >
                      {industry.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="ind-content">
              {INDUSTRIES.map((industry) => (
                <section key={industry.id} id={industry.id} className="ind-section" data-ind-section>
                  <div className="ind-num">{industry.number}</div>
                  <div className="ind-title-row">
                    <IndustryIcon industry={industry} />
                    <div>
                      <h2>{industry.title}</h2>
                      <p className="ind-fullname">{industry.fullName}</p>
                    </div>
                  </div>

                  <p className="ind-summary">{industry.summary}</p>
                  {industry.overview.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}

                  <h3>Key Challenges</h3>
                  <ul>
                    {industry.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>Focus Areas</h3>
                  <div className="ind-focus">
                    {industry.focusAreas.map((area) => (
                      <article key={area.title} className="ind-card">
                        <h4>{area.title}</h4>
                        <p>{area.description}</p>
                      </article>
                    ))}
                  </div>

                  <h3>Business Outcomes</h3>
                  <ul className="ind-outcomes">
                    {industry.outcomes.map((outcome) => (
                      <li key={outcome.title}>
                        <DoubleCheckIcon />
                        <span>
                          <strong>{outcome.title}</strong>
                          <span className="ind-outcome-desc">{outcome.description}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <h3>How Pirai Helps</h3>
                  <div className="ind-chips">
                    {industry.capabilities.map((cap) => (
                      <span key={cap} className="ind-chip">
                        <span className="ind-chip-dot" aria-hidden="true" />
                        {cap}
                      </span>
                    ))}
                  </div>

                  <button type="button" className="ind-discuss" onClick={() => openDemo(industry)}>
                    Discuss a {industry.title} challenge
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </section>
              ))}
            </div>
          </div>
        </section>

        <CTABanner
          onDiscussChallenge={() => openDemo(null)}
          onExploreSolutions={() => navigate('/')}
        />
      </main>
      <Footer />
      <DemoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} selectedSolution={selected} />

      <style>{`
        .industries-page main { background: #FFFFFF; }

        /* Two columns, matching the privacy policy page: label | content. */
        .ind-grid {
          display: grid;
          grid-template-columns: 305px minmax(0, 1fr);
        }

        /* ---- Hero ---- */
        .ind-hero {
          padding: 165px 0 64px;
          border-bottom: 1px solid #E8ECF2;
        }
        .ind-eyebrow {
          padding-top: 6px;
          color: var(--primary);
          font-size: 16px;
          line-height: 22px;
        }
        .ind-hero-main { max-width: 820px; }
        .ind-hero h1 {
          margin: 0 0 40px;
          font-size: 64px;
          line-height: 76px;
          font-weight: 500;
          letter-spacing: -0.03em;
          color: var(--heading);
        }
        .ind-accent { color: var(--primary); }
        .ind-intro-title {
          margin: 0 0 18px;
          font-size: 20px;
          line-height: 28px;
          font-weight: 500;
          color: var(--heading);
        }
        .ind-intro {
          margin: 0 0 16px;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .ind-intro:last-child { margin-bottom: 0; }

        /* ---- Body ---- */
        .ind-body { padding: 64px 0 120px; }
        .ind-toc {
          position: sticky;
          top: 140px;
          align-self: start;
          max-width: 220px;
        }
        .ind-toc-label {
          margin-bottom: 40px;
          font-size: 14px;
          font-weight: 500;
          color: #94A3B8;
        }
        .ind-toc ol {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .ind-toc a {
          position: relative;
          display: block;
          padding-left: 25px;
          font-size: 16px;
          line-height: 24px;
          color: #94A3B8;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .ind-toc a::before {
          content: '';
          position: absolute;
          left: 0;
          top: 11px;
          width: 16px;
          height: 3px;
          border-radius: 2px;
          background: #E2E8F0;
          transition: background-color 0.25s ease;
        }
        .ind-toc a:hover,
        .ind-toc a.is-active { color: var(--heading); }
        .ind-toc a.is-active::before { background: var(--primary); }

        .ind-content { min-width: 0; }
        .ind-section {
          padding: 56px 0 48px;
          border-bottom: 1px solid #E8ECF2;
          scroll-margin-top: 120px;
        }
        .ind-section:first-child { padding-top: 0; }
        .ind-section:last-child { border-bottom: 0; }
        .ind-num {
          margin-bottom: 24px;
          font-size: 16px;
          font-weight: 500;
          letter-spacing: 0.12em;
          color: var(--primary);
        }
        .ind-title-row {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 20px;
        }
        .ind-icon {
          flex-shrink: 0;
          width: 56px;
          height: 56px;
          border-radius: 14px;
          background: #EAF2FF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .ind-section h2 {
          margin: 0;
          font-size: 32px;
          line-height: 40px;
          font-weight: 500;
          color: var(--heading);
        }
        .ind-section .ind-fullname {
          margin: 2px 0 0;
          font-size: 14px;
          line-height: 20px;
          color: #94A3B8;
        }
        .ind-section .ind-summary {
          font-size: 18px;
          line-height: 28px;
          color: var(--heading);
          font-weight: 500;
        }
        .ind-section h3 {
          margin: 36px 0 16px;
          font-size: 18px;
          line-height: 26px;
          font-weight: 500;
          color: var(--heading);
        }
        .ind-section p,
        .ind-section li {
          font-size: 15px;
          line-height: 24px;
          color: #475569;
        }
        .ind-section p { margin: 0 0 16px; }
        .ind-section ul {
          margin: 0;
          padding-left: 21px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ind-section ul li::marker { font-size: 0.75em; color: var(--primary); }

        /* Focus area cards (same treatment as privacy cookie cards) */
        .ind-focus {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .ind-card {
          padding: 20px;
          border-radius: 16px;
          background: #EFF1F5;
        }
        .ind-card h4 {
          margin: 0 0 8px;
          font-size: 18px;
          line-height: 26px;
          font-weight: 500;
          color: var(--heading);
        }
        .ind-section .ind-card p { margin: 0; font-size: 14px; line-height: 21px; }

        /* Outcomes */
        .ind-section ul.ind-outcomes {
          list-style: none;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px 28px;
        }
        .ind-outcomes li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        .ind-outcomes svg { flex-shrink: 0; margin-top: 4px; }
        .ind-outcomes strong {
          display: block;
          font-weight: 600;
          color: var(--heading);
        }
        .ind-outcome-desc {
          display: block;
          font-size: 14px;
          line-height: 21px;
        }

        /* Capability chips */
        .ind-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .ind-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          padding: 0 14px;
          border: 1px solid #D6E6FF;
          border-radius: 999px;
          background: #F5F9FF;
          color: var(--primary);
          font-size: 13px;
          font-weight: 500;
        }
        .ind-chip-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: currentColor;
        }

        .ind-discuss {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 32px;
          padding: 0;
          border: 0;
          background: none;
          font-family: inherit;
          font-size: 15px;
          font-weight: 500;
          color: var(--primary);
          cursor: pointer;
        }
        .ind-discuss:hover { text-decoration: underline; text-underline-offset: 3px; }
        .ind-discuss svg { transition: transform 0.2s ease; }
        .ind-discuss:hover svg { transform: translate(2px, -2px); }

        @media (max-width: 990px) {
          .ind-grid { grid-template-columns: 1fr; }
          .ind-eyebrow { margin-bottom: 16px; }
          .ind-hero { padding-top: 140px; }
          .ind-hero h1 { font-size: 40px; line-height: 50px; margin-bottom: 24px; }
          .ind-toc {
            position: static;
            max-width: none;
            margin-bottom: 40px;
          }
          .ind-toc-label { margin-bottom: 16px; }
          .ind-toc ol { flex-direction: row; flex-wrap: wrap; gap: 10px 20px; }
        }
        @media (max-width: 640px) {
          .ind-focus,
          .ind-section ul.ind-outcomes { grid-template-columns: 1fr; }
          .ind-section h2 { font-size: 26px; line-height: 34px; }
        }
      `}</style>
    </div>
  );
}
