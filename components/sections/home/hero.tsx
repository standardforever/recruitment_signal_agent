"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-zinc-950 pt-24">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(113,113,122,0.25) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-brand-600/20 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[200px] bg-indigo-600/15 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full py-20">
        <div className="max-w-4xl">
          {/* Pre-headline badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/5 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-400">
              12,000+ sources monitored in real time
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-5xl sm:text-6xl md:text-7xl font-black text-zinc-50 tracking-tight leading-[1.05] mb-6"
          >
            Your next client is
            <br />
            <span className="bg-gradient-to-r from-brand-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              about to hire.
            </span>
            <br />
            <span className="text-zinc-300">You just don&apos;t know it yet.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-lg text-zinc-400 max-w-xl leading-relaxed mb-9"
          >
            ProcessZero monitors 12,000+ sources for hiring intent signals — so
            your recruiters call first, not follow up. Surface opportunities
            60+ days before a job post exists.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-12"
          >
            <Button asChild size="lg" className="text-base px-7">
              <Link href="/auth/get-started">
                Start for free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <Link href="/solutions/discovery">See how it works</Link>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
          >
            {/* Avatars */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["S", "J", "P", "T", "F"].map((initial, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-zinc-950 bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white"
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Trusted by 100+ UK agencies
                </p>
              </div>
            </div>

            <div className="hidden sm:block h-8 w-px bg-zinc-800" />

            {/* Quote */}
            <p className="text-sm text-zinc-400 italic max-w-xs">
              &ldquo;We placed two candidates before any job post went live.&rdquo;
              <span className="block not-italic text-zinc-600 text-xs mt-0.5">
                — Sarah M., Apex Recruit
              </span>
            </p>
          </motion.div>
        </div>

        {/* Hero visual — live signal feed mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-[380px]"
        >
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/60 overflow-hidden">
            <div className="border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium text-zinc-300">
                  Live signal feed
                </span>
              </div>
              <span className="text-xs text-zinc-600">Just now</span>
            </div>

            <div className="p-4 space-y-3">
              {[
                {
                  company: "Arcflow Technologies",
                  signal: "Series B — £24M raised",
                  type: "funding",
                  score: 94,
                  color: "bg-violet-500",
                  time: "2m ago",
                },
                {
                  company: "Vantage Health",
                  signal: "New CTO appointed",
                  type: "leadership",
                  score: 87,
                  color: "bg-amber-500",
                  time: "41m ago",
                },
                {
                  company: "Kinetic Logistics",
                  signal: "Birmingham hub expansion",
                  type: "expansion",
                  score: 82,
                  color: "bg-blue-500",
                  time: "3h ago",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="relative flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3 hover:border-zinc-700 transition-colors"
                >
                  <div
                    className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${item.color}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-zinc-200 truncate">
                      {item.company}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">{item.signal}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-xs font-bold text-emerald-400">
                      {item.score}
                    </span>
                    <span className="text-[10px] text-zinc-600">{item.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-zinc-800 px-4 py-3">
              <p className="text-xs text-zinc-600 text-center">
                3 new signals in the last hour
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
