import { AnimatedText } from './AnimatedText';

interface SectionDividerProps {
  label: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  const formatted = label
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="flex items-center justify-center mb-12">
      <h2
        style={{ fontFamily: 'var(--font-script)' }}
        className="text-2xl sm:text-3xl font-semibold tracking-normal whitespace-nowrap"
      >
        <AnimatedText
          text={formatted}
          mode="chars"
          stagger={0.024}
          gradient
        />
      </h2>
    </div>
  );
}
