import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './Header-Footer/Header';
import Footer from './Header-Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import SplashIntro from './components/SplashIntro';

// Pages
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Events from './pages/Events';
import OfficialDocuments from './pages/OfficialDocuments';
import ContactUs from './pages/ContactUs';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';

function App() {
  return (
    <BrowserRouter>
      <SplashIntro />
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/events" element={<Events />} />
            <Route path="/official-documents" element={<OfficialDocuments />} />
            <Route path="/contact-us" element={<ContactUs />} />
            
            {/* Legal Pages */}
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />

            {/* Aliases / Fallbacks */}
            <Route path="/about" element={<Navigate to="/about-us" replace />} />
            <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
            <Route path="/projects" element={<Navigate to="/events" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;