import Link from "next/link";
import Image from "next/image";
import type { Course } from "@/lib/types";

interface CourseCardProps {
  course: Course;
  lessonCount: number;
}

function StarRating({ rating = 4.5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <svg key={star} className="w-3.5 h-3.5" viewBox="0 0 24 24">
            {half ? (
              <>
                <defs>
                  <linearGradient id={`half-${star}`}>
                    <stop offset="50%" stopColor="#e59819" />
                    <stop offset="50%" stopColor="#d1d7dc" />
                  </linearGradient>
                </defs>
                <path
                  fill={`url(#half-${star})`}
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                />
              </>
            ) : (
              <path
                fill={filled ? "#e59819" : "#d1d7dc"}
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}

export function CourseCard({ course, lessonCount }: CourseCardProps) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className="group flex flex-col bg-white border border-[#d1d7dc] rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200"
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-video bg-[#f7f9fa] overflow-hidden">
        {course.thumbnail_url ? (
          <Image
            src={course.thumbnail_url}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#f7f9fa]">
            <svg className="w-12 h-12 text-[#d1d7dc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3 gap-1">
        <h2 className="text-[0.95rem] font-bold text-[#1c1d1f] leading-snug line-clamp-2">
          {course.title}
        </h2>
        <p className="text-xs text-[#6a6f73]">オンラインコース</p>

        {/* Star rating row */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-xs font-bold text-[#e59819]">4.5</span>
          <StarRating rating={4.5} />
          <span className="text-xs text-[#6a6f73]">({lessonCount} レッスン)</span>
        </div>
      </div>
    </Link>
  );
}
