import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/types";

interface TestimonialCardProps {
  review: Review;
  className?: string;
  variant?: "compact" | "full";
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "w-3.5 h-3.5",
            i < rating ? "text-amber-400 fill-amber-400" : "text-zinc-700"
          )}
        />
      ))}
    </div>
  );
}

export function TestimonialCard({
  review,
  className,
  variant = "compact",
}: TestimonialCardProps) {
  if (variant === "full") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-zinc-800 bg-zinc-900 p-8",
          className
        )}
      >
        <StarRating rating={review.rating} />

        <blockquote className="mt-4 text-lg text-zinc-100 leading-relaxed font-medium">
          &ldquo;{review.text}&rdquo;
        </blockquote>

        {(review.problem || review.goal || review.outcome) && (
          <div className="mt-6 space-y-4 border-t border-zinc-800 pt-6">
            {review.problem && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600 mb-1">
                  Challenge
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {review.problem}
                </p>
              </div>
            )}
            {review.outcome && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-1">
                  Outcome
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {review.outcome}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
            {review.name[0]}
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-100">{review.name}</p>
            <p className="text-xs text-zinc-500">
              {review.title}, {review.company}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800 bg-zinc-900 p-5 flex flex-col gap-4",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <StarRating rating={review.rating} />
      </div>

      <p className="text-sm text-zinc-300 leading-relaxed flex-1">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="flex items-center gap-3 border-t border-zinc-800 pt-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
          {review.name[0]}
        </div>
        <div>
          <p className="text-xs font-semibold text-zinc-200">{review.name}</p>
          <p className="text-xs text-zinc-500">
            {review.title} · {review.company}
          </p>
        </div>
      </div>
    </div>
  );
}
