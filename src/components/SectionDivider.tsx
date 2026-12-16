import { motion } from 'framer-motion';

interface SectionDividerProps {
  label: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="flex items-center justify-center mb-12">
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ fontFamily: 'var(--font-script)' }}
        className="text-2xl sm:text-3xl font-semibold tracking-normal nextal-gradient-text capitalize whitespace-nowrap"
      >
        {label.toLowerCase()}
      </motion.span>
    </div>
  );
}
