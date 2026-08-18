export default function CourseDetailLoading() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav skeleton */}
      <div className="bg-white border-b border-slate-100 h-14" />

      {/* Hero skeleton */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 animate-pulse">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 space-y-4">
              <div className="h-8 w-3/4 bg-white/10 rounded-xl" />
              <div className="h-8 w-1/2 bg-white/10 rounded-xl" />
              <div className="h-4 w-full bg-white/10 rounded-full" />
              <div className="h-4 w-4/5 bg-white/10 rounded-full" />
              <div className="h-11 w-40 bg-indigo-500/30 rounded-xl mt-2" />
            </div>
            <div className="lg:col-span-2">
              <div className="w-full aspect-video bg-white/5 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Lesson list skeleton */}
      <main className="max-w-6xl mx-auto px-6 py-10 animate-pulse">
        <div className="max-w-xl">
          <div className="h-6 w-36 bg-slate-200 rounded-full mb-4" />
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-4 py-4">
                <div className="w-7 h-7 rounded-full bg-slate-100 shrink-0" />
                <div className="flex-1 h-4 bg-slate-100 rounded-full" />
                <div className="w-10 h-3 bg-slate-100 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
