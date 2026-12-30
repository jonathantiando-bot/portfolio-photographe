import { Link } from 'react-router-dom';
import { Instagram, Camera, Globe, Linkedin, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SOCIALS = [
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { name: '500px', href: 'https://500px.com', icon: Camera },
  { name: 'Behance', href: 'https://behance.net', icon: Globe },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
];

export default function Footer() {
  const { lang, setLang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] border-t border-white/10 text-[#F3F0EB]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <span className="w-10 h-10 border border-[#F3F0EB]/25 flex items-center justify-center font-serif text-lg relative group-hover:border-[#783B3B] transition-colors">
                JM
                <span className="w-1 h-1 rounded-full bg-[#783B3B] absolute bottom-1.5 right-1.5" />
              </span>
              <div>
                <p className="font-serif text-2xl tracking-[0.04em] leading-none">
                  {t.brand.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#969696] mt-1.5">
                  {t.brand.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#969696] leading-relaxed max-w-sm">
              {t.brand.city}
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`cursor-pointer transition-colors ${
                  lang === 'fr' ? 'text-[#F3F0EB] border-b border-[#783B3B]' : 'text-[#969696] hover:text-[#F3F0EB]'
                }`}
              >
                Français
              </button>
              <span className="text-[#969696]/40">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer transition-colors ${
                  lang === 'en' ? 'text-[#F3F0EB] border-b border-[#783B3B]' : 'text-[#969696] hover:text-[#F3F0EB]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#969696]">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: t.nav.home },
                { to: '/portfolio', label: t.nav.portfolio },
                { to: '/about', label: t.nav.about },
                { to: '/services', label: t.nav.services },
                { to: '/project/clair-obscur-paris', label: t.footer.featuredProject },
                { to: '/faq', label: t.nav.faq },
                { to: '/contact', label: t.nav.contact },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#F3F0EB]/80 hover:text-[#783B3B] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#969696]">
              {t.footer.contact}
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${t.brand.email}`}
                className="block text-[#F3F0EB]/85 hover:text-[#783B3B] transition-colors break-words"
              >
                {t.brand.email}
              </a>
              <p className="text-[#969696]">{t.brand.phone}</p>
            </div>
          </div>

          {/* Social */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#969696]">
              {t.footer.social}
            </h3>
            <div className="flex flex-col gap-2.5">
              {SOCIALS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-[#F3F0EB]/80 hover:text-[#F3F0EB] transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#969696] group-hover:text-[#783B3B] transition-colors" />
                  <span>{name}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#783B3B]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#969696]">
          <p>
            © {year} {t.brand.name}. {t.footer.rights}
          </p>
          <p className="tracking-wide">{t.footer.crafted}</p>
        </div>
      </div>
    </footer>
  );
}
