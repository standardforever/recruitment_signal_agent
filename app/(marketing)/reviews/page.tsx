import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { CtaSection } from "@/components/shared/cta-section";
import { FEATURED_REVIEWS, ALL_REVIEWS, REVIEW_STATS } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Reviews — Customer Success Stories",
  description:
    "See how UK recruitment agencies use ProcessZero to surface hiring signals, win more clients, and save hours every week.",
};

export default function ReviewsPage() {
  const compact = ALL_REVIEWS.filter((r) => !r.isFeatured);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-zinc-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(113,113,122,0.25) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <SectionLabel>Reviews</SectionLabel>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-50 tracking-tight mt-5 mb-4 max-w-2xl mx-auto leading-[1.05]">
              The agencies that called first.
            </h1>
            <p className="text-lg text-zinc-400 max-w-lg mx-auto leading-relaxed mb-8">
              Real results from recruitment teams across the UK who stopped
              waiting for job posts and started acting on signals.
            </p>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-zinc-300">4.9 on G2</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2">
                <span className="text-sm font-semibold text-zinc-300">Capterra Top Rated 2026</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2">
                <span className="text-sm font-semibold text-zinc-300">100+ agencies</span>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Stats row */}
      <section className="py-12 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 rounded-2xl overflow-hidden">
            {REVIEW_STATS.map((stat) => (
              <div key={stat.label} className="bg-zinc-950 px-6 py-8 text-center">
                <p className="text-3xl font-black text-zinc-50 tabular-nums">{stat.value}</p>
                <p className="text-sm text-zinc-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured case studies */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-12">
            <SectionLabel>Case studies</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
              From the teams using it every day.
            </h2>
            <p className="text-zinc-500">
              Real challenges. Real outcomes. Verified by the people involved.
            </p>
          </AnimateIn>

          <StaggerGroup className="grid md:grid-cols-3 gap-4">
            {FEATURED_REVIEWS.map((review) => (
              <StaggerItem key={review.id}>
                <TestimonialCard review={review} variant="full" className="h-full" />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Additional reviews grid */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn className="mb-10">
            <h2 className="text-2xl font-black text-zinc-50 tracking-tight">
              More from the community
            </h2>
          </AnimateIn>

          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {compact.map((review) => (
              <StaggerItem key={review.id}>
                <TestimonialCard review={review} variant="compact" className="h-full" />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <AnimateIn delay={0.2} className="mt-12 text-center">
            <p className="text-sm text-zinc-600 mb-4">
              Want to leave a review?
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button asChild variant="outline" size="sm">
                <a href="https://g2.com" target="_blank" rel="noopener noreferrer">
                  Review on G2
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href="https://capterra.com" target="_blank" rel="noopener noreferrer">
                  Review on Capterra
                </a>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      <CtaSection
        headline="Join the agencies calling first."
        subtext="Start your 14-day free trial. No credit card. Full access from day one."
        primaryCta="Start for free"
        secondaryCta="See a demo"
      />
    </>
  );
}
