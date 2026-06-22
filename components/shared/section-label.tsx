import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
      <span className="text-xs font-semibold uppercase tracking-widest text-brand-400">
        {children}
      </span>
    </div>
  );
}
