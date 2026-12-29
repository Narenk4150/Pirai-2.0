import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';
import Button from '../components/Button';
import { getProductById } from '../data/products';

const SECTIONS = [
  { id: 'challenge', label: 'The Challenge' },
  { id: 'overview', label: 'Product Overview' },
  { id: 'how', label: 'How It Works' },
  { id: 'capabilities', label: 'Key Capabilities' },
  { id: 'experience', label: 'Product Experience' },
  { id: 'impact', label: 'Business Impact' },
];

/** Split "… Creation and Generation" into a dark lead + italic blue accent. */
function splitHeroTitle(product) {
  if (product.heroTitleLead && product.heroTitleAccent) {
    return [product.heroTitleLead, product.heroTitleAccent];
  }
  const words = product.heroTitle.split(' ');
  const cut = Math.max(1, words.length - 3);
  return [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
}

/**
 * Product preview: a real screenshot when the product has one, otherwise a
 * neutral browser-window mockup with a skeleton interface (no fake data).
 */
function ProductPreview({ product }) {
  if (product.heroImage) {
    return (
      <div className="pd-preview has-image">
        <img src={product.heroImage} alt={`${product.title} product interface`} />
      </div>
    );
  }
  return (
    <div className="pd-preview" aria-hidden="true">
      <div className="pd-win pd-win-main">
        <div className="pd-win-bar">
          <span className="pd-win-brand">{product.title}</span>
          <span className="pd-skel w60" />
          <span className="pd-skel w60 is-blue" />
          <span className="pd-skel w60" />
          <span className="pd-win-spacer" />
          <span className="pd-skel-dot" />
          <span className="pd-skel w80" />
        </div>
        <div className="pd-win-body">
          <span className="pd-skel w180" />
          <div className="pd-skel-row">
            <span className="pd-skel w240" />
            <span className="pd-win-spacer" />
            <span className="pd-skel-btn is-outline" />
            <span className="pd-skel-btn" />
          </div>
          <div className="pd-skel-field" />
          <div className="pd-skel-lines">
            <span className="pd-skel w320" />
            <span className="pd-skel w280" />
            <span className="pd-skel w300" />
          </div>
        </div>
      </div>
      <div className="pd-win pd-win-left">
        <div className="pd-win-rail">
          <span className="pd-skel w60 is-light" />
          <span className="pd-rail-step is-active" />
          <span className="pd-rail-step" />
          <span className="pd-rail-step" />
        </div>
        <div className="pd-win-form">
          <span className="pd-skel w120 is-dark" />
          <span className="pd-skel-field sm" />
          <span className="pd-skel-field sm" />
          <span className="pd-skel-field sm" />
          <span className="pd-skel-field sm" />
        </div>
      </div>
      <div className="pd-win pd-win-right">
        <span className="pd-skel w140 is-dark center" />
        <span className="pd-skel-field sm" />
        <span className="pd-skel-chips">
          <span /><span /><span />
        </span>
        <span className="pd-skel-field sm is-outline" />
        <span className="pd-skel-field sm is-blue" />
        <span className="pd-skel-file" />
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [active, setActive] = useState(SECTIONS[0].id);
  const product = getProductById(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Scroll-spy: highlight the section currently being read.
  useEffect(() => {
    if (!product) return undefined;
    const sections = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!sections.length) return undefined;
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      sections.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const last = sections[sections.length - 1];
      if (atBottom && last.getBoundingClientRect().top < window.innerHeight) current = last.id;
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [product]);

  if (!product) return <Navigate to="/products" replace />;

  const [titleLead, titleAccent] = splitHeroTitle(product);
  const capabilities =
    product.capabilityDetails ||
    product.capabilities.map((title) => ({ title, body: null }));
  const openDemo = () => setModalOpen(true);

  const goTo = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    if (window.__piraiLenis) window.__piraiLenis.scrollTo(el, { offset: -120 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  };

  return (
    <div className="app-root product-detail-page">
      <Navbar onRequestDemo={openDemo} />
      <main>
        {/* ---- Hero ---- */}
        <section className="pd-hero">
          <div className="container">
            <div className="pd-pill">
              <span className="dot" />
              <span>{product.title}</span>
            </div>
            <h1>
              <span className="pd-h1-lead">{titleLead}</span>
              <span className="pd-h1-accent">{titleAccent}</span>
            </h1>
            <p className="pd-lead">{product.lead}</p>
            <div className="pd-hero-actions">
              <Button variant="type1" size="hero" onClick={openDemo}>
                View Live Demo
              </Button>
              <Button variant="type2" size="hero" onClick={openDemo}>
                Enquire Now
              </Button>
            </div>
          </div>
          <div className="pd-preview-stage">
            <div className="container">
              <ProductPreview product={product} />
            </div>
          </div>
        </section>

        {/* ---- Intro ---- */}
        <section className="pd-intro">
          <div className="container pd-intro-grid">
            <div className="pd-intro-copy">
              <h2>{product.introTitle || `Making ${product.title} Work for Real Teams`}</h2>
              <p>{product.introBody || product.overview}</p>
            </div>
            <aside className="pd-services">
              <div className="pd-label">Services</div>
              <ul>
                {product.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* ---- Body ---- */}
        <section className="pd-body">
          <div className="container pd-body-grid">
            <aside className="pd-side">
              <nav className="pd-toc" aria-label="Contents">
                <div className="pd-label">Contents</div>
                <ol>
                  {SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={active === section.id ? 'is-active' : ''}
                        aria-current={active === section.id ? 'true' : undefined}
                        onClick={(event) => goTo(event, section.id)}
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="pd-explore">
                <h3>Explore {product.title}</h3>
                <p>{product.exploreText || `See ${product.title} in action directly on the product platform.`}</p>
                <Button variant="type1" size="hero" onClick={openDemo}>
                  View Live Demo
                </Button>
              </div>
            </aside>

            <div className="pd-sections">
              <section id="challenge" className="pd-section">
                <div className="pd-eyebrow">The Challenge</div>
                <h3>{product.challengeTitle || `The challenge ${product.title} solves`}</h3>
                <p>{product.challenge}</p>
              </section>

              <section id="overview" className="pd-section">
                <div className="pd-eyebrow">Product Overview</div>
                <h3>{product.overviewTitle}</h3>
                <p>{product.overview}</p>
              </section>

              <section id="how" className="pd-section">
                <div className="pd-eyebrow">How It Works</div>
                <h3>{product.howTitle || 'From selection to generation'}</h3>
                <ol className="pd-steps">
                  {product.steps.map((step, index) => (
                    <li key={step.title}>
                      <span className="pd-step-num">{String(index + 1).padStart(2, '0')}</span>
                      <strong>{step.title}</strong>
                      <span>{step.body}</span>
                    </li>
                  ))}
                </ol>
                {product.experienceImage ? (
                  <div className="pd-media has-image">
                    <img src={product.experienceImage} alt={`${product.title} workflow`} />
                  </div>
                ) : (
                  <div className="pd-media" aria-hidden="true">
                    <div className="pd-media-steps">
                      {product.steps.map((step, index) => (
                        <div key={step.title} className="pd-media-step">
                          <span className="pd-media-num">{String(index + 1).padStart(2, '0')}</span>
                          <span className="pd-media-title">{step.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              <section id="capabilities" className="pd-section">
                <div className="pd-eyebrow">Key Capabilities</div>
                <h3>{product.capabilitiesTitle || 'Supporting a simplified product experience'}</h3>
                <ul className="pd-caps">
                  {capabilities.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      {item.body ? <span>{item.body}</span> : null}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="experience" className="pd-section">
                <div className="pd-eyebrow">Product Experience</div>
                <h3>{product.experienceTitle || `A clearer way to work with ${product.title}`}</h3>
              </section>

              <section id="impact" className="pd-section">
                <div className="pd-eyebrow">Business Impact</div>
                <h3>{product.impactTitle || 'Simplifying everyday workflows'}</h3>
                {product.impactPoints ? (
                  <ul className="pd-bullets">
                    {product.impactPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{product.impact}</p>
                )}
              </section>
            </div>
          </div>
        </section>

        <CTABanner
          onDiscussChallenge={openDemo}
          onExploreSolutions={() => navigate('/products')}
        />
      </main>
      <Footer />
      <DemoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedSolution={{ title: product.title }}
      />

      <style>{`
        .product-detail-page main { background: #FFFFFF; }

        /* ---- Hero ---- */
        .pd-hero {
          padding: 165px 0 0;
          border-bottom: 1px solid #E8ECF2;
          overflow: hidden;
        }
        .pd-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 24px;
          padding: 0 10px;
          border: 1px solid var(--primary);
          border-radius: 999px;
          color: var(--primary);
          font-size: 13px;
          margin-bottom: 24px;
        }
        .pd-pill .dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: currentColor;
        }
        .pd-hero h1 {
          margin: 0 0 24px;
          font-size: 64px;
          line-height: 66px;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .pd-h1-lead {
          display: block;
          font-weight: 600;
        }
        .pd-h1-accent {
          display: block;
          font-style: italic;
          font-weight: 400;
          color: var(--primary);
        }
        .pd-lead {
          max-width: 990px;
          margin: 0 0 32px;
          font-size: 18px;
          line-height: 24px;
          color: #334155;
        }
        .pd-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        /* Preview: cropped at the hero's bottom border. */
        .pd-preview-stage {
          margin-top: 110px;
          height: 323px;
          overflow: hidden;
        }
        .pd-preview {
          position: relative;
          height: 420px;
          max-width: 1000px;
          margin: 0 auto;
        }
        .pd-preview.has-image {
          height: auto;
          max-width: 1000px;
          border: 1px solid #E2E8F0;
          border-bottom: 0;
          border-radius: 16px 16px 0 0;
          overflow: hidden;
        }
        .pd-preview.has-image img { display: block; width: 100%; height: auto; }
        .pd-win {
          position: absolute;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }
        .pd-win-main {
          left: 90px;
          top: 0;
          width: 728px;
          height: 420px;
          background: #F8FAFC;
        }
        .pd-win-bar {
          display: flex;
          align-items: center;
          gap: 14px;
          height: 46px;
          padding: 0 22px;
          background: #FFFFFF;
          border-bottom: 1px solid #EEF1F5;
        }
        .pd-win-brand {
          margin-right: 14px;
          font-size: 13px;
          font-weight: 700;
          color: var(--primary);
        }
        .pd-win-spacer { flex: 1; }
        .pd-win-body {
          display: flex;
          flex-direction: column;
          gap: 18px;
          padding: 22px 66px;
        }
        .pd-skel-row { display: flex; align-items: center; gap: 8px; }
        .pd-skel {
          display: block;
          height: 8px;
          border-radius: 4px;
          background: #E2E8F0;
        }
        .pd-skel.is-blue { background: #CFE0FF; }
        .pd-skel.is-dark { background: #CBD5E1; height: 9px; }
        .pd-skel.is-light { background: rgba(255, 255, 255, 0.6); }
        .pd-skel.center { margin: 0 auto; }
        .w60 { width: 60px; } .w80 { width: 80px; } .w120 { width: 120px; }
        .w140 { width: 140px; } .w180 { width: 180px; } .w240 { width: 240px; }
        .w280 { width: 280px; } .w300 { width: 300px; } .w320 { width: 320px; }
        .pd-skel-dot { width: 22px; height: 22px; border-radius: 50%; background: #E2E8F0; }
        .pd-skel-btn { width: 82px; height: 26px; border-radius: 6px; background: var(--primary); }
        .pd-skel-btn.is-outline { background: #FFFFFF; border: 1px solid var(--primary); }
        .pd-skel-field {
          display: block;
          height: 40px;
          border-radius: 8px;
          background: #FFFFFF;
          border: 1px solid #EEF1F5;
        }
        .pd-skel-field.sm { height: 20px; border-radius: 5px; }
        .pd-skel-field.is-outline { border-color: var(--primary); }
        .pd-skel-field.is-blue { background: var(--primary); border-color: var(--primary); }
        .pd-skel-lines {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 18px;
          border-radius: 8px;
          background: #FFFFFF;
          border: 1px solid #EEF1F5;
        }
        .pd-win-left {
          left: 0;
          top: 126px;
          width: 358px;
          height: 300px;
          display: flex;
        }
        .pd-win-rail {
          display: flex;
          flex-direction: column;
          gap: 22px;
          width: 112px;
          margin: 4px;
          padding: 16px 12px;
          border-radius: 10px;
          background: var(--primary);
        }
        .pd-rail-step {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
        .pd-rail-step.is-active { background: #FFFFFF; }
        .pd-win-form {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 26px 16px;
        }
        .pd-win-right {
          left: 600px;
          top: 178px;
          width: 400px;
          height: 260px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 18px 140px 18px 140px;
          box-sizing: border-box;
        }
        .pd-skel-chips { display: flex; gap: 4px; }
        .pd-skel-chips span { flex: 1; height: 8px; border-radius: 999px; background: #EEF1F5; }
        .pd-skel-file { height: 20px; border-radius: 5px; background: #EAF7EE; }

        /* ---- Intro ---- */
        .pd-intro {
          padding: 96px 0 72px;
        }
        .pd-intro-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 336px;
          gap: 48px;
        }
        .pd-intro-copy {
          padding-left: 100px;
        }
        .pd-intro h2 {
          max-width: 520px;
          margin: 0 0 24px;
          font-size: 40px;
          line-height: 48px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: var(--heading);
        }
        .pd-intro p {
          max-width: 580px;
          margin: 0;
          font-size: 14px;
          line-height: 21px;
          color: #475569;
        }
        .pd-label {
          font-size: 14px;
          font-weight: 500;
          color: #94A3B8;
        }
        .pd-services .pd-label { margin: 0 0 34px; }
        .pd-services ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .pd-services li {
          position: relative;
          padding-left: 20px;
          font-size: 16px;
          line-height: 24px;
          color: var(--heading);
        }
        .pd-services li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 9px;
          width: 7px;
          height: 7px;
          border-radius: 1.5px;
          background: var(--primary);
        }

        /* ---- Body ---- */
        .pd-body {
          padding: 0 0 120px;
        }
        .pd-body-grid {
          display: grid;
          grid-template-columns: 305px minmax(0, 1fr);
        }
        .pd-side {
          position: sticky;
          top: 140px;
          align-self: start;
          max-width: 285px;
        }
        .pd-toc .pd-label { margin-bottom: 44px; }
        .pd-toc ol {
          list-style: none;
          margin: 0 0 40px;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .pd-toc a {
          position: relative;
          display: block;
          padding-left: 25px;
          font-size: 16px;
          line-height: 24px;
          color: #94A3B8;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .pd-toc a::before {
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
        .pd-toc a:hover,
        .pd-toc a.is-active { color: var(--heading); }
        .pd-toc a.is-active::before { background: var(--primary); }

        .pd-explore {
          padding: 16px;
          border-radius: 16px;
          background: #EFF1F5;
        }
        .pd-explore h3 {
          margin: 10px 0 14px;
          font-size: 16px;
          line-height: 24px;
          font-weight: 500;
          color: var(--heading);
        }
        .pd-explore p {
          margin: 0 0 14px;
          font-size: 14px;
          line-height: 21px;
          color: #94A3B8;
        }
        .pd-explore .figma-btn-master {
          width: 100%;
          height: 60px;
          min-width: 0;
          font-size: 12px;
        }

        .pd-sections { min-width: 0; }
        .pd-section {
          padding: 0 0 32px;
          margin-bottom: 44px;
          border-bottom: 1px solid #E8ECF2;
          scroll-margin-top: 120px;
        }
        .pd-section:last-child { margin-bottom: 0; }
        .pd-eyebrow {
          margin: 0 0 40px;
          font-size: 16px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--primary);
        }
        .pd-section h3 {
          margin: 0 0 22px;
          font-size: 24px;
          line-height: 32px;
          font-weight: 500;
          color: var(--heading);
        }
        .pd-section > h3:last-child { margin-bottom: 4px; }
        .pd-section p {
          margin: 0;
          font-size: 14px;
          line-height: 21px;
          color: #475569;
        }

        .pd-steps,
        .pd-caps {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 21px;
        }
        .pd-steps li,
        .pd-caps li {
          display: flex;
          flex-direction: column;
          font-size: 14px;
          line-height: 21px;
          color: #475569;
        }
        .pd-step-num { color: #475569; }
        .pd-steps strong,
        .pd-caps strong {
          font-weight: 600;
          color: #334155;
        }

        /* Media panel under How It Works */
        .pd-media {
          margin-top: 75px;
          height: 200px;
          border-radius: 12px;
          background: linear-gradient(135deg, #EEF3FB 0%, #E3ECF9 100%);
          border: 1px solid #E2E8F0;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 32px;
        }
        .pd-media.has-image { height: auto; padding: 0; background: none; }
        .pd-media.has-image img { display: block; width: 100%; height: auto; }
        .pd-media-steps {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          width: 100%;
        }
        .pd-media-step {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          border-radius: 12px;
          background: #FFFFFF;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        }
        .pd-media-num {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: var(--primary);
        }
        .pd-media-title {
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          color: var(--heading);
        }

        .pd-bullets {
          margin: 0;
          padding-left: 21px;
        }
        .pd-bullets li {
          font-size: 14px;
          line-height: 21px;
          color: #475569;
        }
        .pd-bullets li::marker { font-size: 0.75em; }

        @media (max-width: 1100px) {
          .pd-preview { transform: scale(0.85); transform-origin: top center; }
        }
        @media (max-width: 990px) {
          .pd-hero h1 { font-size: 44px; line-height: 50px; }
          .pd-preview-stage { margin-top: 64px; height: 240px; }
          .pd-preview { transform: scale(0.62); }
          .pd-intro-grid { grid-template-columns: 1fr; }
          .pd-intro-copy { padding-left: 0; }
          .pd-body-grid { grid-template-columns: 1fr; }
          .pd-side { position: static; max-width: none; margin-bottom: 48px; }
          .pd-media-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pd-media { height: auto; padding: 24px; }
        }
        @media (max-width: 640px) {
          .pd-hero h1 { font-size: 34px; line-height: 40px; }
          .pd-preview { transform: scale(0.4); }
          .pd-preview-stage { height: 160px; }
          .pd-intro h2 { font-size: 30px; line-height: 38px; }
        }
      `}</style>
    </div>
  );
}
