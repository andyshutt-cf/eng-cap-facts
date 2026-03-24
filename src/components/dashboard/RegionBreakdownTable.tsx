import type { RegionBreakdownRow, RegionCount } from "@/types/stats";

interface RegionBreakdownTableProps {
  regions: string[];
  regionColors: RegionCount[];
  data: RegionBreakdownRow[];
}

function shortRegion(region: string): string {
  return region.replace(/^Engineering\s*/i, "") || region;
}

function heatColor(count: number, max: number): string {
  if (count === 0 || max === 0) return "transparent";
  const intensity = (count / max) * 0.6 + 0.05;
  return `rgba(99,102,241,${intensity.toFixed(2)})`;
}

export default function RegionBreakdownTable({
  regions,
  regionColors,
  data,
}: RegionBreakdownTableProps) {
  const colorMap = Object.fromEntries(
    regionColors.map((rc) => [rc.region, rc.color])
  );

  const allCounts = data.flatMap((row) => Object.values(row.counts));
  const maxCount = Math.max(...allCounts, 1);

  const rows = data.slice(0, 20);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <h2 className="text-slate-300 text-sm font-semibold uppercase tracking-widest mb-4">
        Title × Region
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr>
              <th className="text-slate-400 font-medium pb-2 pr-4 whitespace-nowrap">
                Job Title
              </th>
              {regions.map((region) => (
                <th
                  key={region}
                  className="font-medium pb-2 px-2 text-center whitespace-nowrap"
                  style={{ color: colorMap[region] ?? "#94a3b8" }}
                >
                  {shortRegion(region)}
                </th>
              ))}
              <th className="text-slate-400 font-medium pb-2 px-2 text-center">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.title}
                className="border-t border-slate-800 hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-1.5 pr-4 text-slate-300 whitespace-nowrap">
                  {row.title}
                </td>
                {regions.map((region) => {
                  const count = row.counts[region] ?? 0;
                  return (
                    <td
                      key={region}
                      className="py-1.5 px-2 text-center tabular-nums"
                      style={{ background: heatColor(count, maxCount) }}
                    >
                      <span
                        className={
                          count > 0 ? "text-slate-200" : "text-slate-700"
                        }
                      >
                        {count > 0 ? count : "–"}
                      </span>
                    </td>
                  );
                })}
                <td className="py-1.5 px-2 text-center text-slate-300 font-semibold tabular-nums">
                  {row.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
