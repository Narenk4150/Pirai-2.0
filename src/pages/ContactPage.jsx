import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';
import EngineeringChallengeCTA from '../components/EngineeringChallengeCTA';
import ContactForm from '../components/ContactForm';

export default function ContactPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app-root contact-page">
      <Navbar onRequestDemo={() => setModalOpen(true)} />
      <main>
        <section className="contact-hero">
          <div className="container">
            <ContactForm idPrefix="contact-page" />
          </div>
        </section>

        <EngineeringChallengeCTA
          onDiscussChallenge={() => setModalOpen(true)}
          onExploreSolutions={() => navigate('/')}
        />
      </main>
      <Footer />
      <DemoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} selectedSolution={null} />

      <style>{`
        .contact-hero { padding:140px 0 80px; background:#fff; }
      `}</style>
    </div>
  );
}
