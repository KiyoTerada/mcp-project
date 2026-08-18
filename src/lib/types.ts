export type Course = {
  id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  is_published: boolean;
  position: number;
  created_at: string;
  updated_at: string;
};

export type Lesson = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  youtube_video_id: string;
  is_published: boolean;
  position: number;
  duration_seconds: number | null;
  created_at: string;
  updated_at: string;
};
