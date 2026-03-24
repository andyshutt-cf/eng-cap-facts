export interface RegionCount {
  region: string;
  count: number;
  color: string;
}

export interface TitleCount {
  title: string;
  count: number;
}

export interface TenureBucket {
  label: string;
  count: number;
}

export interface NewJoiner {
  id: string;
  name: string;
  title: string;
  region: string;
  startDate: string;
}

export interface RegionBreakdownRow {
  title: string;
  counts: Record<string, number>;
  total: number;
}

export interface EngineeringStats {
  totalHeadcount: number;
  newJoiners2026Count: number;
  uniqueTitleCount: number;
  averageTenureYears: number;
  regions: string[];
  headcountByRegion: RegionCount[];
  tenureDistribution: TenureBucket[];
  topTitles: TitleCount[];
  newJoiners2026: NewJoiner[];
  regionBreakdown: RegionBreakdownRow[];
  regionSourceField: "department" | "site" | "both" | "none";
  fetchedAt: string;
}
