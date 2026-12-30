import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/projects';

export default function Gallery({ items, onSelect, showProjectLink = true, columns = 'default' }) {
  const { lang, t } = useLanguage();

  const getCategoryLabel = (categoryId) => {
    const found = CATEGORIES.find((c) => c.id === categoryId);
    return found ? found[lang] : categoryId;
  };

  const gridClass =
    columns === 'featured'
      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7';

  return (
    <motion.div layout className={gridClass}>
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{
              duration: 0.45,
              delay: Math.min(index * 0.04, 0.28),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative bg-[#171717] overflow-hidden border border-white/5 hover:border-[#783B3B]/60 transition-colors duration-500"
          >
            {/* Image Container */}
            <button
              type="button"
              onClick={() => onSelect(index)}
              className="block w-full text-left cursor-pointer focus-visible:outline-none"
              aria-label={`${t.portfolio.expand}: ${item.title[lang]}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111]">
                <img
                  src={item.src}
                  alt={item.alt[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                {/* Subtle permanent gradient + deeper hover vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/20 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />

                {/* Top Right Expand Icon */}
                <span className="absolute top-4 right-4 w-9 h-9 bg-[#090909]/70 backdrop-blur-sm border border-white/15 flex items-center justify-center text-[#F3F0EB] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>

                {/* Bottom Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex flex-col justify-end">
                  <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-[#969696] mb-1.5">
                    <span className="w-4 h-[1px] bg-[#783B3B]" />
                    <span>{getCategoryLabel(item.category)}</span>
                    <span className="opacity-40">•</span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F3F0EB] font-light leading-tight tracking-wide group-hover:text-white transition-colors">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs text-[#969696] mt-1 tracking-wide">
                    {item.location[lang]}
                  </p>
                </div>
              </div>
            </button>

            {/* Optional quick link to full project */}
            {showProjectLink && item.slug && (
              <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between bg-[#141414]">
                <span className="text-[10px] tracking-[0.12em] text-[#969696] truncate pr-3">
                  {item.camera}
                </span>
                <Link
                  to={`/project/${item.slug}`}
                  className="shrink-0 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#F3F0EB]/80 hover:text-[#783B3B] transition-colors"
                >
                  <span>{t.portfolio.viewProject}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            )}
          </motion.article>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
