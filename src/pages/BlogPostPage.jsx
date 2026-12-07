import { ArrowRight } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';
import { BLOG_POSTS, getBlogPostById } from '../data/blog';

/** "ENTERPRISE ARCHITECTURE" -> "Enterprise Architecture" (keeps AI / CTO). */
function toTitleCase(label = '') {
  return label
    .toLowerCase()
    .split(' ')
    .map((word) => {
      if (['ai', 'cto', 'ux'].includes(word)) return word.toUpperCase();
      if (word === 'as') return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

/**
 * Article sections: posts can define `sections` (headed blocks that also
 * drive the Contents sidebar); older posts with a plain `body` array render
 * as a single untitled block with no sidebar entries.
 */
/** One list item: "Label: text", or "Label text" when the text continues the sentence. */
function ListItem({ item }) {
  if (!item.label) return <li>{item.text}</li>;
  const continues = /^[a-z(]/.test(item.text || '');
  return (
    <li>
      <strong>{item.label}</strong>
      {continues ? ' ' : ': '}
      {item.text}
    </li>
  );
}

/** Ordered article content imported from the original blog. */
function ArticleBlock({ block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>;
    case 'h3':
      return <h3>{block.text}</h3>;
    case 'ul':
    case 'ol': {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, i) => (
            <ListItem key={i} item={item} />
          ))}
        </List>
      );
    }
    case 'img':
      return (
        <div className="bp-inline-media">
          <img src={block.src} alt={block.alt || ''} loading="lazy" decoding="async" />
        </div>
      );
    case 'table':
      return (
        <div className="bp-table-wrap">
          <table className="bp-table">
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i}>{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

function getSections(post) {
  if (post.sections?.length) return post.sections;
  return [{ id: 'article', heading: null, paragraphs: post.body || [] }];
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const post = getBlogPostById(slug);
  const sections = useMemo(() => (post ? getSections(post) : []), [post]);
  const contents = sections.filter((section) => section.heading);
  const [active, setActive] = useState(contents[0]?.id);

  // Three other articles for "Featured News" (same category first).
  const related = useMemo(() => {
    if (!post) return [];
    const others = BLOG_POSTS.filter((p) => p.id !== post.id);
    const same = others.filter((p) => p.category === post.category);
    const rest = others.filter((p) => p.category !== post.category);
    return [...same, ...rest].slice(0, 3);
  }, [post]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActive(contents[0]?.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // Scroll-spy for the Contents sidebar.
  useEffect(() => {
    if (!contents.length) return undefined;
    const els = contents.map((c) => document.getElementById(c.id)).filter(Boolean);
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = els[0]?.id;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [contents]);

  if (!post) return <Navigate to="/blog" replace />;

  const goTo = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    if (window.__piraiLenis) window.__piraiLenis.scrollTo(el, { offset: -120 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  };

  return (
    <div className="app-root blog-post-page">
      <Navbar onRequestDemo={() => setModalOpen(true)} />
      <main>
        <article className="bp">
          {/* ---- Header ---- */}
          <header className="container bp-head">
            <div className="bp-pill">
              <span className="dot" />
              <span>{post.categoryLabel}</span>
            </div>
            <div className="bp-head-main">
              <h1>{post.title}</h1>
              <p className="bp-lead">{post.excerpt}</p>
              <div className="bp-meta">
                <div className="bp-author">
                  <strong>{post.author}</strong>
                  <span>{post.authorRole}</span>
                </div>
                <div className="bp-date">
                  <time>{post.date}</time>
                  <span className="bp-dot" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </header>

          <div className="container">
            <div className="bp-hero-media">
              <img src={post.image} alt="" />
            </div>
          </div>

          {/* ---- Body ---- */}
          <div className="container bp-body">
            <aside className="bp-side">
              {contents.length > 0 && (
                <nav className="bp-toc" aria-label="Contents">
                  <div className="bp-toc-label">Contents</div>
                  <ol>
                    {contents.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={active === section.id ? 'is-active' : ''}
                          aria-current={active === section.id ? 'true' : undefined}
                          onClick={(event) => goTo(event, section.id)}
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </aside>

            <div className="bp-content">
              {post.intro ? <p className="bp-intro">{post.intro}</p> : null}
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="bp-section">
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  {(section.blocks || []).map((block, i) => (
                    <ArticleBlock key={i} block={block} />
                  ))}
                  {(section.paragraphs || []).map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                  {section.bullets?.length ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet.label || bullet}>
                          {bullet.label ? (
                            <>
                              <strong>{bullet.label}</strong>: {bullet.text}
                            </>
                          ) : (
                            bullet
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.image ? (
                    <div className="bp-inline-media">
                      <img src={section.image} alt={section.imageAlt || ''} />
                    </div>
                  ) : null}
                </section>
              ))}
            </div>
          </div>
        </article>

        {/* ---- Keep reading ---- */}
        {related.length > 0 && (
          <section className="bp-related">
            <div className="container">
              <div className="bp-pill">
                <span className="dot" />
                <span>Keep reading</span>
              </div>
              <h2>
                Featured <span className="blue">News.</span>
              </h2>
              <div className="bp-grid">
                {related.map((item) => (
                  <article key={item.id} className="bp-card">
                    <Link to={`/blog/${item.id}`} className="bp-card-media" tabIndex={-1} aria-hidden="true">
                      <img src={item.image} alt="" loading="lazy" decoding="async" />
                      <span className="bp-card-tag">{toTitleCase(item.categoryLabel)}</span>
                    </Link>
                    <div className="bp-card-body">
                      <h3>
                        <Link to={`/blog/${item.id}`}>{item.cardTitle || item.title}</Link>
                      </h3>
                      <p>{item.excerpt}</p>
                      <div className="bp-card-meta">
                        <span>{item.date}</span>
                        <span className="bp-dot" aria-hidden="true" />
                        <span>{item.readTime}</span>
                      </div>
                    </div>
                    <Link to={`/blog/${item.id}`} className="bp-card-cta">
                      Read More
                      <ArrowRight size={18} strokeWidth={2} className="bp-card-cta-icon" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTABanner
          title="Have an engineering"
          titleAccent="challenge to solve?"
          body="Tell us about your systems, integration needs or modernization goals. Let's explore the right engineering approach for your business."
          onDiscussChallenge={() => setModalOpen(true)}
          onExploreSolutions={() => navigate('/')}
        />
      </main>
      <Footer />
      <DemoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} selectedSolution={null} />

      <style>{`
        .bp, .bp-related { background: #FFFFFF; }

        /* ---- Header: pill | title, lead, meta ---- */
        .bp { padding: 165px 0 0; }
        .bp-head {
          display: grid;
          grid-template-columns: 340px minmax(0, 1fr);
        }
        .bp-pill {
          display: inline-flex;
          align-items: center;
          align-self: start;
          justify-self: start;
          gap: 10px;
          height: 24px;
          padding: 0 10px;
          border: 1px solid #E2E8F0;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 500;
          color: #334155;
          margin-top: 2px;
        }
        .bp-pill .dot { width: 5px; height: 5px; border-radius: 50%; background: var(--primary); }
        .bp-head h1 {
          max-width: 640px;
          margin: 0 0 22px;
          font-size: 34px;
          line-height: 48px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: var(--heading);
        }
        .bp-lead {
          max-width: 640px;
          margin: 0 0 14px;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .bp-meta {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          padding-top: 14px;
          border-top: 1px solid #E8ECF2;
        }
        .bp-author { display: flex; flex-direction: column; gap: 10px; }
        .bp-author strong { font-size: 14px; font-weight: 600; color: var(--heading); }
        .bp-author span { font-size: 12px; color: #475569; }
        .bp-date {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-bottom: 14px;
          font-size: 12px;
          color: #475569;
        }
        .bp-dot { width: 4px; height: 4px; border-radius: 50%; background: #CBD5E1; }

        .bp-hero-media {
          margin: 100px 0 96px;
          border-radius: 24px;
          overflow: hidden;
          background: #F4F6FA;
        }
        .bp-hero-media img { width: 100%; height: auto; max-height: 620px; object-fit: contain; display: block; }

        /* ---- Body: contents | article ---- */
        .bp-body {
          display: grid;
          grid-template-columns: 305px minmax(0, 1fr);
          padding-bottom: 24px;
        }
        .bp-side { min-width: 0; }
        .bp-toc {
          position: sticky;
          top: 140px;
          max-width: 220px;
        }
        .bp-toc-label { margin-bottom: 44px; font-size: 14px; font-weight: 500; color: #94A3B8; }
        .bp-toc ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px; }
        .bp-toc a {
          position: relative;
          display: block;
          padding-left: 25px;
          font-size: 16px;
          line-height: 24px;
          color: #94A3B8;
          text-decoration: none;
          transition: color .25s ease;
        }
        .bp-toc a::before {
          content: '';
          position: absolute;
          left: 0;
          top: 11px;
          width: 16px;
          height: 3px;
          border-radius: 2px;
          background: #E2E8F0;
          transition: background-color .25s ease;
        }
        .bp-toc a:hover, .bp-toc a.is-active { color: var(--heading); }
        .bp-toc a.is-active::before { background: var(--primary); }

        .bp-content { min-width: 0; }
        .bp-intro,
        .bp-section p,
        .bp-section li {
          font-size: 14px;
          line-height: 21px;
          color: #475569;
        }
        .bp-intro { margin: 0 0 48px; }
        .bp-section { scroll-margin-top: 120px; margin-bottom: 48px; }
        .bp-section:last-child { margin-bottom: 0; }
        .bp-section h2 {
          margin: 0 0 22px;
          font-size: 24px;
          line-height: 32px;
          font-weight: 500;
          color: var(--heading);
        }
        .bp-section p { margin: 0 0 16px; }
        .bp-section p:last-child { margin-bottom: 0; }
        .bp-section ul,
        .bp-section ol { margin: 0 0 16px; padding-left: 21px; display: grid; gap: 8px; }
        .bp-section ul:last-child,
        .bp-section ol:last-child { margin-bottom: 0; }
        .bp-section h3 {
          margin: 24px 0 12px;
          font-size: 17px;
          line-height: 25px;
          font-weight: 600;
          color: var(--heading);
        }
        .bp-section h2 + h3 { margin-top: 0; }
        .bp-table-wrap { margin: 8px 0 20px; overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 12px; }
        .bp-table { width: 100%; border-collapse: collapse; font-size: 13px; line-height: 19px; }
        .bp-table th { padding: 10px 14px; background: #F4F8FF; text-align: left; font-weight: 600; color: var(--heading); }
        .bp-table td { padding: 10px 14px; border-top: 1px solid #E2E8F0; color: #475569; vertical-align: top; }
        .bp-section li::marker { font-size: 0.75em; }
        .bp-section strong { font-weight: 600; color: #334155; }
        /* Diagrams and screenshots: shown whole, inside a padded panel. */
        .bp-inline-media {
          margin: 24px 0;
          padding: 16px;
          border-radius: 20px;
          background: #F4F6FA;
          display: flex;
          justify-content: center;
        }
        .bp-inline-media:last-child { margin-bottom: 0; }
        .bp-inline-media img { max-width: 100%; max-height: 560px; width: auto; height: auto; border-radius: 12px; display: block; }

        /* ---- Keep reading / Featured News ---- */
        .bp-related { padding: 16px 0 96px; }
        .bp-related > .container > .bp-pill { margin-bottom: 40px; }
        .bp-related h2 {
          margin: 0 0 52px;
          font-size: 48px;
          line-height: 56px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--heading);
        }
        .bp-related h2 .blue { color: var(--primary); }
        .bp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 36px; padding: 0 8px; }
        .bp-card { display: flex; flex-direction: column; }
        .bp-card-media {
          position: relative;
          display: block;
          height: 240px;
          border-radius: 16px;
          overflow: hidden;
          background: #0F172A;
        }
        .bp-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .bp-card:hover .bp-card-media img { transform: scale(1.04); }
        .bp-card-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          display: inline-flex;
          align-items: center;
          height: 24px;
          padding: 0 10px;
          border: 1px solid rgba(255,255,255,.55);
          border-radius: 999px;
          background: rgba(15,23,42,.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #fff;
          font-size: 12px;
          font-weight: 500;
        }
        .bp-card-body { display: flex; flex-direction: column; flex: 1; padding: 28px 12px 0; }
        .bp-card h3 { margin: 0 0 14px; font-size: 18px; line-height: 27px; font-weight: 500; }
        .bp-card h3 a { color: var(--heading); text-decoration: none; transition: color .2s ease; }
        .bp-card h3 a:hover { color: var(--primary); }
        .bp-card p {
          margin: 0 0 24px;
          font-size: 14px;
          line-height: 21px;
          color: #94A3B8;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .bp-card-meta { display: flex; align-items: center; gap: 12px; margin-top: auto; font-size: 12px; color: #475569; }
        .bp-card-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 48px;
          margin-top: 24px;
          border-radius: 6px;
          background: #EEF0F4;
          color: var(--heading);
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: background-color .2s ease, color .2s ease;
        }
        .bp-card-cta:hover { background: var(--primary); color: #fff; }
        .bp-card-cta-icon { transition: transform .2s ease; }
        .bp-card-cta:hover .bp-card-cta-icon { transform: translateX(4px); }

        @media (max-width: 990px) {
          .bp { padding-top: 140px; }
          .bp-head, .bp-body { grid-template-columns: 1fr; }
          .bp-pill { margin-bottom: 20px; }
          .bp-head h1 { font-size: 32px; line-height: 40px; }
          .bp-hero-media { margin: 48px 0 56px; }
          .bp-toc { position: static; max-width: none; margin-bottom: 40px; }
          .bp-toc-label { margin-bottom: 16px; }
          .bp-grid { grid-template-columns: 1fr 1fr; padding: 0; }
          .bp-related h2 { font-size: 36px; line-height: 44px; }
        }
        @media (max-width: 640px) {
          .bp-meta { flex-direction: column; align-items: flex-start; }
          .bp-hero-media { margin: 32px 0 40px; }
          .bp-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
