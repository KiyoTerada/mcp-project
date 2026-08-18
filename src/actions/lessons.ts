"use server";

import { requireSession } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase/server";
import { parseYouTubeVideoId } from "@/lib/youtube";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type LessonActionState = { error: string } | null;

export async function createLesson(
  courseId: string,
  _prev: LessonActionState,
  formData: FormData
): Promise<LessonActionState> {
  await requireSession();

  const title = formData.get("title")?.toString().trim();
  if (!title) return { error: "タイトルは必須です" };

  const youtubeInput = formData.get("youtube_video_id")?.toString().trim() ?? "";
  const videoId = parseYouTubeVideoId(youtubeInput);
  if (!videoId) return { error: "有効なYouTube URLまたは動画IDを入力してください" };

  const durationRaw = formData.get("duration_seconds")?.toString();
  const duration_seconds = durationRaw ? parseInt(durationRaw, 10) || null : null;

  const supabase = createServerClient();
  const { data: last } = await supabase
    .from("lessons")
    .select("position")
    .eq("course_id", courseId)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  const position = (last?.position ?? -1) + 1;

  const { error } = await supabase.from("lessons").insert({
    course_id: courseId,
    title,
    description: formData.get("description")?.toString() ?? "",
    youtube_video_id: videoId,
    duration_seconds,
    position,
  });

  if (error) return { error: error.message };

  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}`);
}

export async function updateLesson(
  lessonId: string,
  courseId: string,
  _prev: LessonActionState,
  formData: FormData
): Promise<LessonActionState> {
  await requireSession();

  const title = formData.get("title")?.toString().trim();
  if (!title) return { error: "タイトルは必須です" };

  const youtubeInput = formData.get("youtube_video_id")?.toString().trim() ?? "";
  const videoId = parseYouTubeVideoId(youtubeInput);
  if (!videoId) return { error: "有効なYouTube URLまたは動画IDを入力してください" };

  const durationRaw = formData.get("duration_seconds")?.toString();
  const duration_seconds = durationRaw ? parseInt(durationRaw, 10) || null : null;

  const supabase = createServerClient();
  const { error } = await supabase
    .from("lessons")
    .update({
      title,
      description: formData.get("description")?.toString() ?? "",
      youtube_video_id: videoId,
      duration_seconds,
    })
    .eq("id", lessonId);

  if (error) return { error: error.message };

  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}`);
}

export async function deleteLesson(
  lessonId: string,
  courseId: string
): Promise<void> {
  await requireSession();

  const supabase = createServerClient();
  await supabase.from("lessons").delete().eq("id", lessonId);

  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}`);
}

export async function toggleLessonPublished(
  lessonId: string,
  courseId: string,
  published: boolean
): Promise<void> {
  await requireSession();

  const supabase = createServerClient();
  await supabase
    .from("lessons")
    .update({ is_published: published })
    .eq("id", lessonId);

  revalidatePath(`/admin/courses/${courseId}`);
}

export async function reorderLessons(
  courseId: string,
  orderedIds: string[]
): Promise<void> {
  await requireSession();

  const supabase = createServerClient();
  await Promise.all(
    orderedIds.map((id, index) =>
      supabase.from("lessons")
        .update({ position: index })
        .eq("id", id)
        .eq("course_id", courseId)  // 所有権確認: 別コースのレッスンは更新されない
    )
  );

  revalidatePath(`/admin/courses/${courseId}`);
}
