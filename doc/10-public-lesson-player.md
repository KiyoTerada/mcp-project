# 10: 公開ページ — 動画再生

## 概要

YouTube動画を埋め込み再生するレッスンページ。サイドバーまたは下部にレッスン一覧を表示し、レッスン間を移動できる。

## ToDo

- [×] `src/app/courses/[courseId]/lessons/[lessonId]/page.tsx` を作成
- [×] `src/components/public/youtube-player.tsx` を作成（YouTube iframe埋め込み, 'use client'）
- [×] レッスンタイトルを表示
- [×] レッスン説明文を表示（ある場合）
- [×] 同コース内の他レッスン一覧をサイドバー（PC）または下部（モバイル）に表示
- [×] 現在再生中のレッスンをハイライト表示
- [×] 前のレッスン/次のレッスンのナビゲーションボタン
- [×] レッスンが存在しない or 非公開の場合は `notFound()` を返す
- [×] メタデータ（title）を動的に設定

## 実装メモ

- YouTube iframe: `https://www.youtube.com/embed/{videoId}`
- アスペクト比 16:9 を維持（`aspect-video`クラス）
- `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`
- `params` は Promise — `courseId` と `lessonId` 両方を await する

## 完了条件

- `/courses/[courseId]/lessons/[lessonId]` でYouTube動画が再生できる
- 同コース内の他レッスンに移動できる
- 現在のレッスンがハイライトされる
- 存在しない/非公開レッスンでは404が表示される
- モバイルでも動画が正しく表示される
