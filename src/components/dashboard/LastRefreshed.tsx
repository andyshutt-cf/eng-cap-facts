"use client";

interface LastRefreshedProps {
  fetchedAt: string;
  onRefresh: () => void;
  loading: boolean;
}

export default function LastRefreshed({
  fetchedAt,
  onRefresh,
  loading,
}: LastRefreshedProps) {
  const date = new Date(fetchedAt);
  const formatted = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="flex items-center gap-3 text-slate-500 text-xs">
      <span>Last refreshed: {formatted}</span>
      <button
        onClick={onRefresh}
        disabled={loading}
        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-300 rounded transition-colors text-xs"
      >
        {loading ? "Refreshing…" : "Refresh"}
      </button>
    </div>
  );
}
