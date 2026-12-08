import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Offer } from './components/Offer';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { SafetySection } from './components/SafetySection';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { TrustBar } from './components/TrustBar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyChooseUs } from './components/WhyChooseUs';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    'Anti Termite Management Services'
  );
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      setPrefilledMessage(
        `I would like to enquire about ${serviceTitle} in Bareilly.`
      );
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleClaimOffer = useCallback(() => {
    setPrefilledMessage(
      'I would like to claim the 10% OFF special offer on pest control services in Bareilly.'
    );
    scrollToContact();
  }, [scrollToContact]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#231717]">
        <Navbar />
        <main>
          <Hero />
          <TrustBar />
          <About />
          <Services onSelectService={handleSelectService} />
          <Offer onClaimOffer={handleClaimOffer} />
          <WhyChooseUs />
          <Process />
          <Portfolio />
          <SafetySection />
          <Testimonials />
          <FAQ />
          <Contact
            preselectedService={selectedService}
            prefilledMessage={prefilledMessage}
          />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
