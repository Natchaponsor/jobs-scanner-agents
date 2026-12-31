import { cn } from "@/lib/cn";

interface SegmentedProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: { label: string; value: T }[];
  className?: string;
}

export function Segmented<T extends string>({ value, onChange, options, className }: SegmentedProps<T>) {
  return (
    <div className={cn("inline-flex items-center border border-drawer-edge", className)}>
      {options.map((opt, i) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className={cn(
            "label-caps step-2 px-3 py-2 transition-colors",
            i > 0 && "border-l border-drawer-edge",
            value === opt.value ? "bg-stock text-cabinet" : "text-lume-muted hover:text-lume"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
