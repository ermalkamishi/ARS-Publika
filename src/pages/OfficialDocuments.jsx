import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, ShieldCheck, X, AlertCircle, Lock } from 'lucide-react';
import SEO from '../components/SEO';
import statueImg from '../assets/Statue.jpg';
import financialReportImg from '../assets/FinancialReport.jpg';

export default function OfficialDocuments() {
  const { t } = useTranslation();
  const [selectedDoc, setSelectedDoc] = useState(null);

  const documents = [
    {
      id: 'statute',
      title: t('documentsPage.doc1Title'),
      desc: t('documentsPage.doc1Desc'),
      file: '/documents/Statuti.pdf',
      available: true,
      image: statueImg,
    },
    {
      id: 'financial',
      title: t('documentsPage.doc2Title'),
      desc: t('documentsPage.doc2Desc'),
      file: '/documents/Raporti_Financiar.pdf',
      available: true,
      image: financialReportImg,
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 py-16">
      <SEO
        title={t('nav.officialDocuments')}
        description="Dokumentet zyrtare, statuti dhe raportet financiare transparente të Shoqatës ARS PUBLIKA."
        canonical="/official-documents"
      />
      {/* Print Prevention Stylesheet */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          body::before {
            content: "ARS PUBLIKA - Dokument zyrtar i mbrojtur. Printimi dhe ruajtja e paautorizuar nuk lejohen.";
            visibility: visible !important;
            position: fixed;
            left: 50%;
            top: 40%;
            transform: translate(-50%, -50%);
            font-size: 16pt;
            font-weight: bold;
            text-align: center;
            color: #111;
          }
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
            {t('nav.officialDocuments')}
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            {t('documentsPage.subtitle')}
          </p>
        </div>

        {/* Documents Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-emerald-500/30 shadow-md shrink-0 group-hover:scale-105 group-hover:border-emerald-600 transition-all duration-300 bg-stone-100 ring-4 ring-emerald-500/10">
                  <img
                    src={doc.image}
                    alt={doc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-stone-900 text-base sm:text-lg mb-1.5 leading-snug group-hover:text-emerald-800 transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-3">
                    {doc.desc}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-medium">
                  {doc.available ? t('documentsPage.pdfFormat') : t('documentsPage.fileNotice')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{t('documentsPage.view')}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Read-Only Notice Box */}
        <div className="max-w-2xl mx-auto rounded-xl bg-stone-100/80 border border-stone-200/80 p-4 flex items-center gap-3 text-xs text-stone-600">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
          <p>
            {t('documentsPage.protectedNotice')}
          </p>
        </div>
      </div>

      {/* In-Browser Document Preview Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="bg-white w-full max-w-5xl h-[88vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-700/20 relative"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-stone-900 text-white flex items-center justify-between shrink-0 select-none">
              <div className="flex items-center gap-3.5 min-w-0 pr-4">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-emerald-500/50 shrink-0 bg-stone-800 ring-2 ring-emerald-500/20">
                  <img
                    src={selectedDoc.image}
                    alt={selectedDoc.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm sm:text-base text-stone-100 truncate">
                    {selectedDoc.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-stone-400">
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <Lock className="w-3 h-3" /> {t('documentsPage.readOnly')}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title={t('documentsPage.close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 bg-stone-200 relative overflow-hidden flex items-center justify-center">
              {selectedDoc.available ? (
                <iframe
                  src={`${selectedDoc.file}#toolbar=0&navpanes=0&scrollbar=1`}
                  title={selectedDoc.title}
                  className="w-full h-full border-0 select-none"
                  onContextMenu={(e) => e.preventDefault()}
                />
              ) : (
                <div className="text-center p-8 max-w-md bg-white rounded-2xl border border-stone-200 shadow-sm mx-4">
                  <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h5 className="font-bold text-stone-900 text-base mb-1">
                    {selectedDoc.title}
                  </h5>
                  <p className="text-sm text-stone-600 mb-2">
                    {t('documentsPage.fileNotice')}
                  </p>
                  <p className="text-xs text-stone-400">
                    {t('documentsPage.availableSoonDesc')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

