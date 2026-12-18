import { useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Layers } from 'lucide-react';
import { COMPANY_INFO } from '../data/portfolioData';
import { AnimatedText } from './AnimatedText';
import { MagneticButton } from './MagneticButton';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 50 = centered split; moving mouse left reveals more creative, moving right reveals more engineering
  const [splitPercent, setSplitPercent] = useState(50);

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(100, 100 - ratio * 100));
    setSplitPercent(clamped);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    updateSplitFromClientX(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      updateSplitFromClientX(e.touches[0].clientX);
    }
  };

  const handleMouseLeave = () => {
    setSplitPercent(50);
  };

  const creativeOpacity = Math.min(1, Math.max(0.45, splitPercent / 65));
  const engineeringOpacity = Math.min(1, Math.max(0.45, (100 - splitPercent) / 65));

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-white border-b border-[#EAEAEA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 pt-10 pb-14 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-20">
        {/* Top subtle company identity */}
        {/* <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#757575]">
            {COMPANY_INFO.name} · {COMPANY_INFO.location}
          </p>
        </motion.div> */}

        {/* Adham Dannaway-inspired 3-column Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left: Creative */}
          <motion.a
            href="#project"
            onClick={() => setSplitPercent(100)}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: creativeOpacity, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-left group block cursor-pointer"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-none text-[#333333] group-hover:text-[#111111] transition-colors">
              <AnimatedText text="Creative" mode="chars" immediate delay={0.12} stagger={0.035} />
            </h1>
            <p className="mt-3 text-sm sm:text-[17px] leading-relaxed text-[#757575] max-w-[330px] lg:min-h-[84px] mx-auto lg:mx-0 text-justify">
              Brand identity, social creatives, and visual storytelling that turn ideas into brands.
            </p>
          </motion.a>

          {/* Center: Interactive Split Dual-Capability Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex justify-center relative"
          >
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.05, 1], opacity: [0.35, 0.6, 0.35] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 m-auto h-60 w-60 sm:h-76 sm:w-76 lg:h-84 lg:w-84 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,rgba(236,72,153,0.1)_45%,transparent_72%)] blur-xl"
            />
            <div className="relative h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] shadow-[0_12px_40px_-18px_rgba(0,0,0,0.14)] overflow-hidden select-none">
              {/* Layer 1 (Base): Digital Marketing Visual (Full Circle) */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/assets/hero-marketing-circle.jpg"
                  alt="Marketing — Analytics, Strategy, Search & Growth"
                  className="h-full w-full object-cover object-center scale-[1.06]"
                />
              </div>

              {/* Layer 2 (Clipped): Creative Social & Brand Marketing (Full Circle) */}
              <motion.div
                animate={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                className="absolute inset-0 z-10"
              >
                <img
                  src="/assets/hero-digital-marketing-circle.jpg"
                  alt="Digital Marketing — Video Viral, Blog, Email, SEO, Website, Ads & ROI"
                  className="h-full w-full object-cover object-center scale-[1.06]"
                />
              </motion.div>

              {/* Interactive split divider line */}
              <motion.div
                animate={{
                  left: `${splitPercent}%`,
                  opacity: splitPercent <= 2 || splitPercent >= 98 ? 0 : 1,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                className="absolute top-0 bottom-0 w-px bg-[#111111]/25 z-20 pointer-events-none"
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-white border border-[#D1D5DB] shadow-sm flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-[#111111]" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Engineering */}
          <motion.a
            href="#about"
            onClick={() => setSplitPercent(0)}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: engineeringOpacity, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-right group block cursor-pointer"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-none text-[#333333] group-hover:text-[#111111] transition-colors">
              <AnimatedText text="Developing" mode="chars" immediate delay={0.18} stagger={0.035} />
            </h2>
            <p className="mt-3 text-sm sm:text-[17px] leading-relaxed text-[#757575] max-w-[330px] lg:min-h-[84px] mx-auto lg:ml-auto lg:mr-0 text-justify">
              Mobile apps, enterprise software, web platforms, and performance marketing.
            </p>
          </motion.a>
        </div>

        {/* Concise Company Summary & Primary/Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12 pt-10 border-t border-[#F0F0F0] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-sm sm:text-base text-[#757575] max-w-2xl text-justify leading-relaxed">
            <strong className="font-semibold text-[#333333]">{COMPANY_INFO.name}</strong> —{' '}
            <AnimatedText
              text={`${COMPANY_INFO.tagline}. Delivering digital transformation, web & app development, branding, and performance growth across global markets.`}
              mode="words"
              immediate
              delay={0.25}
              stagger={0.03}
            />
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <MagneticButton href="#project" variant="primary">
              Explore Our Projects
              <ArrowDownRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton href="#about" variant="secondary">
              Meet Our Managers
              <Layers className="w-4 h-4 text-[#7C3AED]" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
