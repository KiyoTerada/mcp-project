import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getCourse, getPublishedLessons } from "@/lib/queries";
import { YouTubePlayer } from "@/components/public/youtube-player";
import { LessonList } from "@/components/public/lesson-list";

export async function generateMetadata(props: {
  params: Promise<{ courseId: string; lessonId: string }>;
}): Promise<Metadata> {
  const { courseId, lessonId } = await props.params;

  // getPublishedLessons のキャッシュをページ側と共有するため、個別クエリは不使用
  const [course, lessons] = await Promise.all([
    getCourse(courseId),
    getPublishedLessons(courseId),
  ]);
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!course || !lesson) return { title: "レッスンが見つかりません" };

  return {
    title: `${lesson.title} — ${course.title}`,
    description: lesson.description || undefined,
    openGraph: {
      title: `${lesson.title} — ${course.title}`,
      description: lesson.description || undefined,
    },
  };
}

export default async function LessonPage(props: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await props.params;

  // React.cache により generateMetadata の結果を再利用 — DB呼び出しなし
  const [typedCourse, typedLessons] = await Promise.all([
    getCourse(courseId),
    getPublishedLessons(courseId),
  ]);

  if (!typedCourse) notFound();

  const currentIdx = typedLessons.findIndex((l) => l.id === lessonId);
  if (currentIdx === -1) notFound();

  const lesson = typedLessons[currentIdx];
  const prevLesson = typedLessons[currentIdx - 1] ?? null;
  const nextLesson = typedLessons[currentIdx + 1] ?? null;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar: dark #1c1d1f */}
      <header className="bg-[#1c1d1f] sticky top-0 z-30 shrink-0">
        <div className="h-14 px-5 flex items-center gap-4">
          {/* Logo left */}
          <Link href="/" className="text-white font-bold text-base tracking-tight shrink-0 hover:text-gray-300 transition-colors">
            StudyHub
          </Link>
          <div className="w-px h-5 bg-gray-700 shrink-0" />
          {/* Course title center */}
          <span className="flex-1 text-sm text-gray-300 truncate font-medium">
            {typedCourse.title}
          </span>
          {/* Back link */}
          <Link
            href={`/courses/${courseId}`}
            className="shrink-0 text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            コースに戻る
          </Link>
          {/* Progress */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 ml-2">
            <span className="text-xs text-gray-500 tabular-nums">
              {currentIdx + 1} / {typedLessons.length}
            </span>
            <div className="w-20 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#a435f0] rounded-full transition-all"
                style={{ width: `${((currentIdx + 1) / typedLessons.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main layout: video area + right sidebar */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: video + info */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Player */}
          <div className="bg-black">
            <div className="max-w-5xl mx-auto w-full">
              <YouTubePlayer videoId={lesson.youtube_video_id} title={lesson.title} />
            </div>
          </div>

          {/* Below video: title + description */}
          <div className="px-8 py-6 border-b border-[#d1d7dc]">
            <h1 className="text-xl font-bold text-[#1c1d1f] mb-2">{lesson.title}</h1>
            {lesson.description && (
              <p className="text-sm text-[#6a6f73] leading-relaxed">{lesson.description}</p>
            )}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-3 px-8 py-5">
            {prevLesson ? (
              <Link
                href={`/courses/${courseId}/lessons/${prevLesson.id}`}
                className="flex items-center gap-3 px-4 py-3 border border-[#d1d7dc] hover:border-[#1c1d1f] rounded transition-colors group"
              >
                <svg className="w-4 h-4 text-[#6a6f73] group-hover:text-[#1c1d1f] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <div>
                  <p className="text-xs text-[#6a6f73] mb-0.5">前のレッスン</p>
                  <p className="text-sm text-[#1c1d1f] font-medium truncate max-w-[180px]">{prevLesson.title}</p>
                </div>
              </Link>
            ) : <div />}

            {nextLesson && (
              <Link
                href={`/courses/${courseId}/lessons/${nextLesson.id}`}
                className="ml-auto flex items-center gap-3 px-4 py-3 bg-[#a435f0] hover:bg-[#8710d8] rounded transition-colors"
              >
                <div className="text-right">
                  <p className="text-xs text-purple-200 mb-0.5">次のレッスン</p>
                  <p className="text-sm text-white font-medium truncate max-w-[180px]">{nextLesson.title}</p>
                </div>
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Right sidebar: course content panel (dark) */}
        <aside className="hidden xl:flex xl:flex-col w-80 bg-[#1c1d1f] border-l border-gray-800 sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden shrink-0">
          <div className="px-5 py-4 border-b border-gray-800 shrink-0">
            <h2 className="text-sm font-semibold text-white">
              コースの内容
              <span className="ml-2 text-xs font-normal text-gray-500">
                {typedLessons.length} レッスン
              </span>
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            <LessonList lessons={typedLessons} courseId={courseId} activeLessonId={lessonId} theme="dark" />
          </div>
        </aside>
      </div>
    </div>
  );
}
