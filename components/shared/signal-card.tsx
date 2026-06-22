import { cn, getSignalColor, getScoreColor, getScoreBg } from "@/lib/utils";
import type { Signal } from "@/types";

const signalLabels: Record<string, string> = {
  funding: "Funding Round",
  hiring: "Hiring Spike",
  leadership: "Leadership Change",
  expansion: "Expansion",
  acquisition: "Acquisition",
  tech: "Tech Migration",
};

interface SignalCardProps {
  signal: Signal;
  className?: string;
}

export function SignalCard({ signal, className }: SignalCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-zinc-800 bg-zinc-900 p-5 overflow-hidden group hover:border-zinc-700 transition-colors duration-200",
        className
      )}
    >
      {/* Left colour accent */}
      <div
        className={cn(
          "absolute left-0 top-4 bottom-4 w-0.5 rounded-full",
          getSignalColor(signal.type)
        )}
      />

      <div className="pl-3">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-zinc-100 truncate">
              {signal.company}
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">
              {signal.industry} · {signal.location}
            </p>
          </div>
          <div
            className={cn(
              "shrink-0 rounded-lg border px-2 py-1 text-xs font-bold tabular-nums",
              getScoreBg(signal.score),
              getScoreColor(signal.score)
            )}
          >
            {signal.score}
          </div>
        </div>

        {/* Signal type badge */}
        <div className="flex items-center gap-2 mb-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full",
              `${getSignalColor(signal.type)}/10`,
              getSignalColor(signal.type).replace("bg-", "text-").replace("-500", "-400")
            )}
          >
            <span
              className={cn("h-1 w-1 rounded-full", getSignalColor(signal.type))}
            />
            {signalLabels[signal.type]}
          </span>
          <span className="text-xs text-zinc-600">{signal.date}</span>
        </div>

        {/* Description */}
        <p className="text-xs text-zinc-400 leading-relaxed">
          {signal.description}
        </p>

        {/* Footer */}
        {signal.employees && (
          <div className="mt-3 pt-3 border-t border-zinc-800">
            <span className="text-xs text-zinc-600">
              Headcount: {signal.employees}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
