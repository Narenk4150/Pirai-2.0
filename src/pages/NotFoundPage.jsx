import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import CTABanner from '../components/CTABanner';
import Button from '../components/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app-root not-found-page">
      <Navbar onRequestDemo={() => setModalOpen(true)} />
      <main>
        <section className="nf-hero">
          <div className="container nf-stage">
            {/* Large faint "404" watermark behind the message. */}
            <div className="nf-watermark" aria-hidden="true">404</div>
            <div className="nf-copy">
              <div className="nf-label">Page Not Found</div>
              <h1>
                <span className="nf-title">Oops! Something is not right.</span>
                <span className="nf-sub">Let’s get back on track.</span>
              </h1>
              <div className="nf-actions">
                <Button variant="type1" size="hero" onClick={() => navigate('/')}>
                  Back to Homepage
                </Button>
                <Button variant="type2" size="hero" onClick={() => navigate('/#solutions')}>
                  Explore Capabilities
                </Button>
              </div>
            </div>
          </div>
        </section>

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
        .nf-hero { padding:120px 0 200px; background:#fff; text-align:center; overflow:hidden; }
        .nf-stage { position:relative; padding-top:90px; }
        .nf-watermark {
          position:absolute;
          left:50%;
          top:0;
          transform:translateX(-50%);
          font-size:480px;
          line-height:1;
          font-weight:500;
          letter-spacing:-0.02em;
          white-space:nowrap;
          pointer-events:none;
          user-select:none;
          background:linear-gradient(180deg, #E3E9F2 0%, #EDF1F7 55%, rgba(255,255,255,0) 92%);
          -webkit-background-clip:text;
          background-clip:text;
          color:transparent;
        }
        .nf-copy { position:relative; z-index:1; padding-top:70px; }
        .nf-label { margin-bottom:40px; color:var(--primary); font-size:16px; }
        .nf-hero h1 { margin:0 0 40px; font-size:36px; line-height:48px; }
        .nf-title { display:block; font-weight:600; color:var(--heading); }
        .nf-sub { display:block; font-style:italic; font-weight:400; color:var(--primary); }
        .nf-actions { display:flex; justify-content:center; flex-wrap:wrap; gap:12px; }
        .nf-actions .figma-btn-master.size-hero {
          height:60px;
          min-width:193px;
          padding-left:12px;
          padding-bottom:6px;
        }
        .nf-actions .figma-btn-master.size-hero .text-inner { font-size:12px; }
        .nf-actions .figma-btn-master.btn-type1.size-hero { min-width:205px; }
        @media (max-width:900px){
          .nf-watermark{font-size:300px;}
        }
        @media (max-width:640px){
          .nf-hero{padding:110px 0 120px;}
          .nf-watermark{font-size:180px;}
          .nf-copy{padding-top:20px;}
          .nf-hero h1{font-size:28px; line-height:38px;}
        }
      `}</style>
    </div>
  );
}
