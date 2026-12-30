import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Button from '../components/Button';
import SEOHead from '../components/SEOHead';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#090909] text-[#F3F0EB] pt-32 md:pt-40 pb-24 md:pb-32">
      <SEOHead title={t.meta.about.title} description={t.meta.about.description} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Top Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative bg-[#171717] border border-white/10 overflow-hidden">
              <img
                src="/images/about/photographer-portrait.jpg"
                alt={t.brand.name}
                className="w-full aspect-[3/4] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#F3F0EB]/80">
                <span>Paris, XXe</span>
                <span className="text-[#783B3B]">Est. 2014</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 lg:pt-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.about.overline}
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-[#F3F0EB] leading-[1.02]">
              {t.about.title}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-[#969696] font-light">
              {t.about.subtitle}
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#F3F0EB] pt-6 border-t border-white/10 font-light">
              {t.about.bioTitle}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#969696] leading-relaxed">
              {t.about.bioParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <blockquote className="mt-8 pl-6 border-l-2 border-[#783B3B] font-serif italic text-xl sm:text-2xl text-[#F3F0EB]/90 leading-relaxed font-light">
              {t.about.quote}
            </blockquote>
          </motion.div>
        </div>

        {/* Artistic Pillars */}
        <section className="py-20 border-y border-white/10 mb-24 md:mb-32">
          <motion.div {...fadeUp} className="max-w-xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.about.pillarsOverline}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F3F0EB]">
              {t.about.pillarsTitle}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {t.about.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="bg-[#171717] border border-white/8 p-8 space-y-4"
              >
                <span className="font-serif text-3xl text-[#783B3B] font-light block">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-2xl text-[#F3F0EB] font-light">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#969696] leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Career Timeline */}
        <section className="mb-24 md:mb-32">
          <motion.div {...fadeUp} className="max-w-xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.about.timelineOverline}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F3F0EB]">
              {t.about.timelineTitle}
            </h2>
          </motion.div>

          <div className="border-t border-white/10">
            {t.about.timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 border-b border-white/10 hover:bg-[#171717]/40 transition-colors px-2"
              >
                <div className="md:col-span-2 font-serif text-2xl text-[#783B3B]">
                  {item.year}
                </div>
                <div className="md:col-span-5 font-serif text-2xl text-[#F3F0EB] font-light">
                  {item.title}
                </div>
                <div className="md:col-span-5 text-sm text-[#969696] leading-relaxed flex items-center">
                  {item.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Atelier & Gear */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp} className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.about.atelierOverline}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F3F0EB]">
              {t.about.atelierTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#969696] leading-relaxed">
              {t.about.atelierBody}
            </p>
            <ul className="space-y-3 pt-2">
              {t.about.gearList.map((gear) => (
                <li key={gear} className="flex items-start gap-3 text-sm text-[#F3F0EB]/85">
                  <Check className="w-4 h-4 text-[#783B3B] shrink-0 mt-0.5" />
                  <span>{gear}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Button to="/contact" variant="primary" size="md" icon>
                {t.about.atelierCta}
              </Button>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative bg-[#171717] border border-white/10 overflow-hidden">
              <img
                src="/images/about/studio-atelier.jpg"
                alt={t.about.atelierTitle}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/50 via-transparent to-transparent" />
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
