import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { CourseCard } from "@/components/public/course-card";
import type { Course } from "@/lib/types";

export default async function HomePage() {
  const supabase = createServerClient();
  const [{ data: courses }, { data: lessonRows }] = await Promise.all([
    supabase.from("courses").select("*").eq("is_published", true).order("position", { ascending: true }),
    supabase.from("lessons").select("course_id").eq("is_published", true),
  ]);

  const lessonCountMap = (lessonRows ?? []).reduce<Record<string, number>>(
    (acc, { course_id }) => { acc[course_id] = (acc[course_id] ?? 0) + 1; return acc; }, {}
  );
  const courseList = (courses ?? []) as Course[];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-[#d1d7dc] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-[#1c1d1f] tracking-tight">
            StudyHub
          </Link>
          <Link
            href="/admin/login"
            className="text-sm font-medium text-[#1c1d1f] hover:text-[#a435f0] transition-colors px-3 py-1.5 border border-[#1c1d1f] hover:border-[#a435f0] rounded"
          >
            管理者ログイン
          </Link>
        </div>
      </header>

      {/* Hero banner */}
      <section className="bg-[#1c1d1f] text-white">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h1 className="text-4xl font-bold mb-3 leading-tight">スキルを磨こう</h1>
          <p className="text-gray-300 text-base mb-6 max-w-lg">
            厳選された動画コースで、いつでもどこでも学習を始めましょう。
          </p>
          {/* Decorative search bar */}
          <div className="flex max-w-xl">
            <input
              type="text"
              placeholder="コースを検索..."
              readOnly
              className="flex-1 px-4 py-2.5 text-[#1c1d1f] text-sm bg-white border-2 border-white rounded-l outline-none cursor-default"
            />
            <button
              type="button"
              className="bg-[#a435f0] hover:bg-[#8710d8] text-white text-sm font-bold px-5 py-2.5 rounded-r transition-colors"
            >
              検索
            </button>
          </div>
          {courseList.length > 0 && (
            <div className="flex items-center gap-6 mt-8">
              <div>
                <span className="text-2xl font-bold text-white">{courseList.length}</span>
                <span className="text-sm text-gray-400 ml-1.5">コース</span>
              </div>
              <div className="w-px h-6 bg-gray-700" />
              <div>
                <span className="text-2xl font-bold text-white">
                  {Object.values(lessonCountMap).reduce((a, b) => a + b, 0)}
                </span>
                <span className="text-sm text-gray-400 ml-1.5">レッスン</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Course grid */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {courseList.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-full bg-[#f7f9fa] border border-[#d1d7dc] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#d1d7dc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M15 10l4.553-2.369A1 1 0 0121 8.535v6.93a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
              </svg>
            </div>
            <p className="text-[#1c1d1f] font-semibold">まもなく公開予定</p>
            <p className="text-sm text-[#6a6f73] mt-1">コンテンツを準備中です。しばらくお待ちください。</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1c1d1f]">人気のコース</h2>
              <span className="text-sm text-[#6a6f73]">{courseList.length} コース</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {courseList.map((course) => (
                <CourseCard key={course.id} course={course} lessonCount={lessonCountMap[course.id] ?? 0} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
