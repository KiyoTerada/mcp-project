import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { CourseForm } from "@/components/admin/course-form";
import { createCourse } from "@/actions/courses";

export default async function NewCoursePage() {
  await requireSession();

  return (
    <div className="max-w-xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6">
        <Link href="/admin" className="text-slate-500 hover:text-slate-700 transition-colors">
          コース管理
        </Link>
        <svg className="w-3.5 h-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-800 font-medium">新規コース作成</span>
      </nav>

      <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900 mb-6">新規コース作成</h1>
        <CourseForm action={createCourse} />
      </div>
    </div>
  );
}
