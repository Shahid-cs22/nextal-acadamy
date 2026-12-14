import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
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
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

const PILLAR_ICONS: LucideIcon[] = [Briefcase, Code2, Palette, TrendingUp];

const FOUNDER_SOCIAL_ICONS = {
  instagram: Instagram,
  website: Globe,
  linkedin: Linkedin,
} as const;

interface StackingPillarCardProps {
  pillar: ManagementPillar;
  index: number;
  total: number;
  icon: LucideIcon;
  progress: MotionValue<number>;
}

function StackingPillarCard({
  pillar,
  index,
  total,
  icon: Icon,
  progress,
}: StackingPillarCardProps) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      id={pillar.id}
      style={{
        top: `calc(var(--stack-base, 78px) + ${index} * var(--stack-step, 12px))`,
      }}
      className="sticky mb-6 sm:mb-8 last:mb-0 scroll-mt-24 lg:scroll-mt-28 [--stack-base:78px] [--stack-step:12px] lg:[--stack-base:108px] lg:[--stack-step:20px]"
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="rounded-xl border border-[#EAEAEA] bg-white p-5 sm:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-shadow duration-200 hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)]"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-lg bg-[#F5F6F8] border border-[#EAEAEA] flex items-center justify-center text-[#333333]">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-mono text-[#9CA3AF] block">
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

        <ul className="mt-5 grid sm:grid-cols-3 gap-2.5 border-t border-[#F0F0F0] pt-4">
          {pillar.responsibilities.map((item) => (
            <li
              key={item}
              className="text-xs text-[#555555] rounded-md bg-[#FAFAFA] border border-[#F0F0F0] px-3 py-2"
            >
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {pillar.expertise.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#FAFAFA] border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#757575]"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.article>
    </div>
  );
}

export function ManagersSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionDivider label="ABOUT MANAGEMENT" />

        {/* Editorial Founder Spotlight */}
        <Reveal>
          <div className="mb-14 sm:mb-16 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 sm:p-8 lg:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 items-center">
              <div className="md:col-span-4 flex flex-col items-center md:items-start">
                <div className="w-56 sm:w-64 md:w-full max-w-[280px] aspect-square rounded-xl overflow-hidden border border-[#EAEAEA] bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.16)]">
                  <img
                    src={FOUNDER_PROFILE.photo}
                    alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.designation}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 w-56 sm:w-64 md:w-full max-w-[280px] flex items-center justify-center gap-3">
                  {FOUNDER_PROFILE.socials.map((social) => {
                    const SocialIcon = FOUNDER_SOCIAL_ICONS[social.type];
                    return (
                      <a
                        key={social.type}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${FOUNDER_PROFILE.name} on ${social.label}`}
                        title={social.label}
                        className="h-10 w-10 rounded-full border border-[#EAEAEA] bg-white text-[#333333] shadow-xs flex items-center justify-center hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-200"
                      >
                        <SocialIcon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-8">
                <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[#757575]">
                  {FOUNDER_PROFILE.designation}
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
                  {FOUNDER_PROFILE.name}
                </h2>
                <p className="mt-2 font-display text-lg sm:text-xl font-medium text-[#333333] leading-snug">
                  {FOUNDER_PROFILE.headline}
                </p>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#757575] text-justify">
                  {FOUNDER_PROFILE.bio}
                </p>

                <div className="mt-6 pt-5 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {FOUNDER_PROFILE.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-white border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#555555]"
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

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#333333] leading-[1.15]">
                Leadership built on execution &amp; measurable ROI.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#757575] text-justify">
                {COMPANY_INFO.whoWeAreExtended}
              </p>

              {/* Quick-jump pillar index */}
              <div className="mt-6 space-y-2">
                {MANAGEMENT_PILLARS.map((pillar, idx) => (
                  <a
                    key={pillar.id}
                    href={`#${pillar.id}`}
                    className="flex items-center justify-between rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] hover:bg-white hover:border-[#333333]/40 px-3.5 py-2.5 text-xs transition-colors"
                  >
                    <span className="font-medium text-[#333333]">
                      <span className="font-mono text-[#9CA3AF] mr-2">0{idx + 1}</span>
                      {pillar.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#757575]">
                      {pillar.portfolioScope}
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Scroll-Driven Sticky Stacking Cards */}
          <div ref={stackRef} className="lg:col-span-7 pb-10">
            {MANAGEMENT_PILLARS.map((pillar, idx) => (
              <StackingPillarCard
                key={pillar.id}
                pillar={pillar}
                index={idx}
                total={MANAGEMENT_PILLARS.length}
                icon={PILLAR_ICONS[idx % PILLAR_ICONS.length]}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
