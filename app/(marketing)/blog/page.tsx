import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn, StaggerGroup, StaggerItem } from "@/components/shared/animate-in";
import { CtaSection } from "@/components/shared/cta-section";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog-posts";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog — Recruitment Intelligence Insights",
  description:
    "Strategy, playbooks, and product guides for recruitment agencies building smarter pipelines with hiring signals.",
};

const categoryColors: Record<string, "brand" | "success" | "warning" | "default"> = {
  Strategy: "brand",
  Playbook: "warning",
  Product: "success",
  Guide: "default",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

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
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <SectionLabel>Blog</SectionLabel>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-50 tracking-tight mt-5 mb-4 max-w-2xl leading-[1.05]">
              Intelligence for the
              <br />
              <span className="text-zinc-400">smarter recruiter.</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-lg leading-relaxed">
              Strategy, playbooks, and guides for recruitment agencies building
              signal-driven pipelines.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Featured post */}
      <section className="py-12 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>
            <Link
              href={`/blog/${featured.slug}`}
              className="group block rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                {/* Cover placeholder */}
                <div className="w-full md:w-64 h-40 rounded-xl bg-gradient-to-br from-brand-900 to-indigo-900 border border-brand-800/30 flex items-center justify-center shrink-0">
                  <span className="text-4xl opacity-50">📡</span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant={categoryColors[featured.category] ?? "default"}>
                      {featured.category}
                    </Badge>
                    <span className="text-xs text-zinc-600">Featured</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-zinc-100 group-hover:text-white transition-colors mb-2 leading-snug">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-4 max-w-xl">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-zinc-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(featured.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {featured.readTime} read
                    </span>
                    {featured.author && <span>By {featured.author}</span>}
                  </div>
                </div>

                <ArrowRight className="hidden md:block w-5 h-5 text-zinc-700 group-hover:text-brand-400 group-hover:translate-x-1 transition-all shrink-0" />
              </div>
            </Link>
          </AnimateIn>
        </div>
      </section>

      {/* All posts */}
      <section className="py-12 pb-24 bg-zinc-950 border-t border-zinc-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Category filter — static for now, JS enhancement optional */}
          <div className="flex items-center gap-2 flex-wrap mb-10">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${cat === "All"
                  ? "border-brand-500/30 bg-brand-500/10 text-brand-400"
                  : "border-zinc-800 bg-transparent text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-colors overflow-hidden h-full"
                >
                  {/* Cover */}
                  <div className="h-36 bg-gradient-to-br from-zinc-900 to-zinc-800 border-b border-zinc-800 flex items-center justify-center">
                    <span className="text-2xl opacity-30">
                      {post.category === "Strategy" ? "🎯" : post.category === "Playbook" ? "📋" : post.category === "Product" ? "⚡" : "📖"}
                    </span>
                  </div>

                  <div className="flex-1 p-5 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant={categoryColors[post.category] ?? "default"} className="text-[10px]">
                        {post.category}
                      </Badge>
                    </div>

                    <h3 className="text-sm font-bold text-zinc-100 group-hover:text-white transition-colors leading-snug mb-2 flex-1">
                      {post.title}
                    </h3>

                    <p className="text-xs text-zinc-500 leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-3 text-[10px] text-zinc-600 mt-auto">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                      <span>{formatDate(post.date)}</span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaSection
        headline="Get the edge before anyone reads about it."
        subtext="ProcessZero surfaces hiring signals that never make it to a blog post."
      />
    </>
  );
}
