import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { requireSession } from "@/lib/auth";
import { SortableCourseList } from "@/components/admin/sortable-course-list";
import type { Course } from "@/lib/types";

export default async function AdminPage() {
  await requireSession();

  const supabase = createServerClient();
  const { data: courses } = await supabase
    .from("courses")
    .select("*")
    .order("position", { ascending: true });

  const courseList = (courses ?? []) as Course[];
  const publishedCount = courseList.filter((c) => c.is_published).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">コース管理</h1>
          <p className="text-sm text-slate-500 mt-0.5 flex items-center flex-wrap gap-x-2 gap-y-1">
            <span>全 {courseList.length} コース</span>
            {publishedCount > 0 && (
              <span className="inline-flex items-center gap-1 text-emerald-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                {publishedCount} 公開中
              </span>
            )}
          </p>
        </div>
        <Link href="/admin/courses/new"
          className="shrink-0 inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl shadow-sm shadow-indigo-200 transition-all duration-150">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:inline">新規コース作成</span>
          <span className="sm:hidden">追加</span>
        </Link>
      </div>

      {/* Hint */}
      {courseList.length > 1 && (
        <p className="flex items-center gap-1.5 text-xs text-slate-400">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
          ドラッグで並び替えができます
        </p>
      )}

      <SortableCourseList courses={courseList} />
    </div>
  );
}
