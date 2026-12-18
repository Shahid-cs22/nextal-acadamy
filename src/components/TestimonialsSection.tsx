import { BadgeCheck } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../data/portfolioData';
import { SectionDivider } from './SectionDivider';

export function TestimonialsSection() {
  const doubledTestimonials = [...CLIENT_TESTIMONIALS, ...CLIENT_TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-white border-t border-[#EAEAEA] overflow-hidden scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionDivider label="CLIENT TESTIMONIALS" />

        <div className="group relative overflow-hidden py-2">
          {/* Left & Right edge fades (avoids CSS mask-image compositing glitches on wide tracks) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
          />
          <div className="flex items-stretch w-max gap-5 sm:gap-7 animate-[marquee_45s_linear_infinite] group-hover:[animation-play-state:paused] will-change-transform">
            {doubledTestimonials.map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="w-[340px] sm:w-[430px] lg:w-[480px] shrink-0 rounded-2xl border border-[#EAEAEA] nextal-ambient-card-subtle p-7 sm:p-8 shadow-[0_6px_20px_rgba(0,0,0,0.04)] hover:border-[#7C3AED]/35 hover:shadow-[0_14px_30px_rgba(124,58,237,0.1)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#555555] text-justify">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAEAEA]/80 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-[#111111] truncate flex items-center gap-1">
                      <span className="truncate">{item.author}</span>
                      <BadgeCheck
                        className="w-3.5 h-3.5 text-[#7C3AED] shrink-0"
                        aria-label="Verified Partner"
                      />
                    </p>
                    <p className="text-xs text-[#757575] truncate">
                      {item.role} · {item.company}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-[#757575] bg-white/85 border border-[#EAEAEA] px-2.5 py-1 rounded-md shrink-0">
                    {item.region}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
