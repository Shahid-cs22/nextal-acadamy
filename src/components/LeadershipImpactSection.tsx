import { Play, Eye, Target, Layers, type LucideIcon } from 'lucide-react';
import { SOCIAL_MANAGED_BRANDS, VERIFIED_IMPACT_STATS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

const STAT_ICONS: LucideIcon[] = [Play, Eye, Target, Layers];

export function LeadershipImpactSection() {
  return (
    <section id="achievement" className="py-16 sm:py-24 bg-white scroll-mt-16 sm:scroll-mt-[88px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionDivider label="LEADERSHIP & VERIFIED IMPACT" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {VERIFIED_IMPACT_STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <Reveal key={stat.label} delay={idx * 0.06}>
                <div className="h-full rounded-xl border border-[#EAEAEA] bg-white p-4 sm:p-6 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-[#F5F6F8] border border-[#EAEAEA] flex items-center justify-center mb-3 sm:mb-4">
                      <Icon className="w-4 h-4 text-[#333333]" />
                    </div>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                      {stat.value}
                    </p>
                    <h3 className="mt-1 sm:mt-1.5 font-display text-xs sm:text-sm font-semibold text-[#333333] leading-snug">
                      {stat.label}
                    </h3>
                  </div>
                  <p className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#F0F0F0] text-[11px] sm:text-xs text-[#757575] leading-relaxed text-justify">
                    {stat.context}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 14 Managed Social Media Brands Roster */}
        <Reveal delay={0.12}>
          <div className="mt-10 rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#333333]">
                  Brands Managed on Social Media
                </h3>
                <p className="text-xs sm:text-sm text-[#757575] mt-0.5 text-justify">
                  Active brand roster across aviation, legal consultancy, EV &amp;
                  solar, mobility, and education.
                </p>
              </div>
              <span className="text-xs font-mono text-[#757575] bg-white border border-[#EAEAEA] px-3 py-1 rounded-md self-start sm:self-auto">
                14 Active Brands
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {SOCIAL_MANAGED_BRANDS.map((brand) => (
                <div
                  key={brand}
                  className="rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-xs font-medium text-[#333333] text-center"
                >
                  <span className="truncate block">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
