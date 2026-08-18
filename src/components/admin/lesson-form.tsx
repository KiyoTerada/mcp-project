"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { LessonActionState } from "@/actions/lessons";
import type { Lesson } from "@/lib/types";

interface LessonFormProps {
  action: (prev: LessonActionState, formData: FormData) => Promise<LessonActionState>;
  lesson?: Lesson;
}

export function LessonForm({ action, lesson }: LessonFormProps) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className="space-y-5">
      <Input
        id="lesson-title"
        name="title"
        label="レッスンタイトル"
        defaultValue={lesson?.title}
        required
        placeholder="例: セクション1: はじめに"
      />
      <Textarea
        id="lesson-description"
        name="description"
        label="説明"
        defaultValue={lesson?.description ?? ""}
        placeholder="このレッスンの内容を説明してください"
        rows={3}
      />
      <Input
        id="youtube_video_id"
        name="youtube_video_id"
        label="YouTube URL または 動画ID"
        defaultValue={lesson?.youtube_video_id}
        required
        placeholder="https://youtube.com/watch?v=... または dQw4w9WgXcQ"
        hint="YouTube の URL または 11文字の動画IDを入力"
      />
      <Input
        id="duration_seconds"
        name="duration_seconds"
        label="動画時間（秒）"
        defaultValue={lesson?.duration_seconds?.toString() ?? ""}
        type="number"
        min={0}
        placeholder="例: 600（10分）"
        hint="省略可"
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
          ) : lesson ? "変更を保存" : "レッスンを追加"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => history.back()}>
          キャンセル
        </Button>
      </div>
    </form>
  );
}
