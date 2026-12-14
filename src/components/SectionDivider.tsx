interface SectionDividerProps {
  label: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-5 mb-12">
      <div className="h-px flex-1 bg-[#E0E0E0]" />
      <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#757575] whitespace-nowrap">
        {label}
      </span>
      <div className="h-px flex-1 bg-[#E0E0E0]" />
    </div>
  );
}
