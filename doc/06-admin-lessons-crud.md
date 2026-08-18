# 06: レッスンCRUD（管理画面）

## 概要

管理者がコース内にレッスン（YouTube動画）を追加・編集・削除・公開/非公開切り替えできる機能を実装する。

## ToDo

- [×] `src/actions/lessons.ts` を作成（Server Actions: createLesson, updateLesson, deleteLesson, toggleLessonPublish）
- [×] `src/components/admin/lesson-form.tsx` を作成（レッスン作成/編集フォーム, 'use client'）
- [×] コース編集ページ (`/admin/courses/[courseId]`) にレッスン一覧セクションを追加
- [×] レッスン追加フォームをコース編集ページ内に配置
- [×] 各レッスンに編集・削除・公開切り替えボタンを配置
- [×] YouTube URL入力時にvideoIdを自動抽出して保存（`src/lib/youtube.ts`を使用）
- [×] YouTube URLのバリデーション（不正なURLの場合エラー表示）

## 実装メモ

- レッスン管理はコース編集ページ内で完結させる（別ページ遷移なし）
- YouTube URL形式: `youtube.com/watch?v=xxx`, `youtu.be/xxx`, `youtube.com/embed/xxx` に対応
- 新規レッスン作成時、positionは既存レッスン数に基づいて自動設定
- `duration_seconds` はMVPでは手動入力（任意項目）

## 完了条件

- コース編集ページからレッスンの追加・編集・削除ができる
- YouTube URLを入力するとvideoIdが正しく抽出される
- 不正なURLではバリデーションエラーが表示される
- 公開/非公開の切り替えが機能する
