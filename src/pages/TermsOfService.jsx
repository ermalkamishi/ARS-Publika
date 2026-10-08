import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Scale, Building2, Mail, Phone, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import { termsContent } from '../data/legalContent';

export default function TermsOfService() {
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

  const content = termsContent[langKey] || termsContent['sq'];

  return (
    <div className="min-h-screen bg-stone-50 py-12 sm:py-20 text-stone-800">
      <SEO
        title={content.title || t('footer.terms')}
        description={content.subtitle || "Kushtet e përdorimit të faqes zyrtare të Shoqatës ARS PUBLIKA."}
        canonical="/terms-of-service"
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

          {/* Section 1: Legal Entity & Non-Profit Mission */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">1</span>
              <span>{content.sec1Title}</span>
            </h2>
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 text-xs sm:text-sm space-y-2">
              <div><strong>{content.sec1Org}</strong> {content.sec1OrgVal}</div>
              <div><strong>{content.sec1Status}</strong> {content.sec1StatusVal}</div>
              <div><strong>{content.sec1Address}</strong> {content.sec1AddressVal}</div>
              <div><strong>{content.sec1Emails}</strong> Besart_e@hotmail.com / ajshebeqiri90@gmail.com</div>
              <div><strong>{content.sec1Oid}</strong> <span className="font-mono font-bold text-emerald-800">E10243348</span></div>
            </div>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              {content.sec1Desc}
            </p>
          </section>

          {/* Section 2: Intellectual Property & Open Access */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">2</span>
              <span>{content.sec2Title}</span>
            </h2>
            <p className="text-stone-600 leading-relaxed text-xs sm:text-sm">
              {content.sec2Text}
            </p>
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs sm:text-sm space-y-2">
              <div className="font-bold text-stone-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{content.sec2CcTitle}</span>
              </div>
              <p className="text-stone-600 leading-relaxed">
                {content.sec2CcText}
              </p>
            </div>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              {content.sec2Restrictions}
            </p>
          </section>

          {/* Section 3: Acceptable Use Policy */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">3</span>
              <span>{content.sec3Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm">{content.sec3Text}</p>
            <ul className="list-disc pl-6 space-y-1.5 text-stone-600 text-xs sm:text-sm">
              {content.sec3Items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Section 4: Donations & Financial Contributions */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">4</span>
              <span>{content.sec4Title}</span>
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 text-xs sm:text-sm">
              {content.sec4Items.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          {/* Section 5: Accuracy of Official Documents */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">5</span>
              <span>{content.sec5Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              {content.sec5Text}
            </p>
          </section>

          {/* Section 6: External Links */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">6</span>
              <span>{content.sec6Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              {content.sec6Text}
            </p>
          </section>

          {/* Section 7: Limitation of Liability */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">7</span>
              <span>{content.sec7Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              {content.sec7Text}
            </p>
          </section>

          {/* Section 8: Governing Law & Jurisdiction */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">8</span>
              <span>{content.sec8Title}</span>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              {content.sec8Text}
            </p>
          </section>

          {/* Section 9: Modifications */}
          <section className="space-y-2 border-t border-stone-100 pt-6 text-xs text-stone-500">
            <h3 className="font-bold text-stone-700 text-sm">{content.sec9Title}</h3>
            <p>{content.sec9Text}</p>
          </section>

          {/* Section 10: Contact Information */}
          <section className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-xs sm:text-sm space-y-2">
            <h3 className="font-bold text-stone-900 text-base">{content.sec10Title}</h3>
            <div><strong>{content.sec10Org}</strong></div>
            <div>{content.sec10Addr}</div>
            <div>{content.sec10Emails}</div>
            <div>{content.sec10Phones}</div>
          </section>

        </div>

      </div>
    </div>
  );
}
