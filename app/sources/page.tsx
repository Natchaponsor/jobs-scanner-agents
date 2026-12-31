"use client";

import { useId, useState } from "react";
import { useJobsStore } from "@/store/useJobsStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FIELD } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { WORKING_ADAPTER_TYPES } from "@/lib/types";
import type { BigCategory, ScanSource, SourceGroup } from "@/lib/types";
import { countryCode } from "@/lib/countryCodes";

const BIG_CATEGORY_ORDER: BigCategory[] = ["Finance", "Tech", "Consulting"];

const GROUPS_BY_BIG_CATEGORY: Record<BigCategory, SourceGroup[]> = {
  Finance: ["Banks & Traditional Finance", "Payments & FinTech", "Quant, Hedge Funds & Crypto", "Private Equity"],
  Tech: [
    "Big Tech",
    "Software",
    "AI",
    "E-Commerce",
    "Media and Entertainment",
    "Social Media",
    "Travel and Ride Share",
    "Etc",
  ],
  Consulting: ["Management Consulting", "Tech Consulting", "Big 4 & Professional Services", "Boutique Consulting"],
};

function isWorking(source: ScanSource) {
  return WORKING_ADAPTER_TYPES.includes(source.adapterType);
}

/** On and off as words on a square plate, filled with card stock when on: the same
 *  inversion every other selected control in the cabinet uses. */
function SourceSwitch({ source }: { source: ScanSource }) {
  const toggleSource = useJobsStore((s) => s.toggleSource);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={source.enabled}
      aria-label={`Scan ${source.name}`}
      onClick={() => toggleSource(source.id)}
      disabled={!isWorking(source)}
      className={cn(
        "label-caps step-2 h-8 w-12 shrink-0 border transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-40",
        source.enabled
          ? "border-stock bg-stock text-cabinet"
          : "border-drawer-edge text-lume-muted enabled:hover:border-lume-muted enabled:hover:text-lume"
      )}
    >
      {source.enabled ? "On" : "Off"}
    </button>
  );
}

function SourceRow({ source }: { source: ScanSource }) {
  const removeSource = useJobsStore((s) => s.removeSource);
  const locations = source.majorLocations ?? [];

  return (
    <li className="flex items-center justify-between gap-3 border-t border-drawer-edge py-2.5">
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="text-sm text-lume">{source.name}</span>
        {locations.length > 0 && (
          <span className="text-xs text-lume-muted">
            <span aria-hidden="true">{locations.map(countryCode).join(" · ")}</span>
            <span className="sr-only">{locations.join(", ")}</span>
          </span>
        )}
        {isWorking(source) ? <Badge tone="new">Adapter ready</Badge> : <Badge>Not yet supported</Badge>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {!source.isDefault && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => removeSource(source.id)}
            aria-label={`Remove ${source.name}`}
          >
            Remove
          </Button>
        )}
        <SourceSwitch source={source} />
      </div>
    </li>
  );
}

/** The worded show/hide head shared by both levels of nesting. */
function GroupHead({
  title,
  detail,
  open,
  controls,
  onToggle,
  lead,
}: {
  title: string;
  detail: string;
  open: boolean;
  controls: string;
  onToggle: () => void;
  lead?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
      className="group min-w-0 flex-1 py-3 text-left"
    >
      <span
        className={cn(
          "block text-lume",
          lead ? "font-narrow text-[15px] font-bold uppercase leading-tight tracking-[0.06em]" : "text-sm"
        )}
      >
        {title}
      </span>
      <span className="mt-1 block text-[13px] text-lume-muted">
        {detail} ·{" "}
        <span className="underline decoration-lume-muted/50 group-hover:text-lume">{open ? "Hide" : "Show"}</span>
      </span>
    </button>
  );
}

/** One named set of sources. Turning the whole set on or off is an action with its own
 *  words rather than a switch, because a half-enabled set is neither on nor off. */
function SourceSet({
  title,
  sources,
  onSetAll,
}: {
  title: string;
  sources: ScanSource[];
  onSetAll?: (enabled: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const working = sources.filter(isWorking);
  const onCount = working.filter((s) => s.enabled).length;
  const allOn = working.length > 0 && onCount === working.length;

  return (
    <div className="border-t border-drawer-edge">
      <div className="flex items-center justify-between gap-3">
        <GroupHead
          title={title}
          detail={working.length > 0 ? `${onCount} of ${working.length} on` : "No working adapters yet"}
          open={open}
          controls={id}
          onToggle={() => setOpen((v) => !v)}
        />
        {onSetAll && working.length > 0 && (
          <Button
            size="sm"
            className="shrink-0"
            onClick={() => onSetAll(!allOn)}
            aria-label={`Turn all ${allOn ? "off" : "on"}: ${title}`}
          >
            {allOn ? "Turn all off" : "Turn all on"}
          </Button>
        )}
      </div>
      <ul id={id} hidden={!open} className="mb-3 border-l border-drawer-edge pl-4">
        {open && sources.map((s) => <SourceRow key={s.id} source={s} />)}
      </ul>
    </div>
  );
}

function BigCategorySection({
  category,
  sourcesByGroup,
}: {
  category: BigCategory;
  sourcesByGroup: Map<SourceGroup, ScanSource[]>;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const setGroupEnabled = useJobsStore((s) => s.setGroupEnabled);
  const groups = GROUPS_BY_BIG_CATEGORY[category].filter((g) => (sourcesByGroup.get(g)?.length ?? 0) > 0);
  if (groups.length === 0) return null;

  const working = groups.flatMap((g) => sourcesByGroup.get(g) ?? []).filter(isWorking);
  const onCount = working.filter((s) => s.enabled).length;

  return (
    <div className="border-t border-drawer-edge">
      <div className="flex">
        <GroupHead
          lead
          title={category}
          detail={`${onCount} of ${working.length} on, in ${groups.length} set${groups.length === 1 ? "" : "s"}`}
          open={open}
          controls={id}
          onToggle={() => setOpen((v) => !v)}
        />
      </div>
      <div id={id} hidden={!open} className="mb-3 border-l border-drawer-edge pl-4">
        {groups.map((group) => (
          <SourceSet
            key={group}
            title={group}
            sources={sourcesByGroup.get(group) ?? []}
            onSetAll={(enabled) => setGroupEnabled(group, enabled)}
          />
        ))}
      </div>
    </div>
  );
}

function PanelHead({ title, description }: { title: string; description: string }) {
  return (
    <div className="pb-4">
      <h2 className="font-narrow text-lg font-semibold tracking-tight text-lume">{title}</h2>
      <p className="mt-1 max-w-[68ch] text-sm text-lume-muted">{description}</p>
    </div>
  );
}

export default function SourcesPage() {
  const { sources, addCustomSource, hasHydrated } = useJobsStore();
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  if (!hasHydrated) {
    return (
      <div className="border border-drawer-edge bg-drawer px-4 py-3">
        <p className="label-caps text-lume-muted">Opening the drawer…</p>
      </div>
    );
  }

  const social = sources.filter((s) => s.category === "social");
  const company = sources.filter((s) => s.category === "company");
  const customCompany = company.filter((s) => !s.isDefault);
  const sourcesByGroup = new Map<SourceGroup, ScanSource[]>();
  for (const s of company) {
    if (!s.isDefault || !s.group) continue;
    sourcesByGroup.set(s.group, [...(sourcesByGroup.get(s.group) ?? []), s]);
  }

  return (
    <div>
      <header className="mb-4 border-b border-drawer-edge pb-4">
        <h1 className="font-narrow text-2xl font-bold uppercase tracking-[0.04em] text-lume">Scan sources</h1>
        <p className="mt-1 max-w-[68ch] text-sm text-lume-muted">
          Choose what the scanner looks at. A source marked &ldquo;Not yet supported&rdquo; needs its own
          adapter and stays off until one is written.
        </p>
      </header>

      <div className="space-y-4">
        <Card>
          <PanelHead
            title="Community feeds and job boards"
            description="Postings gathered by someone other than the hiring company. The README records why most job boards are not automated."
          />
          <SourceSet title="All feeds and boards" sources={social} />
        </Card>

        <Card>
          <PanelHead
            title="Career sites"
            description="Companies' own career pages, grouped by industry. Turn on a whole set or one company at a time."
          />
          {BIG_CATEGORY_ORDER.map((category) => (
            <BigCategorySection key={category} category={category} sourcesByGroup={sourcesByGroup} />
          ))}
        </Card>

        <Card>
          <PanelHead
            title="Add a company"
            description="Records a company you want covered. It is listed as not yet supported until an adapter is written for its site."
          />
          {customCompany.length > 0 && <SourceSet title="Companies you added" sources={customCompany} />}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim() || !url.trim()) return;
              addCustomSource(name.trim(), url.trim());
              setName("");
              setUrl("");
            }}
            className="flex flex-wrap items-end gap-3 border-t border-drawer-edge pt-4"
          >
            <div className="w-full sm:w-56">
              <label htmlFor="source-name" className="label-caps mb-1.5 block text-lume-muted">
                Company name
              </label>
              <input
                id="source-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ramp"
                className={FIELD}
              />
            </div>
            <div className="w-full sm:w-80">
              <label htmlFor="source-url" className="label-caps mb-1.5 block text-lume-muted">
                Career site address
              </label>
              <input
                id="source-url"
                required
                inputMode="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://ramp.com/careers"
                className={FIELD}
              />
            </div>
            <Button type="submit" className="h-9!">
              Add company
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
