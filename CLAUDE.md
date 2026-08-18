# CLAUDE.md

このファイルは Claude Code (claude.ai/code) がこのリポジトリで作業する際のガイドです。

@AGENTS.md

## コマンド

- `npm run dev` — 開発サーバー起動 (http://localhost:3000)
- `npm run build` — プロダクションビルド
- `npm run lint` — ESLint実行（flat config、引数不要）
- `npx tsc --noEmit` — 型チェック（出力なし）

## アーキテクチャ

Next.js 16.3 App Routerプロジェクト。`src/`ディレクトリ構成で、パスエイリアス`@/*`は`./src/*`にマッピング。

**技術スタック:**
- React 19, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/postcss`プラグイン経由)
- Tailwind v4は`globals.css`内で`@import "tailwindcss"`と`@theme inline`を使用 — `tailwind.config`ファイルは不要
- ESLint 9 flat config (`eslint.config.mjs`) + `eslint-config-next` core-web-vitals/TypeScriptプリセット
- レイアウトは`LayoutProps<"/">`型を使用（`{ children: React.ReactNode }`ではなく）

**MCPサーバー:** `.mcp.json`にGitHub MCPサーバーを設定済み（Docker使用、`GITHUB_PERSONAL_ACCESS_TOKEN`環境変数が必要）。

## Next.js 16 注意事項

このプロジェクトはNext.js 16を使用しており、以前のバージョンから破壊的変更がある。Next.jsコードを書く前に`node_modules/next/dist/docs/`（特に`01-app/`）のドキュメントを参照すること。トレーニングデータの知識に頼らず、ローカルドキュメントで検証すること。

**主な破壊的変更:**
- `middleware.ts`は`proxy.ts`に改名（export名も`proxy`に）
- `params`は常にPromise — `const { courseId } = await props.params`
- 型ヘルパー: `PageProps<'/courses/[courseId]'>`, `LayoutProps<'/admin'>`, `RouteContext<'/api/...'>`
- `revalidateTag`は第2引数（cacheLifeプロファイル）が必須

## Next.js App Router ベストプラクティス

### コンポーネント設計

- **Server Componentsをデフォルトに使う。** Client Components (`'use client'`) は state、イベントハンドラ、ブラウザAPI、カスタムフックが必要な場合のみ使用
- **`'use client'` 境界はできるだけ末端に配置する。** ページ全体ではなく、インタラクティブな部品だけをClient Componentにする（JSバンドルサイズ削減）
- **Server Componentからデータを取得し、propsでClient Componentに渡す。** Client Componentでのデータフェッチは避ける

### データ取得

- **Server Componentで直接DB/APIを呼ぶ。** ORM・DBクライアントを直接使用してOK（クライアントバンドルには含まれない）
- **Server ComponentからRoute Handlerを呼ばない。** 不要なサーバー間リクエストが発生する。直接データを取得すること
- **並列データ取得でウォーターフォールを避ける。** 独立したデータは`Promise.all`で並列に取得
- **`fetch`リクエストはデフォルトでキャッシュされない。** キャッシュが必要な場合は`use cache`ディレクティブを使用

### ミューテーション（データ変更）

- **Server Actions (`'use server'`) をデータ変更に使う。** `<form action={serverAction}>`パターンが推奨
- **Server Action内で必ず認証・認可を検証する。** proxyやレイアウトのチェックだけに頼らない。全てのactionは未信頼のエントリポイントとして扱う
- **`revalidatePath`を`redirect`の前に呼ぶ。** redirectは制御フロー例外をスローするため、後続コードは実行されない
- **クライアントからの並列Server Action呼び出しは不可。** 複数のactionはクライアント側で逐次ディスパッチされる。並列処理が必要なら1つのaction内で行う

### ナビゲーション

- **`<Link>`コンポーネントを使う（`<a>`ではなく）。** プリフェッチとクライアントサイド遷移が自動で有効になる
- **`useRouter().push`はプログラマティックな遷移のみに使用。** 通常のリンクには`<Link>`を使う

### レイアウトとルーティング

- **共有UIには`layout.tsx`を使う。** ナビゲーション時にレイアウトは再レンダリングされず、部分レンダリングが有効になる
- **`loading.tsx`でストリーミングUIを実装する。** データ取得中のローディング状態を宣言的に定義
- **`error.tsx`でエラーバウンダリを設定する。** ルートセグメント単位でエラーを捕捉
- **`not-found.tsx`で404ページを定義する。**

### 画像・フォント・メタデータ

- **`next/image`を使用する。** 自動最適化、レイアウトシフト防止、WebP配信
- **`next/font`を使用する。** 外部ネットワークリクエスト削減、レイアウトシフト防止
- **Metadata APIでSEOを設定する。** `export const metadata`または`generateMetadata`で定義

### セキュリティ

- **環境変数: クライアントに公開するもののみ`NEXT_PUBLIC_`プレフィックスを付ける。** シークレットは`NEXT_PUBLIC_`なしで定義
- **`.env.*`ファイルは`.gitignore`に含める**
- **Server Actions内でのユーザー入力は必ずバリデーションする**

---

## プロジェクト概要: YouTube講座プラットフォーム MVP

YouTube動画をUdemy風のUIで受講者に提供する講座プラットフォーム。課金機能は後回しとし、「管理者がコース・レッスンを登録 → 一般ユーザーが閲覧・視聴」できる最小限のプロダクト。

## 追加パッケージ（未インストール）

```bash
npm install @supabase/supabase-js @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

## 環境変数 (`.env.local`)

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=xxx
ADMIN_PASSWORD=your-secure-password
SESSION_SECRET=random-32-char-string
```

## データベーススキーマ

Supabase PostgreSQLに以下のテーブルを作成:

- **courses**: id(UUID), title, description, thumbnail_url, is_published, position, created_at, updated_at
- **lessons**: id(UUID), course_id(FK→courses), title, description, youtube_video_id, is_published, position, duration_seconds, created_at, updated_at

`youtube_video_id`にはURLではなくID部分のみ格納（例: `dQw4w9WgXcQ`）。`position`は並び替え用整数カラム。

## ファイル構成

```
src/
├── proxy.ts                              # 管理者ルート保護（旧middleware.ts）
├── lib/
│   ├── supabase/server.ts                # Supabaseサーバークライアント（service role key）
│   ├── auth.ts                           # セッション管理ヘルパー
│   ├── types.ts                          # Course, Lesson 型定義
│   └── youtube.ts                        # YouTube URL → videoId パーサー
├── actions/
│   ├── courses.ts                        # コースCRUD + 並び替えサーバーアクション
│   └── lessons.ts                        # レッスンCRUD + 並び替えサーバーアクション
├── components/
│   ├── ui/                               # 共通UIパーツ (button, input, textarea, toggle, card)
│   ├── public/
│   │   ├── course-card.tsx               # コース一覧用カード
│   │   ├── lesson-list.tsx               # コース詳細内のレッスン一覧
│   │   └── youtube-player.tsx            # YouTube iframe ('use client')
│   └── admin/
│       ├── course-form.tsx               # コース作成/編集フォーム ('use client')
│       ├── lesson-form.tsx               # レッスン作成/編集フォーム ('use client')
│       ├── sortable-course-list.tsx       # D&Dコース一覧 ('use client')
│       ├── sortable-lesson-list.tsx       # D&Dレッスン一覧 ('use client')
│       ├── delete-button.tsx             # 削除確認ボタン ('use client')
│       └── admin-nav.tsx                 # 管理画面ナビゲーション
├── app/
│   ├── layout.tsx                        # ルートレイアウト
│   ├── page.tsx                          # 公開: コース一覧
│   ├── courses/[courseId]/
│   │   ├── page.tsx                      # 公開: コース詳細
│   │   └── lessons/[lessonId]/
│   │       └── page.tsx                  # 公開: 動画再生
│   ├── admin/
│   │   ├── layout.tsx                    # 管理レイアウト
│   │   ├── page.tsx                      # 管理ダッシュボード
│   │   ├── login/page.tsx                # ログインページ
│   │   └── courses/
│   │       ├── new/page.tsx              # コース新規作成
│   │       └── [courseId]/page.tsx        # コース編集 + レッスン管理
│   └── api/admin/
│       ├── login/route.ts                # POST: パスワード検証 → Cookie設定
│       └── logout/route.ts               # POST: Cookie削除
```

## 設計方針

- **認証**: 管理者のみ。環境変数`ADMIN_PASSWORD`で検証し、HTTP-only Cookieでセッション管理。`proxy.ts`で`/admin/*`を保護
- **DB接続**: サーバーサイドのみ、service role keyで接続。RLSは使わずアプリ層で認証制御
- **並び替え**: `@dnd-kit/sortable`でD&D、楽観的更新 → サーバーアクションでposition一括更新
- **公開制御**: courses/lessonsの`is_published`フラグで公開・非公開を切り替え
- **デザイン**: シンプル・モダン、白ベースのクリーンなデザイン、ダークモード対応

## 実装順序

1. **基盤**: パッケージインストール、環境変数、Supabase client、型定義
2. **認証**: auth.ts、proxy.ts、login API、login画面
3. **管理CRUD**: Server Actions、管理レイアウト、コースCRUD画面、レッスンCRUD画面
4. **並び替え**: sortable-course-list、sortable-lesson-list、reorderアクション
5. **公開ページ**: コース一覧、コース詳細、動画再生ページ
6. **仕上げ**: globals.css拡張、loading.tsx、error.tsx、メタデータ、next.config.ts

## タスク管理ルール

`doc/` ディレクトリ内の各MarkdownファイルにはTODOチェックリストがある。
**タスクを完了したら必ずそのファイルの該当行を `- [ ]` から `- [×]` に更新すること。**

```bash
# 特定ファイルの全完了項目を一括更新する場合
sed -i 's/- \[ \]/- [×]/g' doc/XX-filename.md
```
