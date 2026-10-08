import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import { privacyContent } from '../data/legalContent';

export default function PrivacyPolicy() {
  const { t, i18n } = useTranslation();
  const [activeLang, setActiveLang] = useState(i18n.resolvedLanguage || i18n.language || 'sq');

  useEffect(() => {
    const onLangChange = (lng) => setActiveLang(lng);
    i18n.on('languageChanged', onLangChange);
    return () => {
      i18n.off('languageChanged', onLangChange);
    };
  }, [i18n]);

  // Resolve active language (supports 'sq', 'mk', 'en', with 'sq' default)
  const langKey = activeLang.startsWith('mk')
    ? 'mk'
    : activeLang.startsWith('en')
    ? 'en'
    : 'sq';

  const content = privacyContent[langKey] || privacyContent['sq'];

  return (
    <div className="min-h-screen bg-stone-50 py-12 sm:py-20 text-stone-800">
      <SEO
        title={content.title || t('footer.privacy')}
        description={content.subtitle || "Politika e privatësisë dhe mbrojtja e të dhënave personale në ARS PUBLIKA sipas ligjeve në fuqi."}
        canonical="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-3">
            {content.title}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500">
            {content.lastUpdated}
          </p>
        </div>

        {/* Main Document Box */}
        <div className="bg-white p-8 sm:p-14 rounded-3xl border border-stone-200 shadow-sm space-y-10 text-stone-700 leading-relaxed text-sm sm:text-base">
          
          {/* Introductory Notice */}
          <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-950 text-xs sm:text-sm">
            <p className="font-semibold mb-1">
              {content.introNoticeTitle}
            </p>
            <p className="text-emerald-900/90 leading-normal">
              {content.introNoticeText}
            </p>
          </div>

          {/* Section 1: Data Controller Details */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">1</span>
              <span>{content.sec1Title}</span>
            </h2>
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 text-xs sm:text-sm space-y-2">
              <div><strong>{content.sec1Org}</strong> {content.sec1OrgVal}</div>
              <div><strong>{content.sec1Address}</strong> {content.sec1AddressVal}</div>
              <div><strong>{content.sec1Oid}</strong> <span className="font-mono font-bold text-emerald-800">E10243348</span></div>
              <div><strong>{content.sec1Rep}</strong> {content.sec1RepVal}</div>
              <div><strong>{content.sec1Dpo}</strong> {content.sec1DpoVal}</div>
            </div>
          </section>

          {/* Section 2: Personal Data We Collect */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">2</span>
              <span>{content.sec2Title}</span>
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 text-xs sm:text-sm">
              {content.sec2Items.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          {/* Section 3: Legal Grounds for Processing */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">3</span>
              <span>{content.sec3Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm">{content.sec3Desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {content.sec3Cards.map((card, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-stone-200 bg-stone-50">
                  <div className="font-bold text-stone-900 text-sm mb-1">{card.title}</div>
                  <div className="text-xs text-stone-600 leading-relaxed">{card.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: How We Use Your Data */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">4</span>
              <span>{content.sec4Title}</span>
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 text-xs sm:text-sm">
              {content.sec4Items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Section 5: Data Retention Period */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">5</span>
              <span>{content.sec5Title}</span>
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 text-xs sm:text-sm">
              {content.sec5Items.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          {/* Section 6: Data Sharing & International Transfers */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">6</span>
              <span>{content.sec6Title}</span>
            </h2>
            <p className="text-stone-600 leading-relaxed text-xs sm:text-sm">
              {content.sec6Text}
            </p>
            <ul className="list-disc pl-6 space-y-1 text-stone-600 text-xs sm:text-sm">
              {content.sec6Items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-stone-600 text-xs sm:text-sm pt-2">
              {content.sec6Transfer}
            </p>
          </section>

          {/* Section 7: Cookies */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">7</span>
              <span>{content.sec7Title}</span>
            </h2>
            <p className="text-stone-600 leading-relaxed text-xs sm:text-sm">
              {content.sec7Text}
            </p>
          </section>

          {/* Section 8: Your Statutory Rights */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">8</span>
              <span>{content.sec8Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm">{content.sec8Desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {content.sec8Rights.map((right, idx) => (
                <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <strong>{right.name}</strong> {right.desc || right.text}
                </div>
              ))}
            </div>
            <p className="text-xs text-stone-500 pt-1">
              {content.sec8ContactText}
            </p>
          </section>

          {/* Section 9: Right to Lodge a Complaint */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">9</span>
              <span>{content.sec9Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm">
              {content.sec9Text}
            </p>
            <div className="p-5 rounded-2xl bg-stone-100 border border-stone-200 text-xs sm:text-sm space-y-1.5">
              <div className="font-bold text-stone-900 text-base">{content.sec9AzlpName}</div>
              <div>{content.sec9AzlpAddr}</div>
              <div>{content.sec9AzlpPhone}</div>
              <div>{content.sec9AzlpEmail}</div>
              <div>
                <a href="https://azlp.mk" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline inline-flex items-center gap-1">
                  <span>{content.sec9AzlpWeb}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </section>

          {/* Section 10: Updates */}
          <section className="space-y-2 border-t border-stone-100 pt-6 text-xs text-stone-500">
            <h3 className="font-bold text-stone-700 text-sm">{content.sec10Title}</h3>
            <p>{content.sec10Text}</p>
          </section>

        </div>

      </div>
    </div>
  );
}
