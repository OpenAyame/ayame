import { expect, test } from "@playwright/test";

const signalingUrl = "ws://127.0.0.1:39100/signaling";

test("2 ピアが接続し、切断時に bye を受け取る", async ({ browser }) => {
  const roomId = `e2e-${crypto.randomUUID()}`;

  const openPeer = async () => {
    const context = await browser.newContext({ permissions: ["camera", "microphone"] });
    const page = await context.newPage();
    await page.goto(`/?signaling=${encodeURIComponent(signalingUrl)}`);
    await page.getByTestId("room-id").fill(roomId);
    return page;
  };

  const peer1 = await openPeer();
  const peer2 = await openPeer();

  await peer1.getByTestId("connect").click();
  await peer2.getByTestId("connect").click();

  await expect(peer1.getByTestId("state")).toHaveAttribute("data-state", "connected", {
    timeout: 15_000,
  });
  await expect(peer2.getByTestId("state")).toHaveAttribute("data-state", "connected", {
    timeout: 15_000,
  });

  // 相手の映像が届いていることを確認する。
  await expect
    .poll(
      () =>
        peer1.evaluate(() => {
          const video = document.querySelector("#remote");
          return video instanceof HTMLVideoElement ? video.videoWidth : 0;
        }),
      { timeout: 15_000 },
    )
    .toBeGreaterThan(0);

  // peer1 の切断で peer2 に bye が届くことを確認する。
  await peer1.getByTestId("disconnect").click();
  await expect(peer2.getByTestId("state")).toHaveAttribute("data-state", "bye", {
    timeout: 15_000,
  });
});
