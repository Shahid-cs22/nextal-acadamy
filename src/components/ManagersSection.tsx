import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Palette,
  TrendingUp,
  MapPin,
  Instagram,
  Globe,
  Linkedin,
  type LucideIcon,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FOUNDER_PROFILE,
  MANAGEMENT_PILLARS,
  type ManagementPillar,
} from '../data/portfolioData';
import { AnimatedText } from './AnimatedText';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

const PILLAR_ICONS: LucideIcon[] = [Briefcase, Code2, Palette, TrendingUp];

const PILLAR_ACCENTS = [
  'bg-[#EC4899]/10 border-[#EC4899]/25 text-[#EC4899]',
  'bg-[#7C3AED]/10 border-[#7C3AED]/25 text-[#7C3AED]',
  'bg-[#4F46E5]/10 border-[#4F46E5]/25 text-[#4F46E5]',
  'bg-[#0EA5E9]/10 border-[#0EA5E9]/25 text-[#0EA5E9]',
];

const FOUNDER_SOCIAL_ICONS = {
  instagram: Instagram,
  website: Globe,
  linkedin: Linkedin,
} as const;

interface HorizontalPillarCardProps {
  pillar: ManagementPillar;
  index: number;
  total: number;
  icon: LucideIcon;
}

function HorizontalPillarCard({
  pillar,
  index,
  total,
  icon: Icon,
}: HorizontalPillarCardProps) {
  return (
    <div id={pillar.id} className="w-full shrink-0 px-2 sm:px-3 flex scroll-mt-24 lg:scroll-mt-28">
      <article className="relative h-full w-full flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-5 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-all duration-200 hover:border-[#7C3AED]/35 hover:shadow-[0_14px_32px_rgba(124,58,237,0.09)] overflow-hidden">
        <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#EC4899]/15 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#7C3AED]/15 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className={`h-10 w-10 rounded-lg border flex items-center justify-center ${PILLAR_ACCENTS[index % PILLAR_ACCENTS.length]
                  }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-[#7C3AED] font-semibold block">
                  0{index + 1} / 0{total}
                </span>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#757575]">
                  {pillar.roleLabel}
                </p>
              </div>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#333333]">
              {pillar.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#757575] text-justify">
              {pillar.description}
            </p>
          </div>

          <div className="mt-5">
            <ul className="grid sm:grid-cols-3 gap-2.5 border-t border-[#E5E5E5] pt-4">
              {pillar.responsibilities.map((item) => (
                <li
                  key={item}
                  className="text-xs text-[#555555] rounded-md bg-white/80 border border-[#EAEAEA] px-3 py-2"
                >
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {pillar.expertise.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/80 border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#757575]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function ManagersSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 26,
    mass: 0.75,
    restDelta: 0.0005,
  });
  const x = useTransform(
    smoothProgress,
    [0, 1],
    ['0%', `${-(MANAGEMENT_PILLARS.length - 1) * 100}%`]
  );

  const scrollToPillar = (idx: number) => {
    const trackEl = stackRef.current;
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
    const ratio =
      MANAGEMENT_PILLARS.length > 1 ? idx / (MANAGEMENT_PILLARS.length - 1) : 0;
    window.scrollTo({
      top: trackTop + ratio * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionDivider label="ABOUT MANAGEMENT" />

        {/* Editorial Founder Spotlight */}
        <Reveal>
          <div className="mb-14 sm:mb-16 rounded-2xl border border-[#EAEAEA] nextal-ambient-card p-6 sm:p-8 lg:p-10 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 items-center">
              <div className="md:col-span-4 flex flex-col items-center md:items-start">
                <div className="w-56 sm:w-64 md:w-full max-w-[280px] aspect-square rounded-xl overflow-hidden border border-[#7C3AED]/20 bg-white shadow-[0_14px_34px_-14px_rgba(124,58,237,0.22)]">
                  <img
                    src={FOUNDER_PROFILE.photo}
                    alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.designation}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 w-56 sm:w-64 md:w-full max-w-[280px] flex items-center justify-center gap-3">
                  {FOUNDER_PROFILE.socials.map((social) => {
                    const SocialIcon = FOUNDER_SOCIAL_ICONS[social.type];
                    return (
                      <motion.a
                        key={social.type}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${FOUNDER_PROFILE.name} on ${social.label}`}
                        title={social.label}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                        className="h-10 w-10 rounded-full border border-[#EAEAEA] bg-white text-[#333333] shadow-xs flex items-center justify-center hover:border-[#7C3AED] hover:bg-[#7C3AED] hover:text-white transition-colors duration-200"
                      >
                        <SocialIcon className="w-4 h-4" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-8">
                <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[#7C3AED] font-semibold">
                  {FOUNDER_PROFILE.designation}
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
                  {FOUNDER_PROFILE.name}
                </h2>
                <p className="mt-2 font-display text-lg sm:text-xl font-medium text-[#333333] leading-snug">
                  <AnimatedText text={FOUNDER_PROFILE.headline} mode="words" stagger={0.05} />
                </p>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#757575] text-justify">
                  {FOUNDER_PROFILE.bio}
                </p>

                <div className="mt-6 pt-5 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-3">
                  <div className="hidden sm:flex flex-wrap gap-1.5">
                    {FOUNDER_PROFILE.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-white border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#555555] hover:border-[#7C3AED]/35 hover:text-[#7C3AED] transition-colors"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#757575]">
                    <MapPin className="w-3.5 h-3.5 text-[#333333]" />
                    {FOUNDER_PROFILE.regions.join(' · ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Two-Column Intro Grid: Leadership Heading (Left) & Quick-Jump Index (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 lg:order-1">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#333333] leading-[1.15]">
                <AnimatedText
                  text="Leadership built on execution & measurable ROI."
                  mode="words"
                  stagger={0.055}
                />
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#757575] text-justify">
                {COMPANY_INFO.whoWeAreExtended}
              </p>
            </Reveal>
          </div>

          {/* Quick-jump pillar index */}
          <div className="lg:col-span-6 lg:order-2">
            <Reveal delay={0.05}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {MANAGEMENT_PILLARS.map((pillar, idx) => (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    onClick={() => scrollToPillar(idx)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    className="flex items-center justify-between rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] hover:bg-white hover:border-[#7C3AED]/40 px-4 py-3 text-xs transition-colors cursor-pointer text-left"
                  >
                    <span className="font-medium text-[#333333]">
                      <span className="font-mono text-[#7C3AED] mr-2">0{idx + 1}</span>
                      {pillar.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#757575]">
                      {pillar.portfolioScope}
                    </span>
                  </motion.button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Centered Horizontal Sticky Scroll Runway Below */}
        <div className="max-w-4xl mx-auto">
          <div ref={stackRef} className="relative mt-6 sm:mt-8 h-[380vh]">
            <div className="sticky top-16 sm:top-[88px] min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-88px)] flex items-center overflow-hidden">
              <motion.div style={{ x }} className="flex items-stretch w-full will-change-transform">
                {MANAGEMENT_PILLARS.map((pillar, idx) => (
                  <HorizontalPillarCard
                    key={pillar.id}
                    pillar={pillar}
                    index={idx}
                    total={MANAGEMENT_PILLARS.length}
                    icon={PILLAR_ICONS[idx % PILLAR_ICONS.length]}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
