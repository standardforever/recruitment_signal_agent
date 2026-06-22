import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/hero";
import { SocialProof } from "@/components/sections/home/social-proof";
import { Features } from "@/components/sections/home/features";
import { BeforeAfter } from "@/components/sections/home/before-after";
import { Process } from "@/components/sections/home/process";
import { SignalSources } from "@/components/sections/home/signal-sources";
import { Testimonials } from "@/components/sections/home/testimonials";
import { HomeFaq } from "@/components/sections/home/home-faq";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata: Metadata = {
  title: "ProcessZero — Recruitment Intelligence OS",
  description:
    "Surface hiring signals 60+ days before your competition. Know who's hiring before they post.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <BeforeAfter />
      <Process />
      <SignalSources />
      <Testimonials />
      <HomeFaq />
      <CtaSection />
    </>
  );
}
