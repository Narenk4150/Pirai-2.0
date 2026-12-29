import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  getBlogCategoryCounts,
} from '../data/blog';

const PAGE_SIZE = 6;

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

export default function BlogPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Insights');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const counts = useMemo(() => getBlogCategoryCounts(), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const categoryOk =
        activeCategory === 'All Insights' || post.category === activeCategory;
      const queryOk =
        !q ||
        [post.title, post.cardTitle, post.excerpt, post.category]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return categoryOk && queryOk;
    });
  }, [activeCategory, query]);

  return (
    <div className="app-root blog-page">
      <Navbar onRequestDemo={() => setModalOpen(true)} />
      <main>
        <section className="blog-hero">
          <div className="container">
            <div className="section-pill">
              <span className="dot" />
              <span>Insights and Perspectives</span>
            </div>
            <h1>
              Insights that move <span className="accent-italic">technology forward</span>
            </h1>
            <p>
              Perspectives and practical knowledge on AI, engineering and digital transformation.
            </p>
          </div>
        </section>

        <section className="blog-explore">
          <div className="container">
            <div className="section-pill">
              <span className="dot" />
              <span>Explore Insights</span>
            </div>
            <h2>
              <span className="blue-accent">Explore our</span> latest thinking.
            </h2>

            <form className="blog-search" onSubmit={(e) => e.preventDefault()}>
              <Search size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search articles by titles or Keyword"
                aria-label="Search articles"
              />
            </form>

            <div className="blog-filters">
              {BLOG_CATEGORIES.map((category) => {
                const active = category === activeCategory;
                const count = String(counts[category] ?? 0).padStart(2, '0');
                return (
                  <button
                    key={category}
                    type="button"
                    className={`blog-filter ${active ? 'active' : ''}`}
                    aria-pressed={active}
                    onClick={() => {
                      setActiveCategory(category);
                      setVisibleCount(PAGE_SIZE);
                    }}
                  >
                    {category} <span className="blog-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="blog-grid">
              {filtered.slice(0, visibleCount).map((post) => (
                <article key={post.id} className="blog-card">
                  <Link to={`/blog/${post.id}`} className="blog-card-media" tabIndex={-1} aria-hidden="true">
                    <img src={post.image} alt="" loading="lazy" decoding="async" />
                    <span className="blog-card-tag">{toTitleCase(post.categoryLabel)}</span>
                  </Link>
                  <div className="blog-card-body">
                    <h3>
                      <Link to={`/blog/${post.id}`}>{post.cardTitle || post.title}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-card-meta">
                      <span>{post.date}</span>
                      <span className="blog-meta-dot" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Link to={`/blog/${post.id}`} className="blog-card-cta">
                    Read More
                    <ArrowRight size={18} strokeWidth={2} className="blog-card-cta-icon" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="blog-empty">No articles match that search yet. Try another keyword or category.</p>
            )}

            {visibleCount < filtered.length && (
              <div className="blog-load-more">
                <button
                  type="button"
                  className="blog-load-more-btn"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  Load More Articles
                </button>
                <span className="blog-load-more-count">{filtered.length - visibleCount} More</span>
              </div>
            )}
          </div>
        </section>

        <CTABanner
          onDiscussChallenge={() => setModalOpen(true)}
          onExploreSolutions={() => navigate('/')}
        />
      </main>
      <Footer />
      <DemoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} selectedSolution={null} />

      <style>{`
        .blog-hero, .blog-explore { background:#fff; }

        /* ---- Hero ---- */
        .blog-hero { padding:150px 0 72px; text-align:center; }
        .blog-hero h1 {
          margin:0 auto 24px;
          max-width:860px;
          font-size:56px;
          line-height:64px;
          font-weight:600;
          letter-spacing:-0.02em;
          color:var(--heading);
        }
        .blog-hero .accent-italic { color:var(--primary); font-style:italic; font-weight:400; }
        .blog-hero p { margin:0 auto; max-width:560px; color:#475569; font-size:16px; line-height:24px; }

        .section-pill { display:inline-flex; align-items:center; gap:10px; height:24px; padding:0 10px; border:1px solid var(--border); border-radius:12px; font-size:12px; font-weight:500; color:var(--body); margin-bottom:24px; }
        .section-pill .dot { width:6px; height:6px; border-radius:50%; background:var(--primary); }

        /* ---- Explore ---- */
        .blog-explore { padding:48px 0 96px; }
        .blog-explore h2 {
          margin:0 0 28px;
          font-size:48px;
          line-height:58px;
          font-weight:500;
          letter-spacing:-0.02em;
          color:var(--heading);
        }
        .blog-explore .blue-accent { color:var(--primary); }

        .blog-search {
          display:flex;
          align-items:center;
          gap:14px;
          height:54px;
          padding:0 24px;
          margin-bottom:24px;
          border:1.5px solid #E8ECF2;
          border-radius:999px;
          color:#94A3B8;
          transition:border-color .2s ease, box-shadow .2s ease;
        }
        .blog-search:focus-within { border-color:#9EC5FF; box-shadow:0 0 0 4px rgba(52,136,255,.08); }
        .blog-search input { flex:1; min-width:0; border:none; outline:none; font:inherit; font-size:15px; background:transparent; color:var(--heading); }
        .blog-search input::placeholder { color:#94A3B8; }

        /* Filter chips: label + round count badge (as on Case Studies). */
        .blog-filters { display:flex; flex-wrap:wrap; gap:14px 16px; margin-bottom:64px; }
        .blog-filter {
          display:inline-flex;
          align-items:center;
          gap:10px;
          height:40px;
          padding:0 6px 0 16px;
          border:1.5px solid #E2E8F0;
          background:#fff;
          color:#475569;
          border-radius:999px;
          font:inherit;
          font-size:14px;
          cursor:pointer;
          transition:border-color .2s ease, color .2s ease, background-color .2s ease;
        }
        .blog-filter:hover { border-color:#BFD6FF; color:var(--heading); }
        .blog-filter-count {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          min-width:28px;
          height:28px;
          padding:0 6px;
          box-sizing:border-box;
          border-radius:999px;
          background:#E8EDF4;
          color:#475569;
          font-size:12px;
          font-weight:500;
        }
        .blog-filter.active { background:var(--primary); border-color:var(--primary); color:#fff; }
        .blog-filter.active .blog-filter-count { background:rgba(255,255,255,.28); color:#fff; }

        /* ---- Cards ---- */
        .blog-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:68px 36px; }
        .blog-card { display:flex; flex-direction:column; }
        .blog-card-media {
          position:relative;
          display:block;
          height:240px;
          border-radius:16px;
          overflow:hidden;
          background:#0F172A;
        }
        .blog-card-media img {
          width:100%;
          height:100%;
          object-fit:cover;
          display:block;
          transition:transform .6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .blog-card:hover .blog-card-media img { transform:scale(1.04); }
        .blog-card-tag {
          position:absolute;
          top:12px;
          left:12px;
          display:inline-flex;
          align-items:center;
          height:26px;
          padding:0 10px;
          border:1px solid rgba(255,255,255,.55);
          border-radius:999px;
          background:rgba(15,23,42,.45);
          backdrop-filter:blur(8px);
          -webkit-backdrop-filter:blur(8px);
          color:#fff;
          font-size:12px;
          font-weight:500;
        }
        .blog-card-body { display:flex; flex-direction:column; flex:1; padding:32px 12px 0; }
        .blog-card h3 { margin:0 0 18px; font-size:20px; line-height:28px; font-weight:500; }
        .blog-card h3 a { color:var(--heading); text-decoration:none; transition:color .2s ease; }
        .blog-card h3 a:hover { color:var(--primary); }
        .blog-card p {
          margin:0 0 24px;
          color:#94A3B8;
          font-size:14px;
          line-height:21px;
          display:-webkit-box;
          -webkit-line-clamp:2;
          -webkit-box-orient:vertical;
          overflow:hidden;
        }
        .blog-card-meta {
          display:flex;
          align-items:center;
          gap:12px;
          margin-top:auto;
          color:#475569;
          font-size:13px;
        }
        .blog-meta-dot { width:4px; height:4px; border-radius:50%; background:#CBD5E1; }
        .blog-card-cta {
          display:flex;
          align-items:center;
          justify-content:center;
          gap:8px;
          height:48px;
          margin-top:28px;
          border-radius:6px;
          background:#EEF0F4;
          color:var(--heading);
          font-size:16px;
          font-weight:500;
          text-decoration:none;
          transition:background-color .2s ease, color .2s ease;
        }
        .blog-card-cta:hover { background:var(--primary); color:#fff; }
        .blog-card-cta-icon { transition:transform .2s ease; }
        .blog-card-cta:hover .blog-card-cta-icon { transform:translateX(4px); }

        .blog-empty { margin:24px 0 0; text-align:center; color:#475569; }

        /* ---- Load more ---- */
        .blog-load-more { display:flex; align-items:center; justify-content:center; gap:16px; margin-top:64px; }
        .blog-load-more-btn {
          height:54px;
          padding:0 16px;
          border:1.5px solid #E2E8F0;
          border-radius:999px;
          background:#fff;
          color:var(--heading);
          font:inherit;
          font-size:15px;
          font-weight:500;
          cursor:pointer;
          transition:border-color .2s ease, color .2s ease;
        }
        .blog-load-more-btn:hover { border-color:var(--primary); color:var(--primary); }
        .blog-load-more-count { font-size:13px; font-weight:500; color:#475569; }

        @media (max-width:1000px){
          .blog-grid{grid-template-columns:1fr 1fr;}
          .blog-hero h1{font-size:40px; line-height:48px;}
          .blog-explore h2{font-size:36px; line-height:44px;}
        }
        @media (max-width:700px){ .blog-grid{grid-template-columns:1fr; gap:48px;} }
      `}</style>
    </div>
  );
}
