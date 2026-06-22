import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { StatRow } from "@/components/shared/stat-counter";
import { ALL_REVIEWS, REVIEW_STATS } from "@/data/reviews";

export function Testimonials() {
  const featured = ALL_REVIEWS.slice(0, 3);

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimateIn className="mb-14">
          <SectionLabel>Results</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-50 tracking-tight mt-4 mb-4">
            The agencies that called first.
          </h2>
          <p className="text-base text-zinc-500 max-w-xl">
            Real results from recruitment teams who stopped waiting for job
            posts and started acting on signals.
          </p>
        </AnimateIn>

        {/* Stats */}
        <AnimateIn delay={0.1} className="mb-14">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
            <StatRow stats={REVIEW_STATS} />
          </div>
        </AnimateIn>

        {/* Testimonial cards */}
        <StaggerGroup className="grid md:grid-cols-3 gap-4">
          {featured.map((review) => (
            <StaggerItem key={review.id}>
              <TestimonialCard
                review={review}
                variant="compact"
                className="h-full"
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
