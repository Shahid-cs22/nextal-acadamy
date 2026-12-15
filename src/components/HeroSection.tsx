import { useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Layers, Megaphone, Share2, TrendingUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/portfolioData';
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
            animate={{ opacity: creativeOpacity }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-4 text-center lg:text-left group block cursor-pointer"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-none text-[#333333] group-hover:text-[#111111] transition-colors">
              Creative
            </h1>
            <p className="mt-3 text-sm sm:text-[17px] leading-relaxed text-[#757575] max-w-[330px] lg:min-h-[84px] mx-auto lg:mx-0 text-justify">
              Brand identity, social creatives, and visual storytelling that turn ideas into brands.
            </p>
          </motion.a>

          {/* Center: Interactive Split Dual-Capability Visual */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] shadow-[0_12px_40px_-18px_rgba(0,0,0,0.14)] overflow-hidden select-none">
              {/* Layer 1 (Base): Paid Media, SEO & Analytics (Full Circle) */}
              <div
                className="absolute inset-0 z-0 flex items-center px-5 sm:px-7"
                style={{
                  background:
                    'radial-gradient(circle at 80% 20%, rgba(79,70,229,0.16), transparent 55%), radial-gradient(circle at 25% 80%, rgba(14,165,233,0.14), transparent 55%), linear-gradient(135deg, #F8FAFC 0%, #EFF4FF 100%)',
                }}
              >
                {/* Architectural analytics grid */}
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                />
                {/* Full-circle analytics SVG curve & target rings */}
                <svg
                  viewBox="0 0 320 320"
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  aria-hidden="true"
                >
                  <circle cx="160" cy="160" r="118" fill="none" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="160" cy="160" r="76" fill="none" stroke="#CBD5E1" strokeWidth="1" />
                  <path
                    d="M 24 235 C 75 225, 105 185, 148 170 C 185 156, 215 118, 286 78"
                    fill="none"
                    stroke="#111111"
                    strokeOpacity="0.18"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 235 C 75 225, 105 185, 148 170 C 185 156, 215 118, 286 78 L 286 320 L 24 320 Z"
                    fill="#111111"
                    fillOpacity="0.03"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-2 w-full items-start gap-4">
                  {/* Left half of Paid Media (revealed when scrubbing right) */}
                  <div className="flex flex-col items-start text-left gap-2.5">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center">
                      <img
                        width={80}
                        height={80}
                        src="https://img.icons8.com/dotty/80/omnichannel.png"
                        alt="omnichannel"
                        className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
                      />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#D1D5DB] bg-white px-2.5 py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider leading-none text-[#333333]">
                      Google &amp; Meta
                    </span>
                    <div className="font-mono text-xs sm:text-[13px] leading-snug text-[#555555] space-y-0.5">
                      <p className="font-semibold text-[#111111]">5.25% CTR</p>
                      <p>AED 200 CPA</p>
                      <p>₹15.49 CPC</p>
                    </div>
                    <div className="h-6 flex items-center">
                      <img
                        width={48}
                        height={48}
                        src="https://img.icons8.com/color/48/google-logo.png"
                        alt="google-logo"
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                  </div>

                  {/* Right half of Paid Media (visible at 50% split) */}
                  <div className="flex flex-col items-end text-right gap-2.5">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border border-[#333333]/20 bg-white flex items-center justify-center shadow-xs">
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#111111]" />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#D1D5DB] bg-white px-2.5 py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider leading-none text-[#333333]">
                      Paid Media
                    </span>
                    <div className="font-mono text-xs sm:text-[13px] leading-snug text-[#555555] space-y-0.5">
                      <p className="font-semibold text-[#111111]">Meta &amp; Google</p>
                      <p>784K+ Impr.</p>
                      <p className="text-[#111111] font-medium">126 Leads</p>
                    </div>
                    <div className="h-6 flex items-end gap-1" aria-hidden="true">
                      <span className="w-1.5 h-2.5 rounded-xs bg-[#CBD5E1]" />
                      <span className="w-1.5 h-3.5 rounded-xs bg-[#94A3B8]" />
                      <span className="w-1.5 h-4.5 rounded-xs bg-[#64748B]" />
                      <span className="w-1.5 h-6 rounded-xs bg-[#111111]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer 2 (Clipped): Creative Social & Brand Marketing (Full Circle) */}
              <motion.div
                animate={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                style={{
                  background:
                    'radial-gradient(circle at 20% 22%, rgba(236,72,153,0.24), transparent 55%), radial-gradient(circle at 82% 78%, rgba(124,58,237,0.22), transparent 55%), radial-gradient(circle at 55% 42%, rgba(245,158,11,0.16), transparent 55%), linear-gradient(135deg, #FFF4F9 0%, #FFFFFF 52%, #F4EEFF 100%)',
                }}
                className="absolute inset-0 z-10 flex items-center px-5 sm:px-7"
              >
                <svg
                  viewBox="0 0 320 320"
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  aria-hidden="true"
                >
                  <circle cx="160" cy="160" r="118" fill="none" stroke="#EC4899" strokeOpacity="0.18" strokeWidth="1" />
                  <circle cx="160" cy="160" r="76" fill="none" stroke="#7C3AED" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="5 4" />
                </svg>

                <div className="relative z-10 grid grid-cols-2 w-full items-start gap-4">
                  {/* Left half of Social & Brand (visible at 50% split) */}
                  <div className="flex flex-col items-start text-left gap-2.5">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#111111] text-white flex items-center justify-center shadow-xs">
                      <Megaphone className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#111111] bg-[#111111] text-white px-2.5 py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider leading-none">
                      Social &amp; Brand
                    </span>
                    <div className="font-display text-xs sm:text-[13px] font-bold text-[#111111] leading-snug space-y-0.5">
                      <p>14 Brands</p>
                      <p>Video Reels</p>
                      <p className="text-[#EC4899]">12M+ Views</p>
                    </div>
                    <div className="h-6 flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#111111]" />
                    </div>
                  </div>

                  {/* Right half of Social & Brand (revealed when scrubbing left) */}
                  <div className="flex flex-col items-end text-right gap-2.5">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border border-[#FBCFE8] bg-white/90 flex items-center justify-center shadow-xs">
                      <Share2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#EC4899]" />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#FBCFE8] bg-white/90 px-2.5 py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider leading-none text-[#EC4899]">
                      Creative Suite
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center">
                        <img
                          width={48}
                          height={48}
                          src="https://img.icons8.com/color/48/whatsapp--v1.png"
                          alt="whatsapp--v1"
                          className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
                        />
                      </div>
                      <div className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center">
                        <img
                          width={48}
                          height={48}
                          src="https://img.icons8.com/color/48/facebook-new.png"
                          alt="facebook-new"
                          className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
                        />
                      </div>
                      <div className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center">
                        <img
                          width={94}
                          height={94}
                          src="https://img.icons8.com/3d-fluency/94/meta--v1.png"
                          alt="meta--v1"
                          className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
                        />
                      </div>
                      <div className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center">
                        <img
                          width={48}
                          height={48}
                          src="https://img.icons8.com/fluency/48/instagram-new.png"
                          alt="instagram-new"
                          className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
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
          </div>

          {/* Right: Engineering */}
          <motion.a
            href="#about"
            onClick={() => setSplitPercent(0)}
            animate={{ opacity: engineeringOpacity }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-4 text-center lg:text-right group block cursor-pointer"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-none text-[#333333] group-hover:text-[#111111] transition-colors">
              Developing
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
            {COMPANY_INFO.tagline}. Delivering digital transformation, web &amp; app
            development, branding, and performance growth across global markets.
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
