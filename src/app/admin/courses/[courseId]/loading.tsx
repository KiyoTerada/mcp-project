export default function CourseEditLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2">
        <div className="h-4 w-20 bg-slate-200 rounded-full" />
        <div className="h-3 w-3 bg-slate-200 rounded" />
        <div className="h-4 w-36 bg-slate-200 rounded-full" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
        {/* Form skeleton */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-5">
          <div className="h-5 w-28 bg-slate-200 rounded-full" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-24 bg-slate-100 rounded-full" />
              <div className="h-10 bg-slate-100 rounded-lg" />
            </div>
          ))}
          <div className="h-10 w-32 bg-slate-200 rounded-lg" />
        </div>

        {/* Lesson list skeleton */}
        <div className="xl:col-span-3 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-4">
                <div className="w-4 h-4 bg-slate-100 rounded" />
                <div className="w-5 h-4 bg-slate-100 rounded" />
                <div className="flex-1 h-4 bg-slate-100 rounded-full" />
                <div className="w-16 h-5 bg-slate-100 rounded-full" />
                <div className="w-14 h-7 bg-slate-100 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
