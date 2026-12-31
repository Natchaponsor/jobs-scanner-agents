import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "new" | "warn";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

/** A label plate: square, ruled, set in narrow caps. Sits on dark panels. */
const toneClasses: Record<Tone, string> = {
  neutral: "border-drawer-edge text-lume-muted",
  accent: "border-locality-lit/50 text-locality-lit",
  new: "border-locality-lit/50 text-locality-lit",
  warn: "border-determination-lit/50 text-determination-lit",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn("label-caps inline-flex items-center gap-1 border px-1.5 py-1", toneClasses[tone], className)}
      {...props}
    />
  );
}
