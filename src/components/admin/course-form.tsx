"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { CourseActionState } from "@/actions/courses";
import type { Course } from "@/lib/types";

interface CourseFormProps {
  action: (prev: CourseActionState, formData: FormData) => Promise<CourseActionState>;
  course?: Course;
}

export function CourseForm({ action, course }: CourseFormProps) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className="space-y-5">
      <Input
        id="title"
        name="title"
        label="コースタイトル"
        defaultValue={course?.title}
        required
        placeholder="例: Webデザイン入門"
      />
      <Textarea
        id="description"
        name="description"
        label="説明"
        defaultValue={course?.description ?? ""}
        placeholder="このコースで学べることを説明してください"
        rows={4}
      />
      <Input
        id="thumbnail_url"
        name="thumbnail_url"
        label="サムネイル画像URL"
        defaultValue={course?.thumbnail_url ?? ""}
        placeholder="https://example.com/image.jpg"
        type="url"
        hint="16:9 比率の画像を推奨"
      />
      {state?.error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg">
          <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-600">{state.error}</p>
        </div>
      )}
      <div className="flex gap-3 pt-1">
        <Button type="submit" disabled={pending}>
          {pending ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              保存中...
            </>
          ) : course ? "変更を保存" : "コースを作成"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => history.back()}>
          キャンセル
        </Button>
      </div>
    </form>
  );
}
