import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionDivider } from './SectionDivider';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionDivider label="FREQUENTLY ASKED QUESTIONS" />

        <div className="space-y-3 sm:space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div
                  className={`rounded-2xl border nextal-ambient-card-subtle overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'border-[#7C3AED]/40 shadow-[0_8px_24px_rgba(124,58,237,0.08)]'
                      : 'border-[#EAEAEA] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:border-[#7C3AED]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs shrink-0 transition-colors ${
                          isOpen ? 'text-[#7C3AED] font-semibold' : 'text-[#9CA3AF]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display text-sm sm:text-base font-semibold text-[#333333]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                          : 'border-[#EAEAEA] bg-[#FAFAFA] text-[#333333]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${item.id}-panel`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-[#F4F4F5]">
                          <p className="text-sm sm:text-[15px] leading-relaxed text-[#757575] text-justify pl-7">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
