// Requires playwright to be installed locally:
//   npm install -D playwright
//   npx playwright install chromium
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "../public/assets/black-friday-social.png");

const width = 1200;
const height = 630;

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Rubik+Maps&display=swap"
      rel="stylesheet"
    />
    <style>
      :root {
        --color-bg: #0a0a0a;
        --color-fg: #f5f1ea;
        --color-accent-cyan: #00e5ff;
        --color-accent-red: #ff003c;
      }

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        width: ${width}px;
        height: ${height}px;
        background: var(--color-bg);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 0 80px;
      }

      .glitch {
        font-family: "Rubik Maps", system-ui, sans-serif;
        font-size: 84px;
        line-height: 1.1;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-fg);
        position: relative;
        display: inline-block;
        text-align: center;
        white-space: nowrap;
      }

      .glitch::before,
      .glitch::after {
        content: attr(data-text);
        position: absolute;
        inset: 0;
        pointer-events: none;
        mix-blend-mode: screen;
      }

      .glitch::before {
        color: var(--color-accent-cyan);
        transform: translate(-2px, 0);
        opacity: 0.7;
      }

      .glitch::after {
        color: var(--color-accent-red);
        transform: translate(2px, 0);
        opacity: 0.7;
      }

      .scanlines {
        position: fixed;
        inset: 0;
        pointer-events: none;
        background: repeating-linear-gradient(
          to bottom,
          transparent 0,
          transparent 2px,
          rgba(0, 0, 0, 0.25) 3px,
          transparent 4px
        );
        mix-blend-mode: multiply;
        opacity: 0.6;
      }

      .vignette {
        position: fixed;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(
          ellipse at center,
          transparent 50%,
          rgba(0, 0, 0, 0.55) 100%
        );
      }
    </style>
  </head>
  <body>
    <div class="glitch" data-text="M.e.B - Black Friday">
      M.e.B - Black Friday
    </div>
    <div class="scanlines"></div>
    <div class="vignette"></div>
  </body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.setContent(html, { waitUntil: "networkidle" });
// Give the font an extra moment to settle.
await page.waitForTimeout(500);
await page.screenshot({ path: outPath, type: "png" });
await browser.close();

console.log(`Social thumbnail saved to ${outPath}`);
