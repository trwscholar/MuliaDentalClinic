import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ServicesGrid from './components/ServicesGrid';
import WhyChooseUs from './components/WhyChooseUs';
import AppointmentForm from './components/AppointmentForm';
import Testimonials from './components/Testimonials';
import InsuranceMarquee from './components/InsuranceMarquee';
import LocationContact from './components/LocationContact';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <AppointmentForm />
      <Testimonials />
      <InsuranceMarquee />
      <LocationContact />
      <CtaBanner />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;