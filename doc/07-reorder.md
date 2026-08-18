# 07: ドラッグ&ドロップ並び替え

## 概要

管理者がコースの表示順序とレッスンの表示順序をドラッグ&ドロップで変更できる機能を実装する。

## ToDo

- [×] `src/actions/courses.ts` に `reorderCourses` アクションを追加
- [×] `src/actions/lessons.ts` に `reorderLessons` アクションを追加
- [×] `src/components/admin/sortable-course-list.tsx` を作成（@dnd-kit使用, 'use client'）
- [×] `src/components/admin/sortable-lesson-list.tsx` を作成（@dnd-kit使用, 'use client'）
- [×] 管理ダッシュボードのコース一覧を `sortable-course-list` に置き換え
- [×] コース編集ページのレッスン一覧を `sortable-lesson-list` に置き換え
- [×] ドラッグ中のビジュアルフィードバック（ドラッグハンドル、プレースホルダー）
- [×] 楽観的更新: ドラッグ完了時に即座にUIを更新し、バックグラウンドでサーバーに保存

## 実装メモ

- `@dnd-kit/sortable` の `SortableContext` + `useSortable` を使用
- reorderアクション: 新しい並び順のID配列を受け取り、各レコードのpositionを更新
- エラー時はUIをリバート（楽観的更新の巻き戻し）
- アクセシビリティ: キーボード操作にも対応（@dnd-kitのデフォルト挙動）

## 完了条件

- コース一覧をドラッグ&ドロップで並び替えできる
- レッスン一覧をドラッグ&ドロップで並び替えできる
- 並び替えがDBに保存され、ページ再読み込み後も維持される
- 公開ページの表示順序に反映される
