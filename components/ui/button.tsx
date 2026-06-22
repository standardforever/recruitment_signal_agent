import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "link";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap",
          {
            // Variants
            primary:
              "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 rounded-lg shadow-lg shadow-brand-900/30",
            secondary:
              "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 active:bg-zinc-600 rounded-lg border border-zinc-700",
            ghost:
              "text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg",
            outline:
              "border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white rounded-lg bg-transparent",
            link: "text-brand-400 hover:text-brand-300 underline-offset-4 hover:underline p-0 h-auto",
          }[variant],
          {
            sm: "h-8 px-3 text-xs",
            md: "h-10 px-4 text-sm",
            lg: "h-12 px-6 text-base",
          }[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
