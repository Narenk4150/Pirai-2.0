import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Mail, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';

const LAST_UPDATED = 'May 09, 2024';
const PRIVACY_EMAIL = 'privacy@piraiinfo.com';

/** Sidebar "Contents" — ids match the numbered sections below. */
const CONTENTS = [
  { id: 'collecting-and-using', label: 'Collecting and Using Your Personal Data' },
  { id: 'types-of-data', label: 'Types of Data Collected' },
  { id: 'tracking-and-cookies', label: 'Tracking Technologies and Cookies' },
  { id: 'use-of-data', label: 'Use of Your Personal Data' },
  { id: 'childrens-privacy', label: "Children's Privacy" },
  { id: 'changes', label: 'Changes to This Privacy Policy' },
  { id: 'contact', label: 'Contact Us' },
];

const COOKIE_TYPES = [
  {
    title: 'Necessary / Essential Cookies',
    type: 'Session Cookies',
    purpose:
      'These Cookies are essential to provide you with services available through the Website and to enable you to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that you have asked for cannot be provided, and We only use these Cookies to provide you with those services.',
  },
  {
    title: 'Cookies Policy / Notice Acceptance Cookies',
    type: 'Persistent Cookies',
    purpose: 'These Cookies identify if users have accepted the use of cookies on the Website.',
  },
  {
    title: 'Functionality Cookie',
    type: 'Persistent Cookies',
    purpose:
      'These Cookies allow us to remember choices you make when you use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide you with a more personal experience and to avoid you having to re-enter your preferences every time you use the Website.',
  },
];

function Section({ id, number, title, children }) {
  return (
    <section id={id} className="pp-section" data-pp-section>
      <div className="pp-num">{number}</div>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicyPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [active, setActive] = useState(CONTENTS[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll-spy: highlight the section currently being read.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-pp-section]'));
    if (!sections.length) return undefined;
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      sections.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });
      // At the very bottom, the last section is the one being read.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const last = sections[sections.length - 1];
        if (last.getBoundingClientRect().top < window.innerHeight) current = last.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const goTo = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    if (window.__piraiLenis) window.__piraiLenis.scrollTo(el, { offset: -120 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <div className="app-root privacy-page">
      <Navbar onRequestDemo={() => setModalOpen(true)} />
      <main>
        <section className="pp-hero">
          <div className="container pp-grid">
            <div className="pp-eyebrow">Legal Information</div>
            <div className="pp-hero-main">
              <h1>Privacy Policy</h1>
              <p className="pp-updated">
                <CalendarDays size={15} strokeWidth={1.75} aria-hidden="true" />
                <span className="pp-updated-label">Last updated:</span>
                <time>{LAST_UPDATED}</time>
              </p>
              <h2 className="pp-intro-title">Thank you for visiting the Pirai Infotech privacy notice.</h2>
              <p className="pp-intro">
                This Privacy Policy describes Our policies and procedures on the collection, use and
                disclosure of your information when you use the Service and tells you about your privacy
                rights and how the law protects you.
              </p>
              <p className="pp-intro">
                We use your Personal data to provide and improve the Service. By using the Service, you
                agree to the collection and use of information in accordance with this Privacy Policy.
              </p>
            </div>
          </div>
        </section>

        <section className="pp-body">
          <div className="container pp-grid">
            <nav className="pp-toc" aria-label="Contents">
              <div className="pp-toc-label">Contents</div>
              <ol>
                {CONTENTS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={active === item.id ? 'is-active' : ''}
                      aria-current={active === item.id ? 'true' : undefined}
                      onClick={(event) => goTo(event, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="pp-content">
              <Section id="collecting-and-using" number="01" title="Collecting and Using Your Personal Data">
                <p>
                  We use your Personal data to provide and improve the Service. By using the Service, you
                  agree to the collection and use of information in accordance with this Privacy Policy.
                  When you interact with Our website or services, we collect specific categories of
                  personal and usage information as outlined below.
                </p>
              </Section>

              <Section id="types-of-data" number="02" title="Types of Data Collected">
                <h3>Personal Data</h3>
                <p>
                  While using Our Service, We may ask you to provide Us with certain personally
                  identifiable information that can be used to contact or identify you. Personally
                  identifiable information may include, but is not limited to:
                </p>
                <ul>
                  <li>Email address</li>
                  <li>First name and last name</li>
                  <li>Phone number</li>
                  <li>Address, State, Province, ZIP/Postal code, City</li>
                  <li>Usage Data</li>
                </ul>
                <h3>Usage Data</h3>
                <p>Usage Data is collected automatically when using the Service.</p>
                <p>
                  Usage Data may include information such as your Device&apos;s Internet Protocol address
                  (e.g. IP address), browser type, browser version, the pages of our Service that you
                  visit, the time and date of your visit, the time spent on those pages, unique device
                  identifiers and other diagnostic data.
                </p>
                <ul>
                  <li>Device IP address</li>
                  <li>Browser type and version</li>
                  <li>Pages visited</li>
                  <li>Date and time of visits</li>
                  <li>Time spent on pages</li>
                  <li>Unique device identifiers</li>
                  <li>Diagnostic data</li>
                </ul>
                <p>
                  When you access the Service by or through a mobile device, We may collect certain
                  information automatically, including, but not limited to, the type of mobile device you
                  use, your mobile device unique ID, the IP address of your mobile device, your mobile
                  operating system, the type of mobile Internet browser you use, unique device identifiers
                  and other diagnostic data.
                </p>
                <p>
                  We may also collect information that your browser sends whenever you visit our Service
                  or when you access the Service by or through a mobile device.
                </p>
              </Section>

              <Section id="tracking-and-cookies" number="03" title="Tracking Technologies and Cookies">
                <p>
                  We use Cookies and similar tracking technologies to track the activity on Our Service
                  and store certain information. Tracking technologies used are beacons, tags, and scripts
                  to collect and track information and to improve and analyze Our Service. The
                  technologies We use may include:
                </p>
                <ul className="pp-list-spaced">
                  <li>
                    <strong>Cookies or Browser Cookies</strong> — A cookie is a small file placed on your
                    Device. You can instruct your browser to refuse all Cookies or to indicate when a
                    Cookie is being sent. However, if you do not accept Cookies, you may not be able to
                    use some parts of our Service. Unless you have adjusted your browser setting so that
                    it will refuse Cookies, our Service may use Cookies.
                  </li>
                  <li>
                    <strong>Web Beacons —</strong> Certain sections of our Service and our emails may
                    contain small electronic files known as web beacons (also referred to as clear gifs,
                    pixel tags, and single-pixel gifs) that permit the Company, for example, to count
                    users who have visited those pages or opened an email and for other related website
                    statistics (for example, recording the popularity of a certain section and verifying
                    system and server integrity).
                  </li>
                </ul>
                <p>
                  Cookies can be &quot;Persistent&quot; or &quot;Session&quot; Cookies. Persistent Cookies
                  remain on your personal computer or mobile device when you go offline, while Session
                  Cookies are deleted as soon as you close your web browser.
                </p>
                <p>We use both Session and Persistent Cookies for the purposes set out below:</p>

                <div className="pp-cookies">
                  {COOKIE_TYPES.map((cookie) => (
                    <article key={cookie.title} className="pp-cookie">
                      <div className="pp-cookie-head">
                        <h3>{cookie.title}</h3>
                        <span className="pp-badge">
                          <span className="pp-badge-dot" aria-hidden="true" />
                          {cookie.type}
                        </span>
                      </div>
                      <p className="pp-cookie-meta">
                        <span>
                          Type: <strong>{cookie.type}</strong>
                        </span>
                        <span className="pp-meta-dot" aria-hidden="true" />
                        <span>
                          Administered by<strong>: Us</strong>
                        </span>
                      </p>
                      <p className="pp-cookie-purpose">
                        <strong>Purpose:</strong> {cookie.purpose}
                      </p>
                    </article>
                  ))}
                </div>

                <p>
                  For more information about the cookies we use and your choices regarding cookies,
                  please visit our Cookies Policy or the Cookies section of our Privacy Policy.
                </p>
              </Section>

              <Section id="use-of-data" number="04" title="Use of Your Personal Data">
                <p>The Company may use Personal Data for the following purposes:</p>
                <ul>
                  <li>
                    We may use your information for other purposes, such as data analysis, identifying
                    usage trends, determining the effectiveness of our promotional campaigns and to
                    evaluate and improve our Service, products, services, marketing and your experience.
                  </li>
                  <li>To attend and manage your requests to Us.</li>
                  <li>
                    To contact you by email, telephone calls, SMS, or other equivalent forms of electronic
                    communication, such as a mobile application&apos;s push notifications regarding
                    updates or informative communications related to the functionalities, services,
                    including the security updates, when necessary or reasonable for their implementation.
                  </li>
                </ul>
                <div className="pp-notice" role="note">
                  <ShieldCheck size={22} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    Our organization does not participate in data sales to third parties, whether for
                    marketing or any other intent.
                  </span>
                </div>
              </Section>

              <Section id="childrens-privacy" number="05" title="Children's Privacy">
                <p>
                  Our Service does not address anyone under the age of 13. We do not knowingly collect
                  personally identifiable information from anyone under the age of 13. If you are a parent
                  or guardian and you are aware that your child has provided Us with Personal Data, please
                  contact Us.
                </p>
                <p>
                  If We become aware that We have collected Personal Data from anyone under the age of 13
                  without verification of parental consent, We take steps to remove that information from
                  Our servers.
                </p>
                <p>
                  If We need to rely on consent as a legal basis for processing your information and your
                  country requires consent from a parent, We may require your parent&apos;s consent before
                  We collect and use that information.
                </p>
              </Section>

              <Section id="changes" number="06" title="Changes to This Privacy Policy">
                <p>
                  We may update Our Privacy Policy from time to time. We will notify you of any changes by
                  posting the new Privacy Policy on this page.
                </p>
                <p>
                  We will let you know via email and/or a prominent notice on Our Service, prior to the
                  change becoming effective and update the &quot;Last updated&quot; date at the top of
                  this Privacy Policy.
                </p>
                <p>
                  You are advised to review this Privacy Policy periodically for any changes. Changes to
                  this Privacy Policy are effective when they are posted on this page.
                </p>
              </Section>

              <Section id="contact" number="07" title="Questions About Your Privacy?">
                <a className="pp-contact" href={`mailto:${PRIVACY_EMAIL}`}>
                  <span className="pp-contact-icon" aria-hidden="true">
                    <Mail size={22} strokeWidth={1.75} />
                  </span>
                  <span className="pp-contact-copy">
                    <span className="pp-contact-label">Email</span>
                    <span className="pp-contact-value">{PRIVACY_EMAIL}</span>
                  </span>
                </a>
              </Section>
            </div>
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
        .privacy-page main { background: #FFFFFF; }

        /* Two columns, matching the careers detail page: label | content. */
        .pp-grid {
          display: grid;
          grid-template-columns: 305px minmax(0, 1fr);
        }

        /* ---- Hero ---- */
        .pp-hero {
          padding: 165px 0 64px;
          border-bottom: 1px solid #E8ECF2;
        }
        .pp-eyebrow {
          padding-top: 6px;
          color: var(--primary);
          font-size: 16px;
          line-height: 22px;
        }
        .pp-hero-main {
          max-width: 800px;
        }
        .pp-hero h1 {
          margin: 0 0 40px;
          font-size: 64px;
          line-height: 76px;
          font-weight: 500;
          letter-spacing: -0.03em;
          color: var(--heading);
        }
        .pp-updated {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 40px;
          font-size: 14px;
          color: var(--heading);
          font-weight: 500;
        }
        .pp-updated svg { color: var(--primary); }
        .pp-updated-label {
          color: #94A3B8;
          font-weight: 400;
        }
        .pp-intro-title {
          margin: 0 0 18px;
          font-size: 20px;
          line-height: 28px;
          font-weight: 500;
          color: var(--heading);
        }
        .pp-intro {
          margin: 0 0 16px;
          font-size: 16px;
          line-height: 24px;
          color: #475569;
        }
        .pp-intro:last-child { margin-bottom: 0; }

        /* ---- Body ---- */
        .pp-body {
          padding: 64px 0 120px;
        }
        .pp-toc {
          position: sticky;
          top: 140px;
          align-self: start;
          max-width: 220px;
        }
        .pp-toc-label {
          margin-bottom: 40px;
          font-size: 14px;
          font-weight: 500;
          color: #94A3B8;
        }
        .pp-toc ol {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .pp-toc a {
          position: relative;
          display: block;
          padding-left: 25px;
          font-size: 16px;
          line-height: 24px;
          color: #94A3B8;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .pp-toc a::before {
          content: '';
          position: absolute;
          left: 0;
          top: 11px;
          width: 16px;
          height: 3px;
          border-radius: 2px;
          background: #E2E8F0;
          transition: background-color 0.25s ease, width 0.25s ease;
        }
        .pp-toc a:hover { color: var(--heading); }
        .pp-toc a.is-active {
          color: var(--heading);
        }
        .pp-toc a.is-active::before {
          background: var(--primary);
        }

        .pp-content { min-width: 0; }
        .pp-section {
          padding: 44px 0 36px;
          border-bottom: 1px solid #E8ECF2;
          scroll-margin-top: 120px;
        }
        .pp-section:first-child { padding-top: 0; }
        .pp-section:last-child { border-bottom: 0; }
        .pp-num {
          margin-bottom: 32px;
          font-size: 16px;
          font-weight: 500;
          letter-spacing: 0.12em;
          color: var(--primary);
        }
        .pp-section h2 {
          margin: 0 0 16px;
          font-size: 24px;
          line-height: 32px;
          font-weight: 500;
          color: var(--heading);
        }
        .pp-section h3 {
          margin: 24px 0 18px;
          font-size: 18px;
          line-height: 26px;
          font-weight: 500;
          color: var(--heading);
        }
        .pp-section h2 + h3 { margin-top: 0; }
        .pp-section p,
        .pp-section li {
          font-size: 14px;
          line-height: 21px;
          color: #475569;
        }
        .pp-section p {
          margin: 0 0 16px;
        }
        .pp-section p:last-child { margin-bottom: 0; }
        .pp-section ul {
          margin: 0 0 16px;
          padding-left: 21px;
        }
        .pp-section ul li::marker { font-size: 0.75em; }
        .pp-section ul.pp-list-spaced { display: flex; flex-direction: column; gap: 16px; }
        .pp-section strong {
          font-weight: 600;
          color: #334155;
        }

        /* Cookie cards */
        .pp-cookies {
          display: flex;
          flex-direction: column;
          gap: 32px;
          margin: 32px 0;
          padding-top: 32px;
          border-top: 1px solid #E8ECF2;
        }
        .pp-cookie {
          padding: 16px 16px 18px;
          border-radius: 16px;
          background: #EFF1F5;
        }
        .pp-cookie-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 14px;
        }
        .pp-cookie h3 {
          margin: 0;
          font-size: 24px;
          line-height: 32px;
          font-weight: 500;
        }
        .pp-badge {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 24px;
          padding: 0 10px;
          border: 1px solid var(--primary);
          border-radius: 999px;
          color: var(--primary);
          font-size: 12px;
          font-weight: 500;
          margin-top: 4px;
        }
        .pp-badge-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: currentColor;
        }
        .pp-section .pp-cookie-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 20px;
          margin: 0 0 14px;
          font-size: 18px;
          line-height: 26px;
          color: #475569;
        }
        .pp-cookie-meta strong {
          font-weight: 500;
          color: var(--heading);
        }
        .pp-meta-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--primary);
        }
        .pp-section .pp-cookie-purpose { margin: 0; max-width: none; }

        /* No-data-sales notice */
        .pp-notice {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 28px;
          padding: 16px 16px;
          border-radius: 16px;
          background: #EFF1F5;
          color: var(--primary);
          font-size: 15px;
          line-height: 22px;
          font-weight: 500;
        }
        .pp-notice svg { flex-shrink: 0; }

        /* Contact */
        .pp-contact {
          display: inline-flex;
          align-items: flex-start;
          gap: 24px;
          text-decoration: none;
        }
        .pp-contact-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border: 1px solid #CBD5E1;
          border-radius: 6px;
          color: var(--primary);
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .pp-contact:hover .pp-contact-icon {
          border-color: var(--primary);
          background: #F5F9FF;
        }
        .pp-contact-copy {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 4px;
        }
        .pp-contact-label {
          font-size: 14px;
          color: #475569;
        }
        .pp-contact-value {
          font-size: 14px;
          color: var(--heading);
        }
        .pp-contact:hover .pp-contact-value { color: var(--primary); }

        @media (max-width: 990px) {
          .pp-grid { grid-template-columns: 1fr; }
          .pp-eyebrow { margin-bottom: 16px; }
          .pp-hero { padding-top: 140px; }
          .pp-hero h1 { font-size: 44px; line-height: 52px; margin-bottom: 24px; }
          .pp-toc {
            position: static;
            max-width: none;
            margin-bottom: 40px;
          }
          .pp-toc-label { margin-bottom: 16px; }
          .pp-toc ol { gap: 10px; }
        }
        @media (max-width: 640px) {
          .pp-cookie-head { flex-direction: column; gap: 10px; }
          .pp-cookie h3 { font-size: 20px; line-height: 28px; }
          .pp-section .pp-cookie-meta { font-size: 15px; }
          .pp-notice { align-items: flex-start; }
        }
      `}</style>
    </div>
  );
}
