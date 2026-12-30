// Run with: npm test
// These tests run a copy of the server in a temporary folder with made-up files,
// so they never touch the project's own files or a server that is already running.

import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { copyFile, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SERVER_FILE = fileURLToPath(new URL("../scripts/dev-server.js", import.meta.url));
const PAGE = "<!DOCTYPE html><p>₹ test page</p>"; // ₹ takes 3 bytes, so bytes and characters differ
const SCRIPT = "export const test = true;";
const SECRET = "MADE-UP SECRET";
// Stands in for the real backend function, and sends back what it received.
const FAKE_LOOKUP = `export async function POST(request) {
  const body = await request.text();
  if (body === "crash") throw new Error("${SECRET}");
  return Response.json({ method: request.method, type: request.headers.get("content-type"), body }, { status: 202 });
}`;

let folder;
let server;
let port;
let errors = ""; // what the server printed as errors

before(async () => {
  folder = await mkdtemp(join(tmpdir(), "cin-checker-"));
  for (const name of ["scripts", "public/js", "api", "outside"]) await mkdir(join(folder, name), { recursive: true });
  await copyFile(SERVER_FILE, join(folder, "scripts/dev-server.js"));
  await writeFile(join(folder, "package.json"), '{ "type": "module" }');
  await writeFile(join(folder, "public/index.html"), PAGE);
  await writeFile(join(folder, "public/js/app.js"), SCRIPT);
  await writeFile(join(folder, "api/lookup.js"), FAKE_LOOKUP);
  // Files outside public/ that must never be served.
  for (const name of ["secret.js", ".env", "outside/secret.js"]) await writeFile(join(folder, name), SECRET);

  // Windows may give the drive letter as c: or C:. The server must work with either.
  const script = join(folder, "scripts/dev-server.js").replace(/^[A-Z]:/, (drive) => drive.toLowerCase());
  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "pipe"] });
  const [output] = await once(server.stdout, "data");
  server.stderr.on("data", (part) => { errors += part; });
  port = Number(String(output).match(/localhost:(\d+)/)[1]);
}, { timeout: 10_000 }); // so a server that cannot start fails the tests, not hangs them

after(async () => {
  if (server) {
    server.kill();
    await once(server, "exit");
  }
  if (folder) await rm(folder, { recursive: true, force: true });
});

// fetch() would tidy "/../" before sending it, so this sends the path exactly as given.
async function send(method, path, content, extraHeaders = {}) {
  const outgoing = request({ host: "127.0.0.1", port, method, path, headers: extraHeaders, agent: false }).end(content);
  const [response] = await once(outgoing, "response");
  let body = "";
  response.setEncoding("utf8");
  for await (const part of response) body += part;
  const { date, ...headers } = response.headers; // the date may change between two requests
  return { status: response.statusCode, headers, body };
}

async function assertNotFound(path) {
  const { status, body } = await send("GET", path);
  assert.equal(status, 404, path);
  assert.equal(body, "Not found", path);
}

describe("GET and HEAD", () => {
  test("GET / gives the page", async () => {
    const { status, headers, body } = await send("GET", "/");
    assert.equal(status, 200);
    assert.equal(body, PAGE);
    assert.equal(headers["content-type"], "text/html; charset=utf-8");
    assert.equal(headers["content-length"], String(Buffer.byteLength(PAGE)));
    assert.equal(headers["cache-control"], "no-store");
  });

  test("GET gives a file in a folder, and ignores anything after ?", async () => {
    for (const path of ["/js/app.js", "/js/app.js?version=2"]) {
      const { status, headers, body } = await send("GET", path);
      assert.equal(status, 200);
      assert.equal(body, SCRIPT);
      assert.equal(headers["content-type"], "text/javascript; charset=utf-8");
    }
  });

  test("HEAD gives the same status and headers as GET, without the body", async () => {
    for (const path of ["/", "/js/app.js", "/missing.js"]) {
      const get = await send("GET", path);
      const head = await send("HEAD", path);
      assert.equal(head.status, get.status);
      assert.deepEqual(head.headers, get.headers);
      assert.equal(head.body, "");
    }
  });

  test("a missing file, a folder, a broken address and other file types are not found", async () => {
    await writeFile(join(folder, "public/notes.txt"), "not for the page");
    // On Windows, "app.js::$DATA" is another name for app.js.
    const paths = ["/missing.js", "/js", "/js/", "/%", "/%00.js", "/notes.txt", "/js/app.js::$DATA"];
    for (const path of paths) await assertNotFound(path);
  });
});

describe("other methods", () => {
  for (const method of ["POST", "PUT", "DELETE", "PATCH", "OPTIONS"]) {
    test(`${method} is refused, and Allow lists the methods that work`, async () => {
      const { status, headers, body } = await send(method, "/");
      assert.equal(status, 405);
      assert.equal(headers.allow, "GET, HEAD");
      assert.equal(body, "Method not allowed");
    });
  }
});

describe("/api/lookup", () => {
  test("POST runs the backend function and returns its reply", async () => {
    const { status, headers, body } = await send("POST", "/api/lookup", '{"identifiers":["₹"]}', { "Content-Type": "application/json" });
    assert.equal(status, 202);
    assert.equal(headers["content-type"], "application/json");
    assert.deepEqual(JSON.parse(body), { method: "POST", type: "application/json", body: '{"identifiers":["₹"]}' });
  });

  test("other methods are refused", async () => {
    for (const method of ["GET", "PUT", "DELETE"]) {
      const { status, headers } = await send(method, "/api/lookup");
      assert.equal(status, 405);
      assert.equal(headers.allow, "POST");
    }
  });

  test("a crash does not stop the server or show the error's text", async () => {
    const { status, body } = await send("POST", "/api/lookup", "crash");
    assert.equal(status, 500);
    assert.equal(body, "Something went wrong");
    assert.equal((await send("GET", "/")).status, 200);
    assert.doesNotMatch(errors, new RegExp(SECRET));
  });

  test("the backend's own file is never served", () => assertNotFound("/api/lookup.js"));
});

describe("files outside public/ are never served", () => {
  const cases = [
    ["plain", ["/../secret.js", "/../.env", "/js/../../secret.js"]],
    ["encoded", ["/..%2fsecret.js", "/%2e%2e/secret.js", "/%2e%2e%2f.env", "/..%5csecret.js"]],
    ["double-encoded", ["/..%252fsecret.js", "/%252e%252e%252fsecret.js", "/%252e%252e/secret.js"]],
  ];
  for (const [name, paths] of cases) {
    test(`${name} traversal`, async () => {
      for (const path of paths) await assertNotFound(path);
    });
  }

  // Windows allows a folder link ("junction") without special permission. Other systems
  // ignore that word and create an ordinary link. A file link may need permission.
  const links = [
    ["folder", "outside", "linked-folder", "junction", "/linked-folder/secret.js"],
    ["file", "secret.js", "linked-file.js", "file", "/linked-file.js"],
  ];
  for (const [name, target, link, type, path] of links) {
    test(`a ${name} link to the outside`, async (t) => {
      try {
        await symlink(join(folder, target), join(folder, "public", link), type);
      } catch (error) {
        if (!["EPERM", "EACCES", "ENOSYS"].includes(error.code)) throw error;
        t.skip(`this computer does not allow ${name} links (${error.code})`);
        return;
      }
      await assertNotFound(path);
    });
  }
});
