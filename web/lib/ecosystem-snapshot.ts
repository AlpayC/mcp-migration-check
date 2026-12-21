// GENERATED FILE — do not edit.
// Written by scripts/ecosystem-snapshot.mjs from reports/summary.json.
// Regenerate with `npm run report:ecosystem`, or re-render every surface from
// the committed summary with `npm run build:ecosystem-snapshot`.

/** Aggregate totals from the most recent ecosystem probe. */
export const SNAPSHOT = {
  "day": "2026-12-21",
  "startedAt": "2026-12-21T15:19:13.692Z",
  "specReleasedAt": "2026-07-28",
  "rulesVerifiedAt": "2026-08-01",
  "registryEntries": 101179,
  "localOnly": 28374,
  "probed": 71259,
  "outcomes": {
    "graded": 54943,
    "silent": 5937,
    "unreachable": 10378,
    "blocked": 1
  },
  "graded": 54943,
  "eras": {
    "modern": 2570,
    "dual": 10988,
    "legacy": 22640,
    "unknown": 18745
  },
  "touchedSinceSpec": 50163,
  "legacyAmongTouched": 20192,
  "touchedBySource": {
    "repository": {
      "total": 21757,
      "legacy": 8991,
      "unknownEra": 6418
    },
    "registry": {
      "total": 28406,
      "legacy": 11201,
      "unknownEra": 10682
    }
  },
  "withCritical": 24763,
  "grades": {
    "A": 29550,
    "B": 630,
    "C": 24064,
    "D": 621,
    "F": 78
  },
  "ruleCounts": {
    "MCP001": 22640,
    "MCP002": 518,
    "MCP003": 895,
    "MCP004": 3,
    "MCP005": 1,
    "MCP006": 2061,
    "MCP007": 0,
    "MCP008": 65,
    "MCP009": 0,
    "MCP010": 0,
    "MCP011": 0,
    "MCP012": 0,
    "MCP101": 10988,
    "MCP102": 664
  }
} as const;

/** `n` as a share of `of`, to one decimal. One rounding rule, in one place. */
export function share(n: number, of: number): string {
  return `${((n / of) * 100).toFixed(1)}%`;
}

/** Thousands separators, so no two figures on the page disagree about them. */
export function count(n: number): string {
  return n.toLocaleString("en-US");
}
