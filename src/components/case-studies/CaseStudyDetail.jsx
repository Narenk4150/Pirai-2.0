import React, { useEffect, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

/* Optional rich blocks a section can carry beyond its heading and body. */
function SectionBlocks({ section }) {
  const paragraphs = section.paragraphs || (section.body ? [section.body] : []);
  const cardCols = section.cardsColumns || 2;
  return (
    <>
      {paragraphs.map((text) => (
        <p key={text.slice(0, 40)}>{text}</p>
      ))}

      {section.stats && (
        <>
          <div className="csd-stats">
            {section.stats.map((stat) => (
              <div key={stat.label} className="csd-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          {section.statsNote && <p className="csd-note">{section.statsNote}</p>}
        </>
      )}

      {section.cards && (
        <>
          {section.cardsLabel && <div className="csd-sublabel">{section.cardsLabel}</div>}
          <div
            className={`csd-cards cols-${cardCols}${section.cardsTone === 'soft' ? ' is-soft' : ''}`}
          >
            {section.cards.map((card, index) => (
              <div key={card.title} className="csd-card">
                {card.tags ? (
                  <div className="csd-card-tags">
                    {card.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                ) : section.cardsNumbered === false ? null : (
                  <span className="csd-card-num">{pad(index + 1)}</span>
                )}
                <h4>{card.title}</h4>
                {card.body ? <p>{card.body}</p> : null}
              </div>
            ))}
          </div>
        </>
      )}

      {section.groups && section.groupsPosition !== 'end' && (
        <>
          {section.groupsLabel && <div className="csd-sublabel">{section.groupsLabel}</div>}
          <div className={`csd-groups cols-${section.groupsColumns || 3}`}>
            {section.groups.map((group) => (
              <div key={group.title} className="csd-group">
                <h4>{group.title}</h4>
                <ul>
                  {group.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {section.layers && (
        <figure className="csd-arch">
          <div className="csd-arch-frame">
            {section.layers.map((layer, index) => (
              <React.Fragment key={layer.label}>
                {index > 0 && <div className="csd-arch-arrow" aria-hidden="true" />}
                {layer.primary ? (
                  <div className="csd-arch-users">
                    <strong>{layer.label}</strong>
                    <span>{layer.items[0].title}</span>
                  </div>
                ) : (
                  <div className="csd-arch-layer">
                    <div className="csd-arch-label">{layer.label}</div>
                    <div className="csd-arch-items">
                      {layer.items.map((item) => (
                        <div
                          key={item.title}
                          className={`csd-arch-item${item.primary ? ' is-primary' : ''}`}
                        >
                          <strong>{item.title}</strong>
                          {item.body && <span>{item.body}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          {section.layersNote && <figcaption>{section.layersNote}</figcaption>}
        </figure>
      )}

      {section.workflows && (
        <div className="csd-workflows">
          {section.workflowsHeading && <h4 className="csd-subheading">{section.workflowsHeading}</h4>}
          {section.workflowsLead && <p>{section.workflowsLead}</p>}
          <div className={`csd-cards cols-${section.workflowsColumns || 2}`}>
            {section.workflows.map((flow, index) => (
              <div key={flow.title} className="csd-card csd-flow">
                <div className="csd-flow-head">
                  <span className="csd-flow-letter">{String.fromCharCode(65 + index)}</span>
                  <h4>{flow.title}</h4>
                </div>
                <ol>
                  {flow.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {section.table && (
        <>
          {section.table.label && <div className="csd-sublabel">{section.table.label}</div>}
          <div className="csd-table-wrap">
            <table className="csd-table">
              <thead>
                <tr>
                  {section.table.head.map((cell) => (
                    <th key={cell}>{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {section.checklist && (
        <>
          {section.checklistLabel && <div className="csd-sublabel">{section.checklistLabel}</div>}
          <ul className={`csd-checklist${section.checklistColumns === 1 ? ' cols-1' : ''}`}>
            {section.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {section.chips && (
        <>
          {section.chipsLabel && <div className="csd-sublabel">{section.chipsLabel}</div>}
          <div className="csd-chips">
            {section.chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        </>
      )}

      {section.phases && (
        <ol className="csd-phases">
          {section.phases.map((phase, index) => (
            <li key={phase.title}>
              <span className="csd-phase-num">{index + 1}</span>
              <div>
                <span className="csd-phase-label">{section.phasesLabel || 'Phase'} {index + 1}</span>
                <h4>{phase.title}</h4>
                <p>{phase.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {(section.paragraphsAfter || []).map((text) => (
        <p key={text.slice(0, 40)} className="csd-after">{text}</p>
      ))}

      {section.groups && section.groupsPosition === 'end' && (
        <>
          {section.groupsLabel && <div className="csd-sublabel">{section.groupsLabel}</div>}
          <div className={`csd-groups cols-${section.groupsColumns || 3}`}>
            {section.groups.map((group) => (
              <div key={group.title} className="csd-group">
                <h4>{group.title}</h4>
                <ul>
                  {group.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {section.gallery && (
        <div className="csd-gallery">
          {section.gallery.map((shot) => (
            <figure key={shot.src} className={shot.wide ? 'is-wide' : undefined}>
              <img src={shot.src} alt={shot.caption || ''} loading="lazy" decoding="async" />
              {shot.caption && <figcaption>{shot.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {section.note && <p className="csd-note">{section.note}</p>}
      {section.callout && <blockquote className="csd-callout">{section.callout}</blockquote>}
      {section.footnote && <p>{section.footnote}</p>}
    </>
  );
}

export default function CaseStudyDetail({ study }) {
  const [activeSection, setActiveSection] = useState(study.sections?.[0]?.id || '');

  useEffect(() => {
    const sections = study.sections || [];
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id.replace('section-', ''));
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.2, 0.5, 0.8] }
    );

    sections.forEach((section) => {
      const el = document.getElementById(`section-${section.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [study]);

  const titleParts = study.titleAccent
    ? study.title.split(study.titleAccent)
    : [study.title, ''];

  return (
    <article className="csd">
      <section className="csd-hero">
        <div className="container">
          <div className="section-pill">
            <span className="dot" />
            <span>{study.metaLabel || `${study.industry} / ${study.capability}`}</span>
          </div>
          <h1>
            {titleParts[0]}
            {study.titleAccent && (
              <span className="accent-italic">{study.titleAccent}</span>
            )}
            {titleParts[1]}
          </h1>
          <p className="csd-lead">{study.lead || study.summary}</p>

          <div className="csd-meta">
            <div>
              <span>Industry</span>
              <strong>{study.industry}</strong>
            </div>
            <div className="meta-line" />
            <div>
              <span>{study.capabilityLabel || 'Capability'}</span>
              <strong>{study.capability}</strong>
            </div>
            <div className="meta-line" />
            <div>
              <span>Engagement</span>
              <strong>{study.engagement}</strong>
            </div>
            <div className="meta-line" />
            <div>
              <span>{study.productLabel || 'Product'}</span>
              <strong>{study.product}</strong>
            </div>
          </div>

          {study.heroStats && (
            <div className="csd-stats csd-hero-stats">
              {study.heroStats.map((stat) => (
                <div key={stat.label} className="csd-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="csd-hero-media">
            <img src={study.image} alt={`${study.client} platform`} />
          </div>

          {study.lifecycle && (
            <div className="csd-lifecycle">
              <div className="csd-lifecycle-head">
                <strong>{study.lifecycle.title}</strong>
                {study.lifecycle.note && <span>{study.lifecycle.note}</span>}
              </div>
              <ol style={{ '--steps': study.lifecycle.steps.length }}>
                {study.lifecycle.steps.map((step, index) => (
                  <li key={step}>
                    <span className="csd-life-dot">{index + 1}</span>
                    <span className="csd-life-label">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <section className="csd-intro">
        <div className="container csd-intro-grid">
          <div>
            <h2>{study.introTitle || study.cardTitle || study.title}</h2>
            {(Array.isArray(study.introBody)
              ? study.introBody
              : [study.introBody || study.summary]
            ).map((text) => (
              <p key={text.slice(0, 40)}>{text}</p>
            ))}
          </div>
          <aside className="csd-services">
            <div className="services-label">Services</div>
            <ul>
              {(study.services || []).map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="csd-body">
        <div className="container csd-body-grid">
          <nav className="csd-contents" aria-label="Case study sections">
            <div className="contents-label">Contents</div>
            <ul>
              {(study.sections || []).map((section) => (
                <li key={section.id}>
                  <a
                    href={`#section-${section.id}`}
                    className={activeSection === section.id ? 'active' : ''}
                    onClick={() => setActiveSection(section.id)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="csd-sections">
            {(study.sections || []).map((section) => (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className="csd-section"
              >
                <div className="section-eyebrow">{section.eyebrow}</div>
                <h3>{section.heading}</h3>
                <SectionBlocks section={section} />
              </section>
            ))}
            {study.closing && (
              <section className="csd-section csd-closing">
                <div className="section-eyebrow">{study.closing.eyebrow}</div>
                <h3>{study.closing.heading}</h3>
                {study.closing.paragraphs.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
              </section>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .csd-hero {
          padding: 140px 0 40px;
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
          margin-bottom: 24px;
        }
        .section-pill .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }
        .csd-hero h1 {
          margin: 0 0 20px;
          max-width: 900px;
          font-size: 48px;
          line-height: 60px;
          font-weight: 600;
          color: var(--heading);
        }
        .csd-hero .accent-italic {
          color: var(--primary);
          font-style: italic;
          font-weight: 500;
        }
        .csd-lead {
          margin: 0 0 36px;
          max-width: 780px;
          font-size: 16px;
          line-height: 26px;
          color: var(--body);
        }
        .csd-meta {
          display: grid;
          grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
          gap: 16px;
          align-items: start;
          margin-bottom: 40px;
        }
        .csd-meta span {
          display: block;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--body);
          margin-bottom: 8px;
        }
        .csd-meta strong {
          display: block;
          font-size: 15px;
          font-weight: 600;
          color: var(--heading);
          line-height: 22px;
        }
        .meta-line {
          width: 1px;
          min-height: 48px;
          background: var(--border);
        }
        .csd-hero-media {
          border-radius: 28px;
          overflow: hidden;
          background: #EEF0F4;
          aspect-ratio: 16 / 9;
        }
        .csd-hero-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .csd-intro {
          padding: 64px 0;
          background: #FFFFFF;
        }
        .csd-intro-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 260px;
          gap: 48px;
          align-items: start;
        }
        .csd-intro h2 {
          margin: 0 0 16px;
          font-size: 36px;
          line-height: 46px;
          font-weight: 600;
          color: var(--heading);
        }
        .csd-intro p {
          margin: 0;
          font-size: 16px;
          line-height: 28px;
          color: var(--body);
        }
        .csd-services .services-label,
        .csd-contents .contents-label {
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #94A3B8;
          margin-bottom: 16px;
        }
        .csd-services ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .csd-services li {
          position: relative;
          padding-left: 18px;
          font-size: 15px;
          color: var(--heading);
        }
        .csd-services li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 7px;
          width: 8px;
          height: 8px;
          border-radius: 2px;
          background: var(--primary);
        }
        .csd-body {
          padding: 24px 0 80px;
          background: #FFFFFF;
        }
        .csd-body-grid {
          display: grid;
          grid-template-columns: 220px minmax(0, 1fr);
          gap: 48px;
          align-items: start;
        }
        .csd-contents {
          position: sticky;
          top: 110px;
        }
        .csd-contents ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .csd-contents a {
          display: block;
          padding-left: 14px;
          border-left: 2px solid transparent;
          color: #94A3B8;
          text-decoration: none;
          font-size: 14px;
          line-height: 20px;
        }
        .csd-contents a.active {
          border-left-color: var(--primary);
          color: var(--heading);
          font-weight: 500;
        }
        .csd-sections {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .csd-section {
          padding-bottom: 40px;
          border-bottom: 1px solid var(--border);
        }
        .csd-section:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .section-eyebrow {
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 12px;
        }
        .csd-section h3 {
          margin: 0 0 14px;
          font-size: 28px;
          line-height: 36px;
          font-weight: 600;
          color: var(--heading);
        }
        .csd-section p {
          margin: 0;
          font-size: 16px;
          line-height: 28px;
          color: var(--body);
        }
        .csd-intro p + p,
        .csd-section p + p { margin-top: 14px; }

        /* Lifecycle strip under the hero image */
        .csd-lifecycle {
          margin-top: 28px;
          padding: 28px 32px 30px;
          border: 1px solid var(--border);
          border-radius: 20px;
          background: #FFFFFF;
        }
        .csd-lifecycle-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
          margin-bottom: 24px;
        }
        .csd-lifecycle-head strong { font-size: 17px; font-weight: 500; color: var(--heading); }
        .csd-lifecycle-head span { font-size: 13px; color: #94A3B8; }
        .csd-lifecycle ol {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(var(--steps, 7), minmax(0, 1fr));
          position: relative;
        }
        .csd-lifecycle li {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
        }
        .csd-lifecycle li + li::before {
          content: '';
          position: absolute;
          top: 19px;
          right: 50%;
          width: 100%;
          height: 2px;
          background: #BFD6FF;
          z-index: 0;
        }
        .csd-life-dot {
          position: relative;
          z-index: 1;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--primary);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
        }
        .csd-life-label { font-size: 13px; line-height: 18px; color: var(--heading); padding: 0 4px; }

        /* Rich section blocks */
        .csd-sublabel {
          margin: 28px 0 14px;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 600;
        }
        .csd-subheading { margin: 36px 0 10px; font-size: 22px; line-height: 30px; font-weight: 600; color: var(--heading); }
        .csd-groups {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin: 24px 0;
        }
        .csd-group {
          padding: 22px 20px;
          border: 1px solid var(--border);
          border-radius: 16px;
        }
        .csd-group h4, .csd-card h4 {
          margin: 0 0 12px;
          font-size: 17px;
          line-height: 24px;
          font-weight: 600;
          color: var(--heading);
        }
        .csd-group ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .csd-group li {
          position: relative;
          padding-left: 16px;
          font-size: 14px;
          line-height: 21px;
          color: var(--body);
        }
        .csd-group li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 7px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }
        .csd-cards { display: grid; gap: 16px; margin-top: 20px; }
        .csd-cards.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .csd-cards.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .csd-card {
          padding: 22px 22px 24px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: #FFFFFF;
          transition: border-color .25s ease, transform .25s ease;
        }
        .csd-card:hover { border-color: #BFD6FF; transform: translateY(-2px); }
        .csd-cards.is-soft .csd-card { background: #F4F8FF; border-color: #E1ECFF; }
        .csd-section .csd-card p { font-size: 14px; line-height: 22px; }
        .csd-card-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 32px;
          height: 28px;
          margin-bottom: 14px;
          border-radius: 8px;
          background: #EAF2FF;
          color: var(--primary);
          font-size: 13px;
          font-weight: 700;
        }
        .csd-card-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
        .csd-card-tags span {
          padding: 3px 10px;
          border-radius: 999px;
          background: #EAF2FF;
          color: var(--primary);
          font-size: 12px;
          font-weight: 500;
        }
        .csd-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin: 24px 0 10px;
          border: 1px solid #E1ECFF;
          border-radius: 18px;
          background: #F4F8FF;
          overflow: hidden;
        }
        .csd-stat { padding: 22px 22px 24px; }
        .csd-stat + .csd-stat { border-left: 1px solid #E1ECFF; }
        .csd-stat strong { display: block; margin-bottom: 8px; font-size: 44px; line-height: 48px; font-weight: 700; color: var(--primary); }
        .csd-stat span { display: block; font-size: 14px; line-height: 20px; color: var(--heading); }
        .csd-section .csd-note, .csd-arch figcaption { margin-top: 8px; font-size: 13px; font-style: italic; color: #94A3B8; }

        .csd-arch { margin: 24px 0 0; }
        .csd-arch-frame {
          padding: 20px;
          border: 1px solid var(--border);
          border-radius: 20px;
          background: #F7FAFF;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0 12px;
        }
        .csd-arch-users, .csd-arch-arrow { grid-column: 1 / -1; }
        .csd-arch-users {
          padding: 14px 16px;
          border-radius: 12px;
          background: var(--primary);
          color: #FFFFFF;
          text-align: center;
        }
        .csd-arch-users strong { display: block; font-size: 15px; font-weight: 500; }
        .csd-arch-users span { font-size: 12px; opacity: .9; }
        .csd-arch-arrow { height: 22px; position: relative; }
        .csd-arch-arrow::after {
          content: '';
          position: absolute;
          left: 50%;
          top: 7px;
          border: 6px solid transparent;
          border-top: 7px solid var(--primary);
          transform: translateX(-50%);
        }
        .csd-arch-layer {
          grid-column: 1 / -1;
          padding: 14px;
          border: 1.5px dashed #BFD6FF;
          border-radius: 14px;
        }
        /* The last three layers sit side by side, as in the source diagram. */
        .csd-arch-frame > .csd-arch-layer:nth-last-child(-n+5) { grid-column: auto; }
        .csd-arch-frame > .csd-arch-arrow:nth-last-child(-n+4):not(:nth-last-child(6)) { display: none; }
        .csd-arch-label {
          margin-bottom: 10px;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--primary);
        }
        .csd-arch-items { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; }
        .csd-arch-item {
          padding: 10px 12px;
          border: 1px solid #DCE6F5;
          border-radius: 10px;
          background: #FFFFFF;
          text-align: center;
        }
        .csd-arch-item strong { display: block; font-size: 14px; font-weight: 500; color: var(--heading); }
        .csd-arch-item span { display: block; margin-top: 2px; font-size: 12px; line-height: 16px; color: #64748B; }
        .csd-arch-item.is-primary { background: var(--primary); border-color: var(--primary); }
        .csd-arch-item.is-primary strong, .csd-arch-item.is-primary span { color: #FFFFFF; }

        .csd-flow-head { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
        .csd-flow-head h4 { margin: 0; }
        .csd-flow-letter {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: var(--primary);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 600;
        }
        .csd-flow ol { list-style: none; counter-reset: step; margin: 0; padding: 0; display: grid; gap: 10px; }
        .csd-flow li {
          counter-increment: step;
          position: relative;
          padding-left: 30px;
          font-size: 14px;
          line-height: 21px;
          color: var(--body);
        }
        .csd-flow li::before {
          content: counter(step);
          position: absolute;
          left: 0;
          top: 0;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #EAF2FF;
          color: var(--primary);
          font-size: 11px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .csd-table-wrap { overflow-x: auto; }
        .csd-table { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 21px; }
        .csd-table thead th {
          padding: 12px 16px;
          background: #F4F8FF;
          text-align: left;
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-weight: 500;
          color: #64748B;
        }
        .csd-table tbody th, .csd-table td { padding: 14px 16px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
        .csd-table tbody th { width: 34%; font-weight: 600; color: var(--heading); }
        .csd-table td { color: var(--body); }

        .csd-checklist {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 24px;
        }
        .csd-checklist li {
          position: relative;
          padding-left: 26px;
          font-size: 15px;
          line-height: 22px;
          color: var(--body);
        }
        .csd-checklist li::before {
          content: '';
          position: absolute;
          left: 2px;
          top: 4px;
          width: 12px;
          height: 7px;
          border-left: 2px solid var(--primary);
          border-bottom: 2px solid var(--primary);
          transform: rotate(-45deg);
        }
        .csd-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .csd-chips span {
          padding: 7px 14px;
          border-radius: 999px;
          background: #EAF2FF;
          color: var(--primary);
          font-size: 13px;
          font-weight: 500;
        }

        .csd-phases {
          list-style: none;
          margin: 24px 0 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px 32px;
        }
        .csd-phases li { display: flex; gap: 16px; }
        .csd-phase-num {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border: 1.5px solid var(--primary);
          border-radius: 50%;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
        }
        .csd-phase-label { display: block; margin-bottom: 4px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #94A3B8; }
        .csd-phases h4 { margin: 0 0 8px; font-size: 17px; line-height: 24px; font-weight: 600; color: var(--heading); }
        .csd-section .csd-phases p { font-size: 14px; line-height: 22px; }

        .csd-cards.cols-1 { grid-template-columns: 1fr; }
        .csd-groups.cols-1 { grid-template-columns: 1fr; }
        .csd-groups.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .csd-checklist.cols-1 { grid-template-columns: 1fr; }
        .csd-section p.csd-after { margin-top: 16px; }
        .csd-stats.csd-hero-stats { margin: 0 0 32px; }
        .csd-stats { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }
        .csd-card-tags + h4 { margin-top: 0; }
        .csd-gallery {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin-top: 24px;
        }
        .csd-gallery figure { margin: 0; }
        .csd-gallery figure.is-wide { grid-column: 1 / -1; }
        .csd-gallery img {
          display: block;
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: 16px;
          border: 1px solid var(--border);
          background: #FFFFFF;
        }
        .csd-gallery figure.is-wide img { aspect-ratio: 16 / 8; }
        .csd-gallery figcaption { margin-top: 8px; font-size: 13px; color: #94A3B8; }
        @media (max-width: 700px) { .csd-gallery { grid-template-columns: 1fr; } }

        .csd-callout {
          margin: 24px 0 0;
          padding: 20px 24px;
          border-left: 3px solid var(--primary);
          border-radius: 0 14px 14px 0;
          background: #F4F8FF;
          font-size: 17px;
          line-height: 27px;
          font-weight: 500;
          color: var(--heading);
        }

        @media (max-width: 1100px) {
          .csd-lifecycle ol { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 20px; }
          .csd-lifecycle li:nth-child(5)::before { display: none; }
          .csd-groups, .csd-cards.cols-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .csd-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .csd-stat:nth-child(3) { border-left: none; }
          .csd-stat:nth-child(n+3) { border-top: 1px solid #E1ECFF; }
        }
        @media (max-width: 700px) {
          .csd-lifecycle ol { grid-template-columns: 1fr; }
          .csd-lifecycle li { flex-direction: row; text-align: left; }
          .csd-lifecycle li + li::before { display: none; }
          .csd-groups, .csd-cards.cols-2, .csd-cards.cols-3, .csd-checklist, .csd-phases, .csd-arch-frame { grid-template-columns: 1fr; }
          .csd-arch-frame > .csd-arch-layer:nth-last-child(-n+5) { grid-column: 1 / -1; margin-top: 8px; }
        }

        @media (max-width: 900px) {
          .csd-hero h1 {
            font-size: 34px;
            line-height: 44px;
          }
          .csd-meta,
          .csd-intro-grid,
          .csd-body-grid {
            grid-template-columns: 1fr;
          }
          .meta-line {
            display: none;
          }
          .csd-contents {
            position: static;
          }
          .csd-contents ul {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 8px;
          }
          .csd-contents a {
            border: 1px solid var(--border);
            border-radius: 999px;
            padding: 8px 12px;
          }
          .csd-contents a.active {
            border-color: var(--primary);
            background: #EAF2FF;
          }
        }
      `}</style>
    </article>
  );
}
