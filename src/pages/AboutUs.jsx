import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Calendar,
  MapPin,
  ShieldCheck,
  Globe2,
  Users,
  Award,
  FileText,
  CheckCircle2,
  ArrowRight,
  Trees,
  Briefcase,
  Mail,
  Phone,
  User,
  HeartHandshake,
  Compass,
} from 'lucide-react';

import besartImg from '../assets/Besart_Emini_Team.png';
import ajsheImg from '../assets/Ajshe_Beqiri.png';
import abbadImg from '../assets/Abbad_Ramadani_Team.jpeg';
import linaImg from '../assets/Lina_Zeqiri_Team.jpeg';
import ermalImg from '../assets/Ernal_Kamishi_Team.jpeg';
import aboutHeroBg from '../assets/Project_images (1).png';

export default function AboutUs() {
  const { t } = useTranslation();

  const teamMembers = [
    {
      id: 'besart-emini',
      name: t('aboutPage.member1Name'),
      role: t('aboutPage.member1Role'),
      badge: t('aboutPage.member1Badge', 'CEO'),
      desc: t('aboutPage.member1Desc'),
      initials: 'BE',
      email: 'Besart_e@hotmail.com',
      phone: '+389 78 237 813',
      image: besartImg,
      isPreCroppedCircle: true,
      linkedin: 'https://www.linkedin.com/in/besartemini/',
      highlight: true,
    },
    {
      id: 'ajshe-beqiri',
      name: t('aboutPage.member6Name'),
      role: t('aboutPage.member6Role'),
      badge: t('aboutPage.member6Badge', 'Zv. Kryetare'),
      desc: t('aboutPage.member6Desc'),
      initials: 'AB',
      email: 'ajshebeqiri90@gmail.com',
      phone: '+389 75 864 440',
      image: ajsheImg,
      objectPosition: 'object-center',
      linkedin: null,
      highlight: false,
    },
    {
      id: 'ramadan-sali',
      name: t('aboutPage.member2Name'),
      role: t('aboutPage.member2Role'),
      badge: t('aboutPage.member2Badge', 'Domestic Projects'),
      desc: t('aboutPage.member2Desc'),
      initials: 'RS',
      expertise: t('aboutPage.member2Expertise'),
      image: null, // Photo to be added
      linkedin: null,
      highlight: false,
    },
    {
      id: 'abbad-ramadani',
      name: t('aboutPage.member3Name'),
      role: t('aboutPage.member3Role'),
      badge: t('aboutPage.member3Badge', 'International Projects'),
      desc: t('aboutPage.member3Desc'),
      initials: 'AR',
      email: 'abbadramadani915@gmail.com',
      expertise: t('aboutPage.member3Expertise'),
      image: abbadImg,
      objectPosition: 'object-top',
      linkedin: 'https://www.linkedin.com/in/abbad-ramadani-10542531a/',
      highlight: false,
    },
    {
      id: 'ermal-kamishi',
      name: t('aboutPage.member4Name'),
      role: t('aboutPage.member4Role'),
      badge: t('aboutPage.member4Badge', 'CTO'),
      desc: t('aboutPage.member4Desc'),
      initials: 'EK',
      email: 'ermalkamishi56@gmail.com',
      expertise: t('aboutPage.member4Expertise'),
      image: ermalImg,
      objectPosition: 'object-center',
      linkedin: 'https://www.linkedin.com/in/ermal-kamishi-9ba74036a/',
      highlight: false,
    },
    {
      id: 'lina-zeqiri',
      name: t('aboutPage.member5Name'),
      role: t('aboutPage.member5Role'),
      badge: t('aboutPage.member5Badge', 'Head of HR'),
      desc: t('aboutPage.member5Desc'),
      initials: 'LZ',
      email: 'lina23zeqiri@icloud.com',
      expertise: t('aboutPage.member5Expertise'),
      image: linaImg,
      objectPosition: 'object-center',
      linkedin: 'https://www.linkedin.com/in/lina-zeqiri-6563b5362/',
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      
      {/* Hero Header with Project_images (1) Background */}
      <section className="relative overflow-hidden text-white py-24 sm:py-32 min-h-[460px] lg:min-h-[500px] flex items-center">
        {/* Background Image Container with Gradient & Vignette Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src={aboutHeroBg}
            alt="ARS Publika Activities"
            className="w-full h-full object-cover object-center scale-105 filter brightness-95"
          />
          {/* Multi-layered dark emerald gradient overlay for depth & contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/85 to-stone-950/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-black/50" />
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:28px_28px] opacity-15" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-12 sm:pb-16">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight sm:leading-tight mb-6 text-white drop-shadow-sm">
            {t('aboutPage.title')}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed font-light mb-2 drop-shadow-xs">
            {t('aboutPage.subtitle')}
          </p>
        </div>
      </section>

      {/* Identity Metric Cards */}
      <section className="relative -mt-8 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          
          <div className="bg-white p-3.5 sm:p-5 lg:p-6 rounded-2xl border border-stone-200/80 shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 transition-transform hover:-translate-y-0.5">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100/90 text-emerald-800 flex items-center justify-center shrink-0 shadow-2xs">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs text-stone-500 font-medium leading-tight mb-0.5">{t('aboutPage.statFounded')}</div>
              <div className="text-xs sm:text-sm lg:text-base font-bold text-stone-900 leading-snug">11.11.2019</div>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-5 lg:p-6 rounded-2xl border border-stone-200/80 shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 transition-transform hover:-translate-y-0.5">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100/90 text-emerald-800 flex items-center justify-center shrink-0 shadow-2xs">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs text-stone-500 font-medium leading-tight mb-0.5">{t('aboutPage.statHQ')}</div>
              <div className="text-xs sm:text-sm lg:text-base font-bold text-stone-900 leading-snug">{t('aboutPage.statHQVal')}</div>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-5 lg:p-6 rounded-2xl border border-stone-200/80 shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 transition-transform hover:-translate-y-0.5">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100/90 text-emerald-800 flex items-center justify-center shrink-0 shadow-2xs">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs text-stone-500 font-medium leading-tight mb-0.5">{t('aboutPage.statType')}</div>
              <div className="text-xs sm:text-sm lg:text-base font-bold text-stone-900 leading-snug break-words">{t('aboutPage.statTypeVal')}</div>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-5 lg:p-6 rounded-2xl border border-stone-200/80 shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 transition-transform hover:-translate-y-0.5">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100/90 text-emerald-800 flex items-center justify-center shrink-0 shadow-2xs">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs text-stone-500 font-medium leading-tight mb-0.5">{t('aboutPage.statOID')}</div>
              <div className="text-xs sm:text-sm lg:text-base font-bold text-emerald-800 font-mono leading-snug tracking-tight">{t('aboutPage.statOIDVal')}</div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          
          {/* Mission Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-700 text-white flex items-center justify-center mb-6 shadow-md shadow-emerald-700/20">
              <Target className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-4 tracking-tight">
              {t('aboutPage.missionTitle')}
            </h2>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              {t('aboutPage.missionDesc')}
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-900 text-white flex items-center justify-center mb-6 shadow-md shadow-emerald-900/20">
              <Eye className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-4 tracking-tight">
              {t('aboutPage.visionTitle')}
            </h2>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              {t('aboutPage.visionDesc')}
            </p>
          </div>

        </div>
      </section>

      {/* Core Values & Guiding Principles */}
      <section className="py-20 bg-stone-100/70 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wide uppercase mb-3">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{t('aboutPage.valuesBadge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mb-4">
              {t('aboutPage.valuesTitle')}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              {t('aboutPage.valuesSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Value 1: Inclusion & Social Equity */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 shadow-xs hover:border-emerald-600/50 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {t('aboutPage.val1Tag')}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {t('aboutPage.val1Title')}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {t('aboutPage.val1Desc')}
                </p>
              </div>
            </div>

            {/* Value 2: Hands-on / Experiential Learning */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 shadow-xs hover:border-emerald-600/50 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Compass className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {t('aboutPage.val2Tag')}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {t('aboutPage.val2Title')}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {t('aboutPage.val2Desc')}
                </p>
              </div>
            </div>

            {/* Value 3: Integrity & Good Governance */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 shadow-xs hover:border-emerald-600/50 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {t('aboutPage.val3Tag')}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {t('aboutPage.val3Title')}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {t('aboutPage.val3Desc')}
                </p>
              </div>
            </div>

            {/* Value 4: Partnership & Lasting Impact */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 shadow-xs hover:border-emerald-600/50 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {t('aboutPage.val4Tag')}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {t('aboutPage.val4Title')}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {t('aboutPage.val4Desc')}
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Key Team & Personnel Section (From Partner Identification Form) */}
      <section className="py-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mb-4">
            {t('aboutPage.teamHeading')}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            {t('aboutPage.teamSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className={`bg-white px-5 sm:px-6 2xl:px-7 py-5 sm:py-6 rounded-3xl border ${
                member.highlight
                  ? 'border-emerald-600/70 shadow-md ring-1 ring-emerald-600/20'
                  : 'border-stone-200 shadow-xs'
              } relative hover:shadow-xl transition-all duration-200 flex flex-col justify-between text-center group`}
            >
              <div>
                {/* Circular Image Container in the Middle - Balanced Size */}
                <div className="relative mx-auto mb-3.5 w-28 h-28 sm:w-32 sm:h-32 xl:w-32 xl:h-32 2xl:w-36 2xl:h-36 flex items-center justify-center">
                  {member.image ? (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 xl:w-32 xl:h-32 2xl:w-36 2xl:h-36 rounded-full overflow-hidden shadow-md border-4 border-white ring-2 ring-emerald-600/30 flex items-center justify-center bg-stone-100 transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full ${
                          member.isPreCroppedCircle
                            ? 'object-cover scale-[1.32]'
                            : `object-cover ${member.objectPosition || 'object-center'}`
                        }`}
                      />
                    </div>
                  ) : (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 xl:w-32 xl:h-32 2xl:w-36 2xl:h-36 rounded-full bg-gradient-to-br from-emerald-100 via-stone-50 to-emerald-200/90 border-4 border-white ring-2 ring-emerald-600/30 shadow-md flex flex-col items-center justify-center text-emerald-900 transition-transform duration-300 group-hover:scale-105">
                      <User className="w-12 h-12 sm:w-14 sm:h-14 2xl:w-16 2xl:h-16 text-emerald-700/70" />
                      <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 mt-0.5">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>

                {/* Role Badge */}
                <div className="mb-2">
                  <span
                    className={`inline-block px-3 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider ${
                      member.highlight
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-stone-100 text-stone-700 border border-stone-200'
                    }`}
                  >
                    {member.badge}
                  </span>
                </div>

                {/* Full Name */}
                <h3 className="text-base sm:text-lg 2xl:text-xl font-bold text-stone-900 mb-0.5 leading-snug">
                  {member.name}
                </h3>

                {/* Role Title */}
                <div className="text-xs sm:text-[13px] 2xl:text-sm font-semibold text-emerald-700 mb-2 min-h-[28px] flex items-center justify-center">
                  {member.role}
                </div>

                {/* Description */}
                <p className="text-xs 2xl:text-[13px] text-stone-600 leading-relaxed mb-3">
                  {member.desc}
                </p>
              </div>

              {/* Bottom Details (Contact or Expertise & LinkedIn) */}
              <div className="pt-2.5 border-t border-stone-100 text-[11px] text-stone-500 space-y-1.5">
                {member.email ? (
                  <div className="space-y-1">
                    <div className="flex items-center justify-center gap-1.5 truncate">
                      <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <a href={`mailto:${member.email}`} className="truncate hover:text-emerald-700 hover:underline transition-colors" title={member.email}>
                        {member.email}
                      </a>
                    </div>
                    {member.phone && (
                      <div className="flex items-center justify-center gap-1.5 truncate">
                        <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <a href={`tel:${member.phone.replace(/\s+/g, '')}`} className="hover:text-emerald-700 hover:underline transition-colors">
                          {member.phone}
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    {member.expertise}
                  </div>
                )}

                {member.linkedin && (
                  <div className="flex justify-center pt-1">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-stone-700 hover:text-emerald-800 bg-stone-100 hover:bg-emerald-50 border border-stone-200 hover:border-emerald-200 transition-all shadow-2xs"
                    >
                      <svg className="w-3.5 h-3.5 text-[#0A66C2] fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.01-3.28 1.64 1.64 0 0 0 .01 3.28m1.39 9.74v-8.37H5.07v8.37h2.78Z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official Transparency & Legal Basis Banner */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-emerald-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              {t('aboutPage.legalTitle')}
            </div>
            <h3 className="text-2xl font-bold text-white">
              {t('aboutPage.bannerHeading')}
            </h3>
            <ul className="text-xs sm:text-sm text-stone-300 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{t('aboutPage.legalDate')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{t('aboutPage.legalAddress')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{t('aboutPage.legalAct')}</span>
              </li>
            </ul>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <Link
              to="/events?kategoria=nderkombtare"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-emerald-950 transition-all shadow-lg"
            >
              <span>{t('nav.intlProjects')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/official-documents"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>{t('aboutPage.documentsBtn')}</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
