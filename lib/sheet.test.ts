import { describe, expect, it } from "vitest";
import { resolveLoupe, stepLine, summarizeField, summarizeLocations } from "./sheet";
import { countActiveFilters, DEFAULT_FILTERS, NO_FILTERS } from "./filters";

const lines = [
  { kind: "cluster" as const, key: "c" },
  { kind: "job" as const, key: "a" },
  { kind: "boundary" as const, key: "cut" },
  { kind: "job" as const, key: "b" },
];

describe("grouped row summaries", () => {
  it("states a value only when every role shares it", () => {
    expect(summarizeField(["3-5 yrs", "3-5 yrs"])).toBe("3-5 yrs");
    expect(summarizeField(["3-5 yrs", null])).toBe("Varies");
    expect(summarizeField([null, null])).toBeNull();
  });

  it("counts distinct places, not roles", () => {
    expect(summarizeLocations(["San Jose", "San Jose", "Milpitas"])).toBe("2 locations");
    expect(summarizeLocations(["San Jose", "San Jose"])).toBe("San Jose");
    expect(summarizeLocations(["San Jose", null])).toBe("Varies");
    expect(summarizeLocations([null])).toBeNull();
  });
});

describe("the loupe", () => {
  it("steps over the cut in both directions and stops at the ends", () => {
    expect(stepLine(lines, 1, 1)).toBe(3);
    expect(stepLine(lines, 3, -1)).toBe(1);
    expect(stepLine(lines, 3, 1)).toBe(3);
    expect(stepLine(lines, 0, -1)).toBe(0);
  });

  it("seeds to the first role and follows its line by key", () => {
    expect(resolveLoupe(lines, null)).toBe(1);
    expect(resolveLoupe(lines, { key: "b", index: 0 })).toBe(3);
  });

  it("falls back to the nearest line, never the cut, when its line is gone", () => {
    expect(resolveLoupe(lines, { key: "gone", index: 2 })).toBe(3);
    expect(resolveLoupe(lines, { key: "gone", index: 9 })).toBe(3);
    expect(resolveLoupe([], { key: "gone", index: 2 })).toBe(-1);
  });
});

describe("countActiveFilters", () => {
  it("counts every narrowing field", () => {
    expect(countActiveFilters(NO_FILTERS)).toBe(0);
    expect(countActiveFilters(DEFAULT_FILTERS)).toBe(4);
    expect(countActiveFilters({ ...NO_FILTERS, search: "  " })).toBe(0);
  });
});
