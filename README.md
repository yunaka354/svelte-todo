# svelte-todo

SvelteKitの基本機能を学ぶためのシンプルなTODOアプリです。
Zennの技術記事のサンプルコードとして作成しています。

📝 記事: (公開後にリンクを追記)

## 主な内容

- Svelte 5 の runes(`$props` / `$derived`)を使ったコンポーネント実装
- `load` 関数によるサーバーからのデータ取得
- form actions(`?/add` / `?/toggle`)によるデータ更新
- コンポーネント分割(`TodoItem.svelte`)

## 技術スタック

- [SvelteKit](https://svelte.dev/docs/kit) 2.x
- [Svelte](https://svelte.dev/) 5.x(runesモード)
- TypeScript
- Vite

## セットアップ

```sh
npm install
npm run dev

# ブラウザを自動で開く場合
npm run dev -- --open
```

## その他のコマンド

```sh
npm run build    # プロダクションビルド
npm run preview  # ビルド結果のプレビュー
npm run check    # svelte-check による型チェック
```

## 注意

データはサーバーのメモリ上に保持しているだけなので、サーバーを再起動するとリセットされます。
