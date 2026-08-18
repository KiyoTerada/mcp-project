# 12: 仕上げ（ローディング・エラー・メタデータ）

## 概要

UX改善のためのローディングUI、エラーハンドリング、SEOメタデータを追加する。

## ToDo

- [×] `src/app/loading.tsx` を作成（トップレベルのローディング）
- [×] `src/app/courses/[courseId]/loading.tsx` を作成
- [×] `src/app/admin/loading.tsx` を作成
- [×] `src/app/error.tsx` を作成（グローバルエラーバウンダリ）
- [×] `src/app/not-found.tsx` を作成（カスタム404ページ）
- [×] `src/app/layout.tsx` の metadata を更新（サイト名、説明）
- [×] 各公開ページに `generateMetadata` または `export const metadata` を設定
- [×] OGP基本設定（タイトル、説明）

## 完了条件

- ページ遷移時にローディングインジケーターが表示される
- 存在しないURLで適切な404ページが表示される
- サーバーエラー時にエラーページが表示され、リトライボタンがある
- ページタイトルが各ページで適切に設定されている
- `npm run build` がエラーなく完了する
- `npm run lint` がエラーなく完了する
