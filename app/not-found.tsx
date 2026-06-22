import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-4 text-center">
      <Link href="/" className="inline-flex items-center gap-2 mb-12">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center">
          <Zap className="w-4 h-4 text-white fill-white" />
        </div>
        <span className="text-base font-bold text-zinc-100">ProcessZero</span>
      </Link>

      <p className="text-xs font-semibold uppercase tracking-widest text-brand-400 mb-4">
        404
      </p>
      <h1 className="text-4xl font-black text-zinc-50 tracking-tight mb-3">
        Page not found.
      </h1>
      <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist — but the signals
        you&apos;re missing definitely do.
      </p>
      <Button asChild>
        <Link href="/">
          Back to home <ArrowRight className="w-4 h-4" />
        </Link>
      </Button>
    </div>
  );
}
