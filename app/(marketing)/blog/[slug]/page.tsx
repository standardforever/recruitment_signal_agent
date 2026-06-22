import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import { CtaSection } from "@/components/shared/cta-section";
import { BLOG_POSTS } from "@/data/blog-posts";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

const categoryColors: Record<string, "brand" | "success" | "warning" | "default"> = {
  Strategy: "brand",
  Playbook: "warning",
  Product: "success",
  Guide: "default",
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  const related = BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category === post.category
  ).slice(0, 2);

  return (
    <>
      <section className="pt-40 pb-16 bg-zinc-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to blog
          </Link>

          <SectionLabel className="mb-5">
            <Badge variant={categoryColors[post.category] ?? "default"}>
              {post.category}
            </Badge>
          </SectionLabel>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-50 tracking-tight leading-[1.1] mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-zinc-600 mb-10">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime} read
            </span>
            {post.author && (
              <span>By {post.author}</span>
            )}
          </div>

          {/* Cover image placeholder */}
          <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-brand-950 to-indigo-950 border border-brand-900/30 flex items-center justify-center mb-10">
            <span className="text-6xl opacity-20">📡</span>
          </div>

          {/* Excerpt as lede */}
          <p className="text-xl text-zinc-300 leading-relaxed mb-8 border-l-2 border-brand-500 pl-5">
            {post.excerpt}
          </p>

          {/* Placeholder content */}
          <div className="prose prose-invert prose-zinc max-w-none space-y-6">
            <p className="text-zinc-400 leading-relaxed">
              This article is coming soon. We&apos;re writing it now — check back shortly or{" "}
              <Link href="/auth/get-started" className="text-brand-400 hover:text-brand-300 underline">
                start your free trial
              </Link>{" "}
              to see ProcessZero in action.
            </p>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <p className="text-sm font-semibold text-zinc-400 mb-2">
                While you&apos;re here —
              </p>
              <p className="text-sm text-zinc-500 leading-relaxed">
                ProcessZero monitors 12,000+ sources for hiring intent signals.
                Join 100+ UK recruitment agencies already using it to call first.
              </p>
              <Link
                href="/auth/get-started"
                className="inline-flex items-center gap-1.5 mt-4 text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
              >
                Start free trial →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-zinc-950 border-t border-zinc-800">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg font-bold text-zinc-300 mb-6">More in {post.category}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-700 transition-colors"
                >
                  <Badge variant={categoryColors[p.category] ?? "default"} className="mb-3 text-[10px]">
                    {p.category}
                  </Badge>
                  <h3 className="text-sm font-bold text-zinc-200 group-hover:text-white transition-colors leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs text-zinc-600 mt-2">{p.readTime} read</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        headline="Surface your next client before they post."
        subtext="Join 100+ UK agencies already using ProcessZero to call first."
      />
    </>
  );
}
