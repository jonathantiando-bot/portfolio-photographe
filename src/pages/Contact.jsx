import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MapPin,
  Clock,
  Copy,
  Check,
  CheckCircle2,
  Instagram,
  Camera,
  Globe,
  Linkedin,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Button from '../components/Button';
import SEOHead from '../components/SEOHead';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOCIALS = [
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { name: '500px', href: 'https://500px.com', icon: Camera },
  { name: 'Behance', href: 'https://behance.net', icon: Globe },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
];

export default function Contact() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const paramSubject = searchParams.get('subject');
    if (paramSubject) {
      const valid = t.contact.form.subjectOptions.some((o) => o.value === paramSubject);
      if (valid) {
        setFormData((prev) => ({ ...prev, subject: paramSubject }));
      }
    }
  }, [searchParams, t.contact.form.subjectOptions]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const validate = () => {
    const newErrors = {};
    if (formData.name.trim().length < 2) {
      newErrors.name = t.contact.form.errors.name;
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = t.contact.form.errors.email;
    }
    if (!formData.subject) {
      newErrors.subject = t.contact.form.errors.subject;
    }
    if (formData.message.trim().length < 15) {
      newErrors.message = t.contact.form.errors.message;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 650);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  const inputBase =
    'w-full bg-[#0E0E0E] border border-white/15 px-4 py-3.5 text-sm text-[#F3F0EB] placeholder:text-[#969696]/60 transition-colors focus:border-[#783B3B] focus:outline-none';

  return (
    <div className="bg-[#090909] text-[#F3F0EB] pt-32 md:pt-40 pb-24 md:pb-32 min-h-screen">
      <SEOHead title={t.meta.contact.title} description={t.meta.contact.description} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#783B3B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#969696]">
              {t.contact.overline}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-[#F3F0EB] leading-[1.02]">
            {t.contact.title}
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#969696] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Direct Information */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 space-y-10"
          >
            <div className="bg-[#171717] border border-white/10 p-8 space-y-8">
              {/* Email */}
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696]">
                  <Mail className="w-3.5 h-3.5 text-[#783B3B]" />
                  {t.contact.directEmailLabel}
                </p>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <a
                    href={`mailto:${t.brand.email}`}
                    className="font-serif text-2xl text-[#F3F0EB] hover:text-[#783B3B] transition-colors break-all"
                  >
                    {t.brand.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] border border-white/15 px-3 py-1.5 text-[#969696] hover:text-[#F3F0EB] hover:border-[#783B3B] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#783B3B]" />
                        <span>{t.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{t.contact.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Studio */}
              <div className="space-y-1.5 pt-6 border-t border-white/10">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696]">
                  <MapPin className="w-3.5 h-3.5 text-[#783B3B]" />
                  {t.contact.studioLabel}
                </p>
                <p className="text-sm text-[#F3F0EB]/90">{t.contact.studioValue}</p>
              </div>

              {/* Hours */}
              <div className="space-y-1.5 pt-6 border-t border-white/10">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#969696]">
                  <Clock className="w-3.5 h-3.5 text-[#783B3B]" />
                  {t.contact.hoursLabel}
                </p>
                <p className="text-sm text-[#F3F0EB]/90">{t.contact.hoursValue}</p>
              </div>

              {/* Socials */}
              <div className="space-y-3 pt-6 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#969696]">
                  {t.contact.socialLabel}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {SOCIALS.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 border border-white/10 bg-[#0E0E0E] px-4 py-3 text-xs text-[#F3F0EB]/85 hover:border-[#783B3B] hover:text-[#F3F0EB] transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#783B3B]" />
                      <span>{name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Right: Validated Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="lg:col-span-7"
          >
            <div className="bg-[#171717] border border-white/10 p-8 md:p-10">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="py-12 text-center space-y-5"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#783B3B] mx-auto" strokeWidth={1.3} />
                    <h2 className="font-serif text-4xl font-light text-[#F3F0EB]">
                      {t.contact.form.successTitle}
                    </h2>
                    <p className="text-sm text-[#969696] max-w-md mx-auto leading-relaxed">
                      {t.contact.form.successText}
                    </p>
                    <div className="pt-4">
                      <Button onClick={handleReset} variant="outline" size="md">
                        {t.contact.form.sendAnother}
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="block text-[11px] uppercase tracking-[0.22em] text-[#F3F0EB]/85"
                        >
                          {t.contact.form.nameLabel} *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t.contact.form.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          className={`${inputBase} ${errors.name ? 'border-[#783B3B]' : ''}`}
                        />
                        {errors.name && (
                          <p className="flex items-center gap-1.5 text-xs text-[#C77070]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="block text-[11px] uppercase tracking-[0.22em] text-[#F3F0EB]/85"
                        >
                          {t.contact.form.emailLabel} *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t.contact.form.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          className={`${inputBase} ${errors.email ? 'border-[#783B3B]' : ''}`}
                        />
                        {errors.email && (
                          <p className="flex items-center gap-1.5 text-xs text-[#C77070]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="block text-[11px] uppercase tracking-[0.22em] text-[#F3F0EB]/85"
                      >
                        {t.contact.form.subjectLabel} *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.subject)}
                        className={`${inputBase} ${errors.subject ? 'border-[#783B3B]' : ''} ${
                          !formData.subject ? 'text-[#969696]' : 'text-[#F3F0EB]'
                        }`}
                      >
                        <option value="">{t.contact.form.subjectPlaceholder}</option>
                        {t.contact.form.subjectOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-[#171717] text-[#F3F0EB]">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p className="flex items-center gap-1.5 text-xs text-[#C77070]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="block text-[11px] uppercase tracking-[0.22em] text-[#F3F0EB]/85"
                      >
                        {t.contact.form.messageLabel} *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t.contact.form.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        className={`${inputBase} resize-y ${errors.message ? 'border-[#783B3B]' : ''}`}
                      />
                      {errors.message && (
                        <p className="flex items-center gap-1.5 text-xs text-[#C77070]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        icon={status !== 'submitting'}
                        disabled={status === 'submitting'}
                      >
                        {status === 'submitting' ? t.contact.form.sending : t.contact.form.submit}
                      </Button>
                    </div>

                    <p className="text-[11px] text-[#969696] leading-relaxed border-t border-white/10 pt-5">
                      {t.contact.form.staticNote}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
