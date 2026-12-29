"use client";

import { useState } from "react";
import { useJobsStore } from "@/store/useJobsStore";
import { FUNCTION_LABELS } from "@/lib/extract";
import { COUNTRY_FILTER_OPTIONS, SUGGESTED_CITIES } from "@/lib/locations";
import { countActiveFilters } from "@/lib/filters";
import { cn } from "@/lib/cn";
import { FIELD } from "@/components/ui/field";
import type { YoeBucket, JobType, WorkMode, WorkAuthorization } from "@/lib/types";

const YOE_OPTIONS: { label: string; value: YoeBucket | "any" }[] = [
  { label: "Any", value: "any" },
  { label: "0-3 yrs", value: "0-3" },
  { label: "3-5 yrs", value: "3-5" },
  { label: "5-10 yrs", value: "5-10" },
  { label: "10+ yrs", value: "10+" },
];

const JOB_TYPE_OPTIONS: { label: string; value: JobType | "any" }[] = [
  { label: "Any", value: "any" },
  { label: "Full-time", value: "FT" },
  { label: "Part-time", value: "PT" },
  { label: "Internship", value: "Internship" },
];

const WORK_MODE_OPTIONS: { label: string; value: WorkMode | "any" }[] = [
  { label: "Any", value: "any" },
  { label: "In-person", value: "in-person" },
  { label: "Hybrid", value: "hybrid" },
  { label: "Remote", value: "remote" },
];

const WORK_AUTHORIZATION_OPTIONS: { label: string; value: WorkAuthorization | "any" }[] = [
  { label: "Any", value: "any" },
  { label: "Citizenship Required", value: "Citizenship Required" },
  { label: "No Sponsorship", value: "No Sponsorship" },
  { label: "Sponsorship Available", value: "Sponsorship Available" },
  { label: "n/a", value: "n/a" },
];

function Section({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-drawer-edge px-4 py-2.5 first:border-t-0">
      <label htmlFor={htmlFor} className="label-caps mb-1.5 block text-lume-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

/** The determination rail. Every filter stays visible while the sheet is being
 *  scanned — the filter set is the instrument, not a drawer you open and close. */
export function FiltersBar() {
  const [openOnMobile, setOpenOnMobile] = useState(false);
  const { filters, sources, setFilters, clearFilters, savedOnly, appliedOnly } = useJobsStore();
  const activeCount = countActiveFilters(filters) + Number(savedOnly) + Number(appliedOnly);
  const industries = Array.from(new Set(sources.map((s) => s.industry).filter((i) => i !== "any"))).sort();
  const usOnly = filters.locationCountry !== "United States";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenOnMobile((v) => !v)}
        aria-expanded={openOnMobile}
        aria-controls="determination-rail"
        className="label-caps step-2 mb-3 flex w-full items-center justify-between border border-drawer-edge bg-drawer px-4 py-3 text-lume transition-colors hover:border-lume-muted lg:hidden"
      >
        <span>
          Filters{activeCount > 0 && <span className="text-lume-muted"> · {activeCount} on</span>}
        </span>
        <span className="text-lume-muted">{openOnMobile ? "Hide" : "Show"}</span>
      </button>

      <aside
        id="determination-rail"
        className={cn(
          "border border-drawer-edge bg-drawer",
          "lg:sticky lg:top-5 lg:max-h-[calc(100vh-3rem)] lg:w-[260px] lg:shrink-0 lg:self-start lg:overflow-y-auto",
          !openOnMobile && "hidden lg:block"
        )}
      >
        <div className="flex min-h-11 items-center justify-between gap-2 border-b border-drawer-edge pl-4 pr-2">
          <h2 className="label-caps text-lume">
            Filters{activeCount > 0 && <span className="text-lume-muted"> · {activeCount} on</span>}
          </h2>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="label-caps step-2 px-2 py-2 text-lume-muted underline decoration-drawer-edge transition-colors hover:text-lume"
            >
              Clear filters
            </button>
          )}
        </div>

        <Section label="Search" htmlFor="filter-search">
          <input
            id="filter-search"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            placeholder="Company or role"
            className={FIELD}
          />
        </Section>

        <Section label="Location" htmlFor="filter-country">
          <select
            id="filter-country"
            value={filters.locationCountry}
            onChange={(e) => setFilters({ locationCountry: e.target.value, locationCity: "" })}
            className={FIELD}
          >
            {COUNTRY_FILTER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <input
            value={filters.locationCity}
            onChange={(e) => setFilters({ locationCity: e.target.value })}
            placeholder="City or state"
            aria-label="City or state"
            className={cn(FIELD, "mt-1.5")}
          />
          {SUGGESTED_CITIES[filters.locationCountry] && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {SUGGESTED_CITIES[filters.locationCountry].map((city) => {
                const on = filters.locationCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilters({ locationCity: on ? "" : city })}
                    className={cn(
                      "label-caps step-2 border px-1.5 py-1 transition-colors",
                      on
                        ? "border-locality-lit bg-locality-lit/15 text-locality-lit"
                        : "border-drawer-edge text-lume-muted hover:text-lume"
                    )}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          )}
        </Section>

        <Section label="Function" htmlFor="filter-function">
          <select
            id="filter-function"
            value={filters.function}
            onChange={(e) => setFilters({ function: e.target.value })}
            className={FIELD}
          >
            <option value="any">Any function</option>
            {FUNCTION_LABELS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Section>

        <Section label="Years of experience" htmlFor="filter-yoe">
          <select
            id="filter-yoe"
            value={filters.yearsExperience}
            onChange={(e) => setFilters({ yearsExperience: e.target.value as YoeBucket | "any" })}
            className={FIELD}
          >
            {YOE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Section>

        <Section label="Job type" htmlFor="filter-jobtype">
          <select
            id="filter-jobtype"
            value={filters.jobType}
            onChange={(e) => setFilters({ jobType: e.target.value as JobType | "any" })}
            className={FIELD}
          >
            {JOB_TYPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Section>

        <Section label="Work mode" htmlFor="filter-workmode">
          <select
            id="filter-workmode"
            value={filters.workMode}
            onChange={(e) => setFilters({ workMode: e.target.value as WorkMode | "any" })}
            className={FIELD}
          >
            {WORK_MODE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Section>

        <Section label="Work authorization" htmlFor="filter-workauth">
          <select
            id="filter-workauth"
            value={filters.workAuthorization}
            onChange={(e) => setFilters({ workAuthorization: e.target.value as WorkAuthorization | "any" })}
            disabled={usOnly}
            aria-describedby={usOnly ? "workauth-note" : undefined}
            className={cn(FIELD, "disabled:cursor-not-allowed disabled:opacity-40")}
          >
            {WORK_AUTHORIZATION_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {usOnly && (
            <p id="workauth-note" className="mt-2 text-xs leading-snug text-lume-muted">
              Inferred for US postings only. Set Location to United States to use this filter.
            </p>
          )}
        </Section>

        <Section label="Industry" htmlFor="filter-industry">
          <select
            id="filter-industry"
            value={filters.industry}
            onChange={(e) => setFilters({ industry: e.target.value })}
            className={FIELD}
          >
            <option value="any">Any industry</option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </Section>
      </aside>
    </>
  );
}
