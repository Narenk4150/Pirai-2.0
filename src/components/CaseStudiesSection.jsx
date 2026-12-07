import React from 'react';
import Button from './Button';
import { getCaseStudyById } from '../data/caseStudies';

// Homepage "Selected work": two feature rows, then two half-width cards.
const FEATURED_IDS = ['hiringjet', 'fund-operations-platform', 'crosswood-holidays', 'armx-robotic-scanning'];

function CardMeta({ study }) {
  return (
    <div className="card-top-meta">
      <span className="client-logo-blue">{study.client}</span>
      <span className="category-label-muted">{study.metaLabel || study.industry}</span>
    </div>
  );
}

function CardTags({ study }) {
  return (
    <div className="tag-pills-row">
      {(study.tags || []).map((tag) => (
        <span key={tag} className="tag-pill-blue">{tag}</span>
      ))}
    </div>
  );
}

function CardButton({ id, onSelect }) {
  return (
    <div className="card-btn-wrapper">
      <Button size="hero" variant="type2" className="btn-case-study" onClick={() => onSelect?.(id)}>
        View Case Study
      </Button>
    </div>
  );
}

export default function CaseStudiesSection({ onSelectCaseStudy, onViewAll }) {
  const [row1, row2, ...row3] = FEATURED_IDS.map(getCaseStudyById).filter(Boolean);
  return (
    <section className="case-studies-page-wrapper" id="casestudies">
      <div className="container">
        
        {/* SECTION HEADER ROW — PLACED OUTSIDE THE BOX DIRECTLY ON WHITE PAGE */}
        <div className="section-header-row" data-reveal>
          <div className="header-left">
            {/* Eyebrow pill */}
            <div className="eyetray-badge">
              <span className="dot" />
              <span>Selected work</span>
            </div>

            {/* H2 title with 2nd line blue emphasis */}
            <h2 className="section-h2-title">
              Systems built to be used, <br />
              <span className="blue-accent">not just launched.</span>
            </h2>

            {/* Body text */}
            <p className="header-sub-text">
              A sample of engagements across regulated industries — each one designed around the team that has to run it every day.
            </p>
          </div>

          {/* Button top-right */}
          <div className="header-right">
            <Button size="hero" variant="type2" onClick={onViewAll}>
              View all case study
            </Button>
          </div>
        </div>

        {/* GROUPED CARDS SECTION BOX CONTAINER (1200px width, padding 20px on all sides, box bg #EEF0F4) */}
        <div className="selected-work-outer-container">
          
          {/* THREE DISTINCT ROW LAYOUTS STACKED VERTICALLY WITH 20PX SPACING */}
          <div className="rows-vertical-stack">

            {/* ROW 1 — Full-width card (content left, image right) */}
            {row1 && (
              <div className="row-card row-1-card" data-reveal data-reveal-y="32" data-reveal-duration="0.6">
                <div className="card-content-col">
                  <CardMeta study={row1} />
                  <h3 className="card-h3-title">{row1.cardTitle || row1.title}</h3>
                  <p className="card-body-paragraph">{row1.summary}</p>
                  <CardTags study={row1} />
                  <CardButton id={row1.id} onSelect={onSelectCaseStudy} />
                </div>
                <div className="inset-image-panel">
                  <img src={row1.image} alt={`${row1.client} platform`} className="panel-mockup-img" data-reveal-img="1.05" />
                </div>
              </div>
            )}

            {/* ROW 2 — Full-width card, mirrored (image left, content right) */}
            {row2 && (
              <div className="row-card row-2-card" data-reveal data-reveal-y="32" data-reveal-duration="0.6" data-reveal-delay="0.06">
                <div className="inset-image-panel">
                  <img src={row2.image} alt={`${row2.client} platform`} className="panel-mockup-img" data-reveal-img="1.05" />
                </div>
                <div className="card-content-col">
                  <CardMeta study={row2} />
                  <h3 className="card-h3-title">{row2.cardTitle || row2.title}</h3>
                  <p className="card-body-paragraph">{row2.summary}</p>
                  <CardTags study={row2} />
                  <CardButton id={row2.id} onSelect={onSelectCaseStudy} />
                </div>
              </div>
            )}

            {/* ROW 3 — Two half-width vertical cards */}
            <div className="row-3-grid" data-reveal-stagger="0.1" data-reveal-y="28" data-reveal-duration="0.6">
              {row3.map((study) => (
                <div key={study.id} className="row-card vertical-stack-card" data-reveal-child>
                  <div className="top-image-panel-vertical">
                    <img src={study.image} alt={`${study.client} platform`} className="panel-mockup-img" data-reveal-img="1.05" />
                  </div>
                  <div className="vertical-card-body">
                    <CardMeta study={study} />
                    <h3 className="card-h3-title">{study.cardTitle || study.title}</h3>
                    <CardTags study={study} />
                    <CardButton id={study.id} onSelect={onSelectCaseStudy} />
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

      <style>{`
        .case-studies-page-wrapper {
          padding: 80px 0;
          background-color: #FFFFFF;
        }

        .case-studies-page-wrapper .section-header-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 40px;
          gap: 32px;
        }

        .case-studies-page-wrapper .header-left {
          max-width: 657px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .case-studies-page-wrapper .section-h2-title {
          font-family: 'Poppins', sans-serif;
          font-size: 40px;
          font-weight: 600;
          line-height: 50px;
          color: #0F172A;
          margin: 0;
        }

        .case-studies-page-wrapper .blue-accent {
          color: #3488FF;
        }

        .case-studies-page-wrapper .header-sub-text {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 26px;
          color: #475569;
          max-width: 657px;
          margin: 0;
        }

        .case-studies-page-wrapper .header-right {
          flex-shrink: 0;
          display: flex;
          align-items: flex-end;
        }

        .case-studies-page-wrapper .selected-work-outer-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          background: #EEF0F4;
          border: 1px solid #E2E8F0;
          border-radius: 32px;
          padding: 20px;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.03);
          box-sizing: border-box;
        }

        .case-studies-page-wrapper .rows-vertical-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .case-studies-page-wrapper .row-card {
          background-color: #FFFFFF;
          border-radius: 24px;
          border: 1px solid #E2E8F0;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(15, 23, 42, 0.02);
          box-sizing: border-box;
          transition: box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @media (hover: hover) and (pointer: fine) {
          .case-studies-page-wrapper .row-card:hover {
            box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
          }
        }

        .case-studies-page-wrapper .row-1-card {
          display: flex;
          align-items: stretch;
          height: 500px;
          padding: 20px 20px 20px 24px;
          gap: 20px;
        }

        .case-studies-page-wrapper .row-2-card {
          display: flex;
          align-items: stretch;
          height: 500px;
          padding: 20px 24px 20px 20px;
          gap: 20px;
        }

        .case-studies-page-wrapper .card-content-col {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-start;
          align-self: stretch;
          min-height: 0;
          background: transparent;
          padding: 0;
          gap: 0;
        }

        .case-studies-page-wrapper .inset-image-panel {
          width: 550px;
          height: 460px;
          background-color: #EEF0F4;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          align-self: center;
        }

        .case-studies-page-wrapper .panel-mockup-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transform-origin: center center;
          will-change: transform;
        }

        .case-studies-page-wrapper .card-top-meta {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .case-studies-page-wrapper .client-logo-blue {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #3488FF;
          letter-spacing: 0.5px;
        }

        .case-studies-page-wrapper .client-logo-dark {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #0F172A;
          letter-spacing: 0.5px;
        }

        .case-studies-page-wrapper .category-label-muted {
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #64748B;
        }

        .case-studies-page-wrapper .card-h3-title {
          font-family: 'Poppins', sans-serif;
          font-size: 24px;
          font-weight: 600;
          line-height: 34px;
          color: #0F172A;
          margin: 0 0 12px;
        }

        .case-studies-page-wrapper .card-body-paragraph {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 26px;
          color: #475569;
          margin: 0 0 16px;
        }

        .case-studies-page-wrapper .tag-pills-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          flex-wrap: wrap;
        }

        .case-studies-page-wrapper .tag-pill-blue {
          background-color: #EAF2FF;
          color: #3488FF;
          font-family: 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 6px 14px;
          border-radius: 9999px;
        }

        .case-studies-page-wrapper .card-btn-wrapper {
          margin-top: auto;
          width: auto;
          padding-top: 24px;
        }

        .case-studies-page-wrapper .btn-case-study {
          width: auto;
          min-width: 220px;
        }

        .case-studies-page-wrapper .row-3-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .case-studies-page-wrapper .vertical-stack-card {
          display: flex;
          flex-direction: column;
          height: 640px;
          padding: 20px;
          align-items: stretch;
        }

        .case-studies-page-wrapper .top-image-panel-vertical {
          width: 100%;
          height: 236px;
          background-color: #EEF0F4;
          border-radius: 16px;
          overflow: hidden;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .case-studies-page-wrapper .vertical-card-body {
          padding-top: 24px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          flex: 1;
          min-height: 0;
        }

        @media (max-width: 1100px) {
          .case-studies-page-wrapper .section-header-row {
            flex-direction: column;
            align-items: flex-start;
          }

          .case-studies-page-wrapper .row-1-card,
          .case-studies-page-wrapper .row-2-card {
            height: auto;
            flex-direction: column;
            padding: 24px;
          }

          .case-studies-page-wrapper .row-2-card {
            flex-direction: column-reverse;
          }

          .case-studies-page-wrapper .inset-image-panel,
          .case-studies-page-wrapper .top-image-panel-vertical {
            width: 100%;
            height: 300px;
          }

          .case-studies-page-wrapper .row-3-grid {
            grid-template-columns: 1fr;
          }

          .case-studies-page-wrapper .vertical-stack-card {
            height: auto;
          }
        }
      `}</style>
    </section>
  );
}
