/**
 * Opens the built site at many screen widths and reports layout problems:
 *   - the page scrolls sideways (it is wider than the screen)
 *   - visible elements that stick out of the screen and are not clipped by a parent
 *   - on phones and tablets (under 1024px), tap targets smaller than 24 x 24 px
 * It also saves a full-page screenshot for every width in ./responsive-report so you can look at them.
 *
 * Setup (once):   npx playwright install chromium
 * Every run:      npm run build && npm run start       (terminal 1: the site on :3000)
 *                 npm run check:responsive             (terminal 2)
 *
 * Environment variable (optional):
 *   SITE_URL  address of the site   (default: http://localhost:3000)
 *
 * The browser asks for "reduced motion", so animations finish at once and layout is measured in its final state.
 * Exit code: 0 when there is no sideways scrolling and nothing sticks out; 1 otherwise.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const SITE_URL = process.env.SITE_URL ?? "http://localhost:3000";
const OUT = "responsive-report";
const HEIGHT = 800;
const WIDTHS = [
  320, 360, 375, 390, 414, 480, 600, 768, 820, 1024, 1180, 1280, 1366, 1440, 1536, 1920,
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let failures = 0;

console.log(`Checking ${SITE_URL} at ${WIDTHS.length} widths...\n`);

for (const width of WIDTHS) {
  const context = await browser.newContext({
    viewport: { width, height: HEIGHT },
    reducedMotion: "reduce",
    hasTouch: width < 1024,
  });
  const page = await context.newPage();

  try {
    await page.goto(SITE_URL, { waitUntil: "load" });
  } catch (error) {
    console.error(
      `Could not open ${SITE_URL}. Is the site running? (npm run build && npm run start)\n`,
    );
    console.error(String(error));
    await browser.close();
    process.exit(1);
  }

  // The preloader lifts when the page has loaded.
  await page
    .waitForFunction(() => document.body.classList.contains("loaded"), null, { timeout: 15000 })
    .catch(() => {});

  // Scroll through the page so lazy images load, then back to the top.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);

  const result = await page.evaluate((checkTargets) => {
    const viewWidth = document.documentElement.clientWidth;

    const describe = (element) => {
      const parts = [];
      let node = element;
      while (node && node.nodeType === 1 && parts.length < 3) {
        const id = node.id ? `#${node.id}` : "";
        const classes =
          typeof node.className === "string"
            ? node.className
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((name) => `.${name}`)
                .join("")
            : "";
        parts.unshift(node.tagName.toLowerCase() + id + classes);
        node = node.parentElement;
      }
      return parts.join(" > ");
    };

    const isVisible = (element) => {
      const style = getComputedStyle(element);
      if (style.display === "none" || style.visibility === "hidden") return false;
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0;
    };

    // A parent that clips its content (overflow hidden, auto...) and fits on the screen hides the overflow.
    const isClipped = (element) => {
      let node = element.parentElement;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = getComputedStyle(node);
        if (style.overflowX !== "visible") {
          const box = node.getBoundingClientRect();
          if (box.left >= -1 && box.right <= viewWidth + 1) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const stickingOut = [];
    for (const element of document.body.querySelectorAll("*")) {
      if (element instanceof SVGElement && element.ownerSVGElement) continue;
      if (!isVisible(element)) continue;

      const box = element.getBoundingClientRect();
      if ((box.right > viewWidth + 1 || box.left < -1) && !isClipped(element)) {
        stickingOut.push(
          `${describe(element)} (${Math.round(box.left)} to ${Math.round(box.right)})`,
        );
      }
    }

    const smallTargets = [];
    if (checkTargets) {
      const selector = 'a[href], button, input, select, textarea, [role="tab"]';
      for (const element of document.querySelectorAll(selector)) {
        if (!isVisible(element)) continue;
        if (element.getAttribute("aria-hidden") === "true" || element.tabIndex < 0) continue;
        if (getComputedStyle(element).display === "inline") continue; // links inside a sentence are exempt

        const box = element.getBoundingClientRect();
        if (box.width < 24 || box.height < 24) {
          smallTargets.push(
            `${describe(element)} (${Math.round(box.width)} x ${Math.round(box.height)})`,
          );
        }
      }
    }

    return {
      sideways: document.documentElement.scrollWidth > viewWidth + 1,
      pageWidth: document.documentElement.scrollWidth,
      viewWidth,
      stickingOut: [...new Set(stickingOut)].slice(0, 12),
      smallTargets: [...new Set(smallTargets)].slice(0, 12),
    };
  }, width < 1024);

  await page.screenshot({ path: `${OUT}/${width}.png`, fullPage: true });

  const bad = result.sideways || result.stickingOut.length > 0;
  if (bad) failures++;

  const label = bad ? "PROBLEM" : result.smallTargets.length ? "ok, small tap targets" : "ok";
  console.log(`${String(width).padStart(5)}px  ${label}`);
  if (result.sideways)
    console.log(
      `        sideways scroll: the page is ${result.pageWidth}px wide on a ${result.viewWidth}px screen`,
    );
  for (const item of result.stickingOut) console.log(`        sticks out: ${item}`);
  for (const item of result.smallTargets) console.log(`        small tap target: ${item}`);

  await context.close();
}

await browser.close();

console.log(
  failures
    ? `\n${failures} width(s) with problems. Screenshots are in ./${OUT}.`
    : `\nNo layout problems found. Screenshots are in ./${OUT}.`,
);
process.exit(failures ? 1 : 0);
