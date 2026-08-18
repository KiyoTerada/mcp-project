# 01: プロジェクト基盤セットアップ

## 概要

パッケージインストール、環境変数設定、Supabaseクライアント作成、TypeScript型定義を行い、開発の土台を整える。

## ToDo

- [×] `@supabase/supabase-js` をインストール
- [×] `@dnd-kit/core` `@dnd-kit/sortable` `@dnd-kit/utilities` をインストール
- [×] `.env.local` を作成し環境変数を定義（NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD, SESSION_SECRET）
- [×] `.env.local` が `.gitignore` に含まれていることを確認
- [×] `src/lib/supabase/server.ts` を作成（service role keyでサーバー専用クライアント）
- [×] `src/lib/types.ts` を作成（Course, Lesson の型定義）
- [×] `src/lib/youtube.ts` を作成（YouTube URL → videoId パーサーユーティリティ）
- [×] `next.config.ts` に YouTube サムネイル画像ドメインを追加（img.youtube.com, i.ytimg.com）

## 完了条件

- `npm run dev` がエラーなく起動する
- `npx tsc --noEmit` で型エラーがない
