import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, ChevronDown, ChevronUp, Quote, Star } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

export function TestimonialsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleTestimonials = showAll
    ? CLIENT_TESTIMONIALS
    : CLIENT_TESTIMONIALS.slice(0, 3);

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-white border-t border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionDivider label="CLIENT TESTIMONIALS" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {visibleTestimonials.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.08}>
              <article className="h-full rounded-2xl border border-[#EAEAEA] nextal-ambient-card-subtle p-6 sm:p-7 shadow-[0_6px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-[#7C3AED]/35 hover:shadow-[0_14px_30px_rgba(124,58,237,0.1)] transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="flex items-center gap-1 text-[#F59E0B]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-[#7C3AED] bg-[#F5F3FF] border border-[#7C3AED]/20 px-2.5 py-0.5 rounded-md font-medium">
                      {item.serviceTag}
                    </span>
                  </div>

                  <Quote className="w-6 h-6 text-[#7C3AED]/30 mb-3" />

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#555555] text-justify">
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
            </Reveal>
          ))}
        </div>

        {CLIENT_TESTIMONIALS.length > 3 && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-white px-6 py-2.5 text-sm font-medium text-[#7C3AED] shadow-[0_2px_10px_rgba(124,58,237,0.08)] hover:border-transparent hover:bg-gradient-to-r hover:from-[#EC4899] hover:via-[#7C3AED] hover:to-[#4F46E5] hover:text-white hover:shadow-[0_8px_22px_rgba(124,58,237,0.28)] transition-all duration-200 cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  View All Reviews ({CLIENT_TESTIMONIALS.length})
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
