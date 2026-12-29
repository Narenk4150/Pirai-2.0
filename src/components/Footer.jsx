import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { getSolutionIdFromLabel } from '../data/solutions';

const PAGE_ROUTES = {
  home: '/',
  about: '/about',
  'about-us': '/about',
  company: '/about',
  casestudies: '/case-studies',
  'case-studies': '/case-studies',
  careers: '/careers',
  blog: '/blog',
  insights: '/blog',
  contact: '/contact',
  products: '/products',
  privacy: '/privacy',
  industries: '/industries',
};

export default function Footer({ onNavigate }) {
  const navigate = useNavigate();

  const handleNavigate = (target) => {
    if (PAGE_ROUTES[target]) {
      navigate(PAGE_ROUTES[target]);
      onNavigate?.(target);
      return;
    }
    const solutionId = getSolutionIdFromLabel(target);
    if (solutionId) {
      navigate(`/solutions/${solutionId}`);
      onNavigate?.(target);
      return;
    }
    if (target === 'solutions') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      onNavigate?.(target);
      return;
    }
    onNavigate?.(target);
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-card" data-reveal data-reveal-y="24" data-reveal-duration="0.55">
          {/* Top Row: logo + rule + tagline | social icons on the rule */}
          <div className="footer-top-row">
            <div className="brand-col">
              <div className="footer-logo" onClick={() => handleNavigate('home')} style={{ cursor: 'pointer' }}>
                <img
                  src="/images/Homepage/Hero%20Section/Pirai_Logo.svg"
                  alt="Pirai"
                  className="footer-logo-img"
                />
              </div>
              <div className="brand-rule" aria-hidden="true" />
              <p className="brand-description">
                Easily adapt to changes and scale your operations with our flexible infrastructure, designed to support your business growth.
              </p>
            </div>

            <div className="social-icons-right">
              <a
                href="https://www.facebook.com/piraiinfotech2017"
                className="social-link"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.3 0-3.9 1.4-3.9 4v2.2H9v3h2.4V21z"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/company/pirai-infotech/"
                className="social-link"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><rect x="3.5" y="9" width="3.5" height="11.5" rx="0.6"/><circle cx="5.25" cy="5.25" r="1.9"/><path d="M10 9h3.3v1.6c.6-1 1.8-1.9 3.6-1.9 2.6 0 3.6 1.7 3.6 4.6v7.2h-3.5v-6.3c0-1.4-.4-2.3-1.6-2.3-1.3 0-1.9 1-1.9 2.3v6.3H10z"/></svg>
              </a>
              <a
                href="https://www.instagram.com/piraiinfotech/"
                className="social-link"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.3" y1="6.7" x2="17.31" y2="6.7"/></svg>
              </a>
              <a
                href="https://twitter.com/InfotechPirai"
                className="social-link"
                aria-label="X (Twitter)"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l16 16"/><path d="M20 4L13.6 11.2"/><path d="M10.4 12.8L4 20"/><path d="M4 4h4.5L20 20h-4.5z" strokeWidth="1.2"/></svg>
              </a>
            </div>
          </div>

          {/* 3-Column Row */}
          <div className="footer-three-cols">
            {/* Column 1: Contact (with icon per row) */}
            <div className="contact-col">
              <div className="contact-item">
                <div className="contact-icon-box"><Mail size={24} strokeWidth={1.6} /></div>
                <div>
                  <div className="contact-label">Email</div>
                  <a href="mailto:sales@piraiinfo.com" className="contact-value">sales@piraiinfo.com</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-box"><Phone size={24} strokeWidth={1.6} /></div>
                <div>
                  <div className="contact-label">Mobile</div>
                  <a href="tel:+917397629479" className="contact-value">+91 7397 629 479</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-box"><MapPin size={24} strokeWidth={1.6} /></div>
                <div>
                  <div className="contact-label">Address</div>
                  <div className="contact-value address">
                    6, 32, Kamaraj Rd, Arumugam Nagar,<br />
                    Mahalingapuram, Tamil Nadu 642002
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Solution */}
            <div className="sitemap-col">
              <div className="col-title">Solution</div>
              <ul className="col-links">
                <li><span onClick={() => handleNavigate('AI & Intelligent Automation')}>AI & Intelligent Automation</span></li>
                <li><span onClick={() => handleNavigate('Enterprise Engineering')}>Enterprise Engineering</span></li>
                <li><span onClick={() => handleNavigate('Cloud & Platform Systems')}>Cloud & Platform Systems</span></li>
                <li><span onClick={() => handleNavigate('Data & Intelligence')}>Data & Intelligence</span></li>
                <li><span onClick={() => handleNavigate('Quality & Reliability')}>Quality & Reliability</span></li>
                <li><span onClick={() => handleNavigate('CTO as Service')}>CTO as Service</span></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="sitemap-col">
              <div className="col-title">Company</div>
              <ul className="col-links">
                <li><span onClick={() => handleNavigate('industries')}>Industries</span></li>
                <li><span onClick={() => handleNavigate('casestudies')}>Case Studies</span></li>
                <li><span onClick={() => handleNavigate('blog')}>Insights</span></li>
                <li><span onClick={() => handleNavigate('about')}>About Us</span></li>
                <li><span onClick={() => handleNavigate('careers')}>Careers</span></li>
                <li><span onClick={() => handleNavigate('contact')}>Contact</span></li>
              </ul>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="footer-bottom-row">
            <div className="copyright-text">
              © 2026 Pirai. All rights reserved.
            </div>

            <div className="legal-links">
              <a href="/privacy" onClick={(e) => { e.preventDefault(); handleNavigate('privacy'); }}>Privacy Policy</a>
              <span className="legal-bullet">•</span>
              <a href="#">Terms of Service</a>
              <span className="legal-bullet">•</span>
              <a href="#">Security</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .footer-section {
          padding-bottom: 80px;
          background: #FFFFFF;
        }

        .footer-card {
          background: #FFFFFF;
          border: 1px solid #E8ECF2;
          border-radius: 24px;
          padding: 40px 48px 40px;
          display: flex;
          flex-direction: column;
        }

        /* Top row: brand (logo, rule, tagline) with socials sitting on the rule. */
        .footer-top-row {
          display: flex;
          align-items: flex-start;
          gap: 0;
          margin-bottom: 40px;
        }
        .brand-col {
          flex: 1 1 auto;
          min-width: 0;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          height: 32px;
        }
        .footer-logo-img {
          height: 32px;
          width: auto;
          display: block;
        }
        .brand-rule {
          height: 1px;
          margin: 14px 0 22px;
          background: #E8ECF2;
        }
        .brand-description {
          max-width: 400px;
          margin: 0;
          font-size: 14px;
          line-height: 21px;
          color: var(--heading);
        }

        .social-icons-right {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 26px;
        }
        .social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #DCE9FF;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .social-link:hover {
          background: var(--primary);
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        /* Contact | Solution | Company */
        .footer-three-cols {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 262px 173px;
          gap: 0;
          padding-bottom: 32px;
          border-bottom: 1px solid #E8ECF2;
        }

        .contact-col {
          display: flex;
          flex-direction: column;
          gap: 36px;
        }
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 24px;
        }
        .contact-icon-box {
          width: 52px;
          height: 52px;
          border-radius: 6px;
          border: 1px solid #94A3B8;
          background: #FFFFFF;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .contact-label {
          margin: 2px 0 10px;
          font-size: 14px;
          line-height: 20px;
          font-weight: 400;
          color: #475569;
        }
        .contact-value {
          display: block;
          font-size: 14px;
          line-height: 21px;
          color: var(--heading);
          font-weight: 400;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        a.contact-value:hover {
          color: var(--primary);
        }

        .sitemap-col {
          display: flex;
          flex-direction: column;
          padding-top: 6px;
        }
        .col-title {
          font-size: 16px;
          line-height: 24px;
          font-weight: 600;
          color: var(--primary);
          margin-bottom: 26px;
        }
        .col-links {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .col-links li {
          line-height: 21px;
          font-size: 14px;
        }
        .col-links span {
          font-size: 14px;
          line-height: 21px;
          color: #334155;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .col-links span:hover {
          color: var(--primary);
        }

        .footer-bottom-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 32px;
          font-size: 14px;
          color: #475569;
          flex-wrap: wrap;
          gap: 16px;
        }
        .legal-links {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .legal-links a {
          color: #475569;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .legal-links a:hover {
          color: var(--primary);
        }
        .legal-bullet {
          color: #94A3B8;
          font-size: 10px;
        }

        @media (max-width: 900px) {
          .footer-card {
            padding: 32px 24px;
          }
          .footer-top-row {
            flex-direction: column;
            gap: 24px;
          }
          .brand-col {
            width: 100%;
          }
          .social-icons-right {
            margin-top: 0;
          }
          .footer-three-cols {
            grid-template-columns: 1fr 1fr;
            gap: 40px 24px;
          }
          .contact-col {
            grid-column: 1 / -1;
          }
          .footer-bottom-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
