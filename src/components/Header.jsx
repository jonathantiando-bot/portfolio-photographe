import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? 'bg-[#090909]/88 backdrop-blur-md border-b border-white/10 py-4'
            : 'bg-gradient-to-b from-[#090909]/85 via-[#090909]/35 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3.5 text-[#F3F0EB] focus-visible:outline-offset-4"
            aria-label={t.brand.name}
          >
            <span className="w-9 h-9 border border-[#F3F0EB]/25 flex items-center justify-center font-serif text-lg tracking-tight relative transition-colors duration-300 group-hover:border-[#783B3B]">
              JM
              <span className="w-1 h-1 rounded-full bg-[#783B3B] absolute bottom-1.5 right-1.5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl tracking-[0.06em] font-normal">
                {t.brand.name}
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#969696] mt-1">
                Paris
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F3F0EB]'
                      : 'text-[#969696] hover:text-[#F3F0EB]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-1 h-[1px] bg-[#783B3B]"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Language Switcher */}
            <div
              className="flex items-center gap-1.5 pl-4 ml-2 border-l border-white/15 text-[11px] tracking-[0.18em]"
              role="group"
              aria-label={t.nav.switchLang}
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`px-1 py-0.5 cursor-pointer transition-colors duration-200 ${
                  lang === 'fr'
                    ? 'text-[#F3F0EB] font-medium border-b border-[#783B3B]'
                    : 'text-[#969696] hover:text-[#F3F0EB]'
                }`}
              >
                FR
              </button>
              <span className="text-[#969696]/40">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1 py-0.5 cursor-pointer transition-colors duration-200 ${
                  lang === 'en'
                    ? 'text-[#F3F0EB] font-medium border-b border-[#783B3B]'
                    : 'text-[#969696] hover:text-[#F3F0EB]'
                }`}
              >
                EN
              </button>
            </div>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              type="button"
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="text-[11px] uppercase tracking-[0.2em] text-[#F3F0EB] border border-white/20 px-2.5 py-1 hover:border-[#783B3B] transition-colors cursor-pointer"
              aria-label={t.nav.switchLang}
            >
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="p-2 text-[#F3F0EB] hover:text-[#783B3B] transition-colors cursor-pointer"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#090909]/98 backdrop-blur-xl lg:hidden flex flex-col justify-between pt-28 pb-12 px-8"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-baseline gap-4 font-serif text-4xl font-light tracking-wide transition-colors ${
                        isActive ? 'text-[#F3F0EB]' : 'text-[#969696] hover:text-[#F3F0EB]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="font-sans text-[10px] tracking-[0.25em] text-[#783B3B]">
                          0{idx + 1}
                        </span>
                        <span className={isActive ? 'italic' : ''}>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6 flex flex-col gap-2 text-xs text-[#969696]">
              <p className="text-[#F3F0EB] tracking-wide">{t.brand.email}</p>
              <p>{t.brand.city}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
