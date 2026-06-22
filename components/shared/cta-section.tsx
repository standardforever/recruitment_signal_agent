import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CtaSectionProps {
  headline?: string;
  subtext?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  className?: string;
}

export function CtaSection({
  headline = "Ready to hire before anyone else?",
  subtext = "Join 100+ recruitment agencies already using ProcessZero to surface hiring signals weeks before their competition.",
  primaryCta = "Start for free",
  primaryHref = "/auth/get-started",
  secondaryCta = "Book a demo",
  secondaryHref = "/contact",
  className,
}: CtaSectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-zinc-950 border-t border-zinc-800",
        className
      )}
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-brand-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-400 mb-4">
          Get started
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-50 tracking-tight mb-4">
          {headline}
        </h2>
        <p className="text-base text-zinc-400 max-w-xl mx-auto leading-relaxed mb-10">
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href={primaryHref}>
              {primaryCta} <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={secondaryHref}>{secondaryCta}</Link>
          </Button>
        </div>
        <p className="mt-6 text-xs text-zinc-600">
          No credit card required · 14-day free trial · Cancel any time
        </p>
      </div>
    </section>
  );
}
