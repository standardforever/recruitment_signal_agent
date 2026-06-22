import { X, Check } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn } from "@/components/shared/animate-in";

const before = [
  "Manually checking 5+ job boards every morning",
  "Calling cold with no context or timing",
  "Racing 30 other agencies to the same advertised role",
  "Losing 13+ hours a week to research that goes nowhere",
  "Pitching clients who don't need you yet",
];

const after = [
  "Signals delivered to your desk before 9am",
  "Calling with a specific reason — and being first",
  "Talking to companies before they brief any agency",
  "Spending 1 hour on research, not 13",
  "Positioning yourself as a proactive strategic partner",
];

export function BeforeAfter() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimateIn className="mb-14 text-center">
          <SectionLabel>The difference</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-50 tracking-tight mt-4 mb-4">
            Stop following job posts.
            <br />
            <span className="text-zinc-400">Start leading the market.</span>
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {/* Before */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-7">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center">
                  <X className="w-3 h-3 text-zinc-500" />
                </div>
                <span className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">
                  Without ProcessZero
                </span>
              </div>
              <ul className="space-y-3">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <X className="w-4 h-4 text-zinc-700 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-500 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-zinc-800">
                <p className="text-3xl font-black text-zinc-600 tabular-nums">
                  13+ hrs
                </p>
                <p className="text-xs text-zinc-700 mt-1">Lost to research per week</p>
              </div>
            </div>

            {/* After */}
            <div className="rounded-2xl border border-brand-500/20 bg-brand-500/5 p-7">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-6 h-6 rounded-full bg-brand-500/10 flex items-center justify-center">
                  <Check className="w-3 h-3 text-brand-400" />
                </div>
                <span className="text-sm font-semibold text-brand-400 uppercase tracking-widest">
                  With ProcessZero
                </span>
              </div>
              <ul className="space-y-3">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-brand-500/10">
                <p className="text-3xl font-black text-brand-400 tabular-nums">
                  ~1 hr
                </p>
                <p className="text-xs text-brand-400/60 mt-1">Spent on research per week</p>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
