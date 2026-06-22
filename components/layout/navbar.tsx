"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Zap,
  Search,
  Building2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const solutions = [
  {
    label: "Discovery",
    href: "/solutions/discovery",
    description: "Find companies building teams before they post a role.",
    icon: Search,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
  },
  {
    label: "Signals",
    href: "/solutions/signals",
    description: "Real-time intent alerts to CRM, Slack, or inbox.",
    icon: Zap,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
  },
  {
    label: "Industries",
    href: "/industries",
    description: "Sector-tuned signals for your recruitment niche.",
    icon: Building2,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
];

const navLinks = [
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setSolutionsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/60 shadow-xl shadow-black/20"
          : "bg-transparent"
      )}
    >
      {/* Announcement bar */}
      <div className="bg-brand-600/90 backdrop-blur-sm text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
        <span className="opacity-80">ProcessZero is now in open beta —</span>{" "}
        <Link href="/auth/get-started" className="underline underline-offset-2 hover:opacity-80 transition-opacity">
          Join free today →
        </Link>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-900/40 group-hover:shadow-brand-700/40 transition-shadow">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-base font-bold text-zinc-100 tracking-tight">
            ProcessZero
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {/* Solutions dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setSolutionsOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                solutionsOpen || isActive("/solutions") || isActive("/industries")
                  ? "text-white bg-zinc-800"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              )}
            >
              Solutions
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 transition-transform duration-200",
                  solutionsOpen && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {solutionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/50 overflow-hidden"
                >
                  <div className="p-2">
                    {solutions.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 rounded-xl p-3 hover:bg-zinc-800 transition-colors group"
                      >
                        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5", item.iconBg)}>
                          <item.icon className={cn("w-4 h-4", item.iconColor)} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-zinc-100 group-hover:text-white">
                            {item.label}
                          </div>
                          <div className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                            {item.description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-zinc-800 px-4 py-3">
                    <Link
                      href="/auth/get-started"
                      className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors"
                    >
                      Start your free trial <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "text-white bg-zinc-800"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            href="/auth/login"
            className="text-sm text-zinc-400 hover:text-white px-3 py-2 transition-colors font-medium"
          >
            Log in
          </Link>
          <Button asChild size="sm">
            <Link href="/auth/get-started">
              Start free <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-zinc-400 hover:text-white p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-zinc-800 bg-zinc-950"
          >
            <div className="px-4 py-4 space-y-1">
              <p className="text-xs text-zinc-600 font-medium uppercase tracking-widest px-3 pb-2">
                Solutions
              </p>
              {solutions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-800 transition-colors"
                >
                  <div className={cn("w-7 h-7 rounded-md flex items-center justify-center shrink-0", item.iconBg)}>
                    <item.icon className={cn("w-3.5 h-3.5", item.iconColor)} />
                  </div>
                  <span className="text-sm text-zinc-200 font-medium">{item.label}</span>
                </Link>
              ))}

              <div className="pt-2 border-t border-zinc-800">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-3 py-2.5 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-xl transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="pt-2 border-t border-zinc-800 flex flex-col gap-2">
                <Link
                  href="/auth/login"
                  className="block px-3 py-2.5 text-sm text-zinc-400 hover:text-white font-medium"
                >
                  Log in
                </Link>
                <Button asChild className="w-full">
                  <Link href="/auth/get-started">Start for free</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
