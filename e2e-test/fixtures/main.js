import { createConnection } from "/ayame.mjs";

const signalingUrl = new URLSearchParams(window.location.search).get("signaling");
const roomIdInput = document.querySelector('[data-testid="room-id"]');
const stateElement = document.querySelector('[data-testid="state"]');
const remoteVideo = document.querySelector("#remote");

let connection = null;

function setState(state) {
  stateElement.dataset.state = state;
  stateElement.textContent = state;
}

if (!signalingUrl) {
  setState("error");
  console.error("signaling query parameter is required");
} else {
  document.querySelector('[data-testid="connect"]').addEventListener("click", async () => {
    setState("connecting");
    connection = createConnection(signalingUrl, roomIdInput.value, {
      clientId: crypto.randomUUID(),
      iceServers: [],
      video: { direction: "sendrecv", enabled: true },
      audio: { direction: "sendrecv", enabled: true },
    });
    connection.on("connect", () => setState("connected"));
    connection.on("disconnect", () => setState("disconnected"));
    connection.on("bye", () => setState("bye"));
    connection.on("addstream", (event) => {
      remoteVideo.srcObject = event.stream;
      remoteVideo.play();
    });

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      await connection.connect(stream);
    } catch (error) {
      setState("error");
      console.error(error);
    }
  });

  document.querySelector('[data-testid="disconnect"]').addEventListener("click", async () => {
    if (connection !== null) {
      await connection.disconnect();
    }
  });
}
