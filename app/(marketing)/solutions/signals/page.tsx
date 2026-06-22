import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, Zap, Settings, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";
import { CtaSection } from "@/components/shared/cta-section";
import { SIGNAL_TYPES } from "@/data/signals";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { cn, getSignalColor } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Signals — Real-time Hiring Intent Alerts",
  description:
    "ProcessZero Signals delivers real-time hiring intent to your inbox, Slack, or CRM. Be the first call a company takes when they start hiring.",
};

const signalsFaq = [
  {
    q: "What types of signals does ProcessZero detect?",
    a: "We detect 30+ signal types across six categories: funding events, leadership changes, office expansions, hiring spikes, acquisitions, and technology migrations. Each signal type carries a different weight in our intent scoring algorithm.",
  },
  {
    q: "How is each signal scored?",
    a: "Our intent score (0–100) is calculated from signal recency, signal type strength, company-ICP match percentage, and contextual enrichment data. A score above 80 indicates a company that is very likely to be actively recruiting within 30 days.",
  },
  {
    q: "Can I create custom alert rules?",
    a: "Yes. The Alert Builder lets you define rules based on signal type, intent score threshold, industry, geography, and company size. You can have as many named pipelines as you need — for example, separate alerts for your tech desk and your finance desk.",
  },
  {
    q: "Where are alerts delivered?",
    a: "Alerts can be delivered to Slack (as formatted messages with full signal context), email digest (daily or real-time), and directly into your CRM as new lead records. You choose per pipeline.",
  },
];

const alertExamples = [
  {
    type: "funding",
    company: "Arcflow Technologies",
    message: "Series B confirmed — £24M. Engineering expansion expected within 30 days.",
    score: 94,
    channel: "Slack #tech-desk",
    time: "2 min ago",
  },
  {
    type: "leadership",
    company: "Vantage Health",
    message: "New COO from Bupa appointed. Operations team restructure likely.",
    score: 87,
    channel: "Email digest",
    time: "41 min ago",
  },
  {
    type: "expansion",
    company: "Kinetic Logistics",
    message: "Birmingham hub opening confirmed. 40+ ops and logistics roles expected.",
    score: 82,
    channel: "HubSpot CRM",
    time: "3 hrs ago",
  },
];

export default function SignalsPage() {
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
        <div className="absolute top-1/3 right-0 w-[500px] h-[400px] bg-amber-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-brand-600/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <SectionLabel>Signals</SectionLabel>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-50 tracking-tight mt-5 mb-5 max-w-3xl leading-[1.05]">
              Be the first call
              <br />
              <span className="text-zinc-400">they take.</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-xl leading-relaxed mb-8">
              ProcessZero Signals scans 12,000+ sources around the clock. The
              moment a company shows hiring intent, a scored alert fires to your
              team — in Slack, email, or straight into your CRM.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/auth/get-started">
                  Get signals free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">See a live demo</Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-4 gap-px bg-zinc-800 rounded-2xl overflow-hidden">
            {[
              { stat: "< 4hrs", label: "Signal delivery time" },
              { stat: "30+", label: "Signal types tracked" },
              { stat: "0–100", label: "Intent score range" },
              { stat: "60+ days", label: "Before competition" },
            ].map((item) => (
              <div key={item.label} className="bg-zinc-950 px-6 py-8">
                <p className="text-3xl font-black text-zinc-50 tabular-nums">{item.stat}</p>
                <p className="text-sm text-zinc-500 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live alert examples */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-12">
            <SectionLabel>Alerts in action</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
              See exactly what you receive.
            </h2>
            <p className="text-zinc-500 max-w-lg">
              Rich context. Clear intent score. The right action — one click away.
            </p>
          </AnimateIn>

          <StaggerGroup className="space-y-4 max-w-2xl">
            {alertExamples.map((alert, i) => (
              <StaggerItem key={i}>
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 hover:border-zinc-700 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={cn("mt-1 h-3 w-3 rounded-full shrink-0", getSignalColor(alert.type))} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <p className="text-sm font-bold text-zinc-100">{alert.company}</p>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-zinc-600">{alert.time}</span>
                          <span className="text-xs font-bold text-emerald-400 tabular-nums">
                            {alert.score}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed mb-3">
                        {alert.message}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="muted">→ {alert.channel}</Badge>
                        <button className="text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors">
                          View contact →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Signal types grid */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-12">
            <SectionLabel>Signal types</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
              30+ trigger types.
              <br />
              <span className="text-zinc-400">Nothing missed.</span>
            </h2>
          </AnimateIn>

          <StaggerGroup className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SIGNAL_TYPES.map((st) => (
              <StaggerItem key={st.type}>
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 flex items-center justify-between hover:border-zinc-700 transition-colors group">
                  <div className="flex items-center gap-3">
                    <span className={cn("h-2 w-2 rounded-full shrink-0", getSignalColor(st.type))} />
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100 transition-colors">{st.label}</span>
                  </div>
                  <span className="text-xs text-zinc-600 font-medium tabular-nums">{st.count}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Alert builder */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimateIn direction="left">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600 mb-4">
                  Alert pipeline builder
                </p>
                {[
                  { label: "Pipeline name", value: "Tech Desk — Funded Companies" },
                  { label: "Signal types", value: "Funding Rounds, CTO Appointments" },
                  { label: "Industries", value: "Technology, FinTech, AI/ML" },
                  { label: "Min. intent score", value: "75+" },
                  { label: "Geography", value: "UK, Ireland" },
                  { label: "Deliver to", value: "Slack #tech-desk + HubSpot" },
                ].map((field) => (
                  <div key={field.label} className="flex items-center justify-between rounded-lg bg-zinc-950 px-3 py-2.5">
                    <span className="text-xs text-zinc-600">{field.label}</span>
                    <span className="text-xs text-zinc-300 font-medium">{field.value}</span>
                  </div>
                ))}
                <div className="pt-2">
                  <div className="rounded-lg bg-brand-600 text-white text-xs font-medium py-2 text-center cursor-pointer hover:bg-brand-700 transition-colors">
                    Pipeline active — 3 signals this week
                  </div>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn>
              <SectionLabel>Alert builder</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-4">
                Your alerts. Your rules.
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-6">
                Build as many named pipelines as your team needs. Each pipeline
                targets a specific niche — tech, finance, healthcare — with
                custom filters and its own delivery channel.
              </p>
              <div className="space-y-3">
                {[
                  { icon: Bell, text: "Real-time or daily digest delivery" },
                  { icon: Settings, text: "Custom ICP filters per pipeline" },
                  { icon: GitBranch, text: "Route different signals to different teams" },
                  { icon: Zap, text: "Competitor watchlists for accounts you're chasing" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-center gap-3 text-sm text-zinc-400">
                      <Icon className="w-4 h-4 text-brand-400 shrink-0" />
                      {item.text}
                    </div>
                  );
                })}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-zinc-50 tracking-tight">
              Signals — common questions
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <Accordion type="single" collapsible>
              {signalsFaq.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimateIn>
        </div>
      </section>

      <CtaSection
        headline="Get your first signal today."
        subtext="Set up your first alert pipeline in under 10 minutes. No credit card required."
      />
    </>
  );
}
