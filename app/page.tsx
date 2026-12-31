"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { useJobsStore } from "@/store/useJobsStore";
import { filterAndSortJobs } from "@/lib/selectors";
import { lastScanLabel, lastSyncLabel } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { FiltersBar } from "@/components/dashboard/FiltersBar";
import { Toolbar } from "@/components/dashboard/Toolbar";
import { JobsTable } from "@/components/dashboard/JobsTable";
import type { ScanRun } from "@/lib/types";

function isToday(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

/** Honest progress: the store reports no per-source position while a scan is in
 *  flight, so the surface reports the one real number it has — elapsed time —
 *  next to the measured worst case, and never a fake percentage. */
function Elapsed({ label }: { label: string }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const started = Date.now();
    const id = window.setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);
  const mm = Math.floor(seconds / 60);
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 border border-drawer-edge bg-drawer px-4 py-3">
      <span className="label-caps text-lume">{label}</span>
      <span className="field-num text-sm text-locality-lit" aria-live="polite">
        {mm}:{ss} elapsed
      </span>
      <span className="text-xs text-lume-muted">
        A full scan across every enabled source has taken up to 70 seconds.
      </span>
    </div>
  );
}

/** An errata slip: the sheet states what failed and why, rather than dropping it. */
function ErrorSlip({ run, kind }: { run: ScanRun; kind: string }) {
  return (
    <div className="mb-4 border border-determination-lit/60 bg-drawer">
      <p className="label-caps border-b border-determination-lit/60 bg-determination-lit/10 px-4 py-2 text-determination-lit">
        {run.errors.length} source{run.errors.length > 1 ? "s" : ""} failed on the last {kind}
      </p>
      <ul className="divide-y divide-drawer-edge">
        {run.errors.map((e) => (
          <li key={e.sourceName} className="px-4 py-2 text-xs">
            <span className="label-caps text-lume">{e.sourceName}</span>
            <span className="field-mono ml-2 text-lume-muted">{e.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The counts are a register line, not a headline. Only "Discovered today" is set
 *  at full strength, because new listings are what this surface is for. */
function Accession({
  label,
  value,
  index,
  lead,
}: {
  label: string;
  value: number;
  index: number;
  lead?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline gap-2 border-drawer-edge px-4 py-2.5",
        index >= 2 && "border-t sm:border-t-0",
        index % 2 === 1 && "border-l",
        index >= 1 && "sm:border-l"
      )}
    >
      <p className="label-caps text-lume-muted">{label}</p>
      <p
        className={cn(
          "field-num text-[13px]",
          lead ? "font-semibold text-lume" : "text-lume-muted"
        )}
      >
        {value.toLocaleString()}
      </p>
    </div>
  );
}

export default function DashboardPage() {
  const {
    jobs,
    filters,
    sortBy,
    savedOnly,
    appliedOnly,
    perPage,
    lastScanAt,
    lastScanRun,
    isScanning,
    lastSyncAt,
    lastSyncRun,
    isSyncing,
    hasHydrated,
    runScan,
    syncFromGithub,
  } = useJobsStore();
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => filterAndSortJobs(jobs, filters, { savedOnly, appliedOnly, sortBy }),
    [jobs, filters, savedOnly, appliedOnly, sortBy]
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, pageCount);
  const pageJobs = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const stats = {
    total: jobs.length,
    today: jobs.filter((j) => isToday(j.discoveredAt)).length,
    saved: jobs.filter((j) => j.saved).length,
    applied: jobs.filter((j) => j.applied).length,
  };

  if (!hasHydrated) {
    return (
      <div className="border border-drawer-edge bg-drawer px-4 py-3">
        <p className="label-caps text-lume-muted">Opening the drawer…</p>
      </div>
    );
  }

  return (
    <div>
      {/* Cabinet header: what this is, when it was last collected, and the two
          collecting actions. */}
      <header className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-drawer-edge pb-4">
        <div>
          <h1 className="font-narrow text-2xl font-bold uppercase tracking-[0.04em] text-lume">Job openings</h1>
          <p className="mt-1 max-w-[62ch] text-sm text-lume-muted">
            Full-time roles collected straight from companies&apos; own career sites and public APIs.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <p className="field-num text-xs text-lume-muted">
            {lastScanLabel(lastScanAt)} · {lastSyncLabel(lastSyncAt)}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => syncFromGithub()} disabled={isSyncing || isScanning}>
              {isSyncing ? "Syncing…" : "Sync GitHub snapshot"}
            </Button>
            <Button variant="primary" onClick={() => runScan()} disabled={isScanning || isSyncing}>
              {isScanning ? "Scanning…" : "Scan now"}
            </Button>
          </div>
        </div>
      </header>

      {/* Accession strip: the four counts as one ruled line of label fields. */}
      <div className="mb-4 grid grid-cols-2 border border-drawer-edge bg-drawer sm:grid-cols-4">
        <Accession label="Total tracked" value={stats.total} index={0} />
        <Accession label="Discovered today" value={stats.today} index={1} lead />
        <Accession label="Saved" value={stats.saved} index={2} />
        <Accession label="Applied" value={stats.applied} index={3} />
      </div>

      {isScanning && <Elapsed label="Scanning enabled sources" />}
      {isSyncing && !isScanning && <Elapsed label="Pulling the GitHub snapshot" />}

      {lastScanRun && lastScanRun.errors.length > 0 && <ErrorSlip run={lastScanRun} kind="scan" />}
      {lastSyncRun && lastSyncRun.errors.length > 0 && <ErrorSlip run={lastSyncRun} kind="GitHub snapshot" />}

      <div className="flex flex-col gap-4 lg:flex-row">
        <FiltersBar />

        <div className="min-w-0 flex-1">
          <Toolbar resultCount={filtered.length} totalCount={jobs.length} />
          <JobsTable jobs={pageJobs} startIndex={(currentPage - 1) * perPage} totalCollected={jobs.length} />

          {pageCount > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <Button variant="secondary" size="sm" disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)}>
                Previous
              </Button>
              <span className="field-num text-xs text-lume-muted">
                Page {currentPage} of {pageCount}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={currentPage >= pageCount}
                onClick={() => setPage(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
