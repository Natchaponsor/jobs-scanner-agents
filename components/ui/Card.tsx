import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** A drawer panel: square, hairline-edged, sitting on the cabinet ground.
 *  Never rounded and never shadowed — depth on this surface means exactly one
 *  thing, and it is reserved for the focused specimen. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("border border-drawer-edge bg-drawer p-5 sm:p-6", className)} {...props} />;
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex items-center justify-between gap-3", className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("font-narrow text-base font-semibold tracking-tight text-lume", className)} {...props} />;
}

export function CardSubtitle({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-lume-muted", className)} {...props} />;
}
