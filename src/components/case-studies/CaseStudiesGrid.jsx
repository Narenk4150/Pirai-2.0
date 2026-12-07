import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../Button';
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
  getCategoryCounts,
} from '../../data/caseStudies';

const PAGE_SIZE = 6;

export default function CaseStudiesGrid() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const counts = useMemo(() => getCategoryCounts(), []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All Projects') return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === activeCategory);
  }, [activeCategory]);

  const visible = filtered.slice(0, visibleCount);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className="cs-grid-section">
      <div className="container">
        <div className="section-pill">
          <span className="dot" />
          <span>Case Studies</span>
        </div>
        <h2>
          Explore our <span className="blue-accent">work.</span>
        </h2>

        <div className="cs-filters" role="group" aria-label="Filter case studies">
          {CASE_STUDY_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            const count = String(counts[category] ?? 0).padStart(2, '0');
            return (
              <button
                key={category}
                type="button"
                className={`cs-filter ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleCategory(category)}
              >
                {category} <span className="cs-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <p className="cs-count">
          Showing {visible.length} of {filtered.length} case studies
        </p>

        <div className="cs-grid">
          {visible.map((study) => (
            <article key={study.id} className="cs-card">
              <Link to={`/case-studies/${study.id}`} className="cs-card-media">
                <img src={study.image} alt="" loading="lazy" decoding="async" />
              </Link>
              <div className="cs-card-body">
                <div className="cs-card-meta">
                  <span className="cs-client">{study.client}</span>
                  <span className="cs-meta-label">{study.metaLabel || `${study.industry} • ${study.capability}`}</span>
                </div>
                <h3>
                  <Link to={`/case-studies/${study.id}`}>{study.cardTitle || study.title}</Link>
                </h3>
                <p>{study.summary}</p>
                <div className="cs-tags">
                  {study.tags.slice(0, 2).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link to={`/case-studies/${study.id}`} className="cs-card-link">
                  View Case Study <ArrowRight size={20} strokeWidth={2} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="cs-empty">
            <h3>No published case studies here yet</h3>
            <p>We’re preparing examples for this solution area.</p>
            <Button variant="type2" size="hero" onClick={() => handleCategory('All Projects')}>
              Show all projects
            </Button>
          </div>
        )}

        {visible.length < filtered.length && (
          <div className="cs-load-more">
            <button
              type="button"
              className="cs-load-more-btn"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Load More Project
            </button>
            <span className="cs-load-more-count">
              {filtered.length - visible.length} More
            </span>
          </div>
        )}
      </div>

      <style>{`
        .cs-grid-section {
          padding: 40px 0 80px;
          background: #FFFFFF;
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
          margin-bottom: 20px;
        }
        .section-pill .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }
        .cs-grid-section h2 {
          margin: 0 0 32px;
          font-size: 48px;
          line-height: 58px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .cs-grid-section .blue-accent {
          color: var(--primary);
          font-weight: 600;
        }

        /* Filter chips: label + round count badge. */
        .cs-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 14px 16px;
          margin-bottom: 36px;
        }
        .cs-filter {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 40px;
          padding: 0 6px 0 16px;
          border: 1.5px solid #E2E8F0;
          background: #FFFFFF;
          color: #64748B;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
        }
        .cs-filter:hover {
          border-color: #BFD6FF;
          color: var(--heading);
        }
        .cs-filter-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 28px;
          height: 28px;
          padding: 0 6px;
          box-sizing: border-box;
          border-radius: 999px;
          background: #E8EDF4;
          color: #475569;
          font-size: 12px;
          font-weight: 500;
        }
        .cs-filter.active {
          background: var(--primary);
          border-color: var(--primary);
          color: #FFFFFF;
        }
        .cs-filter.active .cs-filter-count {
          background: rgba(255, 255, 255, 0.28);
          color: #FFFFFF;
        }

        .cs-count {
          margin: 0 0 40px;
          font-size: 14px;
          color: #94A3B8;
        }

        /* Cards: image on top, copy below; title 2 lines, summary 3 lines,
           "View Case Study" pinned to the bottom so links line up. */
        .cs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 56px 36px;
        }
        .cs-card {
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
          border-radius: 20px;
          overflow: hidden;
        }
        .cs-card-media {
          display: block;
          overflow: hidden;
          background: #EEF0F4;
          aspect-ratio: 4 / 3;
          border-radius: 20px;
        }
        .cs-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cs-card:hover .cs-card-media img {
          transform: scale(1.03);
        }
        .cs-card-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding-top: 40px;
        }
        .cs-card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }
        .cs-client {
          font-size: 14px;
          font-weight: 600;
          color: var(--heading);
        }
        .cs-meta-label {
          font-size: 12px;
          color: #94A3B8;
          text-align: right;
        }
        .cs-card h3 {
          margin: 0 0 18px;
          font-size: 24px;
          line-height: 36px;
          font-weight: 500;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .cs-card h3 a {
          color: var(--heading);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cs-card h3 a:hover {
          color: var(--primary);
        }
        .cs-card p {
          margin: 0 0 20px;
          font-size: 14px;
          line-height: 21px;
          color: #94A3B8;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .cs-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 48px;
        }
        .cs-tags span {
          display: inline-flex;
          align-items: center;
          height: 28px;
          padding: 0 10px;
          border-radius: 999px;
          background: #EAF2FF;
          color: var(--primary);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.01em;
          text-transform: uppercase;
        }
        .cs-card-link {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-top: auto;
          padding-bottom: 4px;
          color: var(--primary);
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          align-self: flex-start;
        }
        .cs-card-link svg {
          transition: transform 0.25s ease;
        }
        .cs-card-link:hover svg {
          transform: translateX(4px);
        }

        /* Load more: outlined pill + muted remaining count. */
        .cs-load-more {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 64px;
        }
        .cs-load-more-btn {
          height: 54px;
          padding: 0 26px;
          border: 1.5px solid #E2E8F0;
          border-radius: 999px;
          background: #FFFFFF;
          color: var(--heading);
          font-family: inherit;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .cs-load-more-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        .cs-load-more-count {
          font-size: 14px;
          font-weight: 500;
          color: #94A3B8;
        }
        .cs-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          margin-top: 40px;
          text-align: center;
        }
        .cs-empty h3 {
          margin: 0;
          color: var(--heading);
        }
        .cs-empty p {
          margin: 0;
          color: var(--body);
        }
        @media (max-width: 1100px) {
          .cs-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 700px) {
          .cs-grid {
            grid-template-columns: 1fr;
          }
          .cs-grid-section h2 {
            font-size: 32px;
            line-height: 40px;
          }
        }
      `}</style>
    </section>
  );
}
