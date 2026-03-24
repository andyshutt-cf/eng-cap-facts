import type { HiBobEmployee } from "@/types/hibob";
import type { EngineeringStats, RegionBreakdownRow } from "@/types/stats";
import {
  TENURE_BUCKETS,
  YEAR_2026_START,
  YEAR_2026_END,
  ENGINEERING_CAPABILITY_PREFIX,
  regionColor,
} from "@/lib/constants";
import type { FetchResult } from "./people-search";

function resolveRegion(emp: HiBobEmployee): string | null {
  const dept = emp.work?.department;
  if (dept?.toLowerCase().startsWith(ENGINEERING_CAPABILITY_PREFIX.toLowerCase())) {
    return dept;
  }
  const site = emp.work?.site;
  if (site?.toLowerCase().startsWith(ENGINEERING_CAPABILITY_PREFIX.toLowerCase())) {
    return site;
  }
  return null;
}

function resolveStartDate(emp: HiBobEmployee): string | null {
  return emp.work?.startDate ?? emp.employment?.startDate ?? null;
}

/**
 * HiBob returns dates as DD/MM/YYYY. Normalise to YYYY-MM-DD so string
 * comparisons and Date parsing both work correctly.
 */
function toIsoDate(raw: string): string {
  const parts = raw.split("/");
  if (parts.length === 3 && parts[0].length === 2) {
    // DD/MM/YYYY → YYYY-MM-DD
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return raw; // already ISO or unknown format
}

function monthsBetween(isoDate: string, now: Date): number {
  const start = new Date(isoDate);
  return (
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth())
  );
}

export function transformToStats(
  { employees, regionSourceField }: FetchResult,
  now: Date = new Date()
): EngineeringStats {
  const validEmployees = employees
    .map((emp) => {
      const raw = resolveStartDate(emp);
      return {
        emp,
        region: resolveRegion(emp),
        startDate: raw ? toIsoDate(raw) : null,
      };
    })
    .filter((e) => e.region !== null) as Array<{
    emp: HiBobEmployee;
    region: string;
    startDate: string | null;
  }>;

  // Discover all regions dynamically, sorted alphabetically
  const regionSet = new Set<string>(validEmployees.map((e) => e.region));
  const regions = Array.from(regionSet).sort();

  // Headcount by region
  const regionCounts = new Map<string, number>();
  for (const { region } of validEmployees) {
    regionCounts.set(region, (regionCounts.get(region) ?? 0) + 1);
  }
  const headcountByRegion = regions.map((region) => ({
    region,
    count: regionCounts.get(region) ?? 0,
    color: regionColor(region, regions),
  }));

  // Tenure
  const tenureMonths = validEmployees
    .filter((e) => e.startDate !== null)
    .map((e) => monthsBetween(e.startDate!, now));

  const averageTenureYears =
    tenureMonths.length > 0
      ? tenureMonths.reduce((a, b) => a + b, 0) / tenureMonths.length / 12
      : 0;

  const tenureDistribution = TENURE_BUCKETS.map((bucket) => ({
    label: bucket.label,
    count: tenureMonths.filter(
      (m) => m >= bucket.minMonths && m < bucket.maxMonths
    ).length,
  }));

  // Titles
  const titleCounts = new Map<string, number>();
  for (const { emp } of validEmployees) {
    const title = emp.work?.title ?? "Unknown";
    titleCounts.set(title, (titleCounts.get(title) ?? 0) + 1);
  }
  const topTitles = Array.from(titleCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([title, count]) => ({ title, count }));

  const uniqueTitleCount = titleCounts.size;

  // New joiners 2026
  const newJoiners2026 = validEmployees
    .filter((e) => {
      if (!e.startDate) return false;
      return e.startDate >= YEAR_2026_START && e.startDate <= YEAR_2026_END;
    })
    .map((e) => ({
      id: e.emp.id,
      name: [e.emp.firstName, e.emp.surname].filter(Boolean).join(" ") || "Unknown",
      title: e.emp.work?.title ?? "Unknown",
      region: e.region,
      startDate: e.startDate!,
    }))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));

  // Region breakdown table (title × region)
  const breakdownMap = new Map<string, Map<string, number>>();
  for (const { emp, region } of validEmployees) {
    const title = emp.work?.title ?? "Unknown";
    if (!breakdownMap.has(title)) {
      breakdownMap.set(title, new Map());
    }
    const regionMap = breakdownMap.get(title)!;
    regionMap.set(region, (regionMap.get(region) ?? 0) + 1);
  }

  const regionBreakdown: RegionBreakdownRow[] = Array.from(
    breakdownMap.entries()
  )
    .map(([title, regionMap]) => {
      const counts = Object.fromEntries(
        regions.map((r) => [r, regionMap.get(r) ?? 0])
      );
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      return { title, counts, total };
    })
    .sort((a, b) => b.total - a.total);

  return {
    totalHeadcount: validEmployees.length,
    newJoiners2026Count: newJoiners2026.length,
    uniqueTitleCount,
    averageTenureYears,
    regions,
    headcountByRegion,
    tenureDistribution,
    topTitles,
    newJoiners2026,
    regionBreakdown,
    regionSourceField,
    fetchedAt: now.toISOString(),
  };
}
