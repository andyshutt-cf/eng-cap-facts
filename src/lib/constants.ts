/** Prefix used to identify Engineering departments in HiBob (work.department field). */
export const ENGINEERING_CAPABILITY_PREFIX = "Engineering";

export const YEAR_2026_START = "2026-01-01";
export const YEAR_2026_END = "2026-12-31";

export const TENURE_BUCKETS = [
  { label: "<6m", minMonths: 0, maxMonths: 6 },
  { label: "6-12m", minMonths: 6, maxMonths: 12 },
  { label: "1-2y", minMonths: 12, maxMonths: 24 },
  { label: "2-5y", minMonths: 24, maxMonths: 60 },
  { label: "5y+", minMonths: 60, maxMonths: Infinity },
] as const;

/** Stable colour palette — cycles if there are more regions than colours. */
const PALETTE = [
  "#3b82f6", // blue-500
  "#6366f1", // indigo-500
  "#8b5cf6", // violet-500
  "#06b6d4", // cyan-500
  "#10b981", // emerald-500
  "#f59e0b", // amber-500
  "#ec4899", // pink-500
  "#14b8a6", // teal-500
];

export function regionColor(region: string, allRegions: string[]): string {
  const idx = allRegions.indexOf(region);
  return PALETTE[idx % PALETTE.length];
}
