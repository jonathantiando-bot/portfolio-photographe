import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Button from '../components/Button';
import SEOHead from '../components/SEOHead';

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-[#090909] text-[#F3F0EB] pt-32 md:pt-40 pb-24 md:pb-32 min-h-screen">
      <SEOHead title={t.meta.faq.title} description={t.meta.faq.description} />

      <div className="max-w-4xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#783B3B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
              {t.faq.overline}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-[#F3F0EB] leading-[1.02]">
            {t.faq.title}
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#969696] leading-relaxed max-w-2xl">
            {t.faq.subtitle}
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="border-t border-white/10">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const number = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={item.question}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="w-full py-7 flex items-start justify-between gap-6 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-serif text-lg text-[#783B3B] shrink-0">
                      {number}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3F0EB] group-hover:text-white transition-colors leading-snug">
                      {item.question}
                    </h2>
                  </div>
                  <span
                    className={`w-9 h-9 shrink-0 border flex items-center justify-center transition-colors mt-0.5 ${
                      isOpen
                        ? 'border-[#783B3B] bg-[#783B3B] text-[#F3F0EB]'
                        : 'border-white/15 text-[#969696] group-hover:border-[#F3F0EB] group-hover:text-[#F3F0EB]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 pl-10 sm:pl-12 pr-4 sm:pr-12 text-sm sm:text-base text-[#969696] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mt-20 bg-[#171717] border border-white/10 p-10 md:p-12 text-center space-y-5"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#783B3B] block">
            {t.faq.ctaOverline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F3F0EB]">
            {t.faq.ctaTitle}
          </h2>
          <p className="text-sm text-[#969696] max-w-md mx-auto leading-relaxed">
            {t.faq.ctaBody}
          </p>
          <div className="pt-3">
            <Button to="/contact" variant="primary" size="md" icon>
              {t.faq.ctaButton}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
