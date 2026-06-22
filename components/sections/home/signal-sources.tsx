import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn } from "@/components/shared/animate-in";
import { Marquee } from "@/components/shared/marquee";
import { SIGNAL_SOURCES } from "@/data/signals";

export function SignalSources() {
  const half = Math.ceil(SIGNAL_SOURCES.length / 2);
  const row1 = SIGNAL_SOURCES.slice(0, half);
  const row2 = SIGNAL_SOURCES.slice(half);

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-14">
        <AnimateIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <SectionLabel>Data coverage</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
                12,000+ sources.
                <br />
                <span className="text-zinc-400">Nothing slips through.</span>
              </h2>
              <p className="text-base text-zinc-500 max-w-lg leading-relaxed">
                From Companies House filings and funding databases to planning
                applications and regulatory notices — we track every data point
                that precedes a hiring decision.
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-5xl font-black text-zinc-50 tabular-nums">24</p>
              <p className="text-sm text-zinc-500 mt-0.5">shown below</p>
            </div>
          </div>
        </AnimateIn>
      </div>

      <div className="space-y-3">
        <Marquee speed="slow">
          {row1.map((source) => (
            <div
              key={source}
              className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 hover:border-zinc-700 transition-colors"
            >
              <span className="text-sm text-zinc-400 font-medium whitespace-nowrap">
                {source}
              </span>
            </div>
          ))}
        </Marquee>

        <Marquee speed="slow" reverse>
          {row2.map((source) => (
            <div
              key={source}
              className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 hover:border-zinc-700 transition-colors"
            >
              <span className="text-sm text-zinc-400 font-medium whitespace-nowrap">
                {source}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
