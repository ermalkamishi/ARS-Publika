import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Globe, Menu, X, Building2, Globe2, Layers, Home, Users, FileText, Send, ArrowRight } from 'lucide-react';
import logo from '../assets/ARS_Publika.png';

export default function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  
  const [langOpen, setLangOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const langRef = useRef(null);
  const mobileLangRef = useRef(null);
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
      if (
        langRef.current && !langRef.current.contains(event.target) &&
        mobileLangRef.current && !mobileLangRef.current.contains(event.target)
      ) {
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
          <div className="flex lg:hidden items-center gap-2.5">
            {/* Language Pill on Mobile */}
            <div ref={mobileLangRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200/80 border border-stone-200 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-700" />
                <span>{currentLang.label}</span>
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-stone-100 py-1.5 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-emerald-50 hover:text-emerald-900 transition-colors ${
                        activeLangCode === lang.code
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

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 active:bg-stone-200 transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
          {/* Mobile Slide-Over Backdrop & Drawer via React Portal */}
      {mounted &&
        createPortal(
          <div className="lg:hidden">
            {/* Backdrop */}
            <div
              className={`fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-[99998] transition-opacity duration-300 ${
                mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Right Side Drawer */}
            <aside
              className={`fixed inset-y-0 right-0 h-full w-[80vw] max-w-[320px] bg-white z-[99999] shadow-2xl flex flex-col transform transition-transform duration-300 ease-out border-l border-stone-200 ${
                mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
              }`}
              aria-label="Mobile Navigation Menu"
            >
              {/* Drawer Header: Logo Badge & Close Button */}
              <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-stone-100 shrink-0 bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center p-1.5 shadow-2xs">
                    <img src={logo} alt="ARS Publika" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-extrabold text-base text-stone-900 tracking-tight">ARS PUBLIKA</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Scrollable Navigation Links */}
              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6 bg-white">
                <div className="space-y-1.5">
                    {/* Home */}
                    <NavLink
                      to="/"
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-emerald-100/90 text-emerald-950 font-bold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-emerald-800'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-emerald-700 text-white shadow-2xs'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            <Home className="w-4 h-4" />
                          </div>
                          <span>{t('nav.home')}</span>
                        </>
                      )}
                    </NavLink>

                    {/* About Us */}
                    <NavLink
                      to="/about-us"
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-emerald-100/90 text-emerald-950 font-bold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-emerald-800'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-emerald-700 text-white shadow-2xs'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            <Users className="w-4 h-4" />
                          </div>
                          <span>{t('nav.aboutUs')}</span>
                        </>
                      )}
                    </NavLink>

                    {/* Projects (Collapsible) */}
                    <div className="rounded-2xl transition-all">
                      <div
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                          isProjectsActive
                            ? 'bg-emerald-100/90 text-emerald-950 font-bold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-emerald-800'
                        }`}
                      >
                        <Link
                          to="/events"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 flex-1"
                        >
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isProjectsActive
                                ? 'bg-emerald-700 text-white shadow-2xs'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            <Layers className="w-4 h-4" />
                          </div>
                          <span>{t('nav.events')}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProjectsOpen(!mobileProjectsOpen)}
                          className="p-1.5 text-stone-400 hover:text-emerald-800 transition-colors cursor-pointer"
                          aria-label="Toggle projects list"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileProjectsOpen ? 'rotate-180 text-emerald-700' : 'text-stone-400'
                            }`}
                          />
                        </button>
                      </div>

                      {mobileProjectsOpen && (
                        <div className="mt-1.5 ml-5 pl-4 border-l-2 border-emerald-200 space-y-1 py-1">
                          <Link
                            to="/events"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2 py-2 px-2.5 rounded-xl text-xs font-medium text-stone-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
                          >
                            <Layers className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t('nav.allProjects')}</span>
                          </Link>
                          <Link
                            to="/events?kategoria=vendore"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2 py-2 px-2.5 rounded-xl text-xs font-medium text-stone-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
                          >
                            <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t('nav.localProjects')}</span>
                          </Link>
                          <Link
                            to="/events?kategoria=nderkombtare"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2 py-2 px-2.5 rounded-xl text-xs font-medium text-stone-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
                          >
                            <Globe2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t('nav.intlProjects')}</span>
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Official Documents */}
                    <NavLink
                      to="/official-documents"
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-emerald-100/90 text-emerald-950 font-bold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-emerald-800'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-emerald-700 text-white shadow-2xs'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            <FileText className="w-4 h-4" />
                          </div>
                          <span>{t('nav.officialDocuments')}</span>
                        </>
                      )}
                    </NavLink>
                  </div>

                {/* Section: Action CTA Button */}
                <div className="pt-2 border-t border-stone-100">
                  <div className="space-y-2">
                    {/* Primary Green CTA Button */}
                    <Link
                      to="/contact-us"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center justify-between py-3.5 px-4 rounded-2xl text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 active:scale-98 shadow-md shadow-emerald-700/20 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Send className="w-4 h-4" />
                        <span>{t('nav.contactUs')}</span>
                      </div>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Drawer Bottom subtle tag */}
              <div className="px-5 py-4 border-t border-stone-100 text-center bg-stone-50 shrink-0">
                <span className="text-[11px] font-semibold text-stone-600">
                  ARS PUBLIKA • Shkup, RMV
                </span>
              </div>
            </aside>
          </div>,
          document.body
        )}      </div>
    </header>
  );
}
