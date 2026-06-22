import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import { AnimateIn } from "@/components/shared/animate-in";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FAQ_SECTIONS } from "@/data/faq";

export function HomeFaq() {
  const items = FAQ_SECTIONS.flatMap((s) => s.items).slice(0, 5);

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <AnimateIn className="mb-12">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-50 tracking-tight mt-4 mb-3">
            Common questions.
          </h2>
          <p className="text-zinc-500">
            Straight answers — no marketing speak.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {items.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimateIn>

        <AnimateIn delay={0.2} className="mt-8">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
          >
            View all questions <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </AnimateIn>
      </div>
    </section>
  );
}
