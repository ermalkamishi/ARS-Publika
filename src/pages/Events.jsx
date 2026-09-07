import React, { useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Globe2,
  Calendar,
  MapPin,
  ExternalLink,
  Search,
  ShieldCheck,
  Camera,
  X,
  Mail,
  ArrowRight,
} from 'lucide-react';
import mikrofoniLogo from '../assets/Mikrofoni.png';
import ecoVoiceLogo from '../assets/EcoVoice.png';
import healthyAndYoungLogo from '../assets/HealthyandYoung.png';
import cities4YouthImg from '../assets/cities4youth.png';

// Continuous Marquee Project Showcase Images: 12, 2, 8, 6, 11, 13, 15, 19, 22
import img12 from '../assets/Project_images (12).png';
import img2 from '../assets/Project_images (2).png';
import img8 from '../assets/Project_images (8).png';
import img6 from '../assets/Project_images (6).png';
import img11 from '../assets/Project_images (11).png';
import img13 from '../assets/Project_images (13).png';
import img15 from '../assets/Project_images (15).png';
import img19 from '../assets/Project_images (19).png';
import img22 from '../assets/Project_images (22).png';

const galleryImages = [
  { id: '12', src: img12 },
  { id: '2', src: img2 },
  { id: '8', src: img8 },
  { id: '6', src: img6 },
  { id: '11', src: img11 },
  { id: '13', src: img13 },
  { id: '15', src: img15 },
  { id: '19', src: img19 },
  { id: '22', src: img22 },
];

export default function Events() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const activeCategory = searchParams.get('kategoria') || 'all';

  const setCategory = (cat) => {
    if (cat === 'all') {
      searchParams.delete('kategoria');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ kategoria: cat });
    }
  };

  // Official Erasmus+ and Domestic Projects Portfolio
  const projectsData = [
    // 1. Cities4Youth (2024 - 2025)
    {
      id: '2024-3-TR01-KA154-YOU-000279592',
      year: '2024 - 2025',
      action: 'Erasmus+ KA154-YOU',
      name: '"Cities4Youth"',
      category: 'nderkombtare',
      image: cities4YouthImg,
      location: {
        sq: 'Sakarya, Turqi / Ndërkombëtar',
        mk: 'Сакарија, Турција / Меѓународно',
        en: 'Sakarya, Türkiye / International',
      },
      tagline: {
        sq: 'Qytete rezistente dhe e ardhmja e qëndrueshme me zërin e rinisë.',
        mk: 'Отпорни градови и одржлива иднина со гласот на младите.',
        en: 'Resilient cities and a sustainable future shaped by youth.',
      },
      summary: {
        sq: 'Cities4Youth është një nismë ndërkombëtare Erasmus+ KA154-YOU e koordinuar nga Prefektura e Sakaryas në partneritet me ARS PUBLIKA. Projekti fuqizon të rinjtë të propozojnë zgjidhje mbi qëndrueshmërinë urbane, klimën, qytetet inteligjente dhe përfshirjen shoqërore përmes simpoziumeve dhe dialogut evropian.',
        mk: 'Cities4Youth е меѓународна иницијатива Erasmus+ KA154-YOU координирана од Гувернерството на Сакарија во партнерство со АРС ПУБЛИКА. Проектот ги поттикнува младите да предлагаат решенија за урбан развој, климатска отпорност, паметни градови и социјална инклузија преку меѓународен симпозиум и младински дијалог.',
        en: 'Cities4Youth is an international Erasmus+ KA154-YOU initiative coordinated by the Sakarya Governorship in partnership with ARS PUBLIKA. The project empowers young people to propose solutions on urban resilience, climate action, smart cities, and social inclusion through international symposia and youth dialogue.',
      },
      socials: [
        { name: 'Website', url: 'https://www.cities4youth.com/', type: 'website' },
        { name: 'fcities4youth@gmail.com', url: 'mailto:fcities4youth@gmail.com', type: 'email' },
      ],
      highlight: true,
    },
    // 2. Healthy and Young (2024)
    {
      id: '2024-1-TR01-KA220-SCH-000253469',
      year: '2024',
      action: 'Erasmus+ KA220-SCH',
      name: '"Healthy and Young"',
      category: 'nderkombtare',
      image: healthyAndYoungLogo,
      location: {
        sq: 'Turqi / Kroaci / Itali / Poloni / RMV',
        mk: 'Турција / Хрватска / Италија / Полска / С. Македонија',
        en: 'Türkiye / Croatia / Italy / Poland / North Macedonia',
      },
      tagline: {
        sq: 'Edukimi për një të ardhme të qëndrueshme dhe rini të shëndetshme.',
        mk: 'Едукација за одржлива иднина и здрави млади генерации.',
        en: 'Educating for a sustainable future & healthy youth.',
      },
      summary: {
        sq: 'Healthy and Young (HAY) është një partneritet ndërkombëtar Erasmus+ KA220 mes shkollave evropiane dhe ARS PUBLIKA. Nisma promovon ushqyerjen e shëndetshme, jetesën e qëndrueshme sipas strategjisë „From Farm to Fork“, kopshtet organike shkollore dhe reduktimin e mbeturinave ushqimore përmes shkëmbimeve rinore.',
        mk: 'Healthy and Young (HAY) е меѓународно партнерство Erasmus+ KA220 меѓу европски училишта и АРС ПУБЛИКА. Иницијативата промовира здрава исхрана, еколошки животен стил според стратегијата „From Farm to Fork“, училишни органски градини и намалување на отпадот од храна преку младински размени.',
        en: 'Healthy and Young (HAY) is an Erasmus+ KA220 partnership between European schools and ARS PUBLIKA. The initiative promotes balanced nutrition, sustainable lifestyles aligned with the EU "From Farm to Fork" strategy, school organic gardens, and food waste reduction through youth exchanges.',
      },
      socials: [
        { name: 'Website', url: 'https://healthyandyoung.mk/', type: 'website' },
      ],
      highlight: true,
    },
    // 2. Integration of Therapy and Approaches in Special Education for Teachers (2024)
    {
      id: 'KA210-SCH-620BC65A',
      year: '2024',
      action: 'Erasmus+ KA210',
      name: '"Integration of Therapy and Approaches in Special Education for Teachers"',
      category: 'nderkombtare',
      location: {
        sq: 'Bashkëpunim Ndërkombëtar',
        mk: 'Меѓународна соработка',
        en: 'International Cooperation',
      },
      summary: {
        sq: 'Përshtatja dhe integrimi i qasjeve bashkëkohore terapeutike dhe metodologjive në edukimin special për trajnimin e mësimdhënësve dhe mbështetjen e nxënësve me nevoja të veçanta arsimore.',
        mk: 'Интеграција на современи терапевтски пристапи во специјалното образование за обука на наставници и поддршка на ученици со попреченост.',
        en: 'Integration of contemporary therapeutic approaches in special education for teachers supporting students with special educational needs.',
      },
      highlight: false,
    },
    // 3. The Soul of Coaching (2022)
    {
      id: '2021-2-TR01-KA153-YOU-000038215',
      year: '2022',
      action: 'Erasmus+ KA1',
      name: '"The Soul of Coaching"',
      category: 'nderkombtare',
      location: {
        sq: 'Turqi / Ndërkombëtar',
        mk: 'Турција / Меѓународно',
        en: 'Turkey / International',
      },
      summary: {
        sq: 'Trajnim ndërkombëtar për punëtorë rinorë mbi metodat e mentorimit, coaching-ut dhe udhëheqjes pozitive për mbështetjen e të rinjve me mundësi të kufizuara.',
        mk: 'Меѓународна обука за младински работници за техники на коучинг, лидерство и менторство за поддршка на млади со помалку можности.',
        en: 'Advanced training course for youth workers on coaching methodologies, self-development, and mentoring youth with fewer opportunities.',
      },
      highlight: false,
    },
    // 4. AKIL OYUNLARI (Mind Games) (2022)
    {
      id: '2022-1-TR01-KA152-YOU-000065750',
      year: '2022',
      action: 'Erasmus+ KA1',
      name: '"AKIL OYUNLARI (Mind Games)"',
      category: 'nderkombtare',
      location: {
        sq: 'Turqi / Ndërkombëtar',
        mk: 'Турција / Меѓународно',
        en: 'Turkey / International',
      },
      summary: {
        sq: 'Përdorimi i lojërave logjike dhe të mendjes si metodë joformale për zhvillimin e të menduarit strategjik, zgjidhjes së problemeve dhe ndërveprimit ndërkulturor mes të rinjve evropianë.',
        mk: 'Употреба на логички игри како неформален метод за развој на стратешко размислување, решавање проблеми и интеркултурна соработка меѓу младите.',
        en: 'Utilizing logic and mind games as non-formal educational tools to foster critical thinking, problem-solving, and intercultural interaction among youth.',
      },
      highlight: false,
    },
    // 5. Next Green Generation (2021) - Coordinator
    {
      id: '2021-1-MK01-KA152-YOU-000006856',
      year: '2021',
      action: {
        sq: 'Erasmus+ KA1 (Koordinator)',
        mk: 'Erasmus+ KA1 (Координатор)',
        en: 'Erasmus+ KA1 (Coordinator)',
      },
      name: '"Next Green Generation"',
      category: 'nderkombtare',
      location: {
        sq: 'Berovë, Maqedoni e Veriut',
        mk: 'Берово, Северна Македонија',
        en: 'Berovo, North Macedonia',
      },
      summary: {
        sq: 'Projekti i parë zyrtar i ARS PUBLIKA si organizatë koordinatore, i zbatuar në Berovë. Edukim i thelluar mjedisor për ruajtjen e natyrës, punëtori praktike me komunitetin dhe rritja e përgjegjësisë ekologjike rinore.',
        mk: 'Прв официјален проект на АРС ПУБЛИКА како координатор, реализиран во Берово. Еколошка едукација за зачувување на природата, практични работилници и зелен младински активизам.',
        en: 'The first official Erasmus+ project coordinated by ARS PUBLIKA, implemented in Berovo. Environmental education, eco-responsibility, and community workshops on natural conservation.',
      },
      highlight: true,
    },
    // 6. Love Music, Love Yourself! (2021)
    {
      id: '2021-1-PL01-KA220-SCH-000034435',
      year: '2021',
      action: 'Erasmus+ KA2',
      name: '"Love Music, Love Yourself!"',
      category: 'nderkombtare',
      location: {
        sq: 'Poloni / Shkup',
        mk: 'Полска / Скопје',
        en: 'Poland / Skopje',
      },
      summary: {
        sq: 'Shfrytëzimi i artit muzikor, shprehjes krijuese dhe bashkëpunimit ndërkulturor si mjete për rritjen e vetëbesimit, mirëqenies psikologjike dhe integrimit shoqëror të nxënësve.',
        mk: 'Користење на музичката уметност и креативно изразување како алатка за јакнење на самодовербата, менталното здравје и социјалната инклузија кај учениците.',
        en: 'Harnessing music, creative expression, and intercultural collaboration to boost self-esteem, well-being, and social integration among students.',
      },
      highlight: false,
    },
    // Domestic: Mikrofoni
    {
      id: 'DOM-MIKROFONI',
      year: '2024 - 2026',
      action: {
        sq: 'Platformë Mediatike & Podkaste',
        mk: 'Медиумска платформа & подкасти',
        en: 'Media Platform & Podcasts',
      },
      name: {
        sq: 'Platforma „Mikrofoni“',
        mk: 'Платформа „Микрофони“',
        en: '“Mikrofoni” Platform',
      },
      category: 'vendore',
      image: mikrofoniLogo,
      location: {
        sq: 'Shkup, Maqedoni e Veriut',
        mk: 'Скопје, Северна Македонија',
        en: 'Skopje, North Macedonia',
      },
      tagline: {
        sq: 'Lajme, ide dhe zëra që vlejnë të dëgjohen.',
        mk: 'Вести, идеи и гласови што вреди да се слушнат.',
        en: 'News, ideas, and voices worth being heard.',
      },
      summary: {
        sq: 'Platforma mediatike dhe podkasti „Mikrofoni“ (Mikrofonicast Media) është një nismë rinore digjitale e themeluar nën ombrellën e ARS PUBLIKA. Mikrofoni shërben si hapësirë e pavarur mediatike dedikuar rinisë, kulturës, arsimit, inovacionit shoqëror dhe lirisë së shprehjes. Përmes serive të podkasteve, videove interaktive, artikujve hulumtues dhe intervistave me personalitete nga arti, shoqëria civile dhe ndërmarrësia, platforma fuqizon zërin e të rinjve, nxit debatin konstruktiv dhe lufton dezinformimin përmes edukimit mediatik bashkëkohor.',
        mk: 'Медиумската платформа и подкаст „Микрофони“ (Mikrofonicast Media) е младинска дигитална иницијатива оформена под покровителство на ARS PUBLIKA. Претставува независен медиумски простор посветен на младите, културата, образованието, општествените иновации и слободата на изразување. Преку подкаст епизоди, мултимедијални стории и интервјуа со истакнати личности, платформата го зајакнува младинскиот глас, поттикнува критичко размислување и дигитална медиумска писменост.',
        en: 'Mikrofoni (Mikrofonicast Media) is an independent youth media platform and educational podcast initiative founded and operated under ARS PUBLIKA. Dedicated to elevating youth voices, civic awareness, culture, and social innovation, Mikrofoni produces engaging podcasts, video interviews, and multimedia stories connecting young changemakers, artists, and leaders while advancing digital media literacy and constructive civic dialogue.',
      },
      socials: [
        { name: 'Website', url: 'https://mikrofoni.mk/', type: 'website' },
        { name: 'YouTube', url: 'https://youtube.com/@mikrofoni?si=pEuM_veLb5f-uX9W', type: 'youtube' },
        { name: 'Instagram', url: 'https://www.instagram.com/mikrofonicast?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==', type: 'instagram' },
        { name: 'TikTok', url: 'https://www.tiktok.com/@mikrofonicast?is_from_webapp=1&sender_device=pc', type: 'tiktok' },
        { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61570630528028', type: 'facebook' },
      ],
      highlight: true,
    },
    // Domestic: EcoVoice
    {
      id: 'DOM-ECOVOICE',
      year: '2024 - 2026',
      action: {
        sq: 'Mbrojtja e Mjedisit & Ekologji',
        mk: 'Заштита на животна средина & Екологија',
        en: 'Environmental Action & Ecology',
      },
      name: {
        sq: 'Iniciativa „EcoVoice“',
        mk: 'Иницијатива „EcoVoice“',
        en: '“EcoVoice” Initiative',
      },
      category: 'vendore',
      image: ecoVoiceLogo,
      location: {
        sq: 'Shkup, Maqedoni e Veriut',
        mk: 'Скопје, Северна Македонија',
        en: 'Skopje, North Macedonia',
      },
      tagline: {
        sq: 'Zëri i natyrës dhe veprimi për një të ardhme të gjelbër.',
        mk: 'Сочувај ја Земјата, сочувај го животот.',
        en: 'Protect the Earth, preserve life and nature.',
      },
      summary: {
        sq: 'Iniciativa mjedisore „EcoVoice“ është një nismë e gjelbër rinore e themeluar nën ombrellën e ARS PUBLIKA, e përkushtuar ndaj mbrojtjes së mjedisit jetësor, veprimit klimatik dhe ndërgjegjësimit ekologjik. Projekti mobilizon të rinjtë dhe komunitetin përmes veprimeve konkrete ekologjike—si menaxhimi i mbeturinave, riciklimi i plastikës, aksionet e mbjelljes së drunjve, eko-restaurimi dhe edukimi për efiçiencë energjetike dhe zhvillim të qëndrueshëm.',
        mk: 'Младинската еколошка иницијатива „EcoVoice“ е зелена програма оформена под покровителство на ARS PUBLIKA, посветена на заштитата на животната средина, климатската акција и одржливиот развој. Проектот ги мобилизира младите и заедницата преку практични еколошки активности—како современо управување со отпад, рециклирање на пластика, акции за садење дрвја, еко-реставрација и промоција на зелени одржливи решенија.',
        en: 'The "EcoVoice" environmental initiative is a youth-led green movement established under ARS PUBLIKA dedicated to environmental preservation, climate action, and sustainable community living. The initiative mobilizes youth and volunteers through tangible ecological actions—including waste management solutions, plastic recycling advocacy, community tree-planting campaigns, eco-restoration, and green audits for a healthier future.',
      },
      socials: [
        { name: 'Website', url: 'https://ecovoice.netlify.app/', type: 'website' },
        { name: 'Instagram', url: 'https://www.instagram.com/ecovoice_mk?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==', type: 'instagram' },
      ],
      highlight: true,
    },
  ];

  const getLangField = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    const currentLang = i18n.language?.startsWith('mk')
      ? 'mk'
      : i18n.language?.startsWith('en')
      ? 'en'
      : 'sq';
    return field[currentLang] || field['sq'] || '';
  };

  // Filtering
  const filteredProjects = projectsData.filter((p) => {
    const matchesCategory =
      activeCategory === 'all' || p.category === activeCategory;

    const textName = getLangField(p.name);
    const textAction = getLangField(p.action);
    const textSummary = getLangField(p.summary);
    const textTagline = getLangField(p.tagline);
    const textLocation = getLangField(p.location);

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      textName.toLowerCase().includes(query) ||
      textAction.toLowerCase().includes(query) ||
      p.id.toLowerCase().includes(query) ||
      textSummary.toLowerCase().includes(query) ||
      textTagline.toLowerCase().includes(query) ||
      textLocation.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-stone-50 py-12 sm:py-20 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
            {t('nav.events')}
          </h1>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            {t('eventsPage.subtitle')}
          </p>

          {/* Pill / Tab Filter Switcher */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 bg-stone-200/80 rounded-2xl sm:rounded-full border border-stone-300 max-w-full">
              <button
                onClick={() => setCategory('all')}
                className={`px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === 'all'
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-stone-700 hover:text-emerald-800 active:bg-stone-300/60'
                }`}
              >
                {t('eventsPage.all')} ({projectsData.length})
              </button>
              <button
                onClick={() => setCategory('vendore')}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === 'vendore'
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-stone-700 hover:text-emerald-800 active:bg-stone-300/60'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>{t('nav.localProjects')}</span>
              </button>
              <button
                onClick={() => setCategory('nderkombtare')}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === 'nderkombtare'
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-stone-700 hover:text-emerald-800 active:bg-stone-300/60'
                }`}
              >
                <Globe2 className="w-4 h-4" />
                <span>{t('nav.intlProjects')}</span>
              </button>
            </div>
          </div>

          {/* Search Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              searchInputRef.current?.blur();
            }}
            className="mt-6 max-w-md mx-auto relative"
          >
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              enterKeyHint="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  searchInputRef.current?.blur();
                }
              }}
              placeholder={t('eventsPage.searchPlaceholder')}
              className="w-full pl-11 pr-24 py-2.5 text-base sm:text-sm rounded-full bg-white border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-stone-800 placeholder-stone-400 shadow-xs transition-all"
            />
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.blur();
                  }}
                  className="p-1 text-stone-400 hover:text-stone-600 rounded-full transition-colors"
                  title="Clear"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                onClick={() => {
                  searchInputRef.current?.blur();
                }}
                className="px-3 py-1 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-full transition-colors shadow-2xs"
                title="Search"
              >
                {t('eventsPage.searchBtn')}
              </button>
            </div>
          </form>

        </div>

        {/* Continuous Photo Showcase Marquee (hidden when searching for cleaner UX) */}
        {!searchQuery.trim() && (
          <div className="mb-14 -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-800 bg-emerald-100/70 border border-emerald-200/80 px-3.5 py-1 rounded-full shadow-2xs">
                <Camera className="w-3.5 h-3.5 text-emerald-700" />
                <span>{t('eventsPage.sliderBadge')}</span>
              </div>
              <p className="text-xs text-stone-500 mt-1">
                {t('eventsPage.sliderSub')}
              </p>
            </div>

            <div className="relative w-full overflow-hidden py-2">
              {/* Left and Right edge fade gradients */}
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-stone-50 via-stone-50/80 to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-stone-50 via-stone-50/80 to-transparent z-10" />

              {/* Seamless Infinite Sliding Track */}
              <div className="animate-marquee flex items-center gap-4 sm:gap-5">
                {[...galleryImages, ...galleryImages].map((item, idx) => (
                  <div
                    key={idx}
                    className="w-56 sm:w-64 md:w-72 h-36 sm:h-44 shrink-0 rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-lg transition-all duration-300 group bg-stone-100 relative"
                  >
                    <img
                      src={item.src}
                      alt={`ARS PUBLIKA Project Moment ${item.id}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Projects Cards Container / Centered layout when 1 or 2 projects */}
        <div
          className={
            filteredProjects.length === 1
              ? "flex justify-center max-w-5xl mx-auto"
              : filteredProjects.length === 2
              ? "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          }
        >
          {filteredProjects.map((p, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden hover:shadow-xl hover:border-emerald-500/40 transition-all duration-200 flex flex-col justify-between ${
                filteredProjects.length === 1 ? 'w-full max-w-[560px]' : 'w-full'
              }`}
            >
              {/* Card Top / Header */}
              <div className="p-6 sm:p-7">
                
                {p.image ? (
                  <div className="flex items-center gap-4 mb-3.5">
                    {/* Circular Project Icon / Logo */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-stone-200 ring-4 ring-emerald-50 shadow-md bg-white flex items-center justify-center p-1 shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={p.image}
                        alt={getLangField(p.name)}
                        className="w-full h-full object-contain rounded-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="mb-1.5">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-semibold ${
                            p.category === 'nderkombtare'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                              : 'bg-teal-100 text-teal-900 border border-teal-200'
                          }`}
                        >
                          {p.category === 'nderkombtare' ? (
                            <Globe2 className="w-3 h-3" />
                          ) : (
                            <Building2 className="w-3 h-3" />
                          )}
                          <span>{getLangField(p.action)}</span>
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight leading-snug">
                        {getLangField(p.name)}
                      </h3>
                      {p.tagline && (
                        <p className="text-xs font-medium text-emerald-800 italic mt-0.5">
                          "{getLangField(p.tagline)}"
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                          p.category === 'nderkombtare'
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                            : 'bg-teal-100 text-teal-900 border border-teal-200'
                        }`}
                      >
                        {p.category === 'nderkombtare' ? (
                          <Globe2 className="w-3 h-3" />
                        ) : (
                          <Building2 className="w-3 h-3" />
                        )}
                        <span>{getLangField(p.action)}</span>
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-xl font-bold text-stone-900 tracking-tight mb-1 leading-snug">
                      {getLangField(p.name)}
                    </h3>
                    {p.tagline && (
                      <p className="text-xs font-medium text-emerald-800 italic mb-2">
                        "{getLangField(p.tagline)}"
                      </p>
                    )}
                  </>
                )}

                {/* Summary */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                  {getLangField(p.summary)}
                </p>

              </div>

              {/* Card Footer / Tags & Socials */}
              <div className="px-6 pb-6 pt-3 bg-stone-50/70 border-t border-stone-100 space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span className="truncate">{getLangField(p.location)}</span>
                </div>

                {/* Social Channels / External Links */}
                {p.socials && p.socials.length > 0 && (
                  <div className="pt-2.5 border-t border-stone-200/60">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                      {t('eventsPage.channels')}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {p.socials.map((soc, sIdx) => (
                        <a
                          key={sIdx}
                          href={soc.url}
                          target={soc.type === 'email' ? '_self' : '_blank'}
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold text-stone-700 hover:text-emerald-900 bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 transition-all shadow-2xs group/soc"
                          title={soc.name}
                        >
                          {soc.type === 'website' && (
                            <Globe2 className="w-3 h-3 text-emerald-700 shrink-0" />
                          )}
                          {soc.type === 'email' && (
                            <Mail className="w-3 h-3 text-emerald-700 shrink-0" />
                          )}
                          {soc.type === 'youtube' && (
                            <svg className="w-3 h-3 text-[#FF0000] fill-current shrink-0" viewBox="0 0 24 24">
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                            </svg>
                          )}
                          {soc.type === 'instagram' && (
                            <svg className="w-3 h-3 text-[#E4405F] fill-current shrink-0" viewBox="0 0 24 24">
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                          )}
                          {soc.type === 'tiktok' && (
                            <svg className="w-3 h-3 text-stone-900 fill-current shrink-0" viewBox="0 0 24 24">
                              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01v8.86c-.02 2.75-1.12 5.48-3.17 7.34-2.06 1.86-5.01 2.78-7.79 2.42-3.1-.4-5.89-2.52-7.07-5.41-1.2-2.92-.72-6.49 1.25-8.94 1.94-2.45 5.16-3.71 8.28-3.23.03 1.37.01 2.74.02 4.11-1.67-.34-3.51-.09-4.91.95-1.4 1.05-2.07 2.87-1.75 4.6.31 1.74 1.74 3.14 3.48 3.51 1.74.37 3.63-.33 4.67-1.78.65-.92.93-2.07.91-3.2V.02z"/>
                            </svg>
                          )}
                          {soc.type === 'facebook' && (
                            <svg className="w-3 h-3 text-[#1877F2] fill-current shrink-0" viewBox="0 0 24 24">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                          )}
                          <span>{soc.name}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-stone-400 group-hover/soc:text-emerald-700" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 max-w-md mx-auto">
            <Search className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-stone-800 mb-1">{t('eventsPage.noResults')}</h4>
            <p className="text-xs text-stone-500 mb-4">
              {t('eventsPage.noResultsDesc')}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setCategory('all');
                searchInputRef.current?.blur();
              }}
              className="px-5 py-2 rounded-full bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900 transition-colors shadow-xs"
            >
              {t('eventsPage.clearSearch')}
            </button>
          </div>
        )}

        {/* Partnership Notice Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-emerald-900 to-emerald-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-emerald-800">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              {t('eventsPage.partnershipBadge')}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {t('eventsPage.partnerTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl leading-relaxed">
              {t('eventsPage.partnerDesc')}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-emerald-950 transition-all shadow-lg cursor-pointer"
            >
              <span>{t('eventsPage.partnerBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
