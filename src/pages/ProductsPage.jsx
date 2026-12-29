import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';
import EngineeringChallengeCTA from '../components/EngineeringChallengeCTA';
import Button from '../components/Button';
import { PRODUCTS } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const NAV_HEIGHT = 100; // fixed navbar height
const STACK_STEP = 14; // px each incoming card settles below the previous one

export default function ProductsPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const listRef = useRef(null);
  const rowsRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Pinned stacking cards: the whole "Explore Our Products" block pins under
  // the navbar (header stays fixed), each card slides up over the previous
  // one, and the covered card shrinks slightly and fades out.
  useEffect(() => {
    const section = listRef.current;
    const rows = rowsRef.current;
    if (!section || !rows || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const cards = gsap.utils.toArray('.product-row', rows);
      if (cards.length < 2) return;

      const tl = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          trigger: section,
          pin: true,
          start: `top top+=${NAV_HEIGHT - 24}`,
          end: () => `+=${Math.round((cards.length - 1) * window.innerHeight * 0.85)}`,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Distance from the top of the card slot to the bottom of the pinned
      // frame (= bottom of the viewport), so incoming cards start just out of
      // view and rise in from the screen edge.
      const offscreenY = () =>
        Math.ceil(section.getBoundingClientRect().bottom - rows.getBoundingClientRect().top) + 8;

      cards.forEach((card, i) => {
        if (i === 0) return;
        tl.fromTo(card, { y: offscreenY }, { y: i * STACK_STEP }, i - 1)
          .to(cards[i - 1], { scale: 0.94, opacity: 0 }, i - 1);
      });

      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="app-root products-page">
      <Navbar onRequestDemo={() => setModalOpen(true)} />
      <main>
        <section className="products-hero">
          <div className="container">
            <div className="section-pill">
              <span className="dot" />
              <span>Our Products</span>
            </div>
            <h1>
              Technology Products Built to Solve{' '}
              <span className="accent-italic">Real Business Challenges.</span>
            </h1>
            <p>
              Explore Pirai’s purpose-built digital products that help businesses simplify workflows, improve operational visibility and make smarter decisions.
            </p>
            <div className="products-hero-actions">
              <Button variant="type1" size="hero" onClick={() => setModalOpen(true)}>
                Discuss Your Challenge
              </Button>
              <Button variant="type2" size="hero" onClick={() => navigate('/')}>
                Explore Capabilities
              </Button>
            </div>
            <div className="products-stats">
              <div><strong>7+</strong><span>Products</span></div>
              <div className="line" />
              <div><strong>5+</strong><span>Industries</span></div>
              <div className="line" />
              <div><strong>10wk</strong><span>Avg. pilot to production</span></div>
            </div>
          </div>
        </section>

        <section className="products-list" ref={listRef}>
          <div className="container">
            <div className="list-header">
              <h2>
                Explore Our <span className="blue-accent">Products</span>
              </h2>
              <p>Discover solutions designed around specific business needs and operational challenges.</p>
            </div>

            <div className="product-rows" ref={rowsRef}>
              {PRODUCTS.map((product, i) => (
                <article
                  key={product.id}
                  className="product-row"
                  style={{ zIndex: i + 1 }}
                >
                  <div className="product-row-copy">
                    <div className="product-row-top">
                      <div className="product-number">{product.number}</div>
                      <h3>{product.title}</h3>
                      <span className="product-tag">{product.tag}</span>
                    </div>
                    <div className="product-row-bottom">
                      <p>{product.summary}</p>
                      <Link className="product-link" to={`/products/${product.id}`}>
                        View Product Details
                        <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <div className="product-row-media" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <EngineeringChallengeCTA
          onDiscussChallenge={() => setModalOpen(true)}
          onExploreSolutions={() => navigate('/')}
        />
        <CTABanner
          onDiscussChallenge={() => setModalOpen(true)}
          onExploreSolutions={() => navigate('/')}
        />
      </main>
      <Footer />
      <DemoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} selectedSolution={null} />

      <style>{`
        .products-hero, .products-list { background:#fff; }
        .products-hero { padding:140px 0 48px; }
        .section-pill { display:inline-flex; align-items:center; gap:10px; height:24px; padding:0 10px; border:1px solid var(--border); border-radius:12px; font-size:12px; font-weight:500; color:var(--body); margin-bottom:20px; }
        .section-pill .dot { width:6px; height:6px; border-radius:50%; background:var(--primary); }
        .products-hero h1 { margin:0 0 16px; max-width:820px; font-size:52px; line-height:64px; font-weight:600; color:var(--heading); }
        .products-hero .accent-italic { color:var(--primary); font-style:italic; font-weight:500; }
        .products-hero > .container > p { margin:0 0 28px; max-width:680px; color:var(--body); font-size:16px; line-height:26px; }
        .products-hero-actions { display:flex; flex-wrap:wrap; gap:12px; margin-bottom:36px; }
        .products-stats { display:flex; align-items:stretch; border-top:1px solid var(--border); border-bottom:1px solid var(--border); padding:24px 0; max-width:720px; }
        .products-stats > div:not(.line) { flex:1; text-align:center; }
        .products-stats strong { display:block; font-size:32px; color:var(--heading); margin-bottom:6px; }
        .products-stats span { font-size:12px; letter-spacing:.04em; text-transform:uppercase; color:var(--body); }
        .products-stats .line { width:1px; background:var(--border); }
        .products-list { padding:48px 0 40px; }
        .list-header { text-align:center; margin-bottom:40px; }
        .list-header h2 { margin:0 0 12px; font-size:40px; line-height:50px; font-weight:600; color:var(--heading); }
        .list-header .blue-accent { color:var(--primary); }
        .list-header p { margin:0 auto; max-width:560px; color:var(--body); }
        .product-rows { display:flex; flex-direction:column; gap:28px; }
        .product-row { position:relative; display:grid; grid-template-columns:minmax(0, 1.25fr) minmax(0, 1fr); gap:40px; min-height:384px; box-sizing:border-box; border:4px solid #EEF0F4; border-radius:36px; padding:16px 16px 16px 40px; background:#fff; transform-origin:top center; will-change:transform; }
        @media (min-width:901px) and (prefers-reduced-motion:no-preference){
          /* All cards share one grid cell; GSAP slides each in over the last. */
          /* Pinned frame fills the viewport below the navbar so the clip edge
             is the bottom of the screen — cards rise in from there. */
          .products-list { overflow:hidden; box-sizing:border-box; min-height:calc(100vh - ${NAV_HEIGHT - 24}px); min-height:calc(100svh - ${NAV_HEIGHT - 24}px); }
          .product-rows { display:grid; gap:0; padding-bottom:${(PRODUCTS.length - 1) * STACK_STEP}px; }
          .product-row { grid-area:1 / 1; box-shadow:0 -10px 40px rgba(15,23,42,.06); }
        }
        .product-row-copy { display:flex; flex-direction:column; justify-content:space-between; gap:32px; padding:22px 0 26px; min-width:0; }
        .product-number { color:var(--primary); font-size:18px; line-height:24px; font-style:italic; font-weight:500; margin:0 0 10px 4px; }
        .product-row h3 { margin:0 0 16px; font-size:34px; line-height:44px; font-weight:500; letter-spacing:-0.01em; color:var(--heading); }
        .product-tag { display:inline-flex; align-items:center; height:24px; padding:0 8px; border-radius:999px; background:#EAF2FF; color:var(--primary); font-size:12px; font-weight:500; letter-spacing:.01em; text-transform:uppercase; }
        .product-row-bottom p { margin:0 0 18px; color:#94A3B8; font-size:15px; line-height:21px; max-width:420px; }
        .product-link { display:inline-flex; align-items:center; gap:16px; color:var(--primary); font-size:16px; line-height:22px; font-weight:500; text-decoration:none; }
        .product-link svg { transition:transform .2s ease; }
        .product-link:hover svg, .product-link:focus-visible svg { transform:translateX(4px); }
        .product-row-media { border-radius:24px; background:#EEF0F4; min-height:280px; }
        @media (max-width:900px){
          .products-hero h1{font-size:34px; line-height:44px;}
          .product-row{grid-template-columns:1fr; padding:16px; min-height:0; border-radius:28px;}
          .product-row-copy{padding:12px 8px 8px;}
          .product-row-media{min-height:220px;}
          .product-row h3{font-size:28px; line-height:36px;}
          .products-stats{flex-direction:column; gap:16px; border:none;}
          .products-stats .line{display:none;}
        }
      `}</style>
    </div>
  );
}
