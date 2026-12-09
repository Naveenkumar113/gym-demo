import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProgramsSection from './components/ProgramsSection';
import FacilityGallery from './components/FacilityGallery';
import BmiTrialSection from './components/BmiTrialSection';
import MembershipPlans from './components/MembershipPlans';
import ContactTrialSection from './components/ContactTrialSection';
import Footer from './components/Footer';
import { buildWhatsAppUrl } from './data/gymData';

export default function App() {
  const [selectedGoal, setSelectedGoal] = useState('Weight Loss');

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hi IRONPULSE FITNESS — CHENNAI! I would like to know more about the New Year 2027 Offer & Free Trial at Velachery.'
  );

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1">
        <HeroSection />
        <ProgramsSection onSelectGoal={(goal) => setSelectedGoal(goal)} />
        <FacilityGallery />
        <BmiTrialSection onClaimTrial={(goal) => setSelectedGoal(goal)} />
        <MembershipPlans />
        <ContactTrialSection selectedGoal={selectedGoal} />
      </main>

      <Footer />

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa-btn"
        aria-label="Chat with IRONPULSE FITNESS CHENNAI on WhatsApp"
      >
        <MessageCircle size={20} />
        <span className="d-none d-sm-inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
