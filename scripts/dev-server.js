// Runs the page on your own computer: npm start
// Browsers refuse to load JavaScript modules from a double-clicked file, so we need a server.
// It is only for development. The real website uses the host's own server.

import { createServer } from "node:http";
import { readFile, realpath } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { text } from "node:stream/consumers";
import { fileURLToPath } from "node:url";
import { POST as lookUp } from "../api/lookup.js";

const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
// realpath() gives the true location: it follows links and uses the real upper and lower case.
const PUBLIC_FOLDER = await realpath(fileURLToPath(new URL("../public", import.meta.url)));

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};
const PLAIN_TEXT = "text/plain; charset=utf-8";

// Returns the true path of a file inside public/, or null for anything else.
// Without these checks, an address such as /..%2f.env could read our secrets.
async function findPublicFile(address) {
  let path;
  try {
    path = decodeURIComponent(address.split("?")[0]);
  } catch {
    return null; // a broken address, such as /%
  }
  const file = resolve(PUBLIC_FOLDER, `.${path === "/" ? "/index.html" : path}`);
  if (!isInsidePublic(file) || !(extname(file) in CONTENT_TYPES)) return null;

  const realFile = await realpath(file); // throws if the file does not exist
  return isInsidePublic(realFile) ? realFile : null;
}

function isInsidePublic(file) {
  return file.startsWith(PUBLIC_FOLDER + sep);
}

// For HEAD, Node sends the same headers and leaves out the body by itself.
function send(response, status, headers, body) {
  response.writeHead(status, { ...headers, "Content-Length": Buffer.byteLength(body) });
  response.end(body);
}

// Runs the real backend function, in the way that Vercel would.
async function sendLookup(request, response) {
  if (request.method !== "POST") {
    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "POST" }, "Method not allowed");
    return;
  }
  const reply = await lookUp(new Request("http://localhost/api/lookup", {
    method: "POST",
    headers: { "Content-Type": request.headers["content-type"] ?? "" },
    body: await text(request),
  }));
  send(response, reply.status, Object.fromEntries(reply.headers), await reply.text());
}

const server = createServer(async (request, response) => {
  if (request.url === "/api/lookup") {
    try {
      await sendLookup(request, response);
    } catch (error) {
      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
      send(response, 500, { "Content-Type": PLAIN_TEXT }, "Something went wrong");
    }
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "GET, HEAD" }, "Method not allowed");
    return;
  }

  try {
    const file = await findPublicFile(request.url);
    if (file === null) throw new Error("not a public file");

    const content = await readFile(file);
    // no-store makes the browser fetch every file again, so changes always appear.
    send(response, 200, { "Content-Type": CONTENT_TYPES[extname(file)], "Cache-Control": "no-store" }, content);
  } catch {
    send(response, 404, { "Content-Type": PLAIN_TEXT }, "Not found");
  }
});

server.on("error", (error) => {
  const inUse = error.code === "EADDRINUSE";
  console.error(inUse ? `Port ${PORT} is already in use. Is the server already running?` : error.message);
  process.exitCode = 1;
});

// 127.0.0.1 means that only this computer can open the page.
server.listen(PORT, "127.0.0.1", () => {
  console.log(`CIN Checker is running at http://localhost:${server.address().port}`);
  console.log("Press Ctrl+C to stop.");
});
