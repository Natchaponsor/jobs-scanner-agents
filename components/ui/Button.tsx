import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "sheet";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

/** Primary is card stock, not the determination red: red does exactly one job on
 *  this surface — marking what you keep — and a button is not a mark. */
const variantClasses: Record<Variant, string> = {
  primary: "bg-stock text-cabinet border border-stock hover:bg-white",
  secondary: "bg-transparent text-lume border border-drawer-edge hover:border-lume-muted",
  ghost: "bg-transparent text-lume-muted border border-transparent hover:text-lume",
  danger: "bg-transparent text-determination-lit border border-determination-lit/50 hover:border-determination-lit",
  /* The one variant for card stock ground; the rest are inked for the cabinet. */
  sheet: "bg-transparent text-ink border border-ink-muted hover:bg-ink hover:text-stock",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
};

export function Button({ className, variant = "secondary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-narrow font-semibold uppercase tracking-[0.08em]",
        "step-2 transition-colors",
        "disabled:opacity-40 disabled:pointer-events-none",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
