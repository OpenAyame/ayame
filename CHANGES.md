# リリースノート

- UPDATE
  - 下位互換がある変更
- ADD
  - 下位互換がある追加
- CHANGE
  - 下位互換のない変更
- FIX
  - バグ修正

## develop

- [CHANGE] HTTP サーバを echo から net/http に切り替え、公開 API とメトリクスの互換性を変更する
  - `Server.EchoPrometheus` を削除して `Server.StartMetrics` を追加する
  - `Metrics` の公開フィールドを削除する
  - `/metrics` は Prometheus 形式のまま維持し、メトリクスの登録先を専用の Registry に変更する
  - グローバルの `prometheus.DefaultRegisterer` に登録された他ライブラリのメトリクスは `/metrics` に含まれなくなる
  - 404 と 405 の `ayame_response_size_bytes` に JSON ボディのサイズを含める
  - github.com/labstack/echo/v4 と github.com/labstack/echo-contrib への依存を削除する
  - @voluntas

### misc

- [ADD] E2E テストを追加する
  - Playwright と vite-plus を使い、CI で実行する
  - @voluntas
- [UPDATE] CI の staticcheck を go install で導入するように切り替える
  - @voluntas
- [UPDATE] actions/setup-go を v7.1.0 に上げる
  - @voluntas

## 2026.2.5

**リリース日**: 2026-12-09

- [UPDATE] github.com/labstack/echo/v4 を v4.16.6 に更新する
  - @miosakuma
- [UPDATE] gopkg.in/ini.v1 を v1.68.0 に更新する
  - @miosakuma
- [FIX] go のバージョンを 1.27.5 に上げる
  - @miosakuma

## 2026.2.4

**リリース日**: 2026-11-11

- [UPDATE] github.com/labstack/echo/v4 を v4.16.3 に更新する
  - @miosakuma
- [UPDATE] golang.org/x/sync を v0.25.0 に更新する
  - @miosakuma
- [FIX] go のバージョンを 1.27.4 に上げる
  - @miosakuma

## 2026.2.3

**リリース日**: 2026-10-20

- [FIX] go のバージョンを 1.27.3 に上げる
  - @miosakuma

## 2026.2.2

**リリース日**: 2026-10-15

- [UPDATE] github.com/labstack/echo/v4 を v4.16.0 に上げる
  - @miosakuma
- [UPDATE] github.com/prometheus/client_golang を v1.25.0 に上げる
  - @miosakuma
- [UPDATE] golang.org/x/sync を v0.24.0 に上げる
  - @miosakuma
- [FIX] go のバージョンを 1.27.2 に上げる
  - @miosakuma

## 2026.2.1

**リリース日**: 2026-09-02

- [FIX] go のバージョンを 1.27.1 に上げる
  - @voluntas

## 2026.2.0

**リリース日**: 2026-08-21

- [UPDATE] go のバージョンを 1.27.0 に上げる
  - @voluntas

## 2026.1.5

**リリース日**: 2026-06-10

- [FIX] go のバージョンを 1.26.5 に上げる
  - @voluntas

## 2026.1.4

**リリース日**: 2026-06-04

- [FIX] go のバージョンを 1.26.4 に上げる
  - @voluntas

## 2026.1.3

**リリース日**: 2026-05-11

- [UPDATE] github.com/labstack/echo/v4 を v4.15.2 に上げる
  - @voluntas
- [UPDATE] github.com/rs/zerolog を v1.35.1 に上げる
  - @voluntas
- [UPDATE] gopkg.in/ini.v1 を v1.67.2 に上げる
  - @voluntas
- [FIX] go のバージョンを 1.26.3 に上げる
  - @voluntas

## 2026.1.2

- [FIX] go のバージョンを 1.26.2 に上げる
  - @voluntas

## 2026.1.1

- [FIX] go のバージョンを 1.26.1 に上げる
  - @voluntas

## 2026.1.0

- [UPDATE] go のバージョンを 1.26.0 に上げる
  - @voluntas
- [UPDATE] actions/setup-go@v6 に上げる
  - @voluntas
- [UPDATE] actions/checkout@v6 に上げる
  - @voluntas
- [UPDATE] dominikh/staticcheck-action の staticcheck を 2026.1 に上げる
  - @voluntas

## 2025.5.1

- [UPDATE] go のバージョンを 1.24.4 に上げる
  - @voluntas
- [FIX] type: connected のメッセージを受信した際にエラーログを出力しているのを修正する
  - @voluntas

## 2025.5.0

- [ADD] ログのメッセージキー名とタイムスタンプキー名を指定できるようにする
  - `log_message_key_name` と `log_timestamp_key_name` を追加する
  - @voluntas

## 2025.4.0

- [ADD] シグナリングで利用する WebSocket の HTTP ヘッダーをウェブフックにコピーする `copy_websocket_header_names` 設定を追加する
  - HTTP ヘッダー名は大文字小文字を区別しません
  - 複数のヘッダー名を指定できます
  - @voluntas

## 2025.3.0

- [CHANGE] シグナリングログファイル名のデフォルトを `signaling.log` から `signaling.jsonl` に変更する
  - @voluntas
- [CHANGE] ウェブフックログファイル名のデフォルトを `webhook.log` から `webhook.jsonl` に変更する
  - @voluntas
- [ADD] ログ出力時にログのドメインを追加する
  - `"domain": "ayame"` と `"domain": "signaling"` と `"domain": "webhook"` をそれぞれのログに追加する
  - @voluntas
- [ADD] シグナリングログで type を指定してフィルターできるようにする
  - `signaling_log_filters` に type を指定する
  - @voluntas
- [ADD] ログローテーションの設定を追加する
  - `log_rotate_max_size` はデフォルト 200 MB
  - `log_rotate_max_backups` はデフォルト 7 日
  - `log_rotate_max_age` はデフォルト 30 日
  - `log_rotate_compress` はデフォルト `false`
  - @voluntas
- [ADD] 標準出力にログを出力する `log_stdout` を追加する
  - デフォルト false
  - シグナリングログとウェブフックログも標準出力に出力する
  - `log_stdout` が `true` の場合、ファイル出力を行わない
  - @voluntas
- [ADD] デバッグコンソールを出力する `debug_console_log` を追加する
  - デフォルト false
  - `debug` が `true` かつ `debug_console_log` が `true` の場合のみ有効
  - 標準出力にのみデバッグコンソールが出力されるようになり、ファイル出力はされない
  - @voluntas
- [FIX] WebSocket 確立後にメッセージが送られてきたタイミングで `connectionId` を生成するように修正する
  - @voluntas

## 2025.2.0

- [ADD] コンソールログを JSONL 形式で出力できるようにする
  - 設定ファイルに `console_log_json` を追加
  - デフォルト false
  - @voluntas
- [ADD] コンソールログのカラー有効化を指定できるようにする
  - 設定ファイルに `console_log_color` を追加
  - デフォルト true
  - @voluntas

## 2025.1.0

- [CHANGE] ayame.log を JSONL 形式で出力するようにする
  - @voluntas
- [CHANGE] シグナリングで利用する WebSocket の設定を定数から設定できるように変更する
  - WebSocket の待ち受け時間を設定する `websocket_read_timeout_sec` を追加
  - WebSocket の Pong が送られてこないためタイムアウトにするまでの時間を設定する `websocket_pong_timeout_sec` を追加
  - WebSocket の Ping 送信の時間間隔を設定する `websocket_ping_interval_sec` を追加
  - @voluntas

### misc

- [UPDATE] CI の dominikh/staticcheck-action を v1 固定する
  - @voluntas
- [UPDATE] CI の staticcheck を 2025.1.1 に上げる
  - @voluntas
- [UPDATE] go.mod の Go 1.24.1 に上げる
  - @voluntas

## 2024.1.0

- [CHANGE] debug 設定が有効な場合にのみ、signaling.log に受信したシグナリングの生データを出力するように変更する
  - @Hexa
- [ADD] シグナリングで任意のメッセージの送信を有効にする type_message 設定を追加する
  - デフォルト値: false（type: message 無効）
  - @Hexa
- [ADD] シグナリングで任意のメッセージの送信時に指定する type: message を追加する
  - @Hexa

### misc

- [UPDATE] CI の staticcheck を 2024.1.1 に上げる
  - @voluntas
- [UPDATE] go.mod の Go 1.23.4 に上げる
  - @voluntas
- [ADD] リリースバイナリに linux arm64 を追加する
  - @voluntas

## 2023.2.0

- [CHANGE] websocket を公式に戻す
  - @voluntas
- [CHANGE] lumberjack を公式に戻す
  - @voluntas

## 2023.1.0

- [CHANGE] サンプル設定ファイルを ayame.example.ini から config_example.ini に変更する
  - @voluntas
- [CHANGE] デフォルトの設定ファイル名を ayame.ini から config.ini へ変更する
  - @voluntas
- [ADD] staticcheck を導入する
  - @voluntas
- [ADD] standalone モードを追加する
  - standalone モード時に、type: connected を受信した場合は WebSocket を切断する
  - standalone モードでは WebSocket を切断するため、PING を送信しないようにする
  - @Hexa
- [ADD] ヘルスチェック用の URL を追加する
  - @Hexa
- [CHANGE] 設定ファイルを YAML から INI に変更する
  - @Hexa
- [FIX] webhook log が出力されるように修正する
  - @Hexa
- [UPADTE] handler に echo を使用するように変更する
  - @Hexa
- [ADD] Prometheus に対応する
  - @Hexa

## 2022.2.0

- [CHANGE] ログに github.com/rs/zerolog/log を利用するように変更する
  - @voluntas
- [CHANGE] lumberjack を shiguredo/lumberjack/v3 に変更する
  - @voluntas
- [CHANGE] websocket を shiguredo/websocket v1.6.0 に変更する
  - @voluntas

## 2022.1.3

- [FIX] リリースバイナリが生成されないのを修正する
  - @voluntas

## 2022.1.2

- [FIX] リリースバイナリが生成されないのを修正する
  - @voluntas

## 2022.1.1

- [CHANGE] gox を利用しないリリース方式に変更する
  - @voluntas
- [UPDATE] ビルドテストを Go 1.18 以上にする
  - @voluntas

## 2022.1.0

- [UPDATE] actions/checkout@v3 に上げる
  - @voluntas
- [UPDATE] GitHub Actions の Go を 1.18 に上げる
  - @voluntas
- [UPDATE] toml を v1.0.0 に上げる
  - @voluntas
- [UPDATE] rs/zerolog を v1.26.1 に上げる
  - @voluntas

## 2021.2.1

- [UPDATE] GitHub Actions の Go を 1.17.1 に上げる
  - @voluntas
- [UPDATE] rs/zerolog を v1.25.0 に上げる
  - @voluntas
- [UPDATE] yaml.v3 に戻す
  - @voluntas

## 2021.2

- [UPDATE] go.mod を Go 1.17 に上げる
  - @voluntas
- [UPDATE] GitHub Actions の Go を 1.17 に上げる
  - @voluntas
- [UPDATE] rs/zerolog を v1.21.0 に上げる
  - @voluntas
- [UPDATE] rs/zerolog を v1.24.0 に上げる
  - @voluntas
- [CHANGE] "github.com/goccy/go-yam" に変更する
  - @voluntas

## 2021.1

- [ADD] GitHub Actions の Go を 1.16 に上げる
  - @voluntas
- [UPDATE] go.mod を Go 1.16 に上げる
  - @voluntas

## 2020.1.5

- [UPDATE] rs/zerolog を v1.20.0 に上げる
  - @voluntas
- [UPDATE] yaml を v2.4.0 に上げる
  - @voluntas

## 2020.1.4

- [ADD] 起動時に INFO で Ayame のバージョンをログに書く仕組みを追加
  - @voluntas
- [ADD] GitHub Actions でリリースファイルをアップロードする仕組みを追加
  - 古い仕組みを整理
  - @voluntas
- [UPDATE] go.mod を Go 1.15 に上げる
  - @voluntas

## 2020.1.3

- [UPDATE] rs/zerolog を v1.19.0 に上げる
  - @voluntas
- [UPDATE] gorilla/websocket を v1.4.2 に上げる
  - @voluntas
- [UPDATE] yaml を v2.3.0 に上げる
  - @voluntas

## 2020.1.2

**昔にリリースミスが発覚したため、master を 19.08.0 まで戻してから再度リリースを行った**

## 2020.1.1

- [FIX] 受信したメッセージが null の場合に落ちるため、nil チェックを追加する
  - @kadoshita @Hexa

## 2020.1

**全て 1 から書き直している**

- [ADD] register メッセージで key と signalingKey のどちらかを指定できるようにする
  - signalingKey が優先される
  - 将来的に signalingKey のみになる
  - @voluntas
- [ADD] accept メッセージで isExistUser 以外に isExistClient を送るようにする
  - 将来的に isExistClient のみになる
  - @voluntas
- [ADD] 切断時にウェブフック通知を飛ばせるようにする
  - disconnect_webhook_url を設定
  - @voluntas @Hexa
- [ADD] signaling.log を追加する
  - @voluntas @Hexa
- [ADD] webhook.log を追加する
  - @voluntas @Hexa
- [ADD] register メッセージで ayameClient / environment / libwebrtc の情報を追加する
  - 認証ウェブフック通知で含まれるようにする
  - @voluntas
- [ADD] type: accept 時に connectionId を払い出すようにする
  - @voluntas
- [CHANGE] コードベースを変更する
  - @voluntas @Hexa
- [CHANGE] addr を listen_ipv4_address に変更する
  - @voluntas
- [CHANGE] port を listen_port_number に変更する
  - @voluntas
- [CHANGE] allow_origin 設定を削除する
  - @voluntas
- [CHANGE] ロガーを zerolog に変更する
  - @voluntas
- [CHANGE] ログローテーションを lumberjack に変更する
  - @voluntas
- [CHANGE] サンプルを削除する
  - @voluntas
- [CHANGE] 登録済みのあとに WebSocket 切断した場合、 type: bye を送信するようにする
  - @voluntas @Hexa
- [CHANGE] ウェブフックの戻り値のステータスコード 200 以外はエラーにする
  - @voluntas @Hexa
- [CHANGE] ウェブフックの JSON のキーを snake_case から camelCase にする
  - @voluntas
- [CHANGE] clientId をオプション化する
  - @voluntas
- [FIX] サーバ側の切断の WS の終了処理を適切に行う
  - @voluntas @Hexa
- [FIX] ウェブソケットの最大メッセージを 1MB に制限する
  - @voluntas
- [FIX] ayame.log にターミナル用のカラーコードを含めないようにする
  - @Hexa
- [CHANGE] 指定したログレベルでの ayamne.log へのログ出力に対応する
  - @Hexa
