import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const { lang, t } = useLanguage();
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const current = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  const handlePrev = () => onNavigate((currentIndex - 1 + items.length) % items.length);
  const handleNext = () => onNavigate((currentIndex + 1) % items.length);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title?.[lang] || current.caption?.[lang] || 'Lightbox'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#090909]/96 backdrop-blur-lg flex flex-col justify-between p-4 md:p-8"
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between w-full max-w-7xl mx-auto z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#969696]">
              <span className="text-[#F3F0EB]">{String(currentIndex + 1).padStart(2, '0')}</span>
              <span className="mx-2 text-[#783B3B]">/</span>
              <span>{String(items.length).padStart(2, '0')}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 border border-white/15 bg-[#171717]/80 flex items-center justify-center text-[#F3F0EB] hover:border-[#783B3B] hover:bg-[#783B3B] transition-colors cursor-pointer"
              aria-label={t.portfolio.lightbox.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center w-full max-w-6xl mx-auto my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                className="hidden sm:flex absolute left-0 md:-left-4 z-10 w-12 h-12 border border-white/15 bg-[#090909]/70 items-center justify-center text-[#F3F0EB] hover:border-[#783B3B] hover:bg-[#783B3B] transition-colors cursor-pointer"
                aria-label={t.portfolio.lightbox.previous}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={current.src + currentIndex}
                src={current.src}
                alt={current.alt?.[lang] || current.caption?.[lang] || ''}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[70vh] md:max-h-[74vh] max-w-full object-contain shadow-2xl border border-white/10"
              />
            </AnimatePresence>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                className="hidden sm:flex absolute right-0 md:-right-4 z-10 w-12 h-12 border border-white/15 bg-[#090909]/70 items-center justify-center text-[#F3F0EB] hover:border-[#783B3B] hover:bg-[#783B3B] transition-colors cursor-pointer"
                aria-label={t.portfolio.lightbox.next}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Metadata Bar */}
          <div
            className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#F3F0EB] font-light">
                {current.title?.[lang] || current.caption?.[lang]}
              </h3>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-[#969696]">
                {current.location && <span>{current.location[lang]}</span>}
                {current.camera && (
                  <span className="inline-flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-[#783B3B]" />
                    {current.camera}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {items.length > 1 && (
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-10 h-10 border border-white/15 flex items-center justify-center text-[#F3F0EB]"
                    aria-label={t.portfolio.lightbox.previous}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-10 h-10 border border-white/15 flex items-center justify-center text-[#F3F0EB]"
                    aria-label={t.portfolio.lightbox.next}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
              {current.slug && (
                <Link
                  to={`/project/${current.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 border border-[#783B3B] bg-[#783B3B]/15 hover:bg-[#783B3B] text-[#F3F0EB] px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors"
                >
                  <span>{t.portfolio.lightbox.openFullProject}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
