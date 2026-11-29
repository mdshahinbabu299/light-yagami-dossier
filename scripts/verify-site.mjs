import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(
  fs.existsSync("/tmp/pw/node_modules/playwright")
    ? "/tmp/pw/node_modules/playwright"
    : "playwright"
);

const OUT_DIR = path.resolve(process.cwd(), "out");
const SCREENSHOTS_DIR = path.resolve(process.cwd(), "screenshots");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function createStaticServer(rootDir) {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname.endsWith("/")) {
      pathname += "index.html";
    }

    let filePath = path.join(rootDir, pathname);

    // Prevent directory traversal outside rootDir
    if (!filePath.startsWith(rootDir)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(filePath).pipe(res);
  });
}

async function scrollPageToReveal(page) {
  await page.evaluate(async () => {
    const totalHeight = document.documentElement.scrollHeight;
    const step = Math.max(300, Math.floor(window.innerHeight * 0.65));
    for (let y = 0; y <= totalHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo({ top: totalHeight, behavior: "instant" });
  });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(200);
}

async function run() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error(`Build output directory not found: ${OUT_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

  const server = createStaticServer(OUT_DIR);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}/`;
  console.log(`Serving out/ at ${baseUrl}`);

  const consoleErrors = [];
  const pageErrors = [];
  const brokenAnchors = [];
  const missingChecks = [];

  for (const staticFile of ["sitemap.xml", "robots.txt"]) {
    if (!fs.existsSync(path.join(OUT_DIR, staticFile))) {
      missingChecks.push(`Missing static file in out/: ${staticFile}`);
    }
  }

  const browser = await chromium.launch({ headless: true });

  try {
    // 1. Desktop 1280x800
    const desktopCtx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
    });
    const desktopPage = await desktopCtx.newPage();

    desktopPage.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(`[desktop] ${msg.text()}`);
      }
    });
    desktopPage.on("pageerror", (err) => {
      pageErrors.push(`[desktop] ${err.message}`);
    });

    await desktopPage.goto(baseUrl, { waitUntil: "networkidle" });
    await desktopPage.waitForTimeout(500);

    // Check internal anchor targets
    const missingAnchors = await desktopPage.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a[href^="#"]'));
      const missing = [];
      for (const a of anchors) {
        const href = a.getAttribute("href");
        if (!href || href === "#") continue;
        const id = href.slice(1);
        if (!document.getElementById(id)) {
          missing.push(href);
        }
      }
      return missing;
    });
    brokenAnchors.push(...missingAnchors);

    // Check required SEO & accessibility DOM elements
    const domChecks = await desktopPage.evaluate(() => {
      const issues = [];
      const titleEl = document.querySelector("title");
      if (!titleEl || !titleEl.textContent?.trim()) {
        issues.push("Missing or empty <title>");
      }
      const descEl = document.querySelector('meta[name="description"]');
      if (!descEl || !descEl.getAttribute("content")?.trim()) {
        issues.push('Missing or empty meta[name="description"]');
      }
      const ogImageEl = document.querySelector('meta[property="og:image"]');
      if (!ogImageEl || !ogImageEl.getAttribute("content")?.trim()) {
        issues.push('Missing or empty meta[property="og:image"]');
      }
      const iconEl = document.querySelector('link[rel="icon"]');
      if (!iconEl || !iconEl.getAttribute("href")?.trim()) {
        issues.push('Missing link[rel="icon"]');
      }
      const mainEl = document.querySelector("main#main-content");
      if (!mainEl) {
        issues.push("Missing main#main-content");
      }
      return issues;
    });
    missingChecks.push(...domChecks);

    await desktopPage.screenshot({
      path: path.join(SCREENSHOTS_DIR, "desktop-1280.png"),
      fullPage: false,
    });
    await scrollPageToReveal(desktopPage);
    await desktopPage.screenshot({
      path: path.join(SCREENSHOTS_DIR, "desktop-1280-full.png"),
      fullPage: true,
    });
    await desktopCtx.close();

    // 2. Tablet 768x1024
    const tabletCtx = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 1,
    });
    const tabletPage = await tabletCtx.newPage();

    tabletPage.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(`[tablet] ${msg.text()}`);
      }
    });
    tabletPage.on("pageerror", (err) => {
      pageErrors.push(`[tablet] ${err.message}`);
    });

    await tabletPage.goto(baseUrl, { waitUntil: "networkidle" });
    await tabletPage.waitForTimeout(500);
    await tabletPage.screenshot({
      path: path.join(SCREENSHOTS_DIR, "tablet-768.png"),
      fullPage: false,
    });
    await tabletCtx.close();

    // 3. Mobile 360x800
    const mobileCtx = await browser.newContext({
      viewport: { width: 360, height: 800 },
      deviceScaleFactor: 1,
      hasTouch: true,
    });
    const mobilePage = await mobileCtx.newPage();

    mobilePage.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(`[mobile] ${msg.text()}`);
      }
    });
    mobilePage.on("pageerror", (err) => {
      pageErrors.push(`[mobile] ${err.message}`);
    });

    await mobilePage.goto(baseUrl, { waitUntil: "networkidle" });
    await mobilePage.waitForTimeout(500);
    await mobilePage.screenshot({
      path: path.join(SCREENSHOTS_DIR, "mobile-360.png"),
      fullPage: false,
    });
    await scrollPageToReveal(mobilePage);
    await mobilePage.screenshot({
      path: path.join(SCREENSHOTS_DIR, "mobile-360-full.png"),
      fullPage: true,
    });
    await mobileCtx.close();
  } finally {
    await browser.close();
    server.close();
  }

  console.log("Screenshots saved to screenshots/");

  if (
    consoleErrors.length > 0 ||
    pageErrors.length > 0 ||
    brokenAnchors.length > 0 ||
    missingChecks.length > 0
  ) {
    if (consoleErrors.length > 0) {
      console.error("Console errors detected:", consoleErrors);
    }
    if (pageErrors.length > 0) {
      console.error("Page errors detected:", pageErrors);
    }
    if (brokenAnchors.length > 0) {
      console.error("Broken internal anchor targets:", brokenAnchors);
    }
    if (missingChecks.length > 0) {
      console.error("SEO / A11y / Output checks failed:", missingChecks);
    }
    process.exit(1);
  }

  console.log(
    "Site verification passed: 0 console/page errors, 0 broken anchors, and all SEO/a11y/output checks passed."
  );
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
