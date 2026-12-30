import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/services';
import Button from '../components/Button';
import SEOHead from '../components/SEOHead';

export default function Services() {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-[#090909] text-[#F3F0EB] pt-32 md:pt-40 pb-24 md:pb-32">
      <SEOHead title={t.meta.services.title} description={t.meta.services.description} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-20 md:mb-24"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#783B3B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
              {t.services.overline}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-[#F3F0EB] leading-[1.02]">
            {t.services.title}
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#969696] leading-relaxed">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Alternating Editorial Service Rows */}
        <div className="space-y-24 md:space-y-32">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-t border-white/10 pt-14"
              >
                {/* Image */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="group relative overflow-hidden bg-[#171717] border border-white/10">
                    <img
                      src={service.image}
                      alt={service.title[lang]}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent" />
                    <span className="absolute top-5 left-5 font-serif text-xl text-[#F3F0EB]/85 tracking-widest">
                      {service.number}
                    </span>
                  </div>
                </div>

                {/* Copy */}
                <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#783B3B]">
                    {service.startingNote[lang]}
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F3F0EB] leading-[1.06]">
                    {service.title[lang]}
                  </h2>
                  <p className="font-serif italic text-xl text-[#F3F0EB]/80 font-light">
                    {service.shortDescription[lang]}
                  </p>
                  <p className="text-sm sm:text-base text-[#969696] leading-relaxed">
                    {service.fullPresentation[lang]}
                  </p>

                  <div className="pt-3">
                    <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#969696] mb-3">
                      {t.services.deliverablesLabel}
                    </h3>
                    <ul className="space-y-2">
                      {service.deliverables[lang].map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-sm text-[#F3F0EB]/85">
                          <Check className="w-4 h-4 text-[#783B3B] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 flex flex-wrap items-center gap-5">
                    <Button
                      to={`/contact?subject=${service.id}`}
                      variant="primary"
                      size="md"
                      icon
                    >
                      {t.services.ctaButton}
                    </Button>
                    <Link
                      to={`/portfolio?category=${service.portfolioCategory}`}
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#969696] hover:text-[#F3F0EB] transition-colors"
                    >
                      <span>{t.services.viewSamples}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#783B3B]" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 4-Step Working Process */}
        <section className="mt-28 md:mt-36 pt-20 border-t border-white/10">
          <div className="max-w-xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.services.processOverline}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F3F0EB]">
              {t.services.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.services.processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#171717] border border-white/8 p-7 space-y-3"
              >
                <span className="font-serif text-3xl text-[#783B3B] font-light block">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl text-[#F3F0EB] font-light">
                  {step.title}
                </h3>
                <p className="text-sm text-[#969696] leading-relaxed">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
