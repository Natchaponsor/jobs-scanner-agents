---
name: Jobs Scanner Agents
description: A specimen sheet for job postings — collected from a named locality, labelled with what could and could not be determined, then retained or released.
colors:
  cabinet: "#151a18"
  drawer: "#1d2320"
  drawer-edge: "#3a443f"
  stock: "#e8eae4"
  stock-dim: "#d7dbd3"
  rule: "#b9bfb4"
  ink: "#171c1a"
  ink-muted: "#454e49"
  indet: "#535c57"
  lume: "#e8eae4"
  lume-muted: "#8a948e"
  determination: "#b4261e"
  determination-lit: "#f0655a"
  locality: "#1f5f5a"
  locality-lit: "#5fb8b0"
typography:
  display:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  field:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.375
    fontFeature: "tnum 1, lnum 1, ss01 1"
  label:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.1em"
  mono:
    fontFamily: "Spline Sans Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
    fontFeature: "tabular-nums, lining-nums"
rounded:
  none: "0"
  punch: "9999px"
spacing:
  hair: "1px"
  xs: "4px"
  sm: "8px"
  cell-x: "10px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  xxl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.cabinet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.cabinet}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.lume}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-secondary-sm:
    backgroundColor: "transparent"
    textColor: "{colors.lume}"
    typography: "{typography.label}"
    padding: "0 12px"
    height: "32px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.lume-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.determination-lit}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  card:
    backgroundColor: "{colors.drawer}"
    textColor: "{colors.lume}"
    rounded: "{rounded.none}"
    padding: "20px"
  badge:
    backgroundColor: "transparent"
    textColor: "{colors.lume-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 6px"
  input-field:
    backgroundColor: "{colors.cabinet}"
    textColor: "{colors.lume}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 10px"
    height: "36px"
  segment-selected:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.cabinet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  segment-idle:
    backgroundColor: "transparent"
    textColor: "{colors.lume-muted}"
    typography: "{typography.label}"
    padding: "8px 12px"
  sheet:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  sheet-row-focused:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
  punch-saved:
    backgroundColor: "{colors.cabinet}"
    rounded: "{rounded.punch}"
    size: "18px"
  punch-idle:
    backgroundColor: "transparent"
    rounded: "{rounded.punch}"
    size: "18px"
  apply-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 8px"
---

# Design System: Jobs Scanner Agents

## Overview

**Creative North Star: "The Specimen Sheet"**

A posting is a specimen. It was collected from a named locality, it is labelled with what could be determined and what could not, and it is then retained or released. The interface is the sheet those labels are printed on and the cabinet the sheet lives in — not a dashboard, not a feed. The arrangement the category always ships (four stat tiles over a zebra-striped table with a blue primary button) is refused outright: the counts are a single ruled register line of label fields, and the row itself is the determination label.

The ground is dark because the use scene is one person, alone at a laptop in the evening, reading hundreds of near-identical lines and rejecting most in under a second. Every surface that carries a *label* — the sheet, the empty state, the focused row — is bone card stock on that dark ground, so the reading surface is the lit object in the drawer. Nothing is rounded, nothing is gradiented, nothing casts a decorative shadow. Rules are hairlines. The only circle in the system is the punched retention hole.

Honesty is the visual argument. A field the extractor could not determine renders as a short ruled slot at the field's own position — never omitted, never quietly guessed. That one rule does more work than any accent colour: it is why the sheet reads as a record rather than a pitch. Colour is rationed hard behind it. Determination red marks what you keep and nothing else; collecting-locality teal carries provenance and nothing else; neither is ever the sole carrier of a state, because every state is also spelled out in a word.

**Key Characteristics:**
- Dark cabinet ground; bone card stock for every label surface
- Ruled empty slots for undetermined fields, never omission
- Square corners, hairline rules, no shadows, no gradients
- Determination red for retention only; locality teal for provenance only
- Two-frame stepped motion at 90ms; nothing eases, nothing fades
- Archivo / Archivo Narrow / Spline Sans Mono, each with one job
- Every control carries its word; no icon-only affordances

## Colors

A lacquered dark cabinet holding bone-coloured card stock, with exactly two rationed signal hues — a determination red and a collecting-locality teal.

### Primary
- **Determination Red** (`#b4261e`): The retention mark and nothing else. It paints the punched hole's ring on a saved row, the "Saved" status plate, and the 2px loupe rules above and below the focused specimen. It is never used for a button, a link, a heading, or a general accent.
- **Determination Lit** (`#f0655a`): The same signal raised for dark ground — the focus-visible ring, the caret, errata-slip rules and text, and the `danger` button variant. Only where determination red would be illegible on cabinet.

### Secondary
- **Collecting Locality** (`#1f5f5a`): Provenance on card stock — the "Applied" status plate and the "Collected from" value in the determination panel.
- **Locality Lit** (`#5fb8b0`): Provenance on cabinet — the elapsed-time readout during a scan, the source-badge tone, the GitHub source link in the footer.

### Neutral
- **Cabinet Lacquer** (`#151a18`): The page ground and the drawer behind everything. Also the ink of text set on card stock buttons (primary button, selected segment, active nav tab) and the fill of a punched hole.
- **Drawer Felt** (`#1d2320`): Panel ground one step up from the cabinet — nav bar, footer, accession strip, determination rail, cards, slips.
- **Drawer Edge** (`#3a443f`): The universal hairline on dark ground. Set as the global default border colour, and as the scrollbar thumb.
- **Card Stock** (`#e8eae4`): Every label surface. The sheet, the empty state, the primary button face. Doubles as **Lume**, the default text colour on cabinet.
- **Stock Dim** (`#d7dbd3`): The one step down inside the sheet — the column-head band, the "Discovered before today" cut, nested cluster rows, row hover.
- **Rule** (`#b9bfb4`): The hairline on card stock, and the ink of the empty-slot dash.
- **Ink** (`#171c1a`): Primary text on card stock — role titles, company names, the Apply control.
- **Ink Muted** (`#454e49`): Determined field values and secondary label text on card stock.
- **Indeterminate** (`#535c57`): Field names inside the determination panel and the row's own accession number and date — the register's own hand, quieter than the determination it annotates.
- **Lume Muted** (`#8a948e`): Secondary text on cabinet — prose, filter labels, idle nav tabs, placeholders.

### Named Rules
**The One Job Rule.** Each signal hue does exactly one job. Determination red marks retention; locality teal marks provenance. A hue that starts doing a second job has stopped being a signal.

**The Never Alone Rule.** No state is carried by colour alone. A retained specimen is a punched hole *and* the word "Saved". An applied one is a teal plate *and* the word "Applied". The today/older cut is a ruled band *and* the sentence "Discovered before today".

**The Two Grounds Rule.** Dark cabinet carries chrome — navigation, rails, counts, actions. Bone card stock carries labels — the sheet, the empty state. A surface that states facts about a specimen is stock; a surface that operates on the sheet is cabinet. Preserve the pairings as recorded; each text colour was verified at 4.5:1 or better against its own ground before the build.

## Typography

**Display Font:** Archivo Narrow (with Archivo, sans-serif)
**Body Font:** Archivo (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** Spline Sans Mono (with ui-monospace, monospace)

All three are self-hosted through `next/font`; no runtime third-party font requests. Tabular and lining figures are on globally at the body (`"tnum" 1, "lnum" 1, "ss01" 1`), so columns of counts and dates align without per-element work.

**Character:** A cabinet label-maker's pairing. Archivo Narrow is the struck stamp — condensed, tracked wide, always caps, used for anything that *names* a thing. Archivo is the written determination — plain, legible at 13px, unshowy. Spline Sans Mono appears only when a raw machine value is being quoted verbatim, which makes its appearance meaningful rather than decorative.

### Hierarchy
- **Display** (Archivo Narrow 700, 1.5rem, tracked 0.04em, uppercase): The page's own name on the cabinet header line. One per page.
- **Headline** (Archivo Narrow 600, 1.125rem): The empty state's statement of what is or is not on the sheet.
- **Title** (Archivo Narrow 700, 0.9375rem, tracked 0.06em, uppercase): The collecting locality — the company name at the head of a row or cluster. This is the sheet's loudest recurring mark.
- **Body** (Archivo 400, 0.875rem, 1.5): Prose on cabinet — the subhead, the filter note, the footer. Held to 62–68ch.
- **Field** (Archivo 400, 0.8125rem, snug): Determined values inside a row. The sheet's working size; most of what you read is this.
- **Label** (Archivo Narrow 600, 0.6875rem, tracked 0.1em, uppercase): Column heads, field names, badges, buttons, nav tabs, toggles, status plates. One size for all of them — the system deliberately has exactly one label size.
- **Mono** (Spline Sans Mono 400, 0.75rem, tracked -0.01em): Raw source values and adapter identifiers only — the raw location string, an adapter's error message.

### Named Rules
**The Reserved Mono Rule.** Spline Sans Mono appears only where a raw, unparsed machine value is quoted. Counts, dates and indicators stay in Archivo's own tabular figures. Mono used for "technical flavour" breaks the signal that a value is verbatim.

**The One Label Size Rule.** Every caps label in the system is 0.6875rem at 0.1em. Column heads, buttons and badges do not get their own sizes; hierarchy among labels comes from colour and ground, never from size.

**The Struck Name Rule.** Anything that names a thing — the wordmark, the page, a company — is Archivo Narrow in caps. Anything that states a fact about a thing is Archivo in sentence case.

## Layout

A fixed-width cabinet with a two-column working area. The shell centres at 1460px with 16px gutters (24px at `sm`), and the main region carries 20px top padding and 96px of bottom room so the last row of the sheet never sits against the viewport edge.

Vertically the page reads: nav bar → cabinet header line (title and collecting actions, closed by a hairline) → accession strip → any transient slips (scanning elapsed, errata) → the working area. The accession strip is one bordered row of four label fields divided by internal hairlines — two columns below `sm`, four at and above it. It is never four cards.

The working area is a 260px determination rail pinned left beside the sheet. At `lg` and up the rail is sticky (`top: 20px`, capped at `100vh - 3rem`, internally scrollable) so all nine filters stay visible while a scan runs. Below `lg` the rail collapses behind a full-width "Filters / Show" bar whose state is worded.

The sheet itself is the system's responsive hinge. At `xl` (1280px) and above it is a fixed nine-column table, minimum 940px wide, in fixed layout: punch 36px, number 32px, company/role fluid, function 112px, location 140px, experience 64px, work authorisation 112px, found 72px, apply 72px. At `min-[1400px]` the roomier set engages (124 / 156 / 120 / 80 / 76). Below `xl` the same lines render as stacked label cards with the identical field set in a 2-up (4-up at `md`) definition grid — the determination fields never drop out at small widths, they re-flow.

Rhythm is tight and hairline-driven: 10px horizontal / 12px vertical cell padding, 10px card padding on the stacked sheet, 10px section padding in the rail, 8px between related controls, 12px between control groups, 16px between the page's stacked blocks. Section separation is a 1px rule, not whitespace.

### Named Rules
**The Rule-Not-Gap Rule.** Blocks are separated by a hairline, not by a large gap. When two things need to be distinguished, draw the line; do not spend 48px.

**The Fields Never Drop Rule.** Narrowing the viewport re-flows the nine columns into stacked label cards. It never removes a determination field. If a field cannot fit, the layout changes shape, not content.

## Elevation & Depth

This system ships no shadows at all. There is no ambient elevation, no hover lift, no card shadow, and no gradient. Depth is tonal and structural: cabinet lacquer sits behind drawer felt, drawer felt sits behind hairline-edged panels, and card stock sits brightest of all as the label surface.

Elevation encodes exactly one thing: the focused specimen. It reads as a **loupe band** — the row's ground goes to pure white and 2px determination-red rules close it top and bottom, drawn on the cells (`td`) rather than the row, because `box-shadow` does not paint on a `<tr>` under `border-collapse` and a row border would render as a hairline. The focused row's expansion panel carries the closing bottom rule, so an expanded specimen and its determination read as one banded object.

### Named Rules
**The Ply Is The Only Rank Rule.** Exactly one thing in this system lifts, and it is the focused specimen. There is no second elevation level. A new surface that wants to feel raised gets a rule or a tonal step, not a shadow.

**The No Shadow Rule.** No `box-shadow` anywhere. Not on cards, not on menus, not on hover, not softened. Depth comes from tone and rule weight.

## Shapes

Square, everywhere. Border radius is `0` on every rectangle in the system: buttons, cards, inputs, selects, badges, status plates, segmented controls, the sheet, the stamped wordmark. The one exception is the retention punch — an 18px circle with a 2px ring, which is round because it is a physical hole, not a rounded UI element.

Borders are the system's primary drawing tool and are always 1px: `drawer-edge` on cabinet, `rule` on card stock. Two weights exist above that, both meaningful: the 2px loupe rule on the focused specimen, and the 2px ring of the punch. A 2px border anywhere else would read as a false determination mark.

The recurring silhouette is the ruled grid: a bordered rectangle subdivided by internal hairlines into labelled fields. The accession strip, the determination rail, the errata slip, the sheet and the empty state are all the same object at different scales.

### Named Rules
**The Square Corner Rule.** Radius is 0. The only round thing in the system is the punched retention hole.

**The Two Weights Rule.** 1px is structure; 2px is determination. Do not introduce a third border weight.

## Components

The feel throughout is *instrument, not app*: worded, square, hairline-edged, and instantaneous. Every interactive element transitions colour only, with `steps(2, end)` over 90ms.

### Buttons
- **Shape:** Square (0 radius), 1px border, the one caps label size (0.6875rem at 0.1em) in every variant. Size changes the box, never the type: heights 40px (`md`) and 32px (`sm`).
- **Primary:** Card stock face with cabinet ink and a stock border — deliberately *not* determination red, because red marks what you keep and a button is not a mark. Hover goes to pure white.
- **Secondary:** Transparent with a drawer-edge hairline and lume text; hover brightens the border to lume-muted. This is the default variant.
- **Ghost:** Transparent, no border, lume-muted text brightening to lume on hover.
- **Danger:** Transparent with a determination-lit hairline at 50% and determination-lit text; hover brings the border to full.
- **Sheet:** The only variant for card stock ground: transparent with an ink-muted hairline and ink text, inverting to an ink face on hover. The others are inked for the cabinet and are illegible on stock.
- **Focus / Disabled:** Global focus-visible ring (2px determination-lit, 2px offset) on cabinet; inside `.on-stock` surfaces the ring is ink, because the lit red reaches only 2.6:1 there and a red ring would read as a retention mark. Disabled drops to 40% opacity and removes pointer events.

### Chips
- **Toggles and city suggestions:** Caps label on a square hairline box. Idle is a drawer-edge border with lume-muted text; selected is a filled card stock face with cabinet ink — the same inversion the segmented control and active nav tab use. State is exposed with `aria-pressed`.
- **Status plates:** Square, hairline, caps, on card stock. "Saved" is determination red at 50% border; "Applied" is locality teal at 50% border with its date. Always a word, never a bare colour.

### Cards / Containers
- **Corner Style:** Square (0).
- **Background:** Drawer felt on the cabinet ground.
- **Shadow Strategy:** None. See Elevation & Depth.
- **Border:** 1px drawer-edge, all sides.
- **Internal Padding:** 20px, 24px at `sm`. Panel headers are separated by a bottom hairline, not by extra space.

### Inputs / Fields
- **Style:** 36px high, square, 1px drawer-edge border, cabinet ground (darker than the panel they sit in, so the input reads as a cut into the felt), body-size lume text. Placeholders are lume-muted.
- **Focus:** The global 2px determination-lit ring at 2px offset; the caret is determination-lit.
- **Hover:** Border brightens to lume-muted.
- **Disabled:** 40% opacity, not-allowed cursor, with a written explanation beneath rather than a silent dead control.
- **Selects:** Same box; the native option popup is themed to drawer ground with lume text so the open menu stays in the sheet's own ink.

### Navigation
- **Style:** A drawer-felt bar closed by a bottom hairline, full-bleed, contents centred at 1460px. Tabs are full-height caps labels divided by left hairlines — the nav is a row of ruled cells, not a row of floating links.
- **States:** Idle lume-muted; hover lume; current page is a filled card stock cell with cabinet ink, plus `aria-current="page"`. Export and Feedback sit in the same rail as tabs, worded, never iconised.
- **Mobile:** Below `sm` the tab rail drops beneath the wordmark full-bleed with a top hairline; tabs stay visible rather than collapsing into a menu.
- **Wordmark:** A stamp, not a logo — the product name in caps label type inside a 1px lume-muted plate. Hover brightens the plate's edge.

### The Sheet (signature component)
The dashboard's determination table, and the reason the rest of the system exists.

- **Ground:** Card stock inside a 1px rule border. Column heads sit on a stock-dim band closed by a hairline.
- **Row:** A determination label. Punch, accession number, collecting locality (company, Archivo Narrow caps) over the determination (role title), then fixed-position fields for function, location, experience, work authorisation, found date, and the worded Apply control.
- **Empty slot:** An undetermined field renders a 20×1px rule at the field's own position, labelled "Not determined" to assistive tech. Never omitted, never guessed, never a placeholder box.
- **Punch:** An 18px circle with a 2px ring at the row's left edge. Ringed in indeterminate when released (`rule` is too faint to find a control by), ringed in determination red with a cabinet-dark centre when retained — always accompanied by the word "Saved" in the row. The hole stays 18px but its button is 24px in the table and 40px on the stacked cards.
- **Applied plate:** Always followed by a worded "Undo", since opening a posting is what marks it applied.
- **Cluster row:** A multi-role company collapses to one line carrying the locality, the role count, and a worded "Show roles / Hide roles" control. Its fields state a value only when every role shares it, count distinct locations, and otherwise read "Varies"; the empty slot is kept for fields no role has. Nested child rows sit on stock-dim at 50% with an indented left rule.
- **Today cut:** One stock-dim band reading "Discovered before today" separates new arrivals from the rest. Worded, never carried by colour.
- **Focus (the loupe band):** Pure white ground with 2px determination rules top and bottom, opening the determination panel — raw location in mono, industry, work mode, and collected-from in locality teal.
- **Sweep:** `j`/`k` move the band, `s` retains, `x` releases, `o`/Enter opens and marks applied. The band steps over the today cut, scrolls into view at every width, and follows keyboard focus into a row; Enter and Space always belong to the focused control. The keyboard grammar is printed on the toolbar in plain words.
- **Empty state:** The sheet's structure stays visible — a card stock block with six ruled ghost lines beneath the message, so absence is shown as an empty sheet rather than a dashed placeholder box.

### Scan Sources
- **Switch:** A 48×32px square plate reading "On" (card stock face, cabinet ink) or "Off" (hairline, lume-muted). Never a rounded track and thumb.
- **Sets:** Collapsed groups with a worded "Show / Hide" and a count in words ("7 of 7 on"). Switching a whole set is an "Turn all on / Turn all off" button, not a switch, because a half-enabled set is neither.
- **Support state:** "Adapter ready" in locality-lit; "Not yet supported" in the neutral tone, since it is a fact about coverage and not a failure.

### Transient Slips
- **Scanning:** A drawer-felt bar reporting the one real number available — elapsed time in locality-lit tabular figures, plus the measured worst case in words. Never a fake percentage or a progress bar.
- **Errata:** A drawer-felt slip edged in determination-lit at 60%, headed by a tinted caps line stating how many sources failed, with each source named and its raw message set in mono. Failures are stated, not dropped.

## Do's and Don'ts

### Do:
- **Do** render an undetermined field as a ruled empty slot (`.slot-empty`, a 20×1px rule) at the field's own position, with a "Not determined" label for assistive tech.
- **Do** keep determination red (`#b4261e`) on retention and the loupe band only, and locality teal (`#1f5f5a`) on provenance only.
- **Do** double every state with a word: "Saved" beside the punch, "Applied" on the plate, "Discovered before today" on the cut.
- **Do** step every state change with `steps(2, end)` at 90ms via `.step-2`, and honour `prefers-reduced-motion`.
- **Do** set anything that names a thing in Archivo Narrow caps (`.label-caps`), and keep every caps label at the single 0.6875rem / 0.1em size.
- **Do** reserve Spline Sans Mono (`.field-mono`) for raw source values and adapter identifiers; use Archivo tabular figures (`.field-num`) for counts, dates and indicators.
- **Do** separate blocks with a 1px hairline — `drawer-edge` on cabinet, `rule` on card stock.
- **Do** theme the browser's own surfaces from the palette: `::selection`, `caret-color`, the focus-visible ring, the scrollbar, underline offset.
- **Do** define every new token in `app/globals.css`'s `@theme` block; it is the single source of truth.
- **Do** re-flow the nine columns into stacked label cards below `xl` rather than hiding determination fields.
- **Do** give every control its word; a control with only a glyph is not shippable here.

### Don't:
- **Don't** add a `box-shadow` anywhere. Depth is tone and rule weight, and the focused specimen's loupe band is the only elevation.
- **Don't** round a corner. Radius is 0; the punched retention hole is the sole circle.
- **Don't** use a gradient, a zebra stripe, or a tinted row fill to carry meaning.
- **Don't** use determination red as a general accent — not on a primary button, a link, a heading, or a hover.
- **Don't** let colour alone carry a state.
- **Don't** omit a field the extractor could not determine, or fill it with a guess, a dash character, or "N/A".
- **Don't** ease, fade, or animate an entrance. Nothing in this system has a transition curve.
- **Don't** introduce a third border weight; 1px is structure, 2px is determination.
- **Don't** set a count, date, or indicator in mono, or a raw source string in the body face.
- **Don't** float a control over the sheet; a pinned corner button covers a row's Apply control at every viewport.
