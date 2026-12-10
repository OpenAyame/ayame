import { defineConfig, devices } from "@playwright/test";
import process from "node:process";

// Go サーバとテストページのポート。他のプロセスと衝突しにくい値にする。
const signalingPort = 39100;
const pagePort = 39300;

export default defineConfig({
  testDir: "./tests",
  outputDir: "./test-results",
  fullyParallel: false,
  workers: 1,
  forbidOnly: process.env["CI"] !== undefined,
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: {
    baseURL: `http://127.0.0.1:${pagePort}`,
    trace: "retain-on-failure",
    video: "retain-on-failure",
    launchOptions: {
      // WebRTC 用にフェイクのカメラとマイクを使う。
      args: [
        "--use-fake-ui-for-media-stream",
        "--use-fake-device-for-media-stream",
        "--autoplay-policy=no-user-gesture-required",
      ],
    },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: [
    {
      // ayame サーバをビルドして起動する。/.ok が 200 を返したら起動完了とみなす。
      command:
        "mkdir -p e2e-test/.tmp && go build -o e2e-test/.tmp/ayame-e2e ./cmd/ayame && e2e-test/.tmp/ayame-e2e -C e2e-test/config/e2e.ini",
      cwd: "..",
      url: `http://127.0.0.1:${signalingPort}/.ok`,
      reuseExistingServer: process.env["CI"] === undefined,
      timeout: 120_000,
    },
    {
      // ayame-web-sdk を import するテストページを配信する。
      command: "node fixtures/server.mjs",
      url: `http://127.0.0.1:${pagePort}/`,
      reuseExistingServer: process.env["CI"] === undefined,
      timeout: 30_000,
    },
  ],
});
