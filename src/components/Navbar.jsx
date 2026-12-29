import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, Menu } from 'lucide-react';
import Button from './Button';
import { getSolutionIdFromLabel } from '../data/solutions';
import { BLOG_POSTS } from '../data/blog';
import { getIndustryIdFromLabel } from '../data/industries';

const PAGE_ROUTES = {
  home: '/',
  about: '/about',
  'about-us': '/about',
  company: '/about',
  'why-pirai': '/about',
  casestudies: '/case-studies',
  'case-studies': '/case-studies',
  careers: '/careers',
  blog: '/blog',
  insights: '/blog',
  contact: '/contact',
  products: '/products',
  privacy: '/privacy',
  industries: '/industries',
  'intelligent-automation': '/solutions/intelligent-automation',
  'enterprise-solutions': '/solutions/enterprise-solutions',
  'cloud-platforms': '/solutions/cloud-platforms',
};

const SECTION_TARGETS = new Set([
  'solutions',
  'industries',
  'leadership',
]);

export default function Navbar({ onRequestDemo, onNavigate }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // Default closed, user can click or hover
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  // Auto-hide: tucked away while scrolling down, back on scroll up or
  // when the cursor reaches the top edge of the window.
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [cursorAtTop, setCursorAtTop] = useState(false);
  const lastScrollY = useRef(0);
  const navRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const FADE_RANGE = 120;
    const readY = () => {
      const lenisY = window.__piraiLenis?.scroll;
      if (typeof lenisY === 'number') return lenisY;
      return window.scrollY || document.documentElement.scrollTop || 0;
    };
    const HIDE_AFTER = 160; // always visible near the top of the page
    // Distance to travel in one direction before toggling, so smooth-scroll
    // momentum and small wobbles don't make the bar flicker.
    const HIDE_TRAVEL = 24;
    const SHOW_TRAVEL = 12;
    let travel = 0;
    let direction = 0;
    const syncScroll = () => {
      const y = readY();
      const progress = Math.min(1, Math.max(0, y / FADE_RANGE));
      setScrollProgress(progress);
      setIsScrolled(progress > 0.12);

      const delta = y - lastScrollY.current;
      lastScrollY.current = y;
      if (y <= HIDE_AFTER) {
        travel = 0;
        direction = 0;
        setHiddenByScroll(false);
        return;
      }
      if (delta === 0) return;
      const dir = delta > 0 ? 1 : -1;
      if (dir !== direction) {
        direction = dir;
        travel = 0;
      }
      travel += Math.abs(delta);
      if (dir > 0 && travel >= HIDE_TRAVEL) setHiddenByScroll(true);
      else if (dir < 0 && travel >= SHOW_TRAVEL) setHiddenByScroll(false);
    };

    lastScrollY.current = readY();
    setHiddenByScroll(false);
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    document.addEventListener('scroll', syncScroll, { passive: true });

    let boundLenis = null;
    const bindLenis = () => {
      const lenis = window.__piraiLenis;
      if (!lenis || lenis === boundLenis) return;
      boundLenis?.off?.('scroll', syncScroll);
      lenis.on('scroll', syncScroll);
      boundLenis = lenis;
      syncScroll();
    };
    bindLenis();
    const bindTimer = window.setInterval(bindLenis, 250);
    const stopBind = window.setTimeout(() => window.clearInterval(bindTimer), 2500);

    return () => {
      window.removeEventListener('scroll', syncScroll);
      document.removeEventListener('scroll', syncScroll);
      window.clearInterval(bindTimer);
      window.clearTimeout(stopBind);
      boundLenis?.off?.('scroll', syncScroll);
    };
  }, [location.pathname]);

  // Reveal when the cursor reaches the top of the window; keep it shown
  // while the cursor stays over the bar (hysteresis avoids flicker).
  useEffect(() => {
    const REVEAL_AT = 110;
    const RELEASE_AT = 170;
    const onMove = (event) => {
      if (event.clientY <= REVEAL_AT) setCursorAtTop(true);
      else if (event.clientY > RELEASE_AT) setCursorAtTop(false);
    };
    const onLeave = () => setCursorAtTop(false);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const scrollToTarget = (target) => {
    if (target === 'home') {
      if (window.__piraiLenis) window.__piraiLenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (window.__piraiLenis) {
      const el = document.getElementById(target);
      if (el) window.__piraiLenis.scrollTo(el, { offset: -90 });
      return;
    }
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLinkClick = (target) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);

    if (PAGE_ROUTES[target]) {
      navigate(PAGE_ROUTES[target]);
      onNavigate?.(target);
      return;
    }

    if (SECTION_TARGETS.has(target)) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => scrollToTarget(target), 80);
      } else {
        scrollToTarget(target);
      }
      onNavigate?.(target);
      return;
    }

    onNavigate?.(target);
  };

  // Rule 2: Click to toggle open/close dropdown
  const handleNavClick = (id, hasDropdown, target) => {
    if (hasDropdown) {
      setActiveDropdown(prev => prev === id ? null : id);
    } else {
      handleLinkClick(target);
    }
  };

  // Rule 3: If moved to next dropdown, switch to that. Rule 4: If moved to non-dropdown text, close dropdown.
  const handleNavMouseEnter = (id, hasDropdown) => {
    if (hasDropdown) {
      setActiveDropdown(id);
    } else {
      setActiveDropdown(null);
    }
  };

  const megaMenuData = {
    solutions: {
      col1: {
        header: 'CAPABILITIES ↗',
        items: [
          'Intelligent Automation',
          'Enterprise Solutions',
          'Cloud Platforms',
          'Data & Intelligence',
          'Quality Engineering',
          'CTO as a Service'
        ]
      },
      col2: {
        header: 'INDUSTRIES ↗',
        items: [
          'BFSI',
          'Healthcare',
          'Telecom',
          'Retail',
          'Manufacturing',
          'Engineering',
          'High Technology'
        ]
      },
      valProp: "Pirai Builds Intelligent Products And Automation Platforms That Drive Digital Transformation Across Highly Regulated, Operational Industries."
    },
    products: {
      col1: {
        header: 'INTELLIGENT PRODUCTS ↗',
        items: [
          'Contract Genie',
          'AI MRP',
          'Sense Guard',
          'Document Intelligence',
          'Supply Chain AI',
          'Operations Monitor',
          'Quality Suite'
        ]
      },
      col2: {
        header: 'OPERATIONAL AI ↗',
        items: [
          'Legal & Compliance',
          'Predictive Maintenance',
          'Automated Underwriting',
          'Risk Analytics',
          'Quality Inspection'
        ]
      },
      valProp: "Deploy Production Ready AI Tools Engineered To Automate Complex Enterprise Workflows Safely And At Scale."
    },
    company: {
      col1: {
        header: 'COMPANY ↗',
        items: [
          'About Us',
          'Careers',
          'Insights',
          'Contact',
          'Case Studies',
        ],
      },
      col2: {
        header: 'EXPLORE ↗',
        items: [
          'Why Pirai',
          'Leadership',
          'Open Roles',
          'Privacy Policy',
          'Enquire',
        ],
      },
      valProp:
        'Pirai Is An Enterprise Engineering Partner Helping Regulated Organizations Build Reliable Systems, Operational Intelligence And Production-Ready AI.',
      spotlight: {
        title: 'Build With Teams Who Ship',
        desc: 'From Product Design To Platform Engineering — Join The People Building Systems Enterprises Depend On Every Day.',
        footer: 'Careers At Pirai • Open Roles',
        target: 'careers',
        image: '/images/careers/culture-1.png',
      },
    },
  };

  const navLinks = [
    { id: 'solutions', label: 'Solutions', hasDropdown: true, target: 'solutions' },
    { id: 'products', label: 'Products', hasDropdown: true, target: 'products', navigateOnClick: true },
    { id: 'company', label: 'Company', hasDropdown: true, target: 'about' },
    { id: 'casestudies', label: 'Case study', hasDropdown: false, target: 'casestudies' },
  ];

  const companyLinkTargets = {
    'About Us': 'about',
    Careers: 'careers',
    Insights: 'blog',
    Contact: 'contact',
    'Case Studies': 'casestudies',
    'Why Pirai': 'about',
    Leadership: 'about',
    'Open Roles': 'careers',
    'Privacy Policy': 'privacy',
    Enquire: 'contact',
  };

  // Default spotlight: the newest article on the blog.
  const latestPost = BLOG_POSTS[0];
  const defaultSpotlight = {
    title: latestPost.cardTitle || latestPost.title,
    desc: latestPost.excerpt,
    footer: `Engineering Perspectives • ${latestPost.readTime}`,
    path: `/blog/${latestPost.id}`,
    image: latestPost.image,
  };

  const isSolutionPage = location.pathname.startsWith('/solutions');
  const menuOpen = Boolean(activeDropdown) || mobileMenuOpen;
  const showLightChrome = isScrolled || menuOpen;
  const navFade = menuOpen ? 1 : scrollProgress;
  const isHidden = hiddenByScroll && !cursorAtTop && !menuOpen;

  return (
    <header
      className={`custom-glass-navbar-header${showLightChrome ? ' is-scrolled' : ''}${activeDropdown ? ' is-menu-open' : ''}${isSolutionPage ? ' is-on-solution' : ''}${isHidden ? ' is-hidden' : ''}`}
      ref={navRef}
      style={{
        '--nav-fade': navFade,
      }}
    >
      <div className="container navbar-container">
        
        {/* Logo (Left): Pirai brand mark */}
        <div className="brand-logo" onClick={() => handleLinkClick('home')}>
          <img
            src="/images/Homepage/Hero%20Section/Pirai_Logo.svg"
            alt="Pirai"
            className="brand-logo-img"
          />
          {isSolutionPage && (
            <img
              src="/images/Homepage/Hero%20Section/Pirai_Logo.svg"
              alt=""
              aria-hidden="true"
              className="brand-logo-img brand-logo-img-light"
            />
          )}
        </div>

        {/* Center Nav Links: Solutions –, Products +, Company +, Case study + */}
        <nav className="desktop-center-nav">
          {navLinks.map((item) => {
            const isOpen = activeDropdown === item.id;
            return (
              <div 
                key={item.id} 
                className="nav-item-wrapper"
                onMouseEnter={() => handleNavMouseEnter(item.id, item.hasDropdown)}
              >
                <button
                  className={`custom-glass-nav-link ${isOpen ? 'active' : ''} ${location.pathname.startsWith('/case-studies') && item.id === 'casestudies' ? 'active' : ''} ${location.pathname === '/about' && item.id === 'company' ? 'active' : ''}`}
                  onClick={() => {
                    if (item.navigateOnClick) {
                      handleLinkClick(item.target);
                      return;
                    }
                    handleNavClick(item.id, item.hasDropdown, item.target);
                  }}
                >
                  <span>{item.label}</span>
                  {(item.hasDropdown || item.showPlus) && (
                    <span className="indicator-symbol">
                      {item.hasDropdown && isOpen ? '–' : '+'}
                    </span>
                  )}
                </button>

              </div>
            );
          })}
        </nav>

        {/* Right CTA — Figma: 180×48, #EEF0F4, radius 8, dark text, no arrow */}
        <div className="nav-actions">
          <Button
            variant="type2"
            size="standard"
            showArrow={false}
            className="btn-enquire-nav"
            onClick={onRequestDemo}
          >
            Enquire Now
          </Button>

          {/* Mobile Toggle */}
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} color="#0F172A" /> : <Menu size={24} color="#0F172A" />}
          </button>
        </div>

      </div>

      {/* FULL PAGE MEGA DROPDOWN PANEL */}
      {(activeDropdown === 'solutions' || activeDropdown === 'products' || activeDropdown === 'company') && (
        <div className="full-page-glass-mega-panel mega-menu-glass-panel">
          {/* Ambient Organic Gradient Mesh Glow Blobs */}
          <div className="ambient-dispersion-blob blob-left" />
          <div className="ambient-dispersion-blob blob-right" />
          <div className="ambient-dispersion-blob blob-center" />

          {/* If cursor goes below the content part, close the dropdown */}
          <div 
            className="mega-content-container"
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="mega-4col-grid">
              
              {/* Column 1: CAPABILITIES / INTELLIGENT PRODUCTS / COMPANY */}
              <div className="mega-col">
                <div className="col-label-row" onClick={() => handleLinkClick(activeDropdown === 'company' ? 'about' : activeDropdown)}>
                  <span>{megaMenuData[activeDropdown].col1.header}</span>
                </div>
                <div className="col-links-stack">
                  {megaMenuData[activeDropdown].col1.items.map((name, idx) => (
                    <div 
                      key={idx} 
                      className={`mega-link-item ${name === 'CAPABILITIES' ? 'sub-category-header' : ''}`}
                      onClick={() => {
                        if (activeDropdown === 'products') {
                          const slug = name.toLowerCase().replace(/\s+/g, '-');
                          const known = ['contract-genie', 'ai-mrp', 'sense-guard'];
                          if (known.includes(slug)) {
                            navigate(`/products/${slug}`);
                            setActiveDropdown(null);
                            return;
                          }
                          handleLinkClick('products');
                          return;
                        }
                        if (activeDropdown === 'solutions') {
                          const solutionId = getSolutionIdFromLabel(name);
                          if (solutionId) {
                            navigate(`/solutions/${solutionId}`);
                            setActiveDropdown(null);
                            return;
                          }
                        }
                        if (activeDropdown === 'company') {
                          if (name === 'Contact') {
                            setActiveDropdown(null);
                            onRequestDemo?.();
                            return;
                          }
                          handleLinkClick(companyLinkTargets[name] || 'about');
                          return;
                        }
                        handleLinkClick(activeDropdown);
                      }}
                    >
                      {name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: INDUSTRIES / OPERATIONAL AI / EXPLORE */}
              <div className="mega-col">
                <div className="col-label-row" onClick={() => handleLinkClick(activeDropdown === 'company' ? 'about' : activeDropdown)}>
                  <span>{megaMenuData[activeDropdown].col2.header}</span>
                </div>
                <div className="col-links-stack">
                  {megaMenuData[activeDropdown].col2.items.map((name, idx) => (
                    <div 
                      key={idx} 
                      className="mega-link-item"
                      onClick={() => {
                        if (activeDropdown === 'company') {
                          if (name === 'Enquire' || name === 'Contact') {
                            setActiveDropdown(null);
                            onRequestDemo?.();
                            return;
                          }
                          handleLinkClick(companyLinkTargets[name] || 'about');
                          return;
                        }
                        if (activeDropdown === 'products') {
                          handleLinkClick('products');
                          return;
                        }
                        const industryId = getIndustryIdFromLabel(name);
                        setActiveDropdown(null);
                        setMobileMenuOpen(false);
                        navigate(industryId ? `/industries#${industryId}` : '/industries');
                      }}
                    >
                      {name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3: SPOTLIGHT Card */}
              <div className="mega-col spotlight-col">
                <div className="col-label-row">
                  <span>SPOTLIGHT</span>
                  <span className="arrow-icon">↗</span>
                </div>
                {(() => {
                  const spotlight = megaMenuData[activeDropdown].spotlight || defaultSpotlight;
                  return (
                    <div
                      className="spotlight-card-wrapper"
                      onClick={() => {
                        if (spotlight.path) {
                          setActiveDropdown(null);
                          setMobileMenuOpen(false);
                          navigate(spotlight.path);
                        } else {
                          handleLinkClick(spotlight.target);
                        }
                      }}
                    >
                      <h4 className="spotlight-title">{spotlight.title}</h4>
                      <p className="spotlight-desc">{spotlight.desc}</p>
                      <div className="spotlight-img-box">
                        <img
                          src={spotlight.image}
                          alt=""
                          className="spotlight-img"
                        />
                      </div>
                      <div className="spotlight-footer">{spotlight.footer}</div>
                    </div>
                  );
                })()}
              </div>

              {/* Column 4: Context Panel / Brand Value Statement (Vertical Border Separated) */}
              <div className="mega-col val-prop-col">
                <div className="val-prop-wrapper">
                  <p className="val-prop-text">
                    {megaMenuData[activeDropdown].valProp}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Transparent bottom boundary area outside content grid that closes dropdown on hover */}
          <div 
            className="mega-panel-bottom-dismiss-zone"
            onMouseEnter={() => setActiveDropdown(null)}
          />
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-link" onClick={() => handleLinkClick('solutions')}>Solutions</div>
          <div className="mobile-link" onClick={() => handleLinkClick('products')}>Products</div>
          <div className="mobile-link" onClick={() => handleLinkClick('about')}>Company / About Us</div>
          <div className="mobile-link" onClick={() => handleLinkClick('careers')}>Careers</div>
          <div className="mobile-link" onClick={() => handleLinkClick('blog')}>Insights</div>
          <div
            className="mobile-link"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestDemo?.();
            }}
          >
            Contact
          </div>
          <div className="mobile-link" onClick={() => handleLinkClick('casestudies')}>Case study</div>
          <Button 
            variant="type2" 
            size="standard" 
            showArrow={false}
            style={{ width: '100%', marginTop: '12px', borderRadius: '8px' }}
            onClick={() => { setMobileMenuOpen(false); onRequestDemo(); }}
          >
            Enquire Now
          </Button>
        </div>
      )}

      <style>{`
        /* EXACT USER SPECIFIED .mega-menu-glass-panel STYLING RULES */
        .mega-menu-glass-panel {
          background: rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(50px) saturate(210%) !important;
          -webkit-backdrop-filter: blur(50px) saturate(210%) !important;
          border-radius: 0 0 24px 24px;
          border: 1px solid rgba(255, 255, 255, 0.8) !important;
          box-shadow: 
            inset 0 1px 1px 0 rgba(255, 255, 255, 1),
            0 20px 40px -10px rgba(0, 0, 0, 0.12),
            0 32px 64px -16px rgba(15, 23, 42, 0.18) !important;
          color: #0f172a !important;
        }

        /* Layout only — glass scroll styles live in index.css (site-wide) */
        .custom-glass-navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: 112px;
          display: flex;
          align-items: center;
          transform: translate3d(0, 0, 0);
          /* Reveal: smooth, gently decelerating slide. Only transform is
             animated on the header itself: opacity (or will-change:
             opacity) here would stop the glass layer's backdrop-filter
             from blurring the page behind it. */
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }
        /* The bar's contents fade with the slide instead. */
        .custom-glass-navbar-header > .navbar-container {
          opacity: 1;
          transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        /* Auto-hide: slide fully out, including the 72px glass feather
           below the bar, with a soft ease and a short content fade so it
           never snaps. Keyboard focus inside the bar brings it back. */
        .custom-glass-navbar-header.is-hidden {
          transform: translate3d(0, calc(-100% - 80px), 0);
          pointer-events: none;
          transition: transform 0.55s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .custom-glass-navbar-header.is-hidden > .navbar-container {
          opacity: 0;
          transition: opacity 0.4s ease 0.12s;
        }
        .custom-glass-navbar-header.is-hidden:focus-within {
          transform: translate3d(0, 0, 0);
          pointer-events: auto;
        }
        .custom-glass-navbar-header.is-hidden:focus-within > .navbar-container {
          opacity: 1;
        }
        @media (prefers-reduced-motion: reduce) {
          .custom-glass-navbar-header {
            transition: none;
          }
        }

        .navbar-container {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          width: 100%;
        }

        .brand-logo {
          position: relative;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-self: start;
          height: 32px;
          flex-shrink: 0;
        }

        .brand-logo-img {
          height: 32px;
          width: auto;
          max-width: 120px;
          display: block;
          object-fit: contain;
        }

        .brand-logo-img-light {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          filter: brightness(0) invert(1);
          opacity: calc(1 - var(--nav-fade, 0));
          pointer-events: none;
          transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .logo-blue-text {
          font-family: 'Poppins', sans-serif;
          font-size: 28px;
          font-weight: 700;
          color: #3488FF;
          letter-spacing: -0.5px;
          line-height: 1;
        }

        .desktop-center-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          justify-self: center;
          gap: 40px;
        }

        .nav-item-wrapper {
          position: relative;
          height: 112px;
          display: flex;
          align-items: center;
        }

        .custom-glass-nav-link {
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #475569;
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0;
          border-radius: 0;
          transition: color 0.45s ease;
        }

        .custom-glass-nav-link:hover, .custom-glass-nav-link.active {
          color: #3488FF;
        }

        .indicator-symbol {
          font-size: 14px;
          font-weight: 400;
          color: #475569;
          line-height: 1;
          transition: color 0.45s ease;
        }

        .custom-glass-nav-link:hover .indicator-symbol, .custom-glass-nav-link.active .indicator-symbol {
          color: #3488FF;
        }

        /* Solution pages: white → dark as glass fades in */
        .custom-glass-navbar-header.is-on-solution .custom-glass-nav-link,
        .custom-glass-navbar-header.is-on-solution .indicator-symbol {
          color: color-mix(in srgb, #ffffff calc((1 - var(--nav-fade, 0)) * 100%), #475569 calc(var(--nav-fade, 0) * 100%));
        }

        .custom-glass-navbar-header.is-on-solution .custom-glass-nav-link:hover,
        .custom-glass-navbar-header.is-on-solution .custom-glass-nav-link.active,
        .custom-glass-navbar-header.is-on-solution .custom-glass-nav-link:hover .indicator-symbol,
        .custom-glass-navbar-header.is-on-solution .custom-glass-nav-link.active .indicator-symbol {
          color: color-mix(in srgb, #ffffff calc((1 - var(--nav-fade, 0)) * 100%), #3488FF calc(var(--nav-fade, 0) * 100%));
        }

        .custom-glass-navbar-header.is-on-solution .mobile-toggle {
          color: color-mix(in srgb, #ffffff calc((1 - var(--nav-fade, 0)) * 100%), #0f172a calc(var(--nav-fade, 0) * 100%));
          transition: color 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          justify-self: end;
          gap: 16px;
        }

        /* FULL PAGE MEGA DROPDOWN PANEL */
        .full-page-glass-mega-panel {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          height: calc(100vh - 112px);
          min-height: calc(100vh - 112px);
          overflow-y: auto;
          animation: fullPageGlassSlideDown 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          display: flex;
          flex-direction: column;
          align-items: center;               /* Horizontally centered */
          justify-content: flex-start;        /* Aligned to Top-Center */
        }

        @keyframes fullPageGlassSlideDown {
          from {
            opacity: 0;
            transform: translateY(-12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* AMBIENT BLOBS */
        .ambient-dispersion-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.45;
          pointer-events: none;
          z-index: 0;
        }

        .blob-left {
          width: 500px;
          height: 500px;
          top: -80px;
          left: -80px;
          background: radial-gradient(circle, rgba(52, 136, 255, 0.3) 0%, rgba(52, 136, 255, 0) 70%);
        }

        .blob-right {
          width: 550px;
          height: 550px;
          bottom: -100px;
          right: -100px;
          background: radial-gradient(circle, rgba(147, 51, 234, 0.22) 0%, rgba(52, 136, 255, 0) 70%);
        }

        .blob-center {
          width: 400px;
          height: 400px;
          top: 20%;
          left: 45%;
          background: radial-gradient(circle, rgba(52, 136, 255, 0.15) 0%, rgba(52, 136, 255, 0) 70%);
        }

        /* CONTENT CONTAINER: ALIGNED TO TOP-CENTER */
        .mega-content-container {
          position: relative;
          z-index: 1;
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
          padding: 32px 48px 48px 48px;       /* Aligned to Top-Center with 32px top padding */
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;               /* Horizontally centered */
          justify-content: flex-start;        /* Top aligned */
        }

        /* BOTTOM DISMISS ZONE: CLOSES DROPDOWN WHEN CURSOR MOVES BELOW CONTENT GRID */
        .mega-panel-bottom-dismiss-zone {
          position: relative;
          z-index: 1;
          width: 100%;
          flex-grow: 1;
          min-height: 100px;
          cursor: default;
        }

        /* 4-COLUMN GRID LAYOUT */
        .mega-4col-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 48px;
          width: 100%;
          align-items: flex-start;            /* Top aligned columns */
        }

        .mega-col {
          grid-column: span 3;
        }

        .col-label-row {
          font-family: 'Poppins', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.2px;
          color: #94A3B8;
          text-transform: uppercase;
          margin-bottom: 24px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: color 0.2s ease;
        }

        .col-label-row:hover {
          color: #3488FF;
        }

        .arrow-icon {
          font-size: 14px;
          color: #94A3B8;
        }

        .col-links-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mega-link-item {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #0F172A;
          cursor: pointer;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .mega-link-item:hover {
          color: #3488FF;
          transform: translateX(6px);
        }

        .mega-link-item.sub-category-header {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.2px;
          color: #94A3B8;
          text-transform: uppercase;
          margin-top: 16px;
          margin-bottom: 4px;
          pointer-events: none;
        }

        .spotlight-card-wrapper {
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .spotlight-title {
          font-family: 'Poppins', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #0F172A;
          margin: 0 0 10px 0;
          line-height: 26px;
        }

        .spotlight-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          line-height: 20px;
          color: #64748B;
          margin: 0 0 16px 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .spotlight-img-box {
          width: 100%;
          height: 160px;
          overflow: hidden;
          border-radius: 14px;
          margin-bottom: 14px;
          box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);
        }

        .spotlight-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .spotlight-card-wrapper:hover .spotlight-img {
          transform: scale(1.04);
        }

        .spotlight-footer {
          font-family: 'Poppins', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: #94A3B8;
        }

        .val-prop-col {
          border-left: 1px solid rgba(15, 23, 42, 0.1);
          padding-left: 44px;
          display: flex;
          align-items: flex-start;
        }

        .val-prop-text {
          font-family: 'Poppins', sans-serif;
          font-size: 15px;
          line-height: 26px;
          font-weight: 400;
          color: #475569;
          margin: 0;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
        }

        .mobile-drawer {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #FFFFFF;
          padding: 24px;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1);
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-bottom: 1px solid #E2E8F0;
        }

        .mobile-link {
          font-size: 16px;
          font-weight: 600;
          color: #0F172A;
          padding: 8px 0;
          cursor: pointer;
        }

        .w-full {
          width: 100%;
        }

        @media (max-width: 1024px) {
          .navbar-container {
            display: flex;
            justify-content: space-between;
          }
          .desktop-center-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
          .nav-actions .figma-btn-master {
            display: none;
          }
          .mega-4col-grid {
            grid-template-columns: 1fr;
          }
          .val-prop-col {
            border-left: none;
            padding-left: 0;
            border-top: 1px solid rgba(15, 23, 42, 0.1);
            padding-top: 24px;
          }
          .full-page-glass-mega-panel {
            height: auto;
            min-height: auto;
          }
        }
      `}</style>
    </header>
  );
}
