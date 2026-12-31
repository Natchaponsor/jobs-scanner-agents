"use client";

import { useJobsStore } from "@/store/useJobsStore";
import { Segmented } from "@/components/ui/Segmented";
import { cn } from "@/lib/cn";

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "label-caps step-2 border px-3 py-2 transition-colors",
        on ? "border-stock bg-stock text-cabinet" : "border-drawer-edge text-lume-muted hover:text-lume"
      )}
    >
      {children}
    </button>
  );
}

export function Toolbar({ resultCount, totalCount }: { resultCount: number; totalCount: number }) {
  const { sortBy, setSortBy, savedOnly, setSavedOnly, appliedOnly, setAppliedOnly, perPage, setPerPage } =
    useJobsStore();

  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-baseline gap-3">
        <p className="label-caps text-lume">
          <span className="field-num text-sm text-lume">{resultCount.toLocaleString()}</span>
          {resultCount < totalCount && <> of {totalCount.toLocaleString()}</>} roles showing
        </p>
        <p className="hidden text-xs text-lume-muted lg:block">
          Click the sheet to sweep it — <span className="field-num">j k</span> move ·{" "}
          <span className="field-num">s</span> keep · <span className="field-num">o</span> apply
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          value={sortBy}
          onChange={setSortBy}
          options={[
            { label: "Newest", value: "newest" },
            { label: "Company", value: "company" },
          ]}
        />
        <Toggle on={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>
          Saved only
        </Toggle>
        <Toggle on={appliedOnly} onClick={() => setAppliedOnly(!appliedOnly)}>
          Applied only
        </Toggle>
        <label className="sr-only" htmlFor="per-page">
          Roles per page
        </label>
        <select
          id="per-page"
          value={perPage}
          onChange={(e) => setPerPage(Number(e.target.value) as 20 | 50 | 100)}
          className="label-caps step-2 h-[34px] border border-drawer-edge bg-cabinet px-2 text-lume transition-colors hover:border-lume-muted"
        >
          <option value={20}>20 / page</option>
          <option value={50}>50 / page</option>
          <option value={100}>100 / page</option>
        </select>
      </div>
    </div>
  );
}
