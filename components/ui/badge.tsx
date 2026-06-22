import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "brand" | "success" | "warning" | "danger" | "muted";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          default: "bg-zinc-800 text-zinc-300 border border-zinc-700",
          brand: "bg-brand-500/10 text-brand-400 border border-brand-500/20",
          success: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
          warning: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
          danger: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
          muted: "bg-zinc-900 text-zinc-500 border border-zinc-800",
        }[variant],
        className
      )}
      {...props}
    />
  );
}
