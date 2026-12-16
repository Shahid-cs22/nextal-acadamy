import { useEffect, useRef, useState, type FormEvent } from 'react';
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
      {/* 1. Top Contact Intro Band (#FFFFFF) */}
      <div className="bg-white border-t border-b border-[#DDDDDD] py-14 sm:py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <SectionDivider label="Contact" />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Column: contact. + intro + 2x2 circular icon links */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-lg sm:text-2xl font-light leading-[1.35] text-[#757575] max-w-lg text-justify">
                  {COMPANY_INFO.closingHeadline} Get in touch via our channels or send us an email.
                </p>

                {/* 2x2 Circular Icon Discs + Colored Labels */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-y-5 sm:gap-y-6 gap-x-6">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="group flex items-center gap-3.5 min-w-0"
                  >
                    <span className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#EC4899] text-white flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                      <Mail className="w-5 h-5" />
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#EC4899] group-hover:underline break-all sm:break-normal sm:whitespace-nowrap">
                      {COMPANY_INFO.email}
                    </span>
                  </a>

                  <a
                    href={COMPANY_INFO.website}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3.5"
                  >
                    <span className="h-12 w-12 rounded-full bg-[#7C3AED] text-white flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                      <Globe className="w-5 h-5" />
                    </span>
                    <span className="text-[15px] font-medium text-[#7C3AED] group-hover:underline">
                      {COMPANY_INFO.websiteDisplay}
                    </span>
                  </a>

                  <div className="flex items-center gap-3.5">
                    <span className="h-12 w-12 rounded-full bg-[#0982C0] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <span className="text-[15px] font-medium text-[#0982C0]">
                      {COMPANY_INFO.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="h-12 w-12 rounded-full bg-[#333333] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Sparkles className="w-5 h-5" />
                    </span>
                    <span className="text-[15px] font-medium text-[#333333]">
                      {COMPANY_INFO.academyBrand}
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Editorial Brand Showcase Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] px-7 sm:px-8 py-9 shadow-[0_8px_24px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#EC4899]/15 blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#7C3AED]/15 blur-2xl pointer-events-none" />

                <div className="relative z-10 flex flex-col justify-between gap-7">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#757575]">
                      {COMPANY_INFO.name}
                    </span>
                  </div>

                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#333333] leading-snug">
                      {COMPANY_INFO.tagline}
                    </p>
                    <p className="mt-2.5 text-xs font-mono text-[#757575]">
                      Digital Transformation · Apps · Software · Digital Marketing &amp; Growth
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E5E5E5] flex items-center justify-between gap-4">
                    <div className="overflow-hidden">
                      <img
                        src="/assets/nextal-academy-logo.webp"
                        alt="Nextal Academy"
                        className="h-14 w-auto object-contain scale-125 origin-left"
                      />
                    </div>
                    <span className="text-[11px] font-mono text-[#757575] shrink-0">
                      {COMPANY_INFO.websiteDisplay}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Lower Recessed Email Form Band (#FAFAFA + inset top shadow) */}
      <div className="bg-[#FAFAFA] shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)] py-16 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <Reveal>
            <h3 className="font-display text-3xl sm:text-[36px] font-light tracking-tight text-[#333333] mb-8">
              Send us an email
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {/* Left Column: Stacked Name + Email */}
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[17px] text-[#333333] mb-2"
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
                    className="w-full h-12 px-4 rounded-lg bg-white border border-[#D4D4D8] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] text-[17px] text-[#333333] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[17px] text-[#333333] mb-2"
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
                    className="w-full h-12 px-4 rounded-lg bg-white border border-[#D4D4D8] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] text-[17px] text-[#333333] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-all"
                  />
                </div>
              </div>

              {/* Right Column: Message textarea aligned flush + right-aligned Send email button */}
              <div className="flex flex-col">
                <label
                  htmlFor="contact-message"
                  className="block text-[17px] text-[#333333] mb-2"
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
                  className="w-full h-[148px] p-4 rounded-lg bg-white border border-[#D4D4D8] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] text-[17px] text-[#333333] placeholder:text-[#9CA3AF] resize-none focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/15 transition-all"
                />
              </div>

              <div className="md:col-span-2 mt-2 flex justify-center">
                <button
                  type="submit"
                  className="h-12 px-7 rounded-lg nextal-gradient-bg hover:opacity-95 shadow-[0_6px_18px_rgba(124,58,237,0.28)] hover:shadow-[0_10px_24px_rgba(124,58,237,0.36)] text-white font-semibold text-[17px] transition-all cursor-pointer"
                >
                  Send email
                </button>
              </div>
            </form>

            {submitted && (
              <div className="mt-6 rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 flex items-center gap-2.5 text-sm text-[#333333]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Your email draft to <strong>{COMPANY_INFO.email}</strong> has been prepared.
                </span>
              </div>
            )}
          </Reveal>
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
          <ChevronUp className="w-5 h-5" />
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
