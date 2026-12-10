import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const port = Number(process.env.PORT ?? 39300);
const fixtureRoot = fileURLToPath(new URL("./", import.meta.url));
const sdkEntry = fileURLToPath(import.meta.resolve("@open-ayame/ayame-web-sdk"));

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
]);

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`);
  const pathname = url.pathname;
  let filePath;
  if (pathname === "/") {
    filePath = join(fixtureRoot, "index.html");
  } else if (pathname === "/ayame.mjs") {
    filePath = sdkEntry;
  } else {
    filePath = join(fixtureRoot, normalize(pathname));
  }

  try {
    const body = await readFile(filePath);
    const contentType = contentTypes.get(extname(filePath)) ?? "application/octet-stream";
    response.writeHead(200, { "content-type": contentType });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not Found\n");
  }
});

server.listen(port, "127.0.0.1");
