import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    // fixtures はブラウザ / Node で動くテスト用の JS なので lint 対象外にする
    ignorePatterns: [
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
      ".tmp/**",
      "fixtures/**",
    ],
    options: {
      // 型情報を使う lint を有効化する
      typeAware: true,
      typeCheck: true,
      // 不要な lint ディレクティブが残ったらエラーにする
      reportUnusedDisableDirectives: "error",
    },
    plugins: ["typescript", "oxc", "unicorn", "import", "promise"],
    categories: {
      correctness: "error",
      perf: "error",
      suspicious: "error",
      pedantic: "error",
      // 制限ルールは rules で個別に設定する
      restriction: "off",
      style: "error",
    },
    rules: {
      "typescript/no-explicit-any": "error",
      "typescript/no-non-null-assertion": "error",
      "typescript/no-floating-promises": "error",
      "typescript/consistent-type-imports": "error",
      "typescript/consistent-type-exports": "error",
      eqeqeq: "error",
      "no-var": "error",
      "no-debugger": "error",
      "no-eval": "error",
      "no-console": ["error", { allow: ["error"] }],
      // 日本語コメントの先頭を大文字にできないため無効にする
      "capitalized-comments": "off",
      // 設定ファイルのキーは意味のまとまりで並べるため無効にする
      "sort-keys": "off",
      // 宣言のまとめ方は可読性を優先するため無効にする
      "one-var": "off",
      // ポート番号やタイムアウトの数値はそのまま読めるため無効にする
      "no-magic-numbers": "off",
      "unicorn/numeric-separators-style": "off",
      // テストコードでは三項演算子と長い関数を許容する
      "no-ternary": "off",
      "max-statements": "off",
      // テストのコールバック引数は readonly にできないため無効にする
      "typescript/prefer-readonly-parameter-types": "off",
      // Node 上で動く設定ファイルでは Node.js の組み込みモジュールを使ってよい
      "import/no-nodejs-modules": "off",
    },
  },
});
