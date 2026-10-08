import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';

export default function ContactUs() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const form = e.target;
    const rawData = new FormData(form);
    const clientName = rawData.get('name') || '';
    const clientEmail = rawData.get('email') || '';
    const clientSubject = rawData.get('subject') || '';
    const clientMessage = rawData.get('message') || '';

    // If bot filled honeypot, reject silently
    if (rawData.get('botcheck')) {
      setSubmitted(true);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: 'service_31nharp',
          template_id: 'template_vde4xvm',
          user_id: 'B8pXmMKz0_LrstivF',
          template_params: {
            client_name: clientName,
            name: clientName,
            from_name: clientName,
            client_email: clientEmail,
            email: clientEmail,
            reply_to: clientEmail,
            subject: clientSubject,
            message: clientMessage,
            sent_at: new Date().toLocaleString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            }),
          },
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        const errorText = await response.text();
        console.error('EmailJS Error:', errorText);
        setErrorMessage(t('contactPage.errorMsg'));
      }
    } catch (err) {
      console.error('EmailJS Exception:', err);
      setErrorMessage(t('contactPage.errorMsg'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-16">
      <SEO
        title={t('nav.contactUs')}
        description={t('contactPage.subtitle') || "Na kontaktoni për pyetje, partneritete, shkëmbime rinore ose anëtarësim në ARS Publika."}
        canonical="/contact-us"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
            {t('nav.contactUs')}
          </h1>
          <p className="text-base sm:text-lg text-stone-600">
            {t('contactPage.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Info Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">{t('contactPage.infoTitle')}</h3>
              <p className="text-emerald-100 text-sm leading-relaxed mb-8">
                {t('contactPage.infoDesc')}
              </p>
              <div className="space-y-6 text-sm text-emerald-100">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <span>{t('contactPage.address')}</span>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <a href="mailto:Besart_e@hotmail.com" className="hover:underline text-emerald-100 hover:text-white transition-colors">
                      Besart_e@hotmail.com ({t('contactPage.rolePresident')})
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <div className="space-y-1">
                    <div>
                      <a href="tel:+38978237813" className="hover:underline text-emerald-100 hover:text-white transition-colors">
                        +389 78 237 813 (Besart Emini)
                      </a>
                    </div>
                    <div>
                      <a href="tel:+38975864440" className="hover:underline text-emerald-100 hover:text-white transition-colors">
                        +389 75 864 440 (Ajshe Beqiri)
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-emerald-800/60 text-xs text-emerald-300">
              <span>{t('contactPage.badgeNgo')}</span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-sm">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">{t('contactPage.successTitle')}</h3>
                <p className="text-stone-600 text-sm max-w-md leading-relaxed">{t('contactPage.successDesc')}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all"
                >
                  {t('contactPage.sendAnother')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot spam protection */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />

                {errorMessage && (
                  <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                      {t('contactPage.nameLabel')}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={t('contactPage.namePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-base sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                      {t('contactPage.emailLabel')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={t('contactPage.emailPlaceholder')}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-base sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                    {t('contactPage.subjectLabel')}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder={t('contactPage.subjectPlaceholder')}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                    {t('contactPage.messageLabel')}
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    required
                    placeholder={t('contactPage.messagePlaceholder')}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-base sm:text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-70 disabled:cursor-not-allowed shadow-md transition-all cursor-pointer active:scale-95"
                >
                  {loading ? (
                    <>
                      <span>{t('contactPage.sendingBtn')}</span>
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>{t('contactPage.sendBtn')}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
