interface SectionDividerProps {
  label: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-5 mb-12">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#7C3AED]/25 to-[#E5E7EB]" />
      <span
        style={{ fontFamily: 'var(--font-script)' }}
        className="text-xl sm:text-2xl tracking-normal nextal-gradient-text capitalize whitespace-nowrap"
      >
        {label.toLowerCase()}
      </span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#EC4899]/25 to-[#E5E7EB]" />
    </div>
  );
}
