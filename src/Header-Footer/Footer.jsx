import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Building2, Globe2 } from 'lucide-react';
import logo from '../assets/ARS_Publika.png';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-emerald-950 text-stone-300 pt-16 pb-8 border-t border-emerald-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-emerald-900/60">
          
          {/* Column 1: Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="ARS Publika Logo"
                className="h-11 w-auto object-contain brightness-110"
              />
              <span className="font-bold text-lg text-white tracking-tight">
                ARS PUBLIKA
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {t('footer.aboutText')}
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.facebook.com/arspublika"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="w-9 h-9 rounded-full bg-emerald-900/80 hover:bg-[#1877F2] text-stone-300 hover:text-white flex items-center justify-center transition-all border border-emerald-800/80 hover:border-[#1877F2] shadow-xs hover:scale-108 active:scale-95 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href="https://www.instagram.com/ars.publika/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-full bg-emerald-900/80 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-stone-300 hover:text-white flex items-center justify-center transition-all border border-emerald-800/80 hover:border-pink-500 shadow-xs hover:scale-108 active:scale-95 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-emerald-400 transition-colors">
                  {t('nav.aboutUs')}
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-emerald-400 transition-colors">
                  {t('nav.events')}
                </Link>
              </li>
              <li>
                <Link to="/official-documents" className="hover:text-emerald-400 transition-colors">
                  {t('nav.officialDocuments')}
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-emerald-400 transition-colors">
                  {t('nav.contactUs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Projects */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              {t('nav.events')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  to="/events?kategoria=vendore"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{t('nav.localProjects')}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/events?kategoria=nderkombtare"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <Globe2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{t('nav.intlProjects')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              {t('footer.contactUs')}
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{t('contactPage.address')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Besart_e@hotmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="flex flex-wrap items-center gap-1.5">
                  <a href="tel:+38978237813" className="hover:text-emerald-400 transition-colors">+389 78 237 813</a>
                  <span className="text-stone-600">/</span>
                  <a href="tel:+38975864440" className="hover:text-emerald-400 transition-colors">+389 75 864 440</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          
          {/* Bottom Left: Copyright */}
          <div>
            &copy; {new Date().getFullYear()} ARS Publika. {t('footer.rights')}
          </div>

          {/* Bottom Right: Terms of Service & Privacy Policy */}
          <div className="flex items-center gap-6">
            <Link
              to="/terms-of-service"
              className="hover:text-emerald-400 transition-colors font-medium"
            >
              {t('footer.terms')}
            </Link>
            <span className="text-stone-700">•</span>
            <Link
              to="/privacy-policy"
              className="hover:text-emerald-400 transition-colors font-medium"
            >
              {t('footer.privacy')}
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
