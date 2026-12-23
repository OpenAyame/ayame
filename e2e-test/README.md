# ayame E2E テスト

公式 Playwright (`@playwright/test`) で ayame サーバと `@open-ayame/ayame-web-sdk` の接続を確認する。

## 前提

- Node.js 22 以上
- Go (go.mod のバージョン)
- vp (vite-plus)

## セットアップ

```bash
cd e2e-test
vp install
vp exec playwright install --with-deps chromium
```

## 実行

```bash
cd e2e-test
vp check
vp exec playwright test
```

`vp check` は `vite.config.ts` の設定でフォーマット (oxfmt)、lint (oxlint)、型チェックをまとめて実行する。フォーマットを自動修正する場合は `vp check --fix` を使う。

`playwright.config.ts` の `webServer` が次の 2 つを起動する。

- ayame サーバ (`config/e2e.ini`、`.ok` が 200 になるまで待つ)
- `fixtures/` を配信する静的サーバ (テストページと SDK の `ayame.mjs` を返す)

E2E テストは GitHub Actions でのみ実行する方針とする。ローカルで実行する場合は、上記を明示的に実行する。

## CI

`.github/workflows/e2e-test.yml` で、develop への push と pull request のたびに実行する。Chromium の OS 依存パッケージを入れるため、runner は `ubuntu-24.04` を使う。

失敗時は `playwright-report/` と `test-results/` を artifact として保存する。

## 構成

| パス                       | 内容                                    |
| -------------------------- | --------------------------------------- |
| `playwright.config.ts`     | Playwright 設定と `webServer`           |
| `vite.config.ts`           | vite-plus の lint 設定                  |
| `config/e2e.ini`           | E2E 用の ayame 設定                     |
| `fixtures/index.html`      | テストページ                            |
| `fixtures/main.js`         | SDK を利用するページスクリプト          |
| `fixtures/server.mjs`      | テストページと SDK を配信する静的サーバ |
| `tests/connection.test.ts` | 2 ピア接続と bye のテスト               |

## SDK のバージョン

`package.json` の `@open-ayame/ayame-web-sdk` は固定バージョンにする。更新する場合はバージョンを書き換えて `vp install` を実行する。
