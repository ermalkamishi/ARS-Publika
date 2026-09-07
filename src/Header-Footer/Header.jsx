import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Globe, Menu, X, Building2, Globe2, Layers } from 'lucide-react';
import logo from '../assets/ARS_Publika.png';

export default function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  
  const [langOpen, setLangOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);

  const langRef = useRef(null);
  const projectsRef = useRef(null);

  const languages = [
    { code: 'sq', label: 'SHQ', full: 'Shqip' },
    { code: 'mk', label: 'MK', full: 'Македонски' },
    { code: 'en', label: 'EN', full: 'English' },
  ];

  const activeLangCode = i18n.resolvedLanguage || i18n.language || 'sq';
  const currentLang = languages.find((l) => l.code === activeLangCode) || languages[0];

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setLangOpen(false);
      }
      if (projectsRef.current && !projectsRef.current.contains(event.target)) {
        setProjectsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change & lock scroll
  useEffect(() => {
    setMobileMenuOpen(false);
    setProjectsOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    if (typeof window !== 'undefined') {
      localStorage.setItem('i18nextLng', code);
    }
    setLangOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-all duration-150 py-1 px-1 border-b-2 ${
      isActive
        ? 'text-emerald-800 font-semibold border-emerald-700'
        : 'text-stone-700 hover:text-emerald-700 border-transparent'
    }`;

  const isProjectsActive = location.pathname === '/events';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center group shrink-0 py-1">
            <img
              src={logo}
              alt="ARS Publika"
              className="h-14 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass}>
              {t('nav.home')}
            </NavLink>

            <NavLink to="/about-us" className={navLinkClass}>
              {t('nav.aboutUs')}
            </NavLink>

            {/* Events / Projects Dropdown */}
            <div
              ref={projectsRef}
              className="relative flex items-center group"
              onMouseEnter={() => setProjectsOpen(true)}
              onMouseLeave={() => setProjectsOpen(false)}
            >
              <Link
                to="/events"
                onClick={() => setProjectsOpen(false)}
                className={`flex items-center gap-1.5 text-sm font-medium py-1 px-1 border-b-2 transition-colors ${
                  isProjectsActive
                    ? 'text-emerald-800 font-semibold border-emerald-700'
                    : 'text-stone-700 hover:text-emerald-700 border-transparent'
                }`}
              >
                <span>{t('nav.events')}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    projectsOpen ? 'rotate-180 text-emerald-700' : 'text-stone-500 group-hover:text-emerald-700'
                  }`}
                />
              </Link>

              {projectsOpen && (
                <div className="absolute top-full left-0 w-64 pt-2 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-stone-100 p-2 space-y-1">
                    <Link
                      to="/events"
                      onClick={() => setProjectsOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                    >
                      <Layers className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div className="font-medium">{t('nav.allProjects')}</div>
                        <div className="text-[11px] text-stone-500">{t('nav.allProjectsSub')}</div>
                      </div>
                    </Link>

                    <Link
                      to="/events?kategoria=vendore"
                      onClick={() => setProjectsOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div className="font-medium">{t('nav.localProjects')}</div>
                        <div className="text-[11px] text-stone-500">{t('nav.localProjectsSub')}</div>
                      </div>
                    </Link>

                    <Link
                      to="/events?kategoria=nderkombtare"
                      onClick={() => setProjectsOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                    >
                      <Globe2 className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div className="font-medium">{t('nav.intlProjects')}</div>
                        <div className="text-[11px] text-stone-500">{t('nav.intlProjectsSub')}</div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/official-documents" className={navLinkClass}>
              {t('nav.officialDocuments')}
            </NavLink>
          </nav>

          {/* Right Area: Language Switcher & Contact Button */}
          <div className="hidden lg:flex items-center gap-5">
            
            {/* Language Switcher Dropdown */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 hover:bg-stone-200/80 text-stone-700 transition-colors border border-stone-200"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-700" />
                <span>{currentLang.label}</span>
                <ChevronDown
                  className={`w-3 h-3 text-stone-500 transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-stone-100 py-1.5 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-emerald-50 hover:text-emerald-900 transition-colors ${
                        i18n.language === lang.code
                          ? 'font-bold text-emerald-700 bg-emerald-50/70'
                          : 'text-stone-700'
                      }`}
                    >
                      <span>{lang.full}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 font-mono">
                        {lang.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Us - Green Button with White Text */}
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 shadow-sm hover:shadow transition-all transform active:scale-95"
            >
              {t('nav.contactUs')}
            </Link>
          </div>

          {/* Mobile Header Controls */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Language Pill on Mobile */}
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-stone-100 text-stone-700 border border-stone-200"
            >
              <Globe className="w-3 h-3 text-emerald-700" />
              <span>{currentLang.label}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Language Dropdown Modal */}
      {langOpen && (
        <div className="lg:hidden px-4 pb-3 border-b border-stone-100 bg-white">
          <div className="flex items-center justify-around py-2 bg-stone-50 rounded-lg">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => changeLanguage(lang.code)}
                className={`px-3 py-1.5 text-xs rounded-md font-medium transition-colors ${
                  i18n.language === lang.code
                    ? 'bg-emerald-700 text-white font-semibold shadow-xs'
                    : 'text-stone-700 hover:bg-stone-200'
                }`}
              >
                {lang.full} ({lang.label})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu & Backdrop */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 top-20 bg-stone-900/40 backdrop-blur-xs z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="relative z-50 lg:hidden border-t border-stone-100 bg-white px-5 pt-5 pb-8 space-y-4 shadow-2xl max-h-[calc(100vh-5rem)] overflow-y-auto">
            
            {/* Quick Language Switcher Bar on Mobile */}
            <div className="flex items-center justify-between p-1.5 bg-stone-100 rounded-xl mb-4 border border-stone-200">
              <span className="text-xs font-semibold text-stone-500 pl-2">Gjuha:</span>
              <div className="flex items-center gap-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => changeLanguage(lang.code)}
                    className={`px-3 py-1.5 text-xs rounded-lg font-bold transition-all ${
                      activeLangCode === lang.code
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900 active:bg-stone-200'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-3 rounded-xl font-medium text-base transition-colors ${
                  isActive ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'text-stone-700 active:bg-stone-100'
                }`
              }
            >
              {t('nav.home')}
            </NavLink>

            <NavLink
              to="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-3 rounded-xl font-medium text-base transition-colors ${
                  isActive ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'text-stone-700 active:bg-stone-100'
                }`
              }
            >
              {t('nav.aboutUs')}
            </NavLink>

            {/* Projects Submenu on Mobile */}
            <div className="rounded-xl border border-stone-200/80 overflow-hidden bg-stone-50/50">
              <div className="flex items-center justify-between w-full p-3 text-stone-800 font-medium text-base">
                <Link
                  to="/events"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 flex-1 text-stone-800 hover:text-emerald-700 active:text-emerald-800"
                >
                  <Globe2 className="w-4 h-4 text-emerald-700" />
                  <span>{t('nav.events')}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileProjectsOpen(!mobileProjectsOpen)}
                  className="p-1 text-stone-500 hover:text-emerald-700 cursor-pointer"
                  aria-label="Toggle projects submenu"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileProjectsOpen ? 'rotate-180 text-emerald-700' : 'text-stone-500'
                    }`}
                  />
                </button>
              </div>

              {mobileProjectsOpen && (
                <div className="px-3 pb-3 space-y-1.5 border-t border-stone-200/60 pt-2 bg-white">
                  <Link
                    to="/events"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-800 active:bg-emerald-100"
                  >
                    <Layers className="w-4 h-4 text-emerald-600" />
                    <span>{t('nav.allProjects')}</span>
                  </Link>
                  <Link
                    to="/events?kategoria=vendore"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-800 active:bg-emerald-100"
                  >
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    <span>{t('nav.localProjects')}</span>
                  </Link>
                  <Link
                    to="/events?kategoria=nderkombtare"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-800 active:bg-emerald-100"
                  >
                    <Globe2 className="w-4 h-4 text-emerald-600" />
                    <span>{t('nav.intlProjects')}</span>
                  </Link>
                </div>
              )}
            </div>

            <NavLink
              to="/official-documents"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-3 rounded-xl font-medium text-base transition-colors ${
                  isActive ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'text-stone-700 active:bg-stone-100'
                }`
              }
            >
              {t('nav.officialDocuments')}
            </NavLink>

            {/* Mobile Contact Us Button */}
            <div className="pt-3">
              <Link
                to="/contact-us"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3.5 rounded-full text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 active:scale-98 shadow-md transition-all"
              >
                {t('nav.contactUs')}
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
