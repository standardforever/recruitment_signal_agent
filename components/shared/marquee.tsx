"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  speed?: "slow" | "normal" | "fast";
}

export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  speed = "normal",
}: MarqueeProps) {
  const durations = { slow: "50s", normal: "30s", fast: "18s" };

  return (
    <div
      className={cn("overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]", className)}
    >
      <div
        className={cn(
          "flex gap-6",
          "will-change-transform",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{
          animation: `marquee ${durations[speed]} linear infinite ${reverse ? "reverse" : ""}`,
          width: "max-content",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
