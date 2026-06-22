import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ProcessZero — Recruitment Intelligence OS",
    template: "%s | ProcessZero",
  },
  description:
    "Surface hiring signals 60+ days before your competition. ProcessZero monitors 12,000+ sources for recruitment intelligence that fills your pipeline before a job post exists.",
  keywords: [
    "recruitment intelligence",
    "hiring signals",
    "recruitment agency tools",
    "lead generation",
    "UK recruitment",
    "talent acquisition",
  ],
  authors: [{ name: "ProcessZero Ltd" }],
  creator: "ProcessZero",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://processzero.co.uk",
    siteName: "ProcessZero",
    title: "ProcessZero — Recruitment Intelligence OS",
    description:
      "Surface hiring signals 60+ days before your competition.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ProcessZero — Recruitment Intelligence OS",
    description: "Surface hiring signals 60+ days before your competition.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
