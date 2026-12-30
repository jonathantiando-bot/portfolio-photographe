import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Camera, MapPin, Calendar, User, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, CATEGORIES } from '../data/projects';
import Button from '../components/Button';
import Lightbox from '../components/Lightbox';
import SEOHead from '../components/SEOHead';

export default function ProjectDetails() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  if (!project) {
    return (
      <div className="min-h-[80vh] bg-[#090909] text-[#F3F0EB] flex flex-col items-center justify-center px-6 pt-28 text-center">
        <SEOHead title={t.projectDetails.notFoundTitle} />
        <h1 className="font-serif text-5xl font-light mb-4">{t.projectDetails.notFoundTitle}</h1>
        <p className="text-[#969696] mb-8">{t.projectDetails.notFoundText}</p>
        <Button to="/portfolio" variant="primary" icon>
          {t.projectDetails.backToPortfolio}
        </Button>
      </div>
    );
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const categoryLabel =
    CATEGORIES.find((c) => c.id === project.category)?.[lang] || project.category;

  const lightboxItems = project.gallery.map((g) => ({
    src: g.src,
    title: g.caption,
    caption: g.caption,
    location: project.location,
    camera: g.camera,
    alt: g.caption,
  }));

  return (
    <div className="bg-[#090909] text-[#F3F0EB] pb-24 md:pb-32">
      <SEOHead
        title={`${project.title[lang]} — ${t.brand.name}`}
        description={project.subtitle[lang]}
      />

      {/* Full-bleed Hero */}
      <section className="relative min-h-[72svh] flex items-end overflow-hidden">
        <motion.img
          initial={{ scale: 1.06, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          src={project.coverImage}
          alt={project.title[lang]}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/45 to-[#090909]/55" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 lg:px-12 pt-36 pb-14">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#969696] hover:text-[#F3F0EB] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#783B3B]" />
            <span>{t.projectDetails.backToPortfolio}</span>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#783B3B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#F3F0EB]/80">
              {categoryLabel} • {project.year}
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-[#F3F0EB] leading-[1.02] max-w-3xl">
            {project.title[lang]}
          </h1>
          <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#F3F0EB]/80 font-light max-w-2xl">
            {project.subtitle[lang]}
          </p>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="border-y border-white/10 bg-[#0E0E0E]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696] mb-1.5">
              <User className="w-3.5 h-3.5 text-[#783B3B]" />
              {t.projectDetails.client}
            </p>
            <p className="text-[#F3F0EB]">{project.client}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696] mb-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#783B3B]" />
              {t.projectDetails.location}
            </p>
            <p className="text-[#F3F0EB]">{project.location[lang]}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696] mb-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#783B3B]" />
              {t.projectDetails.year}
            </p>
            <p className="text-[#F3F0EB]">{project.year}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696] mb-1.5">
              <Camera className="w-3.5 h-3.5 text-[#783B3B]" />
              {t.projectDetails.equipment}
            </p>
            <p className="text-[#F3F0EB]">{project.equipment}</p>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F3F0EB]">
              {t.projectDetails.descriptionHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#969696] leading-relaxed">
              {project.description[lang]}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F3F0EB]">
              {t.projectDetails.contextHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#969696] leading-relaxed">
              {project.context[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* Project Photo Gallery */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-24">
        <div className="flex items-center gap-3 mb-10">
          <span className="w-6 h-[1px] bg-[#783B3B]" />
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F3F0EB]">
            {t.projectDetails.galleryHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {project.gallery.map((photo, idx) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group bg-[#171717] border border-white/8 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full aspect-[4/5] overflow-hidden cursor-pointer"
                aria-label={photo.caption[lang]}
              >
                <img
                  src={photo.src}
                  alt={photo.caption[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#090909]/0 group-hover:bg-[#090909]/35 transition-colors flex items-center justify-center">
                  <span className="w-11 h-11 border border-white/30 bg-[#090909]/70 flex items-center justify-center text-[#F3F0EB] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>
              <figcaption className="p-4 flex flex-col gap-1 border-t border-white/5">
                <span className="text-sm text-[#F3F0EB]/90">{photo.caption[lang]}</span>
                <span className="text-[11px] text-[#969696]">{photo.camera}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* Additional Technical Info */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-24">
        <div className="bg-[#171717] border border-white/10 p-8 md:p-12">
          <h2 className="font-serif text-3xl font-light text-[#F3F0EB] mb-8">
            {t.projectDetails.infoHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {project.additionalInfo.map((info) => (
              <div key={info.label.en} className="border-t border-[#783B3B]/60 pt-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#969696] mb-1.5">
                  {info.label[lang]}
                </p>
                <p className="text-sm text-[#F3F0EB]">{info.value[lang]}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-serif italic text-2xl text-[#F3F0EB]/90 font-light">
              {t.projectDetails.discussSimilar}
            </p>
            <Button to={`/contact?subject=${project.category}`} variant="primary" icon>
              {t.projectDetails.contactCta}
            </Button>
          </div>
        </div>
      </section>

      {/* Previous / Next Project Navigation */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to={`/project/${prevProject.slug}`}
            className="group bg-[#171717] border border-white/8 hover:border-[#783B3B]/70 transition-colors p-6 md:p-8 flex items-center gap-5"
          >
            <img
              src={prevProject.coverImage}
              alt={prevProject.title[lang]}
              className="w-20 h-24 object-cover shrink-0 border border-white/10"
            />
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696] group-hover:text-[#783B3B] transition-colors">
                <ArrowLeft className="w-3 h-3" />
                {t.projectDetails.previousProject}
              </span>
              <h3 className="font-serif text-2xl text-[#F3F0EB] font-light mt-1 truncate">
                {prevProject.title[lang]}
              </h3>
            </div>
          </Link>

          <Link
            to={`/project/${nextProject.slug}`}
            className="group bg-[#171717] border border-white/8 hover:border-[#783B3B]/70 transition-colors p-6 md:p-8 flex items-center justify-end text-right gap-5"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696] group-hover:text-[#783B3B] transition-colors">
                {t.projectDetails.nextProject}
                <ArrowRight className="w-3 h-3" />
              </span>
              <h3 className="font-serif text-2xl text-[#F3F0EB] font-light mt-1 truncate">
                {nextProject.title[lang]}
              </h3>
            </div>
            <img
              src={nextProject.coverImage}
              alt={nextProject.title[lang]}
              className="w-20 h-24 object-cover shrink-0 border border-white/10"
            />
          </Link>
        </div>
      </section>

      <Lightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
