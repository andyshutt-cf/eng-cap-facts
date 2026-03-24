"use client";

import { useState, useEffect, useCallback } from "react";
import type { EngineeringStats } from "@/types/stats";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorBanner from "@/components/ui/ErrorBanner";
import StatCard from "./StatCard";
import HeadcountChart from "./HeadcountChart";
import TitleDistributionChart from "./TitleDistributionChart";
import TenureChart from "./TenureChart";
import NewJoinersPanel from "./NewJoinersPanel";
import RegionBreakdownTable from "./RegionBreakdownTable";
import LastRefreshed from "./LastRefreshed";

export default function DashboardShell() {
  const [stats, setStats] = useState<EngineeringStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/engineering-stats");
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `HTTP ${res.status}`);
      }
      const data: EngineeringStats = await res.json();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading && !stats) return <LoadingSpinner />;
  if (error && !stats) return <ErrorBanner message={error} onRetry={fetchStats} />;
  if (!stats) return null;

  const sourceLabel = {
    department: "work.department",
    site: "work.site",
    both: "dept + site",
    none: "none matched",
  }[stats.regionSourceField];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white">Engineering Capability</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Live data from HiBob — 5 regions
            <span className="ml-3 inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-slate-800 text-slate-400">
              region field: {sourceLabel}
            </span>
          </p>
        </div>
        <LastRefreshed
          fetchedAt={stats.fetchedAt}
          onRefresh={fetchStats}
          loading={loading}
        />
      </div>

      {error && (
        <div className="bg-amber-950 border border-amber-800 rounded-lg px-4 py-2 text-amber-300 text-sm">
          Last refresh failed: {error}
        </div>
      )}

      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          label="Total Headcount"
          value={stats.totalHeadcount}
          sub="across all regions"
        />
        <StatCard
          label="New Joiners 2026"
          value={stats.newJoiners2026Count}
          sub="since Jan 1 2026"
          accent="#f59e0b"
        />
        <StatCard
          label="Job Titles"
          value={stats.uniqueTitleCount}
          sub="unique titles"
        />
        <StatCard
          label="Avg Tenure"
          value={`${(stats.averageTenureYears ?? 0).toFixed(1)}y`}
          sub="across dated employees"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <HeadcountChart data={stats.headcountByRegion} />
        <TenureChart data={stats.tenureDistribution} />
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TitleDistributionChart data={stats.topTitles} />
        </div>
        <NewJoinersPanel
          count={stats.newJoiners2026Count}
          joiners={stats.newJoiners2026}
        />
      </div>

      {/* Heatmap table */}
      <RegionBreakdownTable
        regions={stats.regions}
        regionColors={stats.headcountByRegion}
        data={stats.regionBreakdown}
      />
    </div>
  );
}
