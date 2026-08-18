import { cache } from "react";
import { createServerClient } from "@/lib/supabase/server";
import type { Course, Lesson } from "@/lib/types";

// React.cache: リクエスト単位でメモ化 — 同一引数での2回目以降はDBを叩かない
export const getServerClient = cache(() => createServerClient());

export const getCourse = cache(async (courseId: string): Promise<Course | null> => {
  const { data } = await getServerClient()
    .from("courses")
    .select("*")
    .eq("id", courseId)
    .eq("is_published", true)
    .single();
  return data as Course | null;
});

export const getPublishedLessons = cache(async (courseId: string): Promise<Lesson[]> => {
  const { data } = await getServerClient()
    .from("lessons")
    .select("*")
    .eq("course_id", courseId)
    .eq("is_published", true)
    .order("position", { ascending: true });
  return (data ?? []) as Lesson[];
});
