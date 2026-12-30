# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One user: the developer who owns this repository, job-hunting for full-time
early-career roles across the United States, United Kingdom, Singapore,
Thailand and the wider APAC region. There are no other audiences, no accounts,
no authentication, and no second person's data in the system.

The working situation is a focused sitting at a laptop: run `npm run dev`, open
the dashboard, trigger a scan or pull the daily snapshot, then work down the
results deciding what is worth opening. Roles get opened in new tabs, bookmarked,
and later marked applied. On the dashboard specifically the primary job is
**triaging new listings** — saved and applied tracking is a byproduct of that
pass, not the main event.

## Product Purpose

Collect full-time job postings directly from companies' own career sites and
public ATS APIs, normalize them into one filterable list, and let the user
decide quickly which ones are worth acting on. Success is a session where the
user gets from "hundreds of new postings" to "these few are worth opening"
without leaving the tool or losing track of what they already handled.

## Positioning

It reads the hiring companies' own sources rather than a job board. 102 default
company sources are configured, 65 of them live, across Greenhouse, Lever,
Ashby, Workday, SmartRecruiters, Oracle Fusion Recruiting Cloud, Amazon's own
API, Sea Group's recruiting API, Radancy/TalentBrew, SAP SuccessFactors, Phenom
People, Adobe Experience Manager, and hand-written HTML/hydration-state parsers.
One social source is wired up — the `SimplifyJobs/New-Grad-Positions` public
JSON feed — because it is a real structured API rather than a scrape, and it
alone attributes jobs to roughly 1,300 different real companies.

Two commitments follow from that and are load-bearing, not incidental:

- **Local-first with no backend.** No server database, no server-side user state.
  Every job record and saved/applied flag lives in that browser's IndexedDB, and
  every filter preference in its `localStorage`. This holds identically at `localhost:3002` and on a
  Vercel deployment.
- **No bot-mitigation bypass.** Sites behind Cloudflare, Akamai, PerimeterX,
  ALTCHA, Azure Front Door WAF or TLS-fingerprint blocking are left visibly
  unimplemented, each with its specific recorded reason, rather than faked or
  worked around.

Field extraction is regex and keyword rules, not an LLM, so a scan has no
per-run cost.

## Operating Context

- Runs locally via `npm run dev` on port 3002; optionally deployed to Vercel.
- "Scan now" is a live on-demand scan across every enabled source and has taken
  up to ~70 seconds in testing. `app/api/scan/route.ts` sets `maxDuration = 60`.
- "Sync GitHub snapshot" is a second, faster async action that fetches
  `data/jobs.json` from `raw.githubusercontent.com` and merges by job id,
  preserving existing saved/applied state. Postings the snapshot no longer lists
  are dropped unless they are saved or applied.
- A GitHub Actions workflow runs the same scan logic daily and commits the
  result to `data/jobs.json`. The repo must be public for the snapshot fetch to
  work.
- Results are exported to Excel from the top nav, reflecting whatever the
  current filters and sort are showing.
- Typical loaded volume is in the thousands of postings; the list is paginated
  at 20, 50 or 100 per page.

## Capabilities and Constraints

Confirmed functionality on the dashboard surface:

- Filters: country (US / UK / Singapore / Thailand / APAC / Any) plus a
  city-or-state text box with suggested-city chips per country; function (22
  labels); years of experience; job type; work mode; work authorization;
  industry (9 values); free-text search.
- The work-authorization filter has four buckets — Citizenship Required,
  No Sponsorship, Sponsorship Available, n/a — and disables itself for anything
  other than US jobs.
- Sort by newest or company. Saved-only and applied-only toggles. Adjustable
  page size.
- Multi-role clustering: a company with more than one matching role on the
  current page collapses into a single expandable row; a company with one match
  renders inline as a normal row. Both shapes coexist in the same table.
- Four summary counts: total tracked, discovered today, saved, applied.
- Partial-failure reporting: a per-source error list for the last scan and for
  the last snapshot sync.
- First-run state has zero jobs until the user scans or syncs.

Technical constraints that future work must preserve:

- Next.js 16 App Router, React 19, TypeScript.
- Tailwind v4 with design tokens declared in `app/globals.css` via `@theme`.
  No separate config file, no CSS-in-JS, no component library.
- Fonts through `next/font`, self-hosted at build time. No runtime third-party
  network requests of any kind.
- Icons from `lucide-react`.
- State in the existing `zustand` store at `store/useJobsStore.ts` with
  `localStorage` persistence, except jobs, which are too large for it and live in
  IndexedDB (`lib/jobsDb.ts`). A hydration guard is required: persisted state
  must not render during SSR.
- No new heavy dependencies. Animation via CSS or the Web Animations API.

## Brand Commitments

The product name **Jobs Scanner Agents** is fixed. Nothing else about the
identity is binding — the mark, logotype, palette and typefaces are all open.

Voice, as established in the existing footer and README: plain, specific, and
willing to state limitations directly.

## Evidence on Hand

- `README.md` — full feature inventory and a per-company adapter table with
  working / disabled-by-default / blocked status and the specific reason for
  each blocked source.
- `data/jobs.json` — a real committed scan snapshot, roughly 10MB, usable as
  seed data for populated states.
- 26 tests across `lib/extract.test.ts`, `lib/selectors.test.ts` and
  `lib/defaultSources.test.ts`, covering extraction and filtering logic only.

There are no customers, no testimonials, no pricing, no usage metrics, no team,
and no published roadmap. Future work must not fabricate any of these. There is
no landing page and nothing here is marketed to anyone.

## Product Principles

1. **Local-first is a promise, not a default.** Nothing about the interface may
   imply an account, a sync service, shared state, or data leaving the browser.
2. **Triage is the job.** The dashboard's first duty is getting the user from a
   large result set to a short list of roles worth opening.
3. **Report limits honestly.** Failed sources, unsupported sites and unknown
   field values are shown with their real reason rather than hidden or guessed.
4. **No per-run cost.** Extraction stays rule-based; nothing in the product may
   introduce a paid dependency on a per-scan basis.
5. **The companies' own sources are the point.** Coverage is described in terms
   of real, verified adapters, never inflated.

## Accessibility & Inclusion

No formal standard is being certified against — this is a single-user personal
tool. Contrast, visible focus states, keyboard reachability and
`prefers-reduced-motion` support are treated as craft requirements regardless.
