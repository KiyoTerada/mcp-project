import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase/server";
import { CourseForm } from "@/components/admin/course-form";
import { LessonForm } from "@/components/admin/lesson-form";
import { SortableLessonList } from "@/components/admin/sortable-lesson-list";
import { updateCourse } from "@/actions/courses";
import { createLesson } from "@/actions/lessons";
import type { Course, Lesson } from "@/lib/types";

export default async function CourseEditPage(props: {
  params: Promise<{ courseId: string }>;
}) {
  await requireSession();
  const { courseId } = await props.params;

  const supabase = createServerClient();
  const [{ data: course }, { data: lessons }] = await Promise.all([
    supabase.from("courses").select("*").eq("id", courseId).single(),
    supabase.from("lessons").select("*").eq("course_id", courseId).order("position", { ascending: true }),
  ]);

  if (!course) notFound();

  const boundUpdateCourse = updateCourse.bind(null, courseId);
  const boundCreateLesson = createLesson.bind(null, courseId);
  const lessonList = (lessons ?? []) as Lesson[];

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm">
        <Link href="/admin" className="text-slate-500 hover:text-slate-700 transition-colors">
          コース管理
        </Link>
        <svg className="w-3.5 h-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-800 font-medium truncate max-w-[200px]">{(course as Course).title}</span>
      </nav>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
        {/* Course edit form */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm sticky top-6">
            <h2 className="text-base font-bold text-slate-900 mb-5 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              コース情報
            </h2>
            <CourseForm action={boundUpdateCourse} course={course as Course} />
          </div>
        </div>

        {/* Lessons */}
        <div className="xl:col-span-3 space-y-5">
          {/* Lesson list */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 10l4.553-2.369A1 1 0 0121 8.535v6.93a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                </svg>
                レッスン
                <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  {lessonList.length}
                </span>
              </h2>
              {lessonList.length > 1 && (
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                  ドラッグで並び替え
                </p>
              )}
            </div>
            <SortableLessonList lessons={lessonList} courseId={courseId} />
          </div>

          {/* Add lesson form */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-5 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              レッスンを追加
            </h3>
            <LessonForm action={boundCreateLesson} />
          </div>
        </div>
      </div>
    </div>
  );
}
