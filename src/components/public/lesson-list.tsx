import Link from "next/link";
import type { Lesson } from "@/lib/types";

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

interface LessonListProps {
  lessons: Lesson[];
  courseId: string;
  activeLessonId?: string;
  theme?: "light" | "dark";
}

export function LessonList({ lessons, courseId, activeLessonId, theme = "light" }: LessonListProps) {
  const isDark = theme === "dark";

  return (
    <ol className={`divide-y ${isDark ? "divide-gray-800" : "divide-[#d1d7dc]"}`}>
      {lessons.map((lesson, idx) => {
        const isActive = lesson.id === activeLessonId;
        const isFirst = idx === 0;

        return (
          <li key={lesson.id}>
            <Link
              href={`/courses/${courseId}/lessons/${lesson.id}`}
              className={`group flex items-center gap-3 px-4 py-3 transition-colors
                ${isActive
                  ? isDark
                    ? "bg-[#a435f0]/20 border-l-2 border-[#a435f0]"
                    : "bg-purple-50 border-l-2 border-[#a435f0]"
                  : isDark
                    ? "hover:bg-gray-800"
                    : "hover:bg-[#f7f9fa]"
                }`}
            >
              {/* Checkbox circle */}
              <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                ${isActive
                  ? "border-[#a435f0] bg-[#a435f0]"
                  : isDark
                    ? "border-gray-600 group-hover:border-gray-400"
                    : "border-[#d1d7dc] group-hover:border-[#6a6f73]"
                }`}>
                {isActive && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </div>

              {/* Title */}
              <span className={`flex-1 text-sm truncate
                ${isActive
                  ? isDark ? "text-white font-semibold" : "text-[#a435f0] font-semibold"
                  : isDark
                    ? "text-gray-300 group-hover:text-white"
                    : "text-[#1c1d1f] group-hover:text-[#a435f0]"
                }`}>
                {lesson.title}
              </span>

              {/* Right side: preview badge or duration */}
              <div className="flex items-center gap-2 shrink-0">
                {isFirst && !activeLessonId && (
                  <span className={`text-xs px-1.5 py-0.5 border rounded font-medium
                    ${isDark
                      ? "border-gray-600 text-gray-400"
                      : "border-[#a435f0] text-[#a435f0]"
                    }`}>
                    プレビュー
                  </span>
                )}
                {lesson.duration_seconds != null && (
                  <span className={`text-xs tabular-nums
                    ${isActive
                      ? isDark ? "text-purple-300" : "text-[#a435f0]"
                      : isDark ? "text-gray-600" : "text-[#6a6f73]"
                    }`}>
                    {formatDuration(lesson.duration_seconds)}
                  </span>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
