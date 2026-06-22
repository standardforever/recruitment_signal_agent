"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, ArrowRight, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const benefits = [
  "Full access to Signal & Discovery feeds",
  "3 alert pipelines during trial",
  "CRM integration setup support",
  "Dedicated onboarding session included",
];

const trustStats = [
  { value: "100+", label: "agencies" },
  { value: "4.9★", label: "rating" },
  { value: "14 days", label: "free" },
];

export default function GetStartedPage() {
  const [step, setStep] = useState<"email" | "details" | "done">("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setStep("details");
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("done");
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-zinc-800 px-6 py-4">
        <Link href="/" className="inline-flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-base font-bold text-zinc-100">ProcessZero</span>
        </Link>
      </header>

      <div className="flex-1 flex">
        {/* Left panel — form */}
        <div className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-sm">
            {step === "done" ? (
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-emerald-400" />
                </div>
                <h1 className="text-2xl font-black text-zinc-50 mb-3">
                  You&apos;re in.
                </h1>
                <p className="text-zinc-400 mb-2 text-sm leading-relaxed">
                  We&apos;ve sent your login link to{" "}
                  <span className="text-zinc-200 font-medium">{email}</span>.
                  Check your inbox — it should arrive within 2 minutes.
                </p>
                <p className="text-xs text-zinc-600 mb-8">
                  While you wait, our team will reach out to schedule your
                  onboarding session.
                </p>
                <Button asChild className="w-full">
                  <Link href="/">Back to homepage</Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-black text-zinc-50 tracking-tight mb-2">
                    {step === "email" ? "Start for free." : "Tell us a bit more."}
                  </h1>
                  <p className="text-zinc-500 text-sm">
                    {step === "email"
                      ? "14-day trial. No credit card. Cancel any time."
                      : "Help us tune your first signal pipelines."}
                  </p>
                </div>

                {step === "email" ? (
                  <form onSubmit={handleEmailSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Work email
                      </label>
                      <Input
                        type="email"
                        placeholder="you@company.co.uk"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
                    <Button type="submit" className="w-full h-11 text-base">
                      Continue <ArrowRight className="w-4 h-4" />
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleDetailsSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Your name
                      </label>
                      <Input
                        type="text"
                        placeholder="Sarah McLaughlin"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Agency name
                      </label>
                      <Input
                        type="text"
                        placeholder="Apex Recruit"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Primary sector
                      </label>
                      <select className="flex h-11 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all">
                        <option value="">Select your niche...</option>
                        <option>Technology & SaaS</option>
                        <option>Financial Services</option>
                        <option>Healthcare & Life Sciences</option>
                        <option>Engineering & Manufacturing</option>
                        <option>Legal & Professional</option>
                        <option>Construction & Real Estate</option>
                        <option>Sales & Marketing</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <Button type="submit" className="w-full h-11 text-base">
                      Create my account <ArrowRight className="w-4 h-4" />
                    </Button>
                  </form>
                )}

                <p className="mt-5 text-xs text-zinc-600 text-center">
                  Already have an account?{" "}
                  <Link href="/auth/login" className="text-brand-400 hover:text-brand-300 transition-colors">
                    Log in
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>

        {/* Right panel — social proof */}
        <div className="hidden lg:flex w-[480px] border-l border-zinc-800 bg-zinc-900/30 flex-col justify-center p-14">
          {/* Benefits */}
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600 mb-5">
              What&apos;s included
            </p>
            <ul className="space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-400">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 mb-10 py-6 border-y border-zinc-800">
            {trustStats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black text-zinc-50">{s.value}</p>
                <p className="text-xs text-zinc-600 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed mb-4">
              &ldquo;Within the first week we identified 14 companies actively
              building teams. We placed two senior candidates before any job
              post went live.&rdquo;
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                S
              </div>
              <div>
                <p className="text-xs font-semibold text-zinc-300">Sarah M.</p>
                <p className="text-[11px] text-zinc-600">MD, Apex Recruit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
