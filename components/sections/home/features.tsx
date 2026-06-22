import {
  Zap,
  Target,
  Bell,
  Database,
  TrendingUp,
  Users,
} from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";

const features = [
  {
    icon: Zap,
    title: "Signal Detection",
    description:
      "We monitor 12,000+ sources continuously — funding databases, Companies House, job boards, news, planning portals, and more. Every event that predicts hiring, captured.",
    size: "large",
    accent: "text-brand-400",
    bg: "bg-brand-500/5",
    border: "border-brand-500/10 hover:border-brand-500/20",
  },
  {
    icon: Database,
    title: "Contact Enrichment",
    description:
      "Every signal surfaces the right decision-maker — verified name, title, business email, and LinkedIn. No more guesswork.",
    size: "small",
    accent: "text-emerald-400",
    bg: "bg-emerald-500/5",
    border: "border-emerald-500/10 hover:border-emerald-500/20",
  },
  {
    icon: Target,
    title: "Intent Scoring",
    description:
      "Each opportunity is scored 0–100 based on signal strength, timing, and your ICP. Spend your time on the 90s, not the 40s.",
    size: "small",
    accent: "text-amber-400",
    bg: "bg-amber-500/5",
    border: "border-amber-500/10 hover:border-amber-500/20",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Get notified the moment a qualifying signal fires — via Slack, email, or directly into your CRM as a new lead.",
    size: "small",
    accent: "text-sky-400",
    bg: "bg-sky-500/5",
    border: "border-sky-500/10 hover:border-sky-500/20",
  },
  {
    icon: Users,
    title: "CRM Integration",
    description:
      "Native connectors for Salesforce, HubSpot, Bullhorn, Vincere, and Firefish. Signals become leads without leaving your workflow.",
    size: "small",
    accent: "text-rose-400",
    bg: "bg-rose-500/5",
    border: "border-rose-500/10 hover:border-rose-500/20",
  },
  {
    icon: TrendingUp,
    title: "Pipeline Analytics",
    description:
      "Track which signals convert, measure time-to-placement, and refine your ICP filters as you learn what works.",
    size: "large",
    accent: "text-violet-400",
    bg: "bg-violet-500/5",
    border: "border-violet-500/10 hover:border-violet-500/20",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimateIn className="mb-14">
          <SectionLabel>Platform</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-50 tracking-tight mt-4 mb-4">
            Everything you need to
            <br />
            <span className="text-zinc-400">get there first.</span>
          </h2>
          <p className="text-base text-zinc-500 max-w-xl">
            From signal detection to CRM handoff — ProcessZero handles the
            intelligence layer so your team focuses on relationships.
          </p>
        </AnimateIn>

        {/* Bento grid */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Row 1 */}
          <StaggerItem className="md:col-span-2">
            <FeatureCard feature={features[0]} />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard feature={features[1]} />
          </StaggerItem>

          {/* Row 2 */}
          <StaggerItem>
            <FeatureCard feature={features[2]} />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard feature={features[3]} />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard feature={features[4]} />
          </StaggerItem>

          {/* Row 3 */}
          <StaggerItem>
            <FeatureCard feature={features[5]} />
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: (typeof features)[0] }) {
  const Icon = feature.icon;
  return (
    <div
      className={`rounded-2xl border ${feature.border} ${feature.bg} p-6 h-full min-h-[160px] transition-colors duration-200 group`}
    >
      <div
        className={`w-9 h-9 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-4`}
      >
        <Icon className={`w-4.5 h-4.5 ${feature.accent}`} />
      </div>
      <h3 className="text-base font-semibold text-zinc-100 mb-2">
        {feature.title}
      </h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{feature.description}</p>
    </div>
  );
}
