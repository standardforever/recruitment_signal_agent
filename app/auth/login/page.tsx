"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <header className="border-b border-zinc-800 px-6 py-4">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-base font-bold text-zinc-100">ProcessZero</span>
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-zinc-50 tracking-tight mb-2">
              Welcome back.
            </h1>
            <p className="text-zinc-500 text-sm">
              Enter your email to receive a magic login link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
              Send login link <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="mt-5 text-xs text-zinc-600 text-center">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/get-started"
              className="text-brand-400 hover:text-brand-300 transition-colors"
            >
              Start for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
