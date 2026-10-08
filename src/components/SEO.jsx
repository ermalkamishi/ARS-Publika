import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

const BASE_URL = 'https://arspublika.mk';
const DEFAULT_TITLE = 'ARS Publika | Organizatë Jo-Qeveritare dhe Aktivizëm Rinor';
const DEFAULT_DESCRIPTION =
  'Shoqata Organizata për Zhvillim të Qëndrueshëm ARS PUBLIKA është një organizatë jo-qeveritare (OJQ) në Maqedoninë e Veriut e përkushtuar për fuqizimin rinor, edukimin jo-formal, mbrojtjen e mjedisit dhe partneritetet evropiane Erasmus+.';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;

export default function SEO({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  keywords,
  noindex = false,
}) {
  const { i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage || i18n.language || 'sq';

  const fullTitle = !title
    ? DEFAULT_TITLE
    : title.includes('ARS Publika')
    ? title
    : `${title} | ARS Publika`;

  const metaDescription = description || DEFAULT_DESCRIPTION;

  const canonicalUrl = canonical
    ? (canonical.startsWith('http')
        ? canonical
        : `${BASE_URL}${canonical.startsWith('/') ? '' : '/'}${canonical}`)
    : BASE_URL;

  // Direct document.title update for immediate fallback response
  useEffect(() => {
    document.title = fullTitle;
  }, [fullTitle]);

  return (
    <Helmet>
      <html lang={currentLang} />
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="ARS Publika" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
