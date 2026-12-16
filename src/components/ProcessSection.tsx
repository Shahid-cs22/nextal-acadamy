import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-16 sm:py-24 bg-[#FAFAFA] border-y border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionDivider label="OUR PROCESS" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.07}>
              <article className="h-full rounded-2xl border border-[#EAEAEA] nextal-ambient-card-subtle p-6 shadow-[0_6px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-[#7C3AED]/35 hover:shadow-[0_14px_30px_rgba(124,58,237,0.1)] transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#757575]">
                      {item.subtitle}
                    </p>
                    <span className="font-mono text-xs font-semibold text-[#7C3AED]">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555555] text-justify">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-[#EAEAEA]/80 flex flex-wrap gap-1.5">
                  {item.deliverables.map((del) => (
                    <li
                      key={del}
                      className="rounded-md bg-white/85 border border-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#555555]"
                    >
                      {del}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
