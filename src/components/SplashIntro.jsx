import React, { useState, useEffect } from 'react';
import logo from '../assets/ARS_Publika.png';

export default function SplashIntro() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [showQuote, setShowQuote] = useState(false);

  useEffect(() => {
    // Check if user already saw intro this session (unless forced with URL query ?splash=1)
    const hasSeen = sessionStorage.getItem('ars_publika_splash_seen');
    const urlParams = new URLSearchParams(window.location.search);
    const forceSplash = urlParams.get('splash') === '1' || urlParams.get('splash') === 'true';

    if (hasSeen && !forceSplash) {
      return;
    }

    setIsVisible(true);

    // Prevent body scrolling while splash is active
    document.body.style.overflow = 'hidden';

    // Step 1: Quote swipes from the left at 450ms
    const quoteTimer = setTimeout(() => {
      setShowQuote(true);
    }, 450);

    // Step 2: Begin swipe up exit at 1850ms
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 1850);

    // Step 3: Completely remove from DOM at 2450ms
    const finishTimer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
      sessionStorage.setItem('ars_publika_splash_seen', 'true');
    }, 2450);

    // Escape key listener to skip immediately
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        dismissImmediately();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(quoteTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, []);

  const dismissImmediately = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
      sessionStorage.setItem('ars_publika_splash_seen', 'true');
    }, 450);
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={dismissImmediately}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none cursor-pointer bg-[#eef8f2] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isExiting ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-label="Welcome Intro Screen"
      role="banner"
    >
      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center max-w-lg px-6 text-center">
        {/* Logo with popup natural shadow animation (no colored glow) */}
        <div className="relative flex items-center justify-center p-4 animate-splash-pop">
          <img
            src={logo}
            alt="ARS Publika"
            className="w-48 sm:w-56 h-auto object-contain select-none pointer-events-none"
          />
        </div>

        {/* Short English quote swiping in from the left */}
        <div className="min-h-[70px] mt-6 flex flex-col items-center justify-center overflow-hidden">
          {showQuote && (
            <div className="animate-splash-quote flex flex-col items-center">
              <p className="text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-stone-800 italic">
                &ldquo;Empowering Youth. Shaping Tomorrow.&rdquo;
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
