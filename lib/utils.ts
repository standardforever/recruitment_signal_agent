import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-amber-400";
  return "text-zinc-400";
}

export function getScoreBg(score: number): string {
  if (score >= 80) return "bg-emerald-400/10 border-emerald-400/20";
  if (score >= 60) return "bg-amber-400/10 border-amber-400/20";
  return "bg-zinc-700/50 border-zinc-700";
}

export function getSignalColor(type: string): string {
  const colors: Record<string, string> = {
    funding: "bg-violet-500",
    hiring: "bg-emerald-500",
    leadership: "bg-amber-500",
    expansion: "bg-blue-500",
    acquisition: "bg-rose-500",
    tech: "bg-cyan-500",
  };
  return colors[type] ?? "bg-zinc-500";
}
