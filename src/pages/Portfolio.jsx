import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, GALLERY_ITEMS } from '../data/projects';
import Gallery from '../components/Gallery';
import Lightbox from '../components/Lightbox';
import SEOHead from '../components/SEOHead';

export default function Portfolio() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category') || 'all';
  const isValidCategory = CATEGORIES.some((c) => c.id === paramCategory);

  const [activeCategory, setActiveCategory] = useState(isValidCategory ? paramCategory : 'all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const urlCat = searchParams.get('category') || 'all';
    if (CATEGORIES.some((c) => c.id === urlCat)) {
      setActiveCategory(urlCat);
    }
  }, [searchParams]);

  const handleFilterChange = (categoryId) => {
    setActiveCategory(categoryId);
    setLightboxIndex(null);
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-[#090909] text-[#F3F0EB] pt-32 md:pt-40 pb-24 md:pb-32 min-h-screen">
      <SEOHead title={t.meta.portfolio.title} description={t.meta.portfolio.description} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#783B3B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
              {t.portfolio.overline}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-[#F3F0EB] leading-[1.02]">
            {t.portfolio.title}
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#969696] leading-relaxed">
            {t.portfolio.subtitle}
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-y border-white/10 py-5 mb-12">
          <div
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(category.id)}
                  className={`relative px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 cursor-pointer border ${
                    isActive
                      ? 'text-[#F3F0EB] border-[#783B3B] bg-[#783B3B]/18'
                      : 'text-[#969696] border-transparent hover:text-[#F3F0EB] hover:border-white/15'
                  }`}
                >
                  {category[lang]}
                </button>
              );
            })}
          </div>

          <p className="text-[11px] uppercase tracking-[0.18em] text-[#969696] shrink-0 whitespace-nowrap">
            {t.portfolio.showing}{' '}
            <span className="text-[#F3F0EB] font-medium">{filteredItems.length}</span>{' '}
            {t.portfolio.of} {GALLERY_ITEMS.length}{' '}
            {filteredItems.length > 1 ? t.portfolio.photos : t.portfolio.photo}
          </p>
        </div>

        {/* Grid */}
        <Gallery
          items={filteredItems}
          onSelect={(idx) => setLightboxIndex(idx)}
        />
      </div>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
