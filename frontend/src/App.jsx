import React, { useState, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSlider from './components/sections/HeroSlider';
import WhyChooseUs from './components/sections/WhyChooseUs';
import OurServices from './components/sections/OurServices';
import OurTeam from './components/sections/OurTeam';
import HireDriverBanner from './components/sections/HireDriverBanner';
import BookingModal from './components/sections/BookingModal';

import AboutPage from './components/pages/AboutPage';
import ServicesPage from './components/pages/ServicesPage';
import TeamPage from './components/pages/TeamPage';
import LocationPage from './components/pages/LocationPage';
import ContactPage from './components/pages/ContactPage';
import QuotePage from './components/pages/QuotePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function HomeRoute({ onQuote }) {
  const navigate = useNavigate();
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSlider
        onOpenBooking={onQuote}
        onExploreServices={() => navigate('/services')}
      />
      <WhyChooseUs onLearnMore={() => navigate('/about')} />
      <OurServices onSelectService={(serviceId) => navigate('/services')} />
      <OurTeam />
      <HireDriverBanner
        onOpenBooking={onQuote}
        onExploreServices={() => navigate('/services')}
      />
    </motion.div>
  );
}

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navigateToQuote = (serviceName = '') => {
    setSelectedService(serviceName);
    navigate('/quote');
  };

  const openBookingModal = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
    setSelectedService('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070c32] text-white flex flex-col font-sans selection:bg-[#f19e02] selection:text-[#070c32]">
        <ScrollToTop />
        <Navbar />

        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <HomeRoute
                    onQuote={() => navigateToQuote('')}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <AboutPage onOpenBooking={() => navigateToQuote('')} onNavigate={(path) => navigate(path === 'home' ? '/' : `/${path}`)} />
                  </motion.div>
                }
              />
              <Route
                path="/services"
                element={
                  <motion.div key="services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <ServicesPage
                      focusedServiceId=""
                      onOpenBooking={() => navigateToQuote('')}
                      onSelectService={(serviceTitle) => navigateToQuote(serviceTitle)}
                    />
                  </motion.div>
                }
              />
              <Route
                path="/team"
                element={
                  <motion.div key="team" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <TeamPage onOpenBooking={() => navigateToQuote('')} onNavigate={(path) => navigate(path === 'home' ? '/' : `/${path}`)} />
                  </motion.div>
                }
              />
              <Route
                path="/location"
                element={
                  <motion.div key="location" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <LocationPage onOpenBooking={() => navigateToQuote('')} onNavigate={(path) => navigate(path === 'home' ? '/' : `/${path}`)} />
                  </motion.div>
                }
              />
              <Route
                path="/contact"
                element={
                  <motion.div key="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <ContactPage onOpenBooking={() => navigateToQuote('')} />
                  </motion.div>
                }
              />
              <Route
                path="/quote"
                element={
                  <motion.div key="quote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <QuotePage initialService={selectedService} onNavigate={(path) => navigate(path === 'home' ? '/' : `/${path}`)} />
                  </motion.div>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer onOpenBooking={() => navigateToQuote('')} onSelectTab={(path) => navigate(path === 'home' ? '/' : `/${path}`)} />

        <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} initialService={selectedService} />
      </div>
    </MotionConfig>
  );
}
