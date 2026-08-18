"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove, SortableContext, sortableKeyboardCoordinates,
  useSortable, verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Toggle } from "@/components/ui/toggle";
import { DeleteButton } from "@/components/admin/delete-button";
import { reorderCourses, toggleCoursePublished, deleteCourse } from "@/actions/courses";
import type { Course } from "@/lib/types";

interface SortableCourseItemProps {
  course: Course;
  onTogglePublish: (id: string, published: boolean) => void;
}

function SortableCourseItem({ course, onTogglePublish }: SortableCourseItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: course.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };

  return (
    <div ref={setNodeRef} style={style}
      className={`group flex items-center gap-3 px-5 py-4 bg-white hover:bg-slate-50/70 transition-colors ${isDragging ? "shadow-lg rounded-xl z-10" : ""}`}>
      {/* Drag handle */}
      <button {...listeners} {...attributes}
        className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors touch-none shrink-0 p-0.5"
        aria-label="ドラッグして並び替え">
        <svg width="14" height="20" viewBox="0 0 14 20" fill="currentColor">
          <circle cx="4" cy="4" r="1.5" /><circle cx="10" cy="4" r="1.5" />
          <circle cx="4" cy="10" r="1.5" /><circle cx="10" cy="10" r="1.5" />
          <circle cx="4" cy="16" r="1.5" /><circle cx="10" cy="16" r="1.5" />
        </svg>
      </button>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{course.title}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 sm:gap-3 opacity-80 group-hover:opacity-100 transition-opacity">
        <span className="flex items-center gap-2">
          <Toggle
            checked={course.is_published}
            onChange={(val) => onTogglePublish(course.id, val)}
          />
          <span className={`hidden sm:inline text-xs font-medium ${course.is_published ? "text-indigo-600" : "text-slate-400"}`}>
            {course.is_published ? "公開中" : "非公開"}
          </span>
        </span>
        <Link href={`/admin/courses/${course.id}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span className="hidden sm:inline">編集</span>
        </Link>
        <DeleteButton onDelete={deleteCourse.bind(null, course.id)} />
      </div>
    </div>
  );
}

export function SortableCourseList({ courses }: { courses: Course[] }) {
  const [items, setItems] = useState<Course[]>(courses);
  const [, startTransition] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleTogglePublish(id: string, published: boolean) {
    setItems((prev) => prev.map((c) => c.id === id ? { ...c, is_published: published } : c));
    startTransition(async () => {
      try {
        await toggleCoursePublished(id, published);
      } catch {
        setItems((prev) => prev.map((c) => c.id === id ? { ...c, is_published: !published } : c));
      }
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((c) => c.id === active.id);
    const newIndex = items.findIndex((c) => c.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const prevItems = items;
    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);

    startTransition(async () => {
      try {
        await reorderCourses(reordered.map((c) => c.id));
      } catch {
        setItems(prevItems);
      }
    });
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-600">コースがありません</p>
        <p className="text-xs text-slate-400 mt-1">「新規コース作成」から最初のコースを追加してください</p>
      </div>
    );
  }

  return (
    <DndContext id="courses-dnd" sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((c) => c.id)} strategy={verticalListSortingStrategy}>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
          {items.map((course) => (
            <SortableCourseItem key={course.id} course={course} onTogglePublish={handleTogglePublish} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
