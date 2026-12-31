import type { ReactNode } from "react";

/** The sheet's structure stays visible when there is nothing on it: ruled empty
 *  slots, not a dashed placeholder box. Absence is shown, never hidden. */
export function EmptyState({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="on-stock border border-rule bg-stock">
      <div className="px-6 py-12 text-center">
        <p className="font-narrow text-lg font-semibold tracking-tight text-ink">{title}</p>
        {subtitle && <p className="mx-auto mt-2 max-w-[62ch] text-sm text-ink-muted">{subtitle}</p>}
        {action && <div className="mt-5 flex justify-center">{action}</div>}
      </div>
      <div aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 border-t border-rule px-6 py-3.5">
            <span className="h-px w-5 bg-rule" />
            <span className="h-px w-40 bg-rule" />
            <span className="h-px w-24 bg-rule" />
            <span className="ml-auto h-px w-16 bg-rule" />
          </div>
        ))}
      </div>
    </div>
  );
}
