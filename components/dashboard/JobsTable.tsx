"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/cn";
import { locationLabel } from "@/lib/format";
import { resolveLoupe, stepLine, summarizeField, summarizeLocations } from "@/lib/sheet";
import type { LoupePosition } from "@/lib/sheet";
import { useJobsStore } from "@/store/useJobsStore";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Job } from "@/lib/types";

interface CompanyGroup {
  company: string;
  jobs: Job[];
}

/** Stable group-by: a company's position in the list is set by its first occurrence, so
 *  sorting by "Newest" still clusters correctly whenever a company's roles were discovered
 *  together (the common case), and sorting by "Company" clusters them perfectly every time. */
function groupByCompany(jobs: Job[]): CompanyGroup[] {
  const order: string[] = [];
  const byCompany = new Map<string, Job[]>();
  for (const job of jobs) {
    if (!byCompany.has(job.sourceName)) {
      byCompany.set(job.sourceName, []);
      order.push(job.sourceName);
    }
    byCompany.get(job.sourceName)!.push(job);
  }
  return order.map((company) => ({ company, jobs: byCompany.get(company)! }));
}

/** A field the extractor could not determine is shown as a ruled empty slot, never
 *  omitted and never quietly filled with a guess. */
function Field({ value, className }: { value: string | null; className?: string }) {
  if (!value) {
    return (
      <span className="slot-empty block pt-2" role="img" aria-label="not determined">
        <span className="sr-only">Not determined</span>
      </span>
    );
  }
  return <span className={cn("block text-[13px] leading-snug text-ink-muted", className)}>{value}</span>;
}

function determinedYoe(job: Job) {
  return job.yearsExperience === "not-specified" ? null : `${job.yearsExperience} yrs`;
}
function determinedAuth(job: Job) {
  return job.workAuthorization === "n/a" ? null : job.workAuthorization;
}
function determinedFunction(job: Job) {
  return !job.function || job.function === "Other" ? null : job.function;
}
function determinedLocation(job: Job) {
  const label = locationLabel(job);
  return label === "Not specified" ? null : label;
}
function foundLabel(job: Job) {
  return format(new Date(job.discoveredAt), "MMM d");
}
function determinedMode(job: Job) {
  return job.workMode === "not-specified" ? null : job.workMode;
}

/** The retention mark: a hole punched through the sheet. Never the only carrier of
 *  the state — the row spells "Saved" beside the role. The hole stays 18px; the
 *  button around it is larger so it can be hit, more so on the touch cards. */
function Punch({ job, roomy }: { job: Job; roomy?: boolean }) {
  const toggleSaved = useJobsStore((s) => s.toggleSaved);
  return (
    <button
      type="button"
      onClick={() => toggleSaved(job.id)}
      aria-pressed={job.saved}
      aria-label={job.saved ? `Remove ${job.roleTitle} from saved` : `Save ${job.roleTitle}`}
      title={job.saved ? "Saved — click to remove" : "Save this role"}
      className={cn(
        "group/punch grid place-items-center rounded-full",
        roomy ? "-m-[11px] size-10" : "-m-[3px] size-6"
      )}
    >
      <span
        className={cn(
          "step-2 block size-[18px] rounded-full border-2 transition-colors",
          job.saved
            ? "border-determination bg-cabinet"
            : "border-indet bg-transparent group-hover/punch:border-ink"
        )}
      />
    </button>
  );
}

function StatusPlate({ job, onUndoApplied }: { job: Job; onUndoApplied: (id: string) => void }) {
  if (job.applied) {
    return (
      <>
        <span className="label-caps border border-locality/50 px-1.5 py-1 text-locality">
          Applied{job.appliedAt ? ` ${format(new Date(job.appliedAt), "MMM d")}` : ""}
        </span>
        <button
          type="button"
          onClick={() => onUndoApplied(job.id)}
          aria-label={`Undo applied for ${job.roleTitle}`}
          className="label-caps step-2 min-h-6 px-1.5 text-ink-muted underline decoration-rule transition-colors hover:text-ink"
        >
          Undo
        </button>
      </>
    );
  }
  if (job.saved) {
    return (
      <span className="label-caps border border-determination/50 px-1.5 py-1 text-determination">Saved</span>
    );
  }
  return null;
}

/** The focused specimen's full determination. Rendered identically in the table's
 *  expansion row and inside a focused card, so the sweep's promise holds at every
 *  width where the hint appears. */
function DeterminationPanel({ job }: { job: Job }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-2 border-t border-rule pt-3 sm:grid-cols-4">
      <div>
        <dt className="label-caps text-indet">Raw location</dt>
        <dd className="field-mono mt-1 text-xs text-ink-muted">
          {job.locationRaw || <span className="slot-empty block pt-1.5" />}
        </dd>
      </div>
      <div>
        <dt className="label-caps text-indet">Industry</dt>
        <dd className="mt-1 text-[13px] text-ink-muted">
          {job.industry && job.industry !== "any" ? job.industry : <span className="slot-empty block pt-1.5" />}
        </dd>
      </div>
      <div>
        <dt className="label-caps text-indet">Work mode</dt>
        <dd className="mt-1 text-[13px] text-ink-muted">
          {determinedMode(job) ?? <span className="slot-empty block pt-1.5" />}
        </dd>
      </div>
      <div>
        <dt className="label-caps text-indet">Collected from</dt>
        <dd className="mt-1 text-[13px] text-locality">
          {job.sourceType === "social" ? "Community feed" : "Company career site"}
        </dd>
      </div>
    </dl>
  );
}

type Line =
  | { kind: "job"; key: string; job: Job; number: number | null; nested: boolean }
  | { kind: "cluster"; key: string; group: CompanyGroup; number: number }
  | { kind: "boundary"; key: string };

function isToday(iso: string) {
  return new Date(iso).toDateString() === new Date().toDateString();
}

function lineIsToday(line: Line): boolean {
  if (line.kind === "job") return isToday(line.job.discoveredAt);
  if (line.kind === "cluster") return line.group.jobs.some((j) => isToday(j.discoveredAt));
  return false;
}

const CELL = "px-2.5 py-3 align-top";

export function JobsTable({
  jobs,
  startIndex,
  totalCollected,
}: {
  jobs: Job[];
  startIndex: number;
  /** Nothing collected yet and nothing matching are different problems with
   *  different recoveries, and the sheet says which one it is. */
  totalCollected: number;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [position, setPosition] = useState<LoupePosition | null>(null);
  const markApplied = useJobsStore((s) => s.markApplied);
  const toggleSaved = useJobsStore((s) => s.toggleSaved);
  const unmarkApplied = useJobsStore((s) => s.unmarkApplied);
  const clearFilters = useJobsStore((s) => s.clearFilters);
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLTableRowElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const groups = useMemo(() => groupByCompany(jobs), [jobs]);

  const lines = useMemo<Line[]>(() => {
    const out: Line[] = [];
    groups.forEach((group, gi) => {
      const number = startIndex + gi + 1;
      if (group.jobs.length === 1) {
        out.push({ kind: "job", key: group.jobs[0].id, job: group.jobs[0], number, nested: false });
        return;
      }
      out.push({ kind: "cluster", key: `cluster:${group.company}`, group, number });
      if (expanded.has(group.company)) {
        for (const job of group.jobs) {
          out.push({ kind: "job", key: job.id, job, number: null, nested: true });
        }
      }
    });
    // One ruled cut between what arrived today and everything older: the primary
    // job on this surface is triaging new listings, and the sheet has to say where
    // today ends. Worded, never carried by colour.
    const firstOlder = out.findIndex((l) => !lineIsToday(l));
    if (firstOlder > 0) {
      out.splice(firstOlder, 0, { kind: "boundary", key: "boundary:older" });
    }
    return out;
  }, [groups, expanded, startIndex]);

  // Resolved during render: the sheet can change under the loupe (a filter, a
  // collapsed group) and it must never point past the last line or at the cut.
  const focus = resolveLoupe(lines, position);

  const toggle = useCallback((company: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(company)) next.delete(company);
      else next.add(company);
      return next;
    });
  }, []);

  const scrollToLoupe = useRef(false);

  const move = useCallback(
    (direction: 1 | -1) => {
      const index = stepLine(lines, focus, direction);
      if (index < 0 || !lines[index]) return;
      scrollToLoupe.current = true;
      setPosition({ key: lines[index].key, index });
      // A control left focused in the old row would keep answering Enter.
      containerRef.current?.focus({ preventScroll: true });
    },
    [lines, focus]
  );

  // Tabbing to a control brings the loupe with it, so the marked row and the row being
  // operated are always the same one. Keyboard only: moving it on a mouse press would
  // reflow the sheet under the pointer before the click lands.
  const onLineFocus = useCallback(
    (e: React.FocusEvent, index: number) => {
      if (e.target.matches(":focus-visible")) setPosition({ key: lines[index].key, index });
    },
    [lines]
  );

  const undoApplied = useCallback(
    (id: string) => {
      unmarkApplied(id);
      // The Undo control leaves with the plate; keep the keyboard on the sheet.
      containerRef.current?.focus({ preventScroll: true });
    },
    [unmarkApplied]
  );

  // The determination sweep: j/k walk the sheet, s keeps, o opens.
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      // Enter and Space belong to whichever control has focus.
      if ((k === "Enter" || k === " ") && e.target !== e.currentTarget) return;

      if (k === "j" || k === "ArrowDown") {
        e.preventDefault();
        move(1);
        return;
      }
      if (k === "k" || k === "ArrowUp") {
        e.preventDefault();
        move(-1);
        return;
      }

      const line = lines[focus];
      if (line?.kind === "job") {
        if (k === "s") {
          e.preventDefault();
          toggleSaved(line.job.id);
        } else if (k === "x") {
          e.preventDefault();
          if (line.job.saved) toggleSaved(line.job.id);
        } else if (k === "o" || k === "Enter") {
          e.preventDefault();
          markApplied(line.job.id);
          window.open(line.job.url, "_blank", "noopener,noreferrer");
        }
      } else if (line?.kind === "cluster" && (k === "Enter" || k === " ")) {
        e.preventDefault();
        toggle(line.group.company);
      }
    },
    [lines, focus, move, toggleSaved, markApplied, toggle]
  );

  // Only a swept loupe scrolls; a click or a filter change must not yank the page.
  // The table and the cards are both mounted and the hidden one ignores the call.
  useEffect(() => {
    if (!scrollToLoupe.current) return;
    scrollToLoupe.current = false;
    rowRefs.current[focus]?.scrollIntoView({ block: "nearest" });
    cardRefs.current[focus]?.scrollIntoView({ block: "nearest" });
  }, [focus]);

  if (jobs.length === 0) {
    return totalCollected === 0 ? (
      <EmptyState
        title="Nothing collected yet"
        subtitle="Run a scan to collect openings from every source you have enabled, or pull the daily GitHub snapshot. Nothing runs on a schedule here."
      />
    ) : (
      <EmptyState
        title="No roles match these filters"
        subtitle="Location, function and years of experience narrow the sheet hardest."
        action={
          <Button variant="sheet" onClick={clearFilters}>
            Clear filters
          </Button>
        }
      />
    );
  }

  return (
    <div
      ref={containerRef}
      role="group"
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label="Collected roles. Press j and k to move, s to save, o to open the posting and mark it applied."
      className="on-stock border border-rule bg-stock focus-visible:outline-2 focus-visible:outline-determination-lit"
    >
      <div className="xl:hidden">
        {lines.map((line, i) => {
          const focused = i === focus;
          if (line.kind === "cluster") {
            const { group, number } = line;
            const isOpen = expanded.has(group.company);
            return (
              <div
                key={line.key}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                onClick={() => setPosition({ key: line.key, index: i })}
                onFocus={(e) => onLineFocus(e, i)}
                className={cn(
                  "step-2 p-3 transition-colors",
                  focused ? "border-y-2 border-determination bg-white" : "border-b border-rule"
                )}
              >
                <div className="flex items-baseline gap-2">
                  <span className="field-num text-xs text-indet">{number}</span>
                  <button type="button" onClick={() => toggle(group.company)} aria-expanded={isOpen} className="text-left">
                    <span className="font-narrow block text-[15px] font-bold uppercase tracking-[0.06em] text-ink">
                      {group.company}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-ink-muted">
                      <span className="field-num">{group.jobs.length}</span> roles ·{" "}
                      <span className="underline decoration-rule">{isOpen ? "Hide roles" : "Show roles"}</span>
                    </span>
                  </button>
                </div>
              </div>
            );
          }
          if (line.kind === "boundary") {
            return (
              <div
                key={line.key}
                className="label-caps border-y border-rule bg-stock-dim px-3 py-2 text-ink-muted"
              >
                Discovered before today
              </div>
            );
          }
          const { job, number, nested } = line;
          return (
            <div
              key={line.key}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onClick={() => setPosition({ key: line.key, index: i })}
                onFocus={(e) => onLineFocus(e, i)}
              className={cn(
                "step-2 p-3 transition-colors md:py-2.5",
                nested && !focused && "bg-stock-dim/50",
                nested && "pl-6",
                focused ? "border-y-2 border-determination bg-white" : "border-b border-rule"
              )}
            >
              <div className="flex items-start gap-2.5">
                <span className="pt-0.5">
                  <Punch job={job} roomy />
                </span>
                <span className="field-num pt-0.5 text-xs text-indet">{number ?? ""}</span>
                <span className="min-w-0 flex-1">
                  {!nested && (
                    <span className="font-narrow block text-[15px] font-bold uppercase tracking-[0.06em] text-ink">
                      {job.sourceName}
                    </span>
                  )}
                  <span className="mt-0.5 block text-[13px] leading-snug text-ink">{job.roleTitle}</span>
                </span>
              </div>

              <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-rule pt-2 md:grid-cols-4">
                <div>
                  <dt className="label-caps text-indet">Function</dt>
                  <dd className="mt-0.5">
                    <Field value={determinedFunction(job)} />
                  </dd>
                </div>
                <div>
                  <dt className="label-caps text-indet">Location</dt>
                  <dd className="mt-0.5">
                    <Field value={determinedLocation(job)} />
                  </dd>
                </div>
                <div>
                  <dt className="label-caps text-indet">Exp.</dt>
                  <dd className="mt-0.5">
                    <Field value={determinedYoe(job)} className="field-num text-xs" />
                  </dd>
                </div>
                <div>
                  <dt className="label-caps text-indet">Work auth.</dt>
                  <dd className="mt-0.5">
                    <Field value={determinedAuth(job)} />
                  </dd>
                </div>
              </dl>

              {focused && (
                <div className="mt-2.5">
                  <DeterminationPanel job={job} />
                </div>
              )}

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <span className="field-num text-xs text-indet">
                    {format(new Date(job.discoveredAt), "MMM d")}
                  </span>
                  <StatusPlate job={job} onUndoApplied={undoApplied} />
                </span>
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => markApplied(job.id)}
                  title="Open the posting and mark it applied"
                  aria-label={`Open ${job.roleTitle} and mark it applied`}
                  className="label-caps step-2 inline-flex items-center border border-ink-muted px-3 py-2.5 text-ink transition-colors hover:bg-ink hover:text-stock"
                >
                  Apply
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden overflow-x-auto xl:block">
      <table className="w-full min-w-[940px] table-fixed border-collapse text-left min-[1400px]:min-w-[980px]">
        <colgroup>
          <col className="w-[36px]" />
          <col className="w-[32px]" />
          <col />
          <col className="w-[112px] min-[1400px]:w-[124px]" />
          <col className="w-[140px] min-[1400px]:w-[156px]" />
          <col className="w-[64px]" />
          <col className="w-[112px] min-[1400px]:w-[120px]" />
          <col className="w-[72px] min-[1400px]:w-[80px]" />
          <col className="w-[72px] min-[1400px]:w-[76px]" />
        </colgroup>
        <thead>
          <tr className="border-b border-rule bg-stock-dim">
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              <span title="Save a role by punching its hole">Keep</span>
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              No.
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              Company / Role
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              Function
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              Location
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              Exp.
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              Work auth.
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-ink-muted")}>
              Found
            </th>
            <th scope="col" className={cn(CELL, "label-caps text-right text-ink-muted")}>
              Apply
            </th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line, i) => {
            const focused = i === focus;

            if (line.kind === "cluster") {
              const { group, number } = line;
              const isOpen = expanded.has(group.company);
              return (
                <tr
                  key={line.key}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  onClick={() => setPosition({ key: line.key, index: i })}
                onFocus={(e) => onLineFocus(e, i)}
                  className={cn(
                    "step-2 border-b border-rule transition-colors last:border-b-0",
                    focused
                      ? "bg-white [&>td]:border-y-2 [&>td]:border-determination"
                      : "hover:bg-stock-dim/60"
                  )}
                >
                  <td className={CELL} />
                  <td className={cn(CELL, "field-num text-xs text-indet")}>{number}</td>
                  <td className={CELL}>
                    <button
                      type="button"
                      onClick={() => toggle(group.company)}
                      aria-expanded={isOpen}
                      className="text-left"
                    >
                      <span className="font-narrow block text-[15px] font-bold uppercase tracking-[0.06em] text-ink">
                        {group.company}
                      </span>
                      <span className="mt-1 block text-[13px] text-ink-muted">
                        <span className="field-num">{group.jobs.length}</span> roles ·{" "}
                        <span className="underline decoration-rule">{isOpen ? "Hide roles" : "Show roles"}</span>
                      </span>
                    </button>
                  </td>
                  <td className={CELL}>
                    <Field value={summarizeField(group.jobs.map(determinedFunction))} />
                  </td>
                  <td className={CELL}>
                    <Field value={summarizeLocations(group.jobs.map(determinedLocation))} />
                  </td>
                  <td className={CELL}>
                    <Field value={summarizeField(group.jobs.map(determinedYoe))} className="field-num text-xs" />
                  </td>
                  <td className={CELL}>
                    <Field value={summarizeField(group.jobs.map(determinedAuth))} />
                  </td>
                  <td className={CELL}>
                    <Field value={summarizeField(group.jobs.map(foundLabel))} className="field-num text-xs text-indet" />
                  </td>
                  <td className={CELL} />
                </tr>
              );
            }

            if (line.kind === "boundary") {
              return (
                <tr key={line.key} className="border-y border-rule bg-stock-dim">
                  <td colSpan={9} className="label-caps px-2.5 py-2 text-ink-muted">
                    Discovered before today
                  </td>
                </tr>
              );
            }

            const { job, number, nested } = line;
            return (
              <Fragment key={line.key}>
                <tr
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  onClick={() => setPosition({ key: line.key, index: i })}
                onFocus={(e) => onLineFocus(e, i)}
                  className={cn(
                    "step-2 border-b border-rule transition-colors last:border-b-0",
                    nested && !focused && "bg-stock-dim/50",
                    focused
                      ? "bg-white [&>td]:border-t-2 [&>td]:border-determination"
                      : "hover:bg-stock-dim/60"
                  )}
                >
                  <td className={CELL}>
                    <Punch job={job} />
                  </td>
                  <td className={cn(CELL, "field-num text-xs text-indet")}>{number ?? ""}</td>
                  <td className={CELL}>
                    <div className={cn(nested && "border-l border-rule pl-3")}>
                      {!nested && (
                        <span className="font-narrow block text-[15px] font-bold uppercase tracking-[0.06em] text-ink">
                          {job.sourceName}
                        </span>
                      )}
                      <span className={cn("block text-[13px] leading-snug text-ink", !nested && "mt-1")}>
                        {job.roleTitle}
                      </span>
                      <span className="mt-1.5 flex flex-wrap items-center gap-1.5 empty:hidden">
                        <StatusPlate job={job} onUndoApplied={undoApplied} />
                      </span>
                    </div>
                  </td>
                  <td className={CELL}>
                    <Field value={determinedFunction(job)} />
                  </td>
                  <td className={CELL}>
                    <Field value={determinedLocation(job)} />
                  </td>
                  <td className={CELL}>
                    <Field value={determinedYoe(job)} className="field-num text-xs" />
                  </td>
                  <td className={CELL}>
                    <Field value={determinedAuth(job)} />
                  </td>
                  <td className={CELL}>
                    <Field
                      value={format(new Date(job.discoveredAt), "MMM d")}
                      className="field-num text-xs text-indet"
                    />
                  </td>
                  <td className={cn(CELL, "text-right")}>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => markApplied(job.id)}
                      title="Open the posting and mark it applied"
                      aria-label={`Open ${job.roleTitle} and mark it applied`}
                      className="label-caps step-2 inline-flex items-center border border-ink-muted px-2 py-1.5 text-ink transition-colors hover:bg-ink hover:text-stock"
                    >
                      Apply
                    </a>
                  </td>
                </tr>

                {/* Ply is the only rank: the focused specimen is the one thing that lifts,
                    and lifting is what opens its full determination. */}
                {focused && (
                  <tr className="bg-white [&>td]:border-b-2 [&>td]:border-determination">
                    <td />
                    <td />
                    <td colSpan={7} className="px-2.5 pb-4">
                      <DeterminationPanel job={job} />
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
}
