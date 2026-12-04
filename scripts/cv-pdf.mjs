#!/usr/bin/env node
/**
 * Rendert den Lebenslauf aus src/pages/cv/print.astro als PDF.
 *
 *   npm run cv
 *
 * Ablauf: `dist/` statisch ausliefern, Chrome headless über das DevTools
 * Protocol steuern, Schrift und Bilder abwarten, A4 drucken. Kein Puppeteer,
 * keine zusätzliche Abhängigkeit – nur Node und das installierte Chrome.
 *
 * Ergebnis: public/cv/Samuel-Seelig-Lebenslauf.pdf
 * Bricht ab, wenn Inhalt aus einer Seite läuft oder die Seitenzahl nicht 2 ist.
 */

import { spawn } from "node:child_process";
import { accessSync } from "node:fs";
import { access, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const TARGET = "cv/print/";
const OUT = join(ROOT, "public", "cv", "Samuel-Seelig-Lebenslauf.pdf");
const PAGES = 2;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
};

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    join(process.env.LOCALAPPDATA ?? "", "Google/Chrome/Application/chrome.exe"),
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      accessSync(candidate);
      return candidate;
    } catch {
      /* weiter */
    }
  }
  throw new Error(
    "Chrome nicht gefunden. Pfad über CHROME_PATH setzen (z. B. CHROME_PATH='C:/Program Files/Google/Chrome/Application/chrome.exe').",
  );
}

function serveDist() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      let file = normalize(join(DIST, decodeURIComponent(url.pathname)));

      if (!file.startsWith(DIST)) {
        res.writeHead(403).end("forbidden");
        return;
      }
      if (url.pathname.endsWith("/")) file = join(file, "index.html");

      let body;
      try {
        body = await readFile(file);
      } catch {
        body = await readFile(join(file, "index.html"));
        file = join(file, "index.html");
      }

      res.writeHead(200, {
        "content-type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
        "cache-control": "no-store",
      });
      res.end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });

  return new Promise((ok) => {
    server.listen(0, "127.0.0.1", () => ok({ server, port: server.address().port }));
  });
}

function connect(ws) {
  let nextId = 0;
  const pending = new Map();

  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    const entry = pending.get(message.id);
    if (!entry) return;
    pending.delete(message.id);
    if (message.error) entry.reject(new Error(`${message.error.message} (${entry.method})`));
    else entry.resolve(message.result);
  });

  return (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject, method });
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
}

const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function debuggerUrl(port) {
  for (let i = 0; i < 100; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return (await response.json()).webSocketDebuggerUrl;
    } catch {
      /* Chrome startet noch */
    }
    await sleep(100);
  }
  throw new Error("Chrome hat den Debug-Port nicht geöffnet.");
}

async function main() {
  await access(join(DIST, TARGET, "index.html")).catch(() => {
    throw new Error(
      `dist/${TARGET}index.html fehlt. Erst "astro build" laufen lassen (npm run cv macht das).`,
    );
  });

  const { server, port } = await serveDist();
  const profileDir = await mkdtemp(join(tmpdir(), "cv-chrome-"));
  const chrome = spawn(
    chromePath(),
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--force-device-scale-factor=1",
      `--user-data-dir=${profileDir}`,
      "--remote-debugging-port=0",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  // Chrome schreibt den gewählten Port nach DevToolsActivePort.
  let cdpPort = 0;
  for (let i = 0; i < 100 && !cdpPort; i += 1) {
    try {
      const content = await readFile(join(profileDir, "DevToolsActivePort"), "utf8");
      cdpPort = Number(content.split("\n")[0]);
    } catch {
      await sleep(100);
    }
  }
  if (!cdpPort) throw new Error("Chrome hat keinen Debug-Port gemeldet.");

  const ws = new WebSocket(await debuggerUrl(cdpPort));
  await new Promise((ok, fail) => {
    ws.addEventListener("open", ok, { once: true });
    ws.addEventListener("error", fail, { once: true });
  });

  const send = connect(ws);
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });

  try {
    await send("Page.enable", {}, sessionId);
    await send(
      "Page.navigate",
      { url: `http://127.0.0.1:${port}/${TARGET}` },
      sessionId,
    );

    // Laden, Schriften und Bilder abwarten – sonst druckt Chrome Fallback-Lexend.
    const ready = await send(
      "Runtime.evaluate",
      {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          while (document.readyState !== "complete") {
            await new Promise((r) => setTimeout(r, 50));
          }
          await document.fonts.ready;
          await Promise.all([...document.images].map((img) =>
            img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })
          ));
          return {
            fonts: [...document.fonts].map((f) => f.family + " " + f.weight).join(", "),
            pages: [...document.querySelectorAll(".page")].map((p, i) => {
              const top = p.getBoundingClientRect().top;
              const foot = p.querySelector(".foot");
              const children = [...p.children].filter((c) => c !== foot);
              return {
                page: i + 1,
                content: p.scrollHeight,
                box: p.clientHeight,
                contentBottom: children.length
                  ? Math.round(Math.max(...children.map((c) => c.getBoundingClientRect().bottom - top)))
                  : 0,
                footTop: foot ? Math.round(foot.getBoundingClientRect().top - top) : null,
              };
            }),
          };
        })()`,
      },
      sessionId,
    );

    if (ready.exceptionDetails) {
      throw new Error(`Seite meldet einen Fehler: ${ready.exceptionDetails.text}`);
    }

    const { fonts, pages } = ready.result.value;

    const overflowing = pages.filter((page) => page.content > page.box + 1);
    const colliding = pages.filter(
      (page) => page.footTop !== null && page.contentBottom > page.footTop - 4,
    );
    if (overflowing.length || colliding.length) {
      const detail = [
        ...overflowing.map((p) => `Seite ${p.page}: ${p.content}px Inhalt in ${p.box}px`),
        ...colliding.map(
          (p) => `Seite ${p.page}: Inhalt endet bei ${p.contentBottom}px, Fuß beginnt bei ${p.footTop}px`,
        ),
      ].join(", ");

      const breakdown = await send(
        "Runtime.evaluate",
        {
          returnByValue: true,
          expression: `JSON.stringify([...document.querySelectorAll(".page")].map((p) =>
            [...p.children].map((el) => {
              const r = el.getBoundingClientRect();
              return el.tagName + "." + (el.className || "-") + ": " + Math.round(r.height) + "px";
            })
          ), null, 1)`,
        },
        sessionId,
      );
      console.error(breakdown.result.value);
      throw new Error(`Inhalt läuft über: ${detail}`);
    }

    const { data } = await send(
      "Page.printToPDF",
      {
        printBackground: true,
        preferCSSPageSize: true,
        displayHeaderFooter: false,
        marginTop: 0,
        marginBottom: 0,
        marginLeft: 0,
        marginRight: 0,
        scale: 1,
      },
      sessionId,
    );

    const pdf = Buffer.from(data, "base64");
    const count = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    if (count !== PAGES) {
      throw new Error(`PDF hat ${count} Seiten, erwartet ${PAGES}. Layout prüfen.`);
    }

    await writeFile(OUT, pdf);
    console.log(`OK  ${OUT}`);
    console.log(`    ${count} Seiten, ${(pdf.length / 1024).toFixed(0)} KB, Lexend: ${fonts.includes("Lexend") ? "eingebettet" : "FEHLT"}`);
  } finally {
    ws.close();
    chrome.kill();
    server.close();
    await rm(profileDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((error) => {
  console.error(`FEHLER  ${error.message}`);
  process.exit(1);
});
