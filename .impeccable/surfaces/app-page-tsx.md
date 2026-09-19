---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx","app/globals.css","components/dashboard/JobsTable.tsx","components/dashboard/FiltersBar.tsx","components/dashboard/Toolbar.tsx","components/shell/NavBar.tsx","components/shell/AppShell.tsx","components/shell/Footer.tsx","components/shell/FeedbackButton.tsx"]
---

# Dashboard surface brief

## Scope

The `/` route and the shell it sits in: `app/page.tsx`, `app/layout.tsx`,
`app/globals.css`, `components/dashboard/*`, `components/shell/*`,
`components/ui/*`. `/sources` is out of scope as a design surface but consumes
`Card`, `Badge` and `Button`; it must keep building and rendering.

Visitor mode: **Operate**. The user completes a triage pass; expression may
never obscure the task, the state, or a familiar affordance.

## Audience and job

One person, alone at a laptop, working down hundreds of near-identical rows and
rejecting most in under a second. The job on this surface is triaging newly
discovered listings. Saved and applied tracking is a byproduct of that pass and
recedes accordingly.

Constraints that bind the design: Next 16 / React 19, Tailwind v4 `@theme`
tokens only, `next/font` self-hosted, `lucide-react`, no new heavy
dependencies, CSS or WAAPI motion only, zustand + localStorage with an SSR
hydration guard, no runtime third-party requests. Craft-floor accessibility:
contrast, visible focus, keyboard paths, `prefers-reduced-motion`.

States the surface must carry: first-run empty, scanning (up to ~70s), syncing,
populated at 3,000+ rows paginated 20/50/100, clustered multi-role companies
beside single inline rows, per-source failure lists for both scan and sync.

## Direction contract

**THESIS.** A posting is a specimen: collected from a named locality, labelled
with what could be determined and what could not, then retained or released.
This surface refuses the arrangement the category always ships — four stat
tiles stacked over a zebra-striped table with a blue primary button — and makes
the row itself a determination label. What the extractor could not determine is
shown as an empty ruled slot, never hidden, because honest reporting of limits
is a product principle rather than a detail.

**OWN-WORLD.** Cabinet lacquer ground `#151a18` with drawer-felt `#1d2320`;
bone card stock `#e8eae4` for every label surface; ink `#171c1a`; determination
red `#b4261e` reserved for retention and type; collecting-locality teal
`#1f5f5a` for provenance; indeterminate gray `#8a9490` for what could not be
read. Archivo carries labels and data with tabular figures, Archivo Narrow the
column heads in caps; Spline Sans Mono only for source and adapter
identifiers. Hairline rules, punched retention holes, no rounded cards, no
shadows, no gradients. Recognizable with all content removed by the ruled label
grid, the punch column, and the red determination edge.

**STORY.** The user understands within one viewport that every row states where
it came from and how much of it is known; believes the tool is honest because
absence is visible rather than papered over; and acts by sweeping the sheet with
the keyboard, retaining a few and releasing the rest.

**FIRST VIEWPORT.** At 1440: a cabinet header line carrying the stamped
wordmark left and the two scan actions right, with last-scan and last-sync
times set beneath them; under it a single ruled accession strip holding the
four counts as label fields, not cards. A 260px determination rail pinned left
holds all nine filters, visible while scanning. The sheet begins by y≈300 and
owns everything below the fold: rows as determination labels, company as
collecting locality in narrow caps, role as the determination, then
fixed-position fields for function, location, years, work authorisation,
accession date and source adapter. The punched retention hole sits at each
row's left edge. The primary action, "Scan now", sits top right on the header
line.

**FORM.** The Specimen Sheet, candidate 6 of 7 on the grounded list, assigned
by the roll. Seed key `c001ded1`. Code-led: no image generation exists in this
session, so ambition is carried by this contract and audited in behavior.
Raises, each named for the declined challenger that donated it: from the
acetate tab board, ply is the only rank — elevation encodes exactly one thing,
the focused specimen, and every state change steps in two frames at 90ms with
no easing anywhere; from the leather reading shelf, the row is the object you
handle, with no separate action gutter; from the cyclorama, no state is carried
by colour alone, the determination red always doubled by a punched mark or a
word; from the industrial quote grammar, every control carries its word and no
affordance is icon-only.

Signature interaction: the determination sweep. `j`/`k` move a loupe band down
the sheet; the focused specimen lifts to full determination, expanding its raw
location string and inferred fields inline while neighbours stay compressed.
`s` retains, `x` releases, `o` opens. Motion grammar: two-frame steps at 90ms,
never easing, honoring `prefers-reduced-motion`.

**FINISH.** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

None blocking. `/sources` inherits the label grammar in a later pass if the
user wants it.
