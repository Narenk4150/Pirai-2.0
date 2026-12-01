import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const STACK_TOP = 120; // px below viewport top where cards pin (navbar is 100px)
const STACK_STEP = 18; // px offset between stacked cards so earlier ones peek out

export default function ProductsPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const rowsRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Stacking-card scroll: each row pins, the next slides over it while the
  // one underneath scales down and dims.
  useEffect(() => {
    const root = rowsRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const cards = gsap.utils.toArray('.product-row', root);
      const total = cards.length;

      cards.forEach((card, i) => {
        if (i === total - 1) return;
        const next = cards[i + 1];
        const shade = card.querySelector('.product-row-shade');
        const depth = total - 1 - i;

        gsap
          .timeline({
            scrollTrigger: {
              trigger: next,
              start: 'top bottom',
              end: `top ${STACK_TOP + (i + 1) * STACK_STEP}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(card, { scale: 1 - Math.min(depth, 3) * 0.035, ease: 'none' }, 0)
          .to(shade, { opacity: 0.25, ease: 'none' }, 0);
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
            <div className="products-hero-media">
              <img
                src="/images/products/products-hero.webp"
                alt="Data streams of binary code and business icons flowing across a dark background"
                width={2000}
                height={933}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section className="products-list">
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
                  style={{ '--stack-top': `${STACK_TOP + i * STACK_STEP}px`, zIndex: i + 1 }}
                >
                  <span className="product-row-shade" aria-hidden="true" />
                  <div className="product-row-copy">
                    <div className="product-number">{product.number}</div>
                    <h3>{product.title}</h3>
                    <span className="product-tag">{product.tag}</span>
                    <p>{product.summary}</p>
                    <Button
                      variant="type2"
                      size="hero"
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      View Product Details
                    </Button>
                  </div>
                  <div className="product-row-media">
                    <div className="product-placeholder">{product.title}</div>
                  </div>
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
        .products-hero-media { margin-top:48px; border-radius:28px; overflow:hidden; background:#0B1026; aspect-ratio:2000/933; }
        .products-hero-media img { display:block; width:100%; height:100%; object-fit:cover; }
        .products-list { padding:48px 0 40px; }
        .list-header { text-align:center; margin-bottom:40px; }
        .list-header h2 { margin:0 0 12px; font-size:40px; line-height:50px; font-weight:600; color:var(--heading); }
        .list-header .blue-accent { color:var(--primary); }
        .list-header p { margin:0 auto; max-width:560px; color:var(--body); }
        .product-rows { display:flex; flex-direction:column; gap:28px; }
        .product-row { position:relative; display:grid; grid-template-columns:1fr 1.1fr; gap:28px; border:1px solid var(--border); border-radius:28px; padding:28px; background:#fff; transform-origin:top center; will-change:transform; }
        .product-row-shade { position:absolute; inset:0; border-radius:inherit; background:#0F172A; opacity:0; pointer-events:none; z-index:2; }
        @media (min-width:901px) and (prefers-reduced-motion:no-preference){
          .product-rows { gap:48px; padding-bottom:24px; }
          .product-row { position:sticky; top:var(--stack-top); box-shadow:0 -10px 40px rgba(15,23,42,.06); }
        }
        .product-number { color:var(--primary); font-weight:600; margin-bottom:10px; }
        .product-row h3 { margin:0 0 12px; font-size:32px; color:var(--heading); }
        .product-tag { display:inline-flex; align-items:center; height:28px; padding:0 10px; border-radius:999px; background:#EAF2FF; color:var(--primary); font-size:11px; font-weight:600; margin-bottom:14px; }
        .product-row-copy p { margin:0 0 24px; color:var(--body); font-size:15px; line-height:24px; max-width:460px; }
        .product-row-media { border-radius:20px; overflow:hidden; background:#EEF0F4; min-height:280px; display:flex; align-items:center; justify-content:center; }
        .product-placeholder { font-size:24px; font-weight:600; color:var(--primary); opacity:.7; }
        @media (max-width:900px){
          .products-hero h1{font-size:34px; line-height:44px;}
          .product-row{grid-template-columns:1fr;}
          .products-stats{flex-direction:column; gap:16px; border:none;}
          .products-stats .line{display:none;}
          .products-hero-media{margin-top:32px; border-radius:20px; aspect-ratio:4/3;}
        }
      `}</style>
    </div>
  );
}
