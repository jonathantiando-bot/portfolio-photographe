import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_ITEMS } from '../data/projects';
import { SERVICES } from '../data/services';
import Button from '../components/Button';
import Gallery from '../components/Gallery';
import Lightbox from '../components/Lightbox';
import SEOHead from '../components/SEOHead';

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

export default function Home() {
  const { lang, t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const featuredItems = GALLERY_ITEMS.filter((item) => item.featured);

  return (
    <div className="bg-[#090909] text-[#F3F0EB]">
      <SEOHead title={t.meta.home.title} description={t.meta.home.description} />

      {/* 1. Full-bleed Cinematic Hero */}
      <section className="relative min-h-[100svh] w-full flex items-end md:items-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero/hero-main.jpg"
            alt={t.brand.name}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        {/* Atmospheric gradients for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/92 via-[#090909]/55 to-[#090909]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/45" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-12 pt-36 pb-20 md:py-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#969696]">
                {t.home.overline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-light leading-[0.94] tracking-[-0.01em] text-[#F3F0EB]"
            >
              {t.brand.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 font-serif italic text-xl sm:text-2xl md:text-[1.7rem] text-[#F3F0EB]/85 leading-snug max-w-xl font-light"
            >
              {t.home.heroTagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button to="/portfolio" variant="primary" size="lg" icon>
                {t.home.viewPortfolio}
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                {t.home.bookSession}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#969696] hover:text-[#F3F0EB] transition-colors"
        >
          <span>{t.home.scrollHint}</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#783B3B]" />
        </motion.a>
      </section>

      {/* 2. Brief Photographer Introduction */}
      <section id="intro" className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <div className="relative overflow-hidden bg-[#171717] border border-white/10">
              <img
                src="/images/about/photographer-portrait.jpg"
                alt={t.brand.name}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.home.introOverline}
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.05] text-[#F3F0EB]">
              {t.home.introTitle}
            </h2>

            <p className="text-base text-[#969696] leading-relaxed max-w-2xl">
              {t.home.introBody}
            </p>

            {/* Editorial Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 mt-6 border-t border-white/10 max-w-xl">
              {t.home.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl sm:text-4xl text-[#F3F0EB] font-light">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-[#969696] mt-1 tracking-wide leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button to="/about" variant="ghost" icon>
                {t.home.introCta}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Selected Works Gallery */}
      <section className="py-24 md:py-28 bg-[#0E0E0E] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <motion.div
            {...fadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-[#783B3B]" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                  {t.home.featuredOverline}
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#F3F0EB]">
                {t.home.featuredTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#969696] mt-3 leading-relaxed">
                {t.home.featuredSubtitle}
              </p>
            </div>

            <Button to="/portfolio" variant="outline" icon>
              {t.home.viewAllGallery}
            </Button>
          </motion.div>

          <Gallery
            items={featuredItems}
            onSelect={(idx) => setLightboxIndex(idx)}
            columns="featured"
          />
        </div>
      </section>

      {/* 4. Specialties Showcase */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <motion.div
            {...fadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-[#783B3B]" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                  {t.home.specialtiesOverline}
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#F3F0EB]">
                {t.home.specialtiesTitle}
              </h2>
            </div>

            <Button to="/services" variant="ghost" icon>
              {t.home.specialtiesCta}
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <Link
                  to={`/portfolio?category=${service.portfolioCategory}`}
                  className="group block bg-[#171717] border border-white/5 hover:border-[#783B3B]/60 transition-all duration-500 overflow-hidden h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
                    <img
                      src={service.image}
                      alt={service.title[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/20 to-transparent" />
                    <span className="absolute top-4 left-4 font-serif text-sm text-[#F3F0EB]/80 tracking-widest">
                      {service.number}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl font-light text-[#F3F0EB] group-hover:text-white transition-colors">
                        {service.title[lang]}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#969696] group-hover:text-[#783B3B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1.5" />
                    </div>
                    <p className="text-sm text-[#969696] mt-2 leading-relaxed">
                      {service.shortDescription[lang]}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials */}
      <section className="py-24 md:py-28 bg-[#0E0E0E] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <motion.div {...fadeUp} className="max-w-xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#783B3B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
                {t.home.testimonialsOverline}
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#F3F0EB]">
              {t.home.testimonialsTitle}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {t.home.testimonials.map((item, idx) => (
              <motion.blockquote
                key={item.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="bg-[#171717] border border-white/8 p-8 md:p-10 flex flex-col justify-between gap-8 relative"
              >
                <Quote className="w-6 h-6 text-[#783B3B]/80" strokeWidth={1.25} />
                <p className="font-serif italic text-xl md:text-2xl text-[#F3F0EB]/92 leading-relaxed font-light">
                  “{item.quote}”
                </p>
                <footer className="border-t border-white/10 pt-5">
                  <p className="text-sm text-[#F3F0EB] font-medium tracking-wide">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#969696] mt-1 tracking-wide">
                    {item.role}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Call-to-Action Banner */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(120, 59, 59, 0.35), transparent 75%)',
          }}
        />
        <motion.div
          {...fadeUp}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#783B3B] mb-5">
            {t.home.contactBannerOverline}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#F3F0EB] leading-[1.08]">
            {t.home.contactBannerTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#969696] mt-6 leading-relaxed max-w-xl mx-auto">
            {t.home.contactBannerBody}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" icon>
              {t.home.contactBannerCta}
            </Button>
            <Button to="/faq" variant="outline" size="lg">
              {t.nav.faq}
            </Button>
          </div>
        </motion.div>
      </section>

      <Lightbox
        items={featuredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
