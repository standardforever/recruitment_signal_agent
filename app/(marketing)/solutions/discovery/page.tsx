import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Search, Database, Filter, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";
import { SignalCard } from "@/components/shared/signal-card";
import { CtaSection } from "@/components/shared/cta-section";
import { DEMO_SIGNALS } from "@/data/signals";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Discovery — Find Companies Hiring Before They Post",
  description:
    "ProcessZero Discovery surfaces companies entering a hiring phase weeks before a job post exists. Automated lead generation for recruitment agencies.",
};

const discoveryFaq = [
  {
    q: "How early do I get signals before a job post goes live?",
    a: "Typically 30–90 days before a role is advertised. Funding signals and leadership changes are the strongest leading indicators — a company that just closed a Series A will begin hiring 4–8 weeks after announcement, on average.",
  },
  {
    q: "Can I filter by the types of roles a company is likely to need?",
    a: "Yes. Once we detect a signal, our enrichment layer infers likely hiring needs based on the signal type, company stage, and sector. You can set filters for function (tech, sales, finance, etc.) and seniority level.",
  },
  {
    q: "What contact information do I get?",
    a: "Where available, you receive the relevant decision-maker's name, job title, verified business email, and LinkedIn profile. For most UK companies, we surface 1–3 contacts per opportunity.",
  },
  {
    q: "How do I export leads into my CRM?",
    a: "One click from the lead card exports to Salesforce, HubSpot, Bullhorn, Vincere, or Firefish with full signal context attached. You can also set up automatic routing rules.",
  },
];

const capabilities = [
  { icon: Search, title: "Real-time sourcing", description: "New companies surface in your feed as signals fire — not batched overnight." },
  { icon: Filter, title: "Precision ICP filtering", description: "Filter by industry, size, geography, role function, and signal score threshold." },
  { icon: Database, title: "Automated enrichment", description: "Decision-maker contacts verified and attached automatically — no manual research." },
  { icon: Users, title: "Guided discovery flow", description: "A structured workflow takes you from signal to conversation in under 5 minutes." },
];

export default function DiscoveryPage() {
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <SectionLabel>Discovery</SectionLabel>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-50 tracking-tight mt-5 mb-5 max-w-3xl leading-[1.05]">
              Stop sourcing cold.
              <br />
              <span className="text-zinc-400">Start sourcing smart.</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-xl leading-relaxed mb-8">
              ProcessZero Discovery automatically surfaces companies entering a
              hiring phase — days or weeks before they post a single role. Your
              prospect list builds itself.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/auth/get-started">
                  Start free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Book a demo</Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Key benefits */}
      <section className="py-16 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { label: "Before any job post", stat: "30–90 days" },
              { label: "Signal sources monitored", stat: "12,000+" },
              { label: "Avg. hours saved weekly", stat: "12 hrs" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                <p className="text-4xl font-black text-zinc-50 tabular-nums">{item.stat}</p>
                <p className="text-sm text-zinc-500 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live signals demo */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-12">
            <SectionLabel>Live feed</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
              What your Discovery feed looks like.
            </h2>
            <p className="text-zinc-500 max-w-lg">
              Each signal arrives with company context, intent score, and the
              right contact — ready to act on.
            </p>
          </AnimateIn>

          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEMO_SIGNALS.map((signal) => (
              <StaggerItem key={signal.id}>
                <SignalCard signal={signal} className="h-full" />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-12">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4">
              Built for the way you actually work.
            </h2>
          </AnimateIn>

          <StaggerGroup className="grid sm:grid-cols-2 gap-4">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem key={cap.title}>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex items-start gap-4 hover:border-zinc-700 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-100 mb-1">{cap.title}</h3>
                      <p className="text-sm text-zinc-500 leading-relaxed">{cap.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* How it enriches */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimateIn>
              <SectionLabel>Enrichment</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-4">
                Every signal. The right contact. No research required.
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-6">
                When a signal fires, ProcessZero automatically identifies the
                decision-maker and surfaces their verified contact details.
                No digging through LinkedIn. No cold guessing.
              </p>
              <ul className="space-y-3">
                {[
                  "Verified business email address",
                  "Name, title, and tenure",
                  "LinkedIn profile link",
                  "Company headcount and recent growth",
                  "Previous recruitment agency relationships",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-zinc-400">
                    <Check className="w-4 h-4 text-brand-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimateIn>

            <AnimateIn delay={0.15} direction="left">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
                  Contact enriched automatically
                </p>
                <div className="space-y-3">
                  {[
                    { label: "Name", value: "James Thornton" },
                    { label: "Title", value: "Head of Engineering" },
                    { label: "Email", value: "j.thornton@arcflow.io ✓" },
                    { label: "LinkedIn", value: "/in/james-thornton-dev" },
                    { label: "At company since", value: "Jan 2024" },
                  ].map((field) => (
                    <div key={field.label} className="flex items-center justify-between rounded-lg bg-zinc-950 px-3 py-2.5">
                      <span className="text-xs text-zinc-600">{field.label}</span>
                      <span className="text-xs text-zinc-300 font-medium">{field.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 rounded-lg bg-brand-600 text-white text-xs font-medium py-2 hover:bg-brand-700 transition-colors">
                    Export to CRM
                  </button>
                  <button className="flex-1 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-medium py-2 hover:bg-zinc-700 transition-colors">
                    Send to Slack
                  </button>
                </div>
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
              Discovery — common questions
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <Accordion type="single" collapsible>
              {discoveryFaq.map((item, i) => (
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
        headline="Ready to find clients before they advertise?"
        subtext="Join 100+ UK recruitment agencies sourcing smarter with ProcessZero Discovery."
      />
    </>
  );
}
