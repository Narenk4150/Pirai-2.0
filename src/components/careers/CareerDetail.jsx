import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../Button';
import { CAREER_META_ICONS } from '../../data/careers';

export default function CareerDetail({ job, onApply }) {
  return (
    <article className="career-detail">
      <section className="cd-hero">
        <div className="container cd-grid">
          <div className="cd-department">{job.department}</div>
          <div className="cd-main">
            <h1>{job.title}</h1>
            <div className="cd-meta">
              <span>
                <img src={CAREER_META_ICONS.location} alt="" width={16} height={16} />
                {job.detailLocation || job.location}
              </span>
              <span>
                <img src={CAREER_META_ICONS.experience} alt="" width={16} height={16} />
                {job.detailExperience || job.experience}
              </span>
            </div>
            <Button variant="type2" size="hero" onClick={onApply}>
              Apply Now
            </Button>
          </div>
        </div>
      </section>

      <section className="cd-body">
        <div className="container cd-grid">
          <div aria-hidden="true" />
          <div className="cd-content">
          <div className="cd-block">
            <h2>About the Role</h2>
            <p>{job.about}</p>
          </div>

          <div className="cd-block">
            <h2>Key Responsibilities</h2>
            <ul>
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cd-block">
            <h2>Required Skills & Qualifications</h2>
            <ul>
              {job.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {job.preferred?.length > 0 && (
            <div className="cd-block">
              <h2>Preferred Qualifications</h2>
              <ul>
                {job.preferred.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="cd-actions">
            <Button variant="type2" size="hero" onClick={onApply}>
              Apply Now
            </Button>
            <Link to="/careers#open-positions" className="cd-other">
              See other Openings
            </Link>
          </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Two columns, as on the jobs list: department | title + content. */
        .cd-grid {
          display: grid;
          grid-template-columns: 305px minmax(0, 1fr);
          column-gap: 0;
        }
        .cd-hero {
          padding: 200px 0 38px;
          background: #FFFFFF;
          border-bottom: 1px solid #EEF1F5;
        }
        .cd-department {
          padding-top: 6px;
          color: var(--primary);
          font-size: 16px;
          line-height: 22px;
          font-weight: 400;
        }
        .cd-hero h1 {
          max-width: 560px;
          margin: 0 0 40px;
          font-size: 64px;
          line-height: 76px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .cd-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 48px;
          margin-bottom: 32px;
          color: #94A3B8;
          font-size: 14px;
          line-height: 20px;
        }
        .cd-meta span {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .cd-meta img {
          width: 16px;
          height: 16px;
          object-fit: contain;
          flex-shrink: 0;
        }
        .cd-body {
          padding: 52px 0 40px;
          background: #FFFFFF;
        }
        .cd-content {
          max-width: 800px;
        }
        .cd-block {
          margin-bottom: 52px;
        }
        .cd-block h2 {
          margin: 0 0 18px;
          font-size: 20px;
          line-height: 28px;
          font-weight: 500;
          color: var(--heading);
        }
        .cd-block p,
        .cd-block li {
          font-size: 15px;
          line-height: 24px;
          color: #475569;
        }
        .cd-block p {
          margin: 0;
        }
        .cd-block ul {
          margin: 0;
          padding-left: 22px;
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .cd-block li::marker {
          color: #475569;
          font-size: 0.8em;
        }
        .cd-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 24px;
          padding-top: 0;
        }
        .cd-other {
          color: var(--primary);
          font-size: 16px;
          font-weight: 400;
          text-decoration: none;
        }
        .cd-other:hover {
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        @media (max-width: 990px) {
          .cd-grid {
            grid-template-columns: 1fr;
          }
          .cd-grid > [aria-hidden="true"] {
            display: none;
          }
          .cd-department {
            margin-bottom: 12px;
          }
          .cd-hero {
            padding-top: 150px;
          }
        }
        @media (max-width: 768px) {
          .cd-hero h1 {
            font-size: 38px;
            line-height: 46px;
            margin-bottom: 24px;
          }
        }
      `}</style>
    </article>
  );
}
