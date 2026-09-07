import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe2,
  GraduationCap,
  Leaf,
  Mic,
  Users,
  Award,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  FileText,
} from 'lucide-react';

// Hero background image
import heroBg from '../assets/Project_images (11).png';

// About section image
import aboutFeatureImg from '../assets/Project_images (2).png';

// Project images for the sliding gallery template
import projImg1 from '../assets/Project_images (1).png';
import projImg3 from '../assets/Project_images (3).png';
import projImg4 from '../assets/Project_images (4).png';
import projImg5 from '../assets/Project_images (5).png';
import projImg6 from '../assets/Project_images (6).png';
import projImg7 from '../assets/Project_images (7).png';
import projImg8 from '../assets/Project_images (8).png';
import projImg9 from '../assets/Project_images (9).png';
import projImg10 from '../assets/Project_images (10).png';
import projImg12 from '../assets/Project_images (12).png';
import projImg13 from '../assets/Project_images (13).png';
import projImg14 from '../assets/Project_images (14).png';
import projImg15 from '../assets/Project_images (15).png';
import projImg16 from '../assets/Project_images (16).png';
import projImg17 from '../assets/Project_images (17).png';
import projImg18 from '../assets/Project_images (18).png';
import projImg19 from '../assets/Project_images (19).png';
import projImg20 from '../assets/Project_images (20).png';
import projImg21 from '../assets/Project_images (21).png';
import projImg22 from '../assets/Project_images (22).png';

// Projects logos & images
import mikrofoniLogo from '../assets/Mikrofoni.png';
import erasmusLogo from '../assets/Erasmus.webp';
import healthyAndYoungLogo from '../assets/HealthyandYoung.png';
import ecoVoiceLogo from '../assets/EcoVoice.png';
import cities4YouthImg from '../assets/cities4youth.png';

// Animated count-up component triggered on viewport intersection
function CounterNumber({ target, suffix = '+', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Cubic ease-out
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easeProgress * target);
            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Home() {
  const { t } = useTranslation();

  // 5 Key Projects with only image and name
  const marqueeProjects = [
    {
      id: 'mikrofoni',
      name: 'Mikrofoni',
      image: mikrofoniLogo,
      link: '/events?kategoria=vendore',
    },
    {
      id: 'erasmus',
      name: 'Erasmus+',
      image: erasmusLogo,
      link: '/events?kategoria=nderkombtare',
    },
    {
      id: 'healthy-young',
      name: 'Healthy and Young',
      image: healthyAndYoungLogo,
      link: '/events?kategoria=nderkombtare',
    },
    {
      id: 'ecovoice',
      name: 'EcoVoice',
      image: ecoVoiceLogo,
      link: '/events?kategoria=vendore',
    },
    {
      id: 'cities4youth',
      name: 'Cities4Youth',
      image: cities4YouthImg,
      link: '/events?kategoria=nderkombtare',
    },
  ];

  // Quadruple for smooth continuous infinite loop
  const loopProjects = [
    ...marqueeProjects,
    ...marqueeProjects,
    ...marqueeProjects,
    ...marqueeProjects,
  ];

  // 4 Core Action Pillars
  const pillars = [
    {
      icon: GraduationCap,
      tag: t('home.pillar1Tag'),
      title: t('home.pillar1Title'),
      desc: t('home.pillar1Desc'),
      link: '/events',
      accent: 'emerald',
    },
    {
      icon: Leaf,
      tag: t('home.pillar2Tag'),
      title: t('home.pillar2Title'),
      desc: t('home.pillar2Desc'),
      link: '/events?kategoria=vendore',
      accent: 'emerald',
    },
    {
      icon: Mic,
      tag: t('home.pillar3Tag'),
      title: t('home.pillar3Title'),
      desc: t('home.pillar3Desc'),
      link: '/events?kategoria=vendore',
      accent: 'emerald',
    },
    {
      icon: Globe2,
      tag: t('home.pillar4Tag'),
      title: t('home.pillar4Title'),
      desc: t('home.pillar4Desc'),
      link: '/events?kategoria=nderkombtare',
      accent: 'emerald',
    },
  ];

  // Gallery Slides: each slide keeps the exact same 5-image collage template
  const gallerySlides = [
    {
      badge: t('home.slide1Badge'),
      title: t('home.slide1Title'),
      main: {
        src: projImg13,
        alt: 'ARS Publika International Seminar & Workshop',
      },
      items: [
        { src: projImg6, alt: 'ARS Publika Youth Working Group' },
        { src: projImg8, alt: 'ARS Publika Creative Session' },
        { src: projImg19, alt: 'ARS Publika Team Building Outdoors' },
        { src: projImg21, alt: 'ARS Publika Youth Forum' },
      ],
    },
    {
      badge: t('home.slide2Badge'),
      title: t('home.slide2Title'),
      main: {
        src: projImg4,
        alt: 'ARS Publika Capacity Building & Training',
      },
      items: [
        { src: projImg3, alt: 'ARS Publika Educational Workshop' },
        { src: projImg5, alt: 'ARS Publika Group Collaboration' },
        { src: projImg7, alt: 'ARS Publika Active Discussions' },
        { src: projImg9, alt: 'ARS Publika Interactive Activities' },
      ],
    },
    {
      badge: t('home.slide3Badge'),
      title: t('home.slide3Title'),
      main: {
        src: projImg10,
        alt: 'ARS Publika Community Action & Erasmus+ Project',
      },
      items: [
        { src: projImg12, alt: 'ARS Publika International Project Meeting' },
        { src: projImg14, alt: 'ARS Publika Seminar Attendees' },
        { src: projImg15, alt: 'ARS Publika Educational Session' },
        { src: projImg16, alt: 'ARS Publika Collaborative Session' },
      ],
    },
    {
      badge: t('home.slide4Badge'),
      title: t('home.slide4Title'),
      main: {
        src: projImg22,
        alt: 'ARS Publika Youth Forum & Green Action',
      },
      items: [
        { src: projImg17, alt: 'ARS Publika Training Room' },
        { src: projImg18, alt: 'ARS Publika Youth Initiative' },
        { src: projImg20, alt: 'ARS Publika Interactive Training' },
        { src: projImg1, alt: 'ARS Publika Fieldwork & Action' },
      ],
    },
  ];

  // Extended slides with first slide appended at the end for seamless forward loop
  const extendedSlides = [...gallerySlides, gallerySlides[0]];
  const [activeSlide, setActiveSlide] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  // Auto-slide every 4 seconds (3-5s range)
  useEffect(() => {
    const timer = setInterval(() => {
      setEnableTransition(true);
      setActiveSlide((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // When transition completes to cloned Slide 0 (index 4), silently snap back to original Slide 0
  const handleTransitionEnd = () => {
    if (activeSlide >= gallerySlides.length) {
      setEnableTransition(false);
      setActiveSlide(0);
    }
  };

  // Re-enable smooth transition for the next tick
  useEffect(() => {
    if (!enableTransition) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [enableTransition]);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* 1. Hero Section with Project_images (11) Background */}
      <section className="relative overflow-hidden text-white py-28 sm:py-36 min-h-[560px] lg:min-h-[620px] flex items-center">
        {/* Background Image Container with Gradient & Vignette Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="ARS Publika Activities"
            className="w-full h-full object-cover object-center scale-105 filter brightness-95"
          />
          {/* Multi-layered dark emerald gradient overlay for premium depth & contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/85 to-stone-950/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-black/50" />
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:28px_28px] opacity-15" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight sm:leading-none text-white mb-6 drop-shadow-sm">
            {t('home.heroTitle')}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-emerald-100 max-w-3xl mx-auto mb-10 leading-relaxed font-light drop-shadow-xs">
            {t('footer.aboutText')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xs sm:max-w-none mx-auto">
            <Link
              to="/events"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-emerald-950 transition-all shadow-lg hover:shadow-emerald-500/25 active:scale-98 cursor-pointer"
            >
              <span>{t('nav.events')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/about-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/25 transition-all backdrop-blur-sm active:scale-98 cursor-pointer"
            >
              {t('nav.aboutUs')}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Constantly Sliding Projects Marquee Ticker */}
      <section className="relative overflow-hidden py-7 sm:py-8 bg-stone-50 text-stone-800 border-b border-stone-200/70">
        {/* Ticker Section Title */}
        <div className="relative z-10 text-center mb-4 select-none">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-800">
            {t('home.projectsTickerLabel')}
          </span>
        </div>

        {/* Gradient Fade Overlays on left & right */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-stone-50 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-stone-50 to-transparent z-10" />

        {/* Continuous Infinite Marquee Strip */}
        <div className="flex overflow-hidden select-none py-2">
          <div className="animate-marquee flex items-center gap-12 sm:gap-16 pl-4">
            {loopProjects.map((project, idx) => (
              <Link
                key={idx}
                to={project.link}
                className="inline-flex items-center gap-3.5 py-1.5 group shrink-0 transition-all cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-9 sm:h-11 w-auto max-w-[50px] sm:max-w-[58px] object-contain shrink-0 group-hover:scale-108 transition-transform duration-200 drop-shadow-2xs"
                />
                <span className="text-base sm:text-lg font-bold tracking-tight text-stone-800 group-hover:text-emerald-700 whitespace-nowrap transition-colors">
                  {project.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Impact Stats Counter Bar (WITHOUT OID) */}
      <section className="py-12 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/60">
            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                <CounterNumber target={20} suffix="+" duration={1800} />
              </span>
              <span className="text-sm font-semibold text-stone-800 mt-1">
                {t('home.stat1Label')}
              </span>
              <span className="text-xs text-stone-500 mt-0.5">
                {t('home.stat1Sub')}
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                <CounterNumber target={1500} suffix="+" duration={2200} />
              </span>
              <span className="text-sm font-semibold text-stone-800 mt-1">
                {t('home.stat2Label')}
              </span>
              <span className="text-xs text-stone-500 mt-0.5">
                {t('home.stat2Sub')}
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                <Globe2 className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                <CounterNumber target={8} suffix="+" duration={1600} />
              </span>
              <span className="text-sm font-semibold text-stone-800 mt-1">
                {t('home.stat3Label')}
              </span>
              <span className="text-xs text-stone-500 mt-0.5">
                {t('home.stat3Sub')}
              </span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                <CounterNumber target={5} suffix="+" duration={1400} />
              </span>
              <span className="text-sm font-semibold text-stone-800 mt-1">
                {t('home.stat4Label')}
              </span>
              <span className="text-xs text-stone-500 mt-0.5">
                {t('home.stat4Sub')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Who We Are / Mission in Action (Split Feature Section) */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Text & Structured Value Propositions */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 leading-tight">
              {t('home.aboutTitle')}
            </h2>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed font-light">
              {t('home.aboutLead')}
            </p>

            {/* Feature Checkpoints */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900">
                    {t('home.point1Title')}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                    {t('home.point1Desc')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900">
                    {t('home.point2Title')}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                    {t('home.point2Desc')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900">
                    {t('home.point3Title')}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                    {t('home.point3Desc')}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold shadow-md transition-all group"
              >
                <span>{t('home.aboutBtn')}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Photo Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-200/80 aspect-4/3 sm:aspect-16/11 group">
              <img
                src={aboutFeatureImg}
                alt="ARS Publika Activities"
                className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Action Pillars (Fushat Kryesore të Veprimit) */}
      <section className="py-20 bg-stone-100/70 border-t border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wide uppercase mb-3">
              <span>{t('home.pillarsBadge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
              {t('home.pillarsTitle')}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
              {t('home.pillarsSubtitle')}
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/80 shadow-xs hover:shadow-xl hover:border-emerald-500/50 hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Icon & Tag */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-stone-900 mb-2.5 leading-snug group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-stone-100">
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 group-hover:translate-x-0.5 transition-all"
                    >
                      <span>{t('nav.events')}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Activity Moments Photo Sliding Gallery (Keeping the exact same template format) */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wide uppercase mb-3">
              <span>{t('home.galleryBadge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
              {t('home.galleryTitle')}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              {t('home.gallerySubtitle')}
            </p>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer self-start md:self-auto shrink-0"
          >
            <span>{t('home.galleryViewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Carousel Viewport (Continuous Unidirectional Loop) */}
        <div className="relative overflow-hidden rounded-2xl">
          {/* Animated Slide Track */}
          <div
            className="flex"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(-${activeSlide * 100}%)`,
              transition: enableTransition ? 'transform 700ms ease-in-out' : 'none',
            }}
          >
            {extendedSlides.map((slide, sIdx) => (
              <div key={sIdx} className="w-full shrink-0">
                {/* The exact 5-image collage template format */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {/* Main Large Image (2 cols / 2 rows) */}
                  <div className="sm:col-span-2 sm:row-span-2 relative rounded-2xl overflow-hidden group shadow-md border border-stone-200/80 min-h-[260px] sm:min-h-[380px]">
                    <img
                      src={slide.main.src}
                      alt={slide.main.alt}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600/90 backdrop-blur-xs px-2.5 py-1 rounded-md inline-block mb-1.5 shadow-xs">
                        {slide.badge}
                      </span>
                      <p className="text-sm sm:text-base font-semibold drop-shadow-xs">
                        {slide.title}
                      </p>
                    </div>
                  </div>

                  {/* 4 Secondary Grid Images */}
                  {slide.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="relative rounded-2xl overflow-hidden group shadow-sm border border-stone-200/80 aspect-4/3"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call-to-Action (CTA) Banner Before Footer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-emerald-900/50">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white mb-4">
              {t('home.ctaTitle')}
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light mb-8">
              {t('home.ctaDesc')}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/contact-us"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-emerald-950 transition-all shadow-lg hover:shadow-emerald-500/25 active:scale-98 cursor-pointer"
              >
                <span>{t('home.ctaContactBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/official-documents"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-all active:scale-98 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-emerald-300" />
                <span>{t('home.ctaDocsBtn')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
