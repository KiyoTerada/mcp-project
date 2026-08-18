function SkeletonCard() {
  return (
    <div className="flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-pulse">
      <div className="w-full aspect-video bg-slate-100" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-slate-100 rounded-full w-4/5" />
        <div className="h-3 bg-slate-100 rounded-full w-full" />
        <div className="h-3 bg-slate-100 rounded-full w-2/3" />
        <div className="pt-2 border-t border-slate-100">
          <div className="h-3 bg-slate-100 rounded-full w-1/4" />
        </div>
      </div>
    </div>
  );
}

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero skeleton */}
      <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950">
        <div className="max-w-5xl mx-auto px-6 py-16 space-y-4 animate-pulse">
          <div className="h-5 w-40 bg-white/10 rounded-full" />
          <div className="h-10 w-2/3 bg-white/10 rounded-xl" />
          <div className="h-10 w-1/2 bg-white/10 rounded-xl" />
          <div className="h-5 w-80 bg-white/10 rounded-full" />
        </div>
      </div>
      {/* Cards skeleton */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="h-6 w-32 bg-slate-200 rounded-full mb-7 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </main>
    </div>
  );
}
