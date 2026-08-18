# 02: データベーススキーマ作成

## 概要

Supabaseダッシュボードで courses / lessons テーブルを作成する。

## ToDo

- [×] Supabaseプロジェクトを作成（未作成の場合）
- [×] `uuid-ossp` 拡張を有効化
- [×] `courses` テーブルを作成（id, title, description, thumbnail_url, is_published, position, created_at, updated_at）
- [×] `lessons` テーブルを作成（id, course_id, title, description, youtube_video_id, is_published, position, duration_seconds, created_at, updated_at）
- [×] `lessons.course_id` に外部キー制約（ON DELETE CASCADE）を設定
- [×] インデックス作成: `idx_lessons_course_position`, `idx_courses_position`
- [×] `updated_at` 自動更新トリガーを作成
- [×] `.env.local` にSupabaseの実際のURL・キーを設定

## 完了条件

- Supabaseダッシュボードで両テーブルが確認できる
- `src/lib/supabase/server.ts` のクライアントで接続テストが通る

## SQL

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT false,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  youtube_video_id TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  position INTEGER NOT NULL DEFAULT 0,
  duration_seconds INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_lessons_course_position ON lessons(course_id, position);
CREATE INDEX idx_courses_position ON courses(position);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER courses_updated_at BEFORE UPDATE ON courses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER lessons_updated_at BEFORE UPDATE ON lessons
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```
