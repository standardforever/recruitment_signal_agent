import { cn } from "@/lib/utils";

interface StatCounterProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCounter({ value, label, className }: StatCounterProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="text-3xl md:text-4xl font-black text-zinc-50 tabular-nums tracking-tight">
        {value}
      </div>
      <div className="text-sm text-zinc-500 mt-1 font-medium">{label}</div>
    </div>
  );
}

interface StatRowProps {
  stats: Array<{ value: string; label: string }>;
  className?: string;
}

export function StatRow({ stats, className }: StatRowProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-zinc-800",
        className
      )}
    >
      {stats.map((stat) => (
        <StatCounter key={stat.label} value={stat.value} label={stat.label} />
      ))}
    </div>
  );
}
