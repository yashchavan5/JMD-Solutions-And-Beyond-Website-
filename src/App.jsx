import React from 'react';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ClientsSection from './components/ClientsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Main App Component
export default function JMDWebsite() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-purple-950 text-white overflow-x-hidden">
      <StarField />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
