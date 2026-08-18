"use server";

import { requireSession } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type CourseActionState = { error: string } | null;

function parseThumbnailUrl(raw: string): { url: string | null; error?: string } {
  if (!raw) return { url: null };
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") {
      return { url: null, error: "サムネイルURLは https:// から始まる必要があります" };
    }
    return { url: raw };
  } catch {
    return { url: null, error: "サムネイルURLが無効です" };
  }
}

export async function createCourse(
  _prev: CourseActionState,
  formData: FormData
): Promise<CourseActionState> {
  await requireSession();

  const title = formData.get("title")?.toString().trim();
  if (!title) return { error: "タイトルは必須です" };

  const thumbnailRaw = formData.get("thumbnail_url")?.toString().trim() ?? "";
  const thumb = parseThumbnailUrl(thumbnailRaw);
  if (thumb.error) return { error: thumb.error };

  const supabase = createServerClient();
  const { data: last } = await supabase
    .from("courses")
    .select("position")
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  const position = (last?.position ?? -1) + 1;

  const { error } = await supabase.from("courses").insert({
    title,
    description: formData.get("description")?.toString() ?? "",
    thumbnail_url: thumb.url,
    position,
  });

  if (error) return { error: error.message };

  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateCourse(
  courseId: string,
  _prev: CourseActionState,
  formData: FormData
): Promise<CourseActionState> {
  await requireSession();

  const title = formData.get("title")?.toString().trim();
  if (!title) return { error: "タイトルは必須です" };

  const thumbnailRaw = formData.get("thumbnail_url")?.toString().trim() ?? "";
  const thumb = parseThumbnailUrl(thumbnailRaw);
  if (thumb.error) return { error: thumb.error };

  const supabase = createServerClient();
  const { error } = await supabase
    .from("courses")
    .update({
      title,
      description: formData.get("description")?.toString() ?? "",
      thumbnail_url: thumb.url,
    })
    .eq("id", courseId);

  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}`);
}

export async function deleteCourse(courseId: string): Promise<void> {
  await requireSession();

  const supabase = createServerClient();
  await supabase.from("courses").delete().eq("id", courseId);

  revalidatePath("/admin");
  redirect("/admin");
}

export async function toggleCoursePublished(
  courseId: string,
  published: boolean
): Promise<void> {
  await requireSession();

  const supabase = createServerClient();
  await supabase
    .from("courses")
    .update({ is_published: published })
    .eq("id", courseId);

  revalidatePath("/admin");
  revalidatePath(`/admin/courses/${courseId}`);
}

export async function reorderCourses(orderedIds: string[]): Promise<void> {
  await requireSession();

  const supabase = createServerClient();
  await Promise.all(
    orderedIds.map((id, index) =>
      supabase.from("courses").update({ position: index }).eq("id", id)
    )
  );

  revalidatePath("/admin");
}
