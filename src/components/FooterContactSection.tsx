import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronUp,
  Globe,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
  Instagram,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#project' },
  { label: 'Achievements', href: '#achievement' },
  { label: 'Contact', href: '#contact' },
];

export function FooterContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const scrollFrameRef = useRef<number | null>(null);

  const cancelScrollToTop = () => {
    if (scrollFrameRef.current !== null) {
      cancelAnimationFrame(scrollFrameRef.current);
      scrollFrameRef.current = null;
    }
  };

  useEffect(() => {
    return () => cancelScrollToTop();
  }, []);

  const scrollToTop = () => {
    cancelScrollToTop();
    const startY = window.scrollY;
    if (startY <= 0) return;

    const duration = Math.min(4200, Math.max(2600, startY * 0.85));
    const startTime = performance.now();

    const stopOnUserInput = () => {
      cancelScrollToTop();
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
      window.removeEventListener('keydown', stopOnUserInput);
    };

    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });
    window.addEventListener('keydown', stopOnUserInput, { passive: true });

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const nextY = startY * (1 - easeInOutCubic(progress));

      window.scrollTo({ top: nextY, behavior: 'instant' });

      if (progress < 1) {
        scrollFrameRef.current = requestAnimationFrame(step);
      } else {
        scrollFrameRef.current = null;
        cleanupListeners();
      }
    };

    scrollFrameRef.current = requestAnimationFrame(step);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio Enquiry from ${name.trim()} (${COMPANY_INFO.name})`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="bg-white scroll-mt-16 sm:scroll-mt-[88px]">
      {/* Unified Two-Column Contact Section */}
      <div className="bg-white border-t border-[#EAEAEA] py-16 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <SectionDivider label="Contact" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Editorial Intro + Contact Channel Cards + Unclipped Brand Strip */}
            <div className="lg:col-span-5">
              <Reveal>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111111] leading-snug">
                  {COMPANY_INFO.closingHeadline}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#757575] text-justify">
                  Get in touch via our direct channels or send us a message to start a project.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-[#EAEAEA] nextal-ambient-card-subtle px-4 py-3.5 hover:border-[#EC4899]/40 hover:shadow-[0_8px_20px_rgba(236,72,153,0.08)] transition-all duration-200 min-w-0"
                  >
                    <span className="h-10 w-10 rounded-lg bg-[#EC4899]/10 border border-[#EC4899]/25 text-[#EC4899] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[#757575]">
                        Email Us
                      </span>
                      <span className="text-sm font-medium text-[#111111] group-hover:text-[#EC4899] transition-colors break-all sm:break-normal">
                        {COMPANY_INFO.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={COMPANY_INFO.website}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3.5 rounded-xl border border-[#EAEAEA] nextal-ambient-card-subtle px-4 py-3.5 hover:border-[#7C3AED]/40 hover:shadow-[0_8px_20px_rgba(124,58,237,0.08)] transition-all duration-200 min-w-0"
                  >
                    <span className="h-10 w-10 rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/25 text-[#7C3AED] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Globe className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[#757575]">
                        Website
                      </span>
                      <span className="text-sm font-medium text-[#111111] group-hover:text-[#7C3AED] transition-colors truncate block">
                        {COMPANY_INFO.websiteDisplay}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-[#EAEAEA] nextal-ambient-card-subtle px-4 py-3.5 min-w-0">
                    <span className="h-10 w-10 rounded-lg bg-[#0EA5E9]/10 border border-[#0EA5E9]/25 text-[#0EA5E9] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[#757575]">
                        Presence
                      </span>
                      <span className="text-sm font-medium text-[#111111] truncate block">
                        {COMPANY_INFO.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 rounded-xl border border-[#EAEAEA] nextal-ambient-card-subtle px-4 py-3.5 min-w-0">
                    <span className="h-10 w-10 rounded-lg bg-[#4F46E5]/10 border border-[#4F46E5]/25 text-[#4F46E5] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[#757575]">
                        Brand
                      </span>
                      <span className="text-sm font-medium text-[#111111] truncate block">
                        {COMPANY_INFO.academyBrand}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Unclipped Brand Identity Strip */}
                <div className="mt-6 pt-5 border-t border-[#EAEAEA] flex items-center justify-between gap-4">
                  <img
                    src="/assets/nextal-academy-logo.webp"
                    alt="Nextal Academy"
                    className="h-10 w-auto object-contain"
                  />
                  <span className="text-[11px] font-mono text-[#757575]">
                    India · UAE · GCC
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Ambient Email Enquiry Form Card */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-[#EAEAEA] nextal-ambient-card p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                    Send us an email
                  </h3>
                  <p className="mt-1.5 text-sm text-[#757575] mb-6">
                    Tell us about your software, web, branding, or growth goals.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#333333] mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full h-11 px-4 rounded-lg bg-white border border-[#D4D4D8] text-sm sm:text-[15px] text-[#333333] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#333333] mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full h-11 px-4 rounded-lg bg-white border border-[#D4D4D8] text-sm sm:text-[15px] text-[#333333] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#333333] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your project or enquiry..."
                        className="w-full h-36 p-4 rounded-lg bg-white border border-[#D4D4D8] text-sm sm:text-[15px] text-[#333333] placeholder:text-[#9CA3AF] resize-none focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-all"
                      />
                    </div>

                    <div className="pt-1 flex justify-center">
                      <motion.button
                        type="submit"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                        className="h-12 px-8 rounded-lg nextal-gradient-bg hover:opacity-95 shadow-[0_6px_18px_rgba(124,58,237,0.28)] hover:shadow-[0_10px_24px_rgba(124,58,237,0.36)] text-white font-semibold text-base transition-shadow cursor-pointer"
                      >
                        Send email
                      </motion.button>
                    </div>
                  </form>

                  {submitted && (
                    <div className="mt-5 rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 flex items-center gap-2.5 text-sm text-[#333333]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        Your email draft to <strong>{COMPANY_INFO.email}</strong> has been prepared.
                      </span>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Signature #F5F5F5 Footer Bar with Semicircular Back-to-Top Tab */}
      <div className="relative bg-[#F5F5F5] shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)] pt-10 pb-8 sm:py-8">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="absolute left-1/2 -translate-x-1/2 -top-6 h-12 w-28 rounded-t-full bg-[#F5F5F5] border-t border-l border-r border-[#E2E2E2] flex items-center justify-center text-[#757575] hover:text-[#7C3AED] transition-colors cursor-pointer"
        >
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.span>
        </button>

        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
          <p className="text-sm text-[#757575] text-center sm:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </p>

          <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-light text-[#757575] hover:text-[#111111] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-center sm:justify-end gap-4">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              aria-label={`Email ${COMPANY_INFO.email}`}
              title={COMPANY_INFO.email}
              className="text-[#757575] hover:text-[#EC4899] transition-colors"
            >
              <Mail className="w-[18px] h-[18px]" />
            </a>
            <a
              href={COMPANY_INFO.website}
              target="_blank"
              rel="noreferrer"
              aria-label={COMPANY_INFO.websiteDisplay}
              title={COMPANY_INFO.websiteDisplay}
              className="text-[#757575] hover:text-[#7C3AED] transition-colors"
            >
              <Globe className="w-[18px] h-[18px]" />
            </a>
            <a
              href={COMPANY_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="text-[#757575] hover:text-[#EC4899] transition-colors"
            >
              <Instagram className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
