# 03: 管理者認証

## 概要

環境変数パスワードによる簡易管理者認証を実装する。HTTP-only Cookieでセッション管理し、`proxy.ts`で管理画面を保護する。

## ToDo

- [×] `src/lib/auth.ts` を作成（generateSessionToken, createSession, verifySession, deleteSession）
- [×] `src/proxy.ts` を作成（`/admin/*` を保護、`/admin/login` は除外）
- [×] `src/app/api/admin/login/route.ts` を作成（POST: パスワード検証 → Cookie設定）
- [×] `src/app/api/admin/logout/route.ts` を作成（POST: Cookie削除）
- [×] `src/app/admin/login/page.tsx` を作成（ログインフォーム）

## 実装メモ

- `proxy.ts` はNext.js 16の命名規則。export名も `proxy` にする
- パスワード比較は定数時間比較（`crypto.timingSafeEqual`）を使用
- Cookie: httpOnly, secure(本番), sameSite: 'lax', maxAge: 7日
- Server Actions内でも `verifySession()` で二重チェックすること

## 完了条件

- `/admin` にアクセスすると `/admin/login` にリダイレクトされる
- 正しいパスワードでログインすると `/admin` にアクセスできる
- 間違ったパスワードではエラーが表示される
- ログアウトすると再度 `/admin/login` にリダイレクトされる
