import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn } from "@/components/shared/animate-in";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FAQ_SECTIONS } from "@/data/faq";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata: Metadata = {
  title: "FAQ — Common Questions About ProcessZero",
  description:
    "Everything you need to know about ProcessZero — how it works, GDPR compliance, integrations, pricing, and getting started.",
};

export default function FaqPage() {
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
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <SectionLabel>FAQ</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-black text-zinc-50 tracking-tight mt-5 mb-4 leading-[1.1]">
              Straight answers.
              <br />
              <span className="text-zinc-400">No marketing speak.</span>
            </h1>
            <p className="text-lg text-zinc-400 leading-relaxed mb-8 max-w-md mx-auto">
              Everything you need to know about how ProcessZero works, what
              data we use, and how to get started.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button asChild>
                <Link href="/auth/get-started">
                  Start free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Talk to the team</Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* FAQ sections */}
      <section className="py-16 pb-28 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-14">
            {FAQ_SECTIONS.map((section, si) => (
              <AnimateIn key={section.title} delay={si * 0.05}>
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-600 mb-6 flex items-center gap-3">
                    <span className="h-px flex-1 bg-zinc-800" />
                    {section.title}
                    <span className="h-px flex-1 bg-zinc-800" />
                  </h2>

                  <Accordion type="single" collapsible>
                    {section.items.map((item, i) => (
                      <AccordionItem
                        key={i}
                        value={`${section.title}-${i}`}
                      >
                        <AccordionTrigger>{item.question}</AccordionTrigger>
                        <AccordionContent>{item.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* Still have questions */}
          <AnimateIn delay={0.2} className="mt-16">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
              <h3 className="text-lg font-bold text-zinc-100 mb-2">
                Still have questions?
              </h3>
              <p className="text-sm text-zinc-500 mb-6">
                We&apos;re a small team and we reply fast. Reach out directly.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Button asChild variant="outline" size="sm">
                  <a href="mailto:hello@processzero.co.uk">
                    hello@processzero.co.uk
                  </a>
                </Button>
                <Button asChild size="sm">
                  <Link href="/contact">Book a call</Link>
                </Button>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <CtaSection
        headline="Ready to try it yourself?"
        subtext="14-day free trial. Full access from day one. No credit card required."
      />
    </>
  );
}
