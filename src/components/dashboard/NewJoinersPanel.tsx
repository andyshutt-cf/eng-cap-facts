import type { NewJoiner } from "@/types/stats";

interface NewJoinersPanelProps {
  count: number;
  joiners: NewJoiner[];
}

function shortRegion(region: string): string {
  return region.replace(/^Engineering\s*/i, "") || region;
}

export default function NewJoinersPanel({
  count,
  joiners,
}: NewJoinersPanelProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-slate-300 text-sm font-semibold uppercase tracking-widest">
          New Joiners 2026
        </h2>
        <span className="text-2xl font-bold text-amber-400">{count}</span>
      </div>
      <div className="overflow-y-auto max-h-64 flex flex-col gap-1 pr-1">
        {joiners.length === 0 && (
          <p className="text-slate-500 text-sm">No joiners yet in 2026.</p>
        )}
        {joiners.map((joiner) => (
          <div
            key={joiner.id}
            className="flex items-center justify-between py-1.5 border-b border-slate-800 last:border-0"
          >
            <div className="flex flex-col">
              <span className="text-slate-200 text-sm">{joiner.name}</span>
              <span className="text-slate-400 text-xs">{joiner.title}</span>
              <span className="text-slate-500 text-xs">
                {shortRegion(joiner.region)}
              </span>
            </div>
            <span className="text-slate-400 text-xs tabular-nums">
              {joiner.startDate}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
