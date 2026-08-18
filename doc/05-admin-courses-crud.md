# 05: コースCRUD（管理画面）

## 概要

管理者がコースを作成・編集・削除・公開/非公開切り替えできる機能を実装する。

## ToDo

- [×] `src/actions/courses.ts` を作成（Server Actions: createCourse, updateCourse, deleteCourse, toggleCoursePublish）
- [×] `src/components/ui/button.tsx` を作成
- [×] `src/components/ui/input.tsx` を作成
- [×] `src/components/ui/textarea.tsx` を作成
- [×] `src/components/ui/toggle.tsx` を作成（公開/非公開スイッチ）
- [×] `src/components/admin/course-form.tsx` を作成（作成/編集兼用フォーム, 'use client'）
- [×] `src/components/admin/delete-button.tsx` を作成（確認ダイアログ付き削除ボタン, 'use client'）
- [×] `src/app/admin/page.tsx` を作成（コース一覧ダッシュボード）
- [×] `src/app/admin/courses/new/page.tsx` を作成（コース新規作成ページ）
- [×] `src/app/admin/courses/[courseId]/page.tsx` を作成（コース編集ページ）

## 実装メモ

- 全Server Actionsで `verifySession()` による認証チェック必須
- 作成後は `redirect('/admin/courses/${id}')` で編集ページへ
- 削除前に確認ダイアログを表示
- `revalidatePath` で管理画面と公開ページの両方を無効化

## 完了条件

- コースの作成・編集・削除ができる
- 公開/非公開の切り替えができる
- 未認証状態でServer Actionsを直接呼んでもエラーになる
