interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: string;
}

export default function StatCard({ label, value, sub, accent }: StatCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-1">
      <p className="text-slate-400 text-xs uppercase tracking-widest font-medium">
        {label}
      </p>
      <p
        className="text-4xl font-bold tabular-nums"
        style={{ color: accent ?? "#f8fafc" }}
      >
        {value}
      </p>
      {sub && <p className="text-slate-500 text-xs">{sub}</p>}
    </div>
  );
}
