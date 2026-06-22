import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";

const steps = [
  {
    number: "01",
    title: "Connect your ICP",
    description:
      "Tell us which industries, geographies, and company sizes matter to you. Set your deal-size thresholds and role types. Takes less than 10 minutes.",
    detail: "Works alongside your existing CRM and ATS — no ripping and replacing.",
  },
  {
    number: "02",
    title: "Signals fire automatically",
    description:
      "Our engine scans 12,000+ sources continuously. The moment we detect a qualifying hiring event, we score it against your ICP and route it to you instantly.",
    detail: "Average signal-to-delivery time: under 4 hours.",
  },
  {
    number: "03",
    title: "You call first",
    description:
      "With a named contact, their role, and the specific reason you're calling — you're not cold-calling. You're the most informed person they'll speak to all week.",
    detail: "Signal-based outreach converts at 4× the rate of cold calls.",
  },
];

export function Process() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimateIn className="mb-16">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-50 tracking-tight mt-4 mb-4">
            Three steps to getting
            <br />
            <span className="text-zinc-400">there before anyone else.</span>
          </h2>
        </AnimateIn>

        <StaggerGroup className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute left-10 top-10 bottom-10 w-px bg-gradient-to-b from-brand-600/60 via-brand-600/20 to-transparent" />

          <div className="space-y-8">
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="flex gap-8 md:gap-12 items-start group">
                  {/* Number */}
                  <div className="shrink-0 relative z-10">
                    <div className="w-20 h-20 rounded-2xl border border-brand-500/20 bg-brand-500/5 flex items-center justify-center group-hover:border-brand-500/40 transition-colors">
                      <span className="text-2xl font-black text-brand-400 tabular-nums">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-3">
                    <h3 className="text-xl font-bold text-zinc-100 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed mb-2 max-w-xl">
                      {step.description}
                    </p>
                    <p className="text-sm text-zinc-600 italic">{step.detail}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
