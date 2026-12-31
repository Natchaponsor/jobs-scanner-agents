/** Pure logic behind the sheet: what a grouped row may claim about its roles, and
 *  which line the loupe sits on. Kept out of the component so both can be tested. */

export const VARIES = "Varies";

/** What one field of a grouped row can honestly say. A value only when every role
 *  shares it, null (an empty slot) only when no role has it, otherwise "Varies". */
export function summarizeField(values: (string | null)[]): string | null {
  const distinct = new Set(values);
  if (distinct.size === 0) return null;
  if (distinct.size === 1) return values[0];
  return VARIES;
}

/** Same rule for locations, except that differing places are counted: distinct
 *  places, never the number of roles. */
export function summarizeLocations(values: (string | null)[]): string | null {
  const distinct = new Set(values.filter((v) => v !== null));
  if (distinct.size > 1) return `${distinct.size} locations`;
  return summarizeField(values);
}

interface SheetLine {
  kind: "job" | "cluster" | "boundary";
  key: string;
}

/** The loupe follows a line's key, so opening a group above it does not slide it onto
 *  another role. The index is the fallback for when that line leaves the sheet. */
export interface LoupePosition {
  key: string;
  index: number;
}

/** The next line in a direction, stepping over the "before today" cut, which is not a
 *  specimen. Stays put at either end. */
export function stepLine(lines: SheetLine[], from: number, direction: 1 | -1): number {
  for (let i = from + direction; i >= 0 && i < lines.length; i += direction) {
    if (lines[i].kind !== "boundary") return i;
  }
  return from;
}

/** Unset seeds to the first real specimen: a grouped row has nothing to determine, so
 *  the loupe would open on an empty band. */
export function resolveLoupe(lines: SheetLine[], position: LoupePosition | null): number {
  if (!position) return lines.findIndex((l) => l.kind === "job");
  const byKey = lines.findIndex((l) => l.key === position.key);
  if (byKey >= 0) return byKey;
  const clamped = Math.min(position.index, lines.length - 1);
  if (clamped < 0 || lines[clamped].kind !== "boundary") return clamped;
  const after = stepLine(lines, clamped, 1);
  return after !== clamped ? after : stepLine(lines, clamped, -1);
}
