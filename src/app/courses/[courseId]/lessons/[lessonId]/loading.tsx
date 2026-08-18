export default function LessonLoading() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Top bar skeleton */}
      <div className="bg-slate-900 border-b border-slate-800 h-14 animate-pulse">
        <div className="max-w-7xl mx-auto px-5 h-full flex items-center gap-4">
          <div className="w-6 h-6 bg-slate-700 rounded-lg" />
          <div className="w-px h-5 bg-slate-700" />
          <div className="h-4 w-40 bg-slate-700 rounded-full" />
          <div className="ml-auto h-1.5 w-24 bg-slate-700 rounded-full" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main content skeleton */}
          <div className="xl:col-span-2 space-y-5 animate-pulse">
            {/* Video placeholder */}
            <div className="w-full aspect-video bg-slate-900 rounded-2xl" />
            {/* Info */}
            <div className="bg-slate-900 rounded-2xl p-6 space-y-3">
              <div className="h-6 w-2/3 bg-slate-800 rounded-full" />
              <div className="h-4 w-full bg-slate-800 rounded-full" />
              <div className="h-4 w-4/5 bg-slate-800 rounded-full" />
            </div>
          </div>

          {/* Sidebar skeleton */}
          <div className="xl:col-span-1 animate-pulse">
            <div className="bg-slate-900 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800">
                <div className="h-4 w-28 bg-slate-800 rounded-full" />
              </div>
              <div className="divide-y divide-slate-800">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3.5">
                    <div className="w-7 h-7 rounded-full bg-slate-800 shrink-0" />
                    <div className="flex-1 h-4 bg-slate-800 rounded-full" />
                    <div className="w-8 h-3 bg-slate-800 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
