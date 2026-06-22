import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";
import { CtaSection } from "@/components/shared/cta-section";
import { INDUSTRIES } from "@/data/industries";
import { cn, getScoreColor, getScoreBg } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Industries — Sector-Tuned Recruitment Signals",
  description:
    "ProcessZero delivers sector-specific hiring intelligence across technology, finance, healthcare, engineering, legal, construction, and more.",
};

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-zinc-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(113,113,122,0.25) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/2 right-0 w-[600px] h-[400px] bg-emerald-600/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <SectionLabel>Industries</SectionLabel>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-50 tracking-tight mt-5 mb-5 max-w-3xl leading-[1.05]">
              Every sector.
              <br />
              <span className="text-zinc-400">One platform.</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-xl leading-relaxed mb-8">
              ProcessZero delivers sector-tuned hiring signals across 8+
              industries. Whether you place tech talent or construction
              professionals, we surface the signals that matter for your niche.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/auth/get-started">
                  Start for free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Live signals by sector */}
      <section className="py-14 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-zinc-400">
                Live sector signals — updated continuously
              </span>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { sector: "Technology", signal: "Arcflow Technologies — Series B closed", score: 94 },
                { sector: "Healthcare", signal: "Vantage Health — CTO appointed from NHS Digital", score: 87 },
                { sector: "Construction", signal: "Whitmore Developments — 1,200-unit scheme approved", score: 79 },
              ].map((item) => (
                <div key={item.sector} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{item.sector}</span>
                    <span className={cn("text-xs font-bold tabular-nums", getScoreColor(item.score))}>{item.score}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.signal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries grid */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-12">
            <SectionLabel>Coverage</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
              Built deep for your desk.
            </h2>
            <p className="text-zinc-500 max-w-lg">
              Generic signals miss the signals that matter. Every sector gets
              its own tuned detection model — the triggers that actually
              precede hiring in that market.
            </p>
          </AnimateIn>

          <StaggerGroup className="grid md:grid-cols-2 gap-4">
            {INDUSTRIES.map((industry) => (
              <StaggerItem key={industry.name}>
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-zinc-700 transition-colors group h-full">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl shrink-0">{industry.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-zinc-100 mb-1">
                        {industry.name}
                      </h3>
                      <p className="text-sm text-zinc-500 leading-relaxed mb-4">
                        {industry.description}
                      </p>

                      {/* Signal types */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {industry.signals.map((s) => (
                          <span
                            key={s}
                            className="inline-flex items-center rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-500"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* Example signal */}
                      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                        <p className="text-xs text-zinc-600 mb-1.5">Recent signal</p>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-zinc-300 truncate">
                              {industry.example.company}
                            </p>
                            <p className="text-xs text-zinc-500 leading-relaxed mt-0.5">
                              {industry.example.signal}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "shrink-0 rounded-md border px-1.5 py-0.5 text-xs font-bold tabular-nums",
                              getScoreBg(industry.example.score),
                              getScoreColor(industry.example.score)
                            )}
                          >
                            {industry.example.score}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Platform capabilities */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Industry-tuned discovery",
                description: "Each sector has a tailored detection model trained on the signals that precede hiring in that specific market.",
              },
              {
                title: "Verified decision-makers",
                description: "The right contact for each signal — hiring manager, department head, or C-suite — with verified business email.",
              },
              {
                title: "60-day head start",
                description: "Surface intent signals up to 60 days before your competitors see a job post. Enter conversations as a strategic partner, not a vendor.",
              },
            ].map((item) => (
              <AnimateIn key={item.title}>
                <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 h-full">
                  <h3 className="font-semibold text-zinc-100 mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        headline="Your sector. Our intelligence."
        subtext="Tell us your niche. We'll show you the signals that matter — in under 10 minutes."
      />
    </>
  );
}
