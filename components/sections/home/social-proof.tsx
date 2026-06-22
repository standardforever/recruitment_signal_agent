import { Marquee } from "@/components/shared/marquee";
import { TRUST_LOGOS } from "@/lib/constants";

export function SocialProof() {
  return (
    <section className="border-y border-zinc-800 bg-zinc-900/40 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-7">
        <p className="text-xs font-medium text-zinc-600 text-center uppercase tracking-widest">
          Trusted by recruitment agencies across the UK
        </p>
      </div>

      <Marquee speed="slow">
        {TRUST_LOGOS.map((name) => (
          <div
            key={name}
            className="flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-2.5 shrink-0 hover:border-zinc-700 transition-colors"
          >
            <span className="text-sm font-semibold text-zinc-500 whitespace-nowrap hover:text-zinc-400 transition-colors">
              {name}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
