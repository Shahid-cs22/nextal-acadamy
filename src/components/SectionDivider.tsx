interface SectionDividerProps {
  label: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-5 mb-12">
      <div className="h-px flex-1 bg-[#E0E0E0]" />
      <span
        style={{ fontFamily: 'var(--font-script)' }}
        className="text-xl sm:text-2xl tracking-normal text-[#333333] capitalize whitespace-nowrap"
      >
        {label.toLowerCase()}
      </span>
      <div className="h-px flex-1 bg-[#E0E0E0]" />
    </div>
  );
}
