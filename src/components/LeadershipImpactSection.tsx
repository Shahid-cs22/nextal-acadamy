import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { VERIFIED_IMPACT_STATS } from '../data/portfolioData';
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
              <div className="h-full rounded-2xl border border-[#EAEAEA] nextal-ambient-card-subtle p-4 sm:p-6 shadow-[0_6px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-[#7C3AED]/35 hover:shadow-[0_12px_28px_rgba(124,58,237,0.1)] transition-all duration-200 flex flex-col justify-between">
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
      </div>
    </section>
  );
}
