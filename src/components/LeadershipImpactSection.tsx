import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { SOCIAL_MANAGED_BRANDS, VERIFIED_IMPACT_STATS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^([\d,]+)(.*)$/);
  const isNumeric = Boolean(match);
  const target = match ? Number(match[1].replace(/,/g, '')) : 0;
  const hasCommas = match ? match[1].includes(',') : false;
  const suffix = match ? match[2] : '';

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || !isNumeric) return;

    let frameId = 0;
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(progress >= 1 ? target : Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, isNumeric, target]);

  if (!match) {
    return <span ref={ref}>{value}</span>;
  }

  const formatted = hasCommas ? displayValue.toLocaleString('en-US') : String(displayValue);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function LeadershipImpactSection() {
  return (
    <section id="achievement" className="py-16 sm:py-24 bg-white scroll-mt-16 sm:scroll-mt-[88px]">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionDivider label="LEADERSHIP & VERIFIED IMPACT" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {VERIFIED_IMPACT_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.06}>
              <div className="h-full rounded-xl border border-[#EAEAEA] bg-white p-4 sm:p-6 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:border-[#7C3AED]/35 hover:shadow-[0_12px_28px_rgba(124,58,237,0.1)] transition-all duration-200 flex flex-col justify-between">
                <div className="text-center">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                    <AnimatedStatValue value={stat.value} />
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
          ))}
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
              <span className="text-xs font-mono text-[#7C3AED] bg-[#F5F3FF] border border-[#7C3AED]/20 px-3 py-1 rounded-md self-start sm:self-auto font-medium">
                14 Active Brands
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {SOCIAL_MANAGED_BRANDS.map((brand) => (
                <div
                  key={brand}
                  className="rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-xs font-medium text-[#333333] text-center hover:border-[#7C3AED]/40 hover:text-[#7C3AED] transition-colors"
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
