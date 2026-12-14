import { motion } from 'framer-motion';
import { CLIENT_LOGOS } from '../data/portfolioData';

export function ClientMarquee() {
  const doubled = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="py-12 border-y border-[#E8EAF0] bg-[#F8F9FC]/70 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#777777]">
          Trusted Across Industries &amp; Global Markets
        </span>
        <span className="text-xs font-medium text-[#777777]">
          {CLIENT_LOGOS.length} Featured Partners
        </span>
      </div>

      <div className="relative flex overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          className="flex shrink-0 items-center gap-4 pr-4"
        >
          {doubled.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="shrink-0 rounded-full border border-[#E8EAF0] bg-white px-5 py-2.5 text-sm font-display font-semibold text-[#333333] shadow-xs hover:border-[#7C3AED]/40 hover:text-[#7C3AED] transition-colors"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
