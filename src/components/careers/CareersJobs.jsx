import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Button from '../Button';
import { CAREER_META_ICONS, JOB_OPENINGS } from '../../data/careers';

const FILTERS = [
  { id: 'all', label: 'All Opportunities' },
  { id: 'full-time', label: 'Full-time' },
  { id: 'internship', label: 'Internship' },
];

export default function CareersJobs() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOB_OPENINGS.filter((job) => {
      const type = (job.employmentType || 'full-time').toLowerCase();
      if (filter !== 'all' && type !== filter) return false;
      if (!q) return true;
      return [job.title, job.shortTitle, job.department, job.location, job.experience, job.detailLocation]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, filter]);

  return (
    <section className="careers-jobs" id="open-positions">
      <div className="container">
        <div className="jobs-header">
          <div className="section-pill">
            <span className="dot" />
            <span>Career Opportunities</span>
          </div>
          <h2>
            <span className="blue-accent">Find the opportunity</span>{' '}
            <span className="jobs-title-line">that moves you forward.</span>
          </h2>
        </div>

        <div className="jobs-toolbar">
          <form
            className="jobs-search"
            onSubmit={(event) => event.preventDefault()}
          >
            <Search size={20} strokeWidth={1.75} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by job titles, Skill or Keyword"
              aria-label="Search open positions"
            />
          </form>

          <div className="jobs-filters" role="tablist" aria-label="Opportunity type">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`jobs-filter${filter === item.id ? ' is-active' : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="jobs-list">
          {filtered.map((job) => (
            <article key={job.id} className="job-row">
              <div className="job-category">{job.department}</div>
              <div className="job-copy">
                <h3>{job.title}</h3>
                <div className="job-meta">
                  <span>
                    <img src={CAREER_META_ICONS.location} alt="" width={18} height={18} />
                    {job.detailLocation || job.location}
                  </span>
                  <span>
                    <img src={CAREER_META_ICONS.experience} alt="" width={18} height={18} />
                    {job.detailExperience || job.experience}
                  </span>
                </div>
              </div>
              <div className="job-action">
                <Button
                  variant="type2"
                  size="hero"
                  onClick={() => navigate(`/careers/${job.id}`)}
                >
                  Apply Now
                </Button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="jobs-empty">
            <h3>No matching roles right now</h3>
            <p>Try another keyword or filter, or submit your profile and we’ll stay in touch.</p>
          </div>
        )}
      </div>

      <style>{`
        .careers-jobs {
          padding: 40px 0 80px;
          background: #FFFFFF;
        }
        .jobs-header {
          margin-bottom: 52px;
          max-width: 900px;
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
        .jobs-header h2 {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          font-size: 56px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .jobs-header .blue-accent {
          color: var(--primary);
        }

        /* Toolbar: wide rounded search + segmented type filter. */
        .jobs-toolbar {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 36px;
        }
        .jobs-search {
          flex: 1 1 auto;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 14px;
          height: 54px;
          padding: 0 24px;
          border: 1.5px solid #E8ECF2;
          border-radius: 999px;
          background: #FFFFFF;
          color: #94A3B8;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .jobs-search:focus-within {
          border-color: #9EC5FF;
          box-shadow: 0 0 0 4px rgba(52, 136, 255, 0.08);
        }
        .jobs-search input {
          flex: 1;
          min-width: 0;
          border: 0;
          outline: none;
          font: inherit;
          font-size: 15px;
          color: var(--heading);
          background: transparent;
        }
        .jobs-search input::placeholder {
          color: #94A3B8;
        }
        .jobs-filters {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 2px;
          height: 54px;
          padding: 3px;
          box-sizing: border-box;
          border-radius: 999px;
          background: #FFFFFF;
          border: 1.5px solid #E8ECF2;
        }
        .jobs-filter {
          appearance: none;
          border: 0;
          background: transparent;
          color: #94A3B8;
          font-family: 'Poppins', sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1;
          height: 100%;
          padding: 0 18px;
          border-radius: 999px;
          cursor: pointer;
          white-space: nowrap;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .jobs-filter:hover {
          color: var(--heading);
        }
        .jobs-filter.is-active {
          background: var(--primary);
          color: #FFFFFF;
        }

        /* Rows: category | title + meta | Apply button. */
        .jobs-list {
          display: flex;
          flex-direction: column;
        }
        .job-row {
          display: grid;
          grid-template-columns: 160px minmax(0, 1fr) auto;
          column-gap: 24px;
          align-items: start;
          padding: 36px 0 34px;
          border-bottom: 1px solid #EEF1F5;
        }
        .job-row:last-child {
          border-bottom: 1px solid #EEF1F5;
        }
        .job-category {
          padding-top: 4px;
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 22px;
          font-weight: 400;
          color: var(--primary);
        }
        .job-copy h3 {
          margin: 0 0 40px;
          font-family: 'Poppins', sans-serif;
          font-size: 22px;
          line-height: 30px;
          font-weight: 400;
          color: var(--heading);
        }
        .job-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 48px;
          color: #94A3B8;
          font-size: 15px;
          line-height: 22px;
        }
        .job-meta span {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .job-meta img {
          width: 18px;
          height: 18px;
          object-fit: contain;
          flex-shrink: 0;
        }
        .job-action {
          justify-self: end;
          align-self: center;
        }
        .jobs-empty {
          text-align: center;
          padding: 40px 0;
          color: var(--body);
        }
        .jobs-empty h3 {
          margin: 0 0 8px;
          color: var(--heading);
        }
        @media (max-width: 900px) {
          .jobs-header h2 {
            font-size: 32px;
            line-height: 40px;
          }
          .jobs-toolbar {
            flex-direction: column;
            align-items: stretch;
          }
          .job-row {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 24px 0;
          }
          .job-copy h3 {
            margin-bottom: 14px;
          }
          .job-action {
            justify-self: start;
          }
          .jobs-filters {
            width: 100%;
            overflow-x: auto;
          }
        }
      `}</style>
    </section>
  );
}
