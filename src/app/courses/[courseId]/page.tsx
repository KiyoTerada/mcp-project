import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getCourse, getPublishedLessons } from "@/lib/queries";
import { LessonList } from "@/components/public/lesson-list";

export async function generateMetadata(props: {
  params: Promise<{ courseId: string }>;
}): Promise<Metadata> {
  const { courseId } = await props.params;
  const course = await getCourse(courseId);

  if (!course) return { title: "コースが見つかりません" };

  return {
    title: course.title,
    description: course.description || undefined,
    openGraph: {
      title: course.title,
      description: course.description || undefined,
      images: course.thumbnail_url ? [{ url: course.thumbnail_url }] : [],
    },
  };
}

export default async function CourseDetailPage(props: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await props.params;

  // React.cache によりgenerateMetadata の呼び出し結果を再利用 — DB呼び出しなし
  const [typedCourse, typedLessons] = await Promise.all([
    getCourse(courseId),
    getPublishedLessons(courseId),
  ]);

  if (!typedCourse) notFound();

  const firstLesson = typedLessons[0];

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

      {/* Dark hero banner */}
      <div className="bg-[#1c1d1f]">
        <div className="max-w-6xl mx-auto px-6 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs mb-4">
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              ホーム
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-300 truncate max-w-[300px]">{typedCourse.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: course info */}
            <div className="lg:col-span-2 space-y-3">
              <h1 className="text-3xl font-bold text-white leading-tight">
                {typedCourse.title}
              </h1>
              {typedCourse.description && (
                <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                  {typedCourse.description}
                </p>
              )}
              {/* Stats row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-[#e59819]">4.5</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} className="w-3 h-3" viewBox="0 0 24 24">
                        <path
                          fill={s <= 4 ? "#e59819" : "#d1d7dc"}
                          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                        />
                      </svg>
                    ))}
                  </div>
                </div>
                <span className="text-gray-400 text-sm">
                  {typedLessons.length} レッスン
                </span>
                <span className="text-gray-400 text-sm">最終更新: 2025年</span>
              </div>
            </div>

            {/* Right: empty column spacer on large — CTA card floats absolutely on desktop */}
            <div className="lg:col-span-1 hidden lg:block" />
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left 2/3: curriculum */}
          <div className="lg:col-span-2">
            <div className="border border-[#d1d7dc] rounded">
              <div className="px-5 py-4 border-b border-[#d1d7dc]">
                <h2 className="text-lg font-bold text-[#1c1d1f]">
                  コースの内容
                  <span className="ml-2 text-sm font-normal text-[#6a6f73]">
                    ({typedLessons.length} レッスン)
                  </span>
                </h2>
              </div>
              {typedLessons.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <p className="text-sm text-[#6a6f73]">レッスンはまだ公開されていません。</p>
                </div>
              ) : (
                <LessonList lessons={typedLessons} courseId={courseId} />
              )}
            </div>
          </div>

          {/* Right 1/3: sticky CTA card */}
          <div className="lg:col-span-1">
            <div className="border border-[#d1d7dc] rounded shadow-lg sticky top-20 bg-white overflow-hidden">
              {/* Thumbnail or placeholder */}
              <div className="relative w-full aspect-video bg-[#f7f9fa]">
                {typedCourse.thumbnail_url ? (
                  <Image
                    src={typedCourse.thumbnail_url}
                    alt={typedCourse.title}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-14 h-14 text-[#d1d7dc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                )}
              </div>

              <div className="p-5 space-y-4">
                {firstLesson ? (
                  <Link
                    href={`/courses/${courseId}/lessons/${firstLesson.id}`}
                    className="block w-full text-center bg-[#a435f0] hover:bg-[#8710d8] text-white font-bold text-sm py-3 rounded transition-colors"
                  >
                    学習を始める
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="block w-full text-center bg-[#d1d7dc] text-[#6a6f73] font-bold text-sm py-3 rounded cursor-not-allowed"
                  >
                    学習を始める
                  </button>
                )}

                {/* Stats */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2 text-sm text-[#1c1d1f]">
                    <svg className="w-4 h-4 text-[#6a6f73] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M15 10l4.553-2.369A1 1 0 0121 8.535v6.93a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                    </svg>
                    <span>{typedLessons.length} レッスン</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#1c1d1f]">
                    <svg className="w-4 h-4 text-[#6a6f73] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>フルアクセス</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
