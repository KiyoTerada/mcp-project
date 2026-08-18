"use client";

import { useState, useTransition } from "react";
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
import { reorderLessons, toggleLessonPublished, deleteLesson } from "@/actions/lessons";
import type { Lesson } from "@/lib/types";

interface SortableLessonItemProps {
  lesson: Lesson;
  courseId: string;
  index: number;
  onTogglePublish: (id: string, published: boolean) => void;
}

function SortableLessonItem({ lesson, courseId, index, onTogglePublish }: SortableLessonItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: lesson.id });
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

      {/* Index badge */}
      <span className="text-xs font-bold text-slate-300 w-5 text-center shrink-0">{index + 1}</span>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{lesson.title}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 sm:gap-3 opacity-80 group-hover:opacity-100 transition-opacity">
        <span className="flex items-center gap-2">
          <Toggle
            checked={lesson.is_published}
            onChange={(val) => onTogglePublish(lesson.id, val)}
          />
          <span className={`hidden sm:inline text-xs font-medium ${lesson.is_published ? "text-indigo-600" : "text-slate-400"}`}>
            {lesson.is_published ? "公開中" : "非公開"}
          </span>
        </span>
        <DeleteButton onDelete={deleteLesson.bind(null, lesson.id, courseId)} />
      </div>
    </div>
  );
}

export function SortableLessonList({ lessons, courseId }: { lessons: Lesson[]; courseId: string }) {
  const [items, setItems] = useState<Lesson[]>(lessons);
  const [, startTransition] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleTogglePublish(id: string, published: boolean) {
    setItems((prev) => prev.map((l) => l.id === id ? { ...l, is_published: published } : l));
    startTransition(async () => {
      try {
        await toggleLessonPublished(id, courseId, published);
      } catch {
        setItems((prev) => prev.map((l) => l.id === id ? { ...l, is_published: !published } : l));
      }
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((l) => l.id === active.id);
    const newIndex = items.findIndex((l) => l.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const prevItems = items;
    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);

    startTransition(async () => {
      try {
        await reorderLessons(courseId, reordered.map((l) => l.id));
      } catch {
        setItems(prevItems);
      }
    });
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-10 bg-slate-50 rounded-xl border border-slate-200 border-dashed mb-6">
        <p className="text-sm text-slate-500">レッスンがまだありません</p>
      </div>
    );
  }

  return (
    <DndContext id="lessons-dnd" sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((l) => l.id)} strategy={verticalListSortingStrategy}>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100 mb-6">
          {items.map((lesson, idx) => (
            <SortableLessonItem
              key={lesson.id}
              lesson={lesson}
              courseId={courseId}
              index={idx}
              onTogglePublish={handleTogglePublish}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
