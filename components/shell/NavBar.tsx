"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useJobsStore } from "@/store/useJobsStore";
import { filterAndSortJobs } from "@/lib/selectors";
import { exportJobsToExcel } from "@/lib/excel";
import { FeedbackButton } from "./FeedbackButton";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/sources", label: "Scan sources" },
];

export function NavBar() {
  const pathname = usePathname();
  const { jobs, filters, sortBy, savedOnly, appliedOnly } = useJobsStore();

  const visibleJobs = useMemo(
    () => filterAndSortJobs(jobs, filters, { savedOnly, appliedOnly, sortBy }),
    [jobs, filters, savedOnly, appliedOnly, sortBy]
  );

  return (
    <header className="border-b border-drawer-edge bg-drawer">
      <div className="mx-auto flex w-full max-w-[1460px] flex-col items-stretch justify-between gap-0 px-4 sm:flex-row sm:gap-4 sm:px-6">
        {/* The mark is a stamp, not a logo: a ruled plate with the name struck into it. */}
        <Link
          href="/"
          className="group flex items-center py-3 sm:py-3"
          aria-label="Jobs Scanner Agents — dashboard"
        >
          <span className="border border-lume-muted px-2.5 py-1.5 step-2 transition-colors group-hover:border-lume">
            <span className="label-caps block text-lume">Jobs Scanner Agents</span>
          </span>
        </Link>

        <nav className="-mx-4 flex min-h-11 items-stretch border-t border-drawer-edge sm:mx-0 sm:border-t-0">
          <Link
            href={LINKS[0].href}
            aria-current={pathname === LINKS[0].href ? "page" : undefined}
            className={cn(
              "label-caps step-2 flex items-center border-l border-drawer-edge px-4 transition-colors",
              pathname === LINKS[0].href ? "bg-stock text-cabinet" : "text-lume-muted hover:text-lume"
            )}
          >
            {LINKS[0].label}
          </Link>

          {pathname === "/" && (
            <button
              type="button"
              onClick={() => exportJobsToExcel(visibleJobs)}
              disabled={visibleJobs.length === 0}
              title="Export the roles currently showing to an Excel file"
              className="label-caps step-2 flex items-center border-l border-drawer-edge px-4 text-lume-muted transition-colors hover:text-lume disabled:cursor-not-allowed disabled:opacity-40"
            >
              Export
            </button>
          )}

          <Link
            href={LINKS[1].href}
            aria-current={pathname === LINKS[1].href ? "page" : undefined}
            className={cn(
              "label-caps step-2 flex items-center border-l border-drawer-edge px-4 transition-colors",
              pathname === LINKS[1].href ? "bg-stock text-cabinet" : "text-lume-muted hover:text-lume"
            )}
          >
            {LINKS[1].label}
          </Link>

          <FeedbackButton />
        </nav>
      </div>
    </header>
  );
}
