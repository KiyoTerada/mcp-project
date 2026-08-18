# 09: 公開ページ — コース詳細

## 概要

コースの説明とレッスン一覧（カリキュラム）を表示するページ。

## ToDo

- [×] `src/app/courses/[courseId]/page.tsx` を作成
- [×] `src/components/public/lesson-list.tsx` を作成（カリキュラム表示）
- [×] コースタイトル、説明文を表示
- [×] 公開レッスンをposition順にリスト表示（レッスン番号、タイトル、再生時間）
- [×] 各レッスンに動画再生ページへの `<Link>` を設置
- [×] コースが存在しない or 非公開の場合は `notFound()` を返す
- [×] メタデータ（title, description）を動的に設定

## 実装メモ

- Server Componentとして実装
- `params` は Promise なので `await` する
- `is_published = true` のコースかつレッスンも `is_published = true` のみ表示
- レッスン再生時間は `duration_seconds` から「○分○秒」形式に変換

## 完了条件

- `/courses/[courseId]` でコース詳細が表示される
- 公開レッスンのみカリキュラムに表示される
- 存在しない/非公開コースでは404が表示される
- レッスンをクリックすると動画再生ページに遷移する
