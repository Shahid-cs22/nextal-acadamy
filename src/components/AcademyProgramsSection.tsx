import { ArrowUpRight, Clock } from 'lucide-react';
import { ACADEMY_PROGRAMS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

export function AcademyProgramsSection() {
  return (
    <section
      id="academy"
      className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionDivider label="NEXTAL ACADEMY PROGRAMS" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {ACADEMY_PROGRAMS.map((program, idx) => (
            <Reveal key={program.id} delay={idx * 0.07}>
              <article className="h-full rounded-2xl border border-[#EAEAEA] nextal-ambient-card p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-[#7C3AED]/35 hover:shadow-[0_14px_32px_rgba(124,58,237,0.1)] transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#757575]">
                      <Clock className="w-3.5 h-3.5 text-[#7C3AED]" />
                      {program.duration} · {program.format}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111111] leading-snug">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#555555] text-justify">
                    {program.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {program.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="rounded-md bg-white/85 border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#555555]"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:text-[#EC4899] transition-colors shrink-0"
                  >
                    Enquire Now
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
