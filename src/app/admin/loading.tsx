export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-7 w-40 bg-slate-200 rounded-lg" />
          <div className="h-4 w-28 bg-slate-100 rounded-full" />
        </div>
        <div className="h-10 w-36 bg-slate-200 rounded-xl" />
      </div>

      {/* List skeleton */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 px-5 py-4">
            <div className="w-5 h-5 bg-slate-100 rounded" />
            <div className="flex-1 h-4 bg-slate-100 rounded-full" />
            <div className="w-16 h-5 bg-slate-100 rounded-full" />
            <div className="w-16 h-7 bg-slate-100 rounded-lg" />
            <div className="w-14 h-7 bg-slate-100 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
