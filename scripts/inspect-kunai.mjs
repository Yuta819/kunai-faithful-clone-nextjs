import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const outputDir = path.resolve(process.env.OUTPUT_DIR || "research");
const targetUrl = process.env.TARGET_URL || "https://kunai.framer.website/";

const desktop = { width: 1440, height: 1200 };
const mobile = { width: 390, height: 844 };

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function saveJson(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2));
}

async function inspectPage(page, label) {
  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1200);

  const analysis = await page.evaluate(() => {
    const visible = (element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return (
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        Number.parseFloat(style.opacity || "1") > 0 &&
        rect.width > 12 &&
        rect.height > 12
      );
    };

    const summarize = (element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName.toLowerCase(),
        text: (element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 180),
        className: element.className,
        rect: {
          x: Math.round(rect.x),
          y: Math.round(rect.y),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        },
        style: {
          color: style.color,
          background: style.background,
          fontFamily: style.fontFamily,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
          borderRadius: style.borderRadius,
          boxShadow: style.boxShadow,
          opacity: style.opacity,
          transform: style.transform,
          filter: style.filter,
          backdropFilter: style.backdropFilter,
          transition: style.transition,
          animation: style.animation,
        },
      };
    };

    const interestingSelectors = [
      "nav",
      "header",
      "section",
      "main > div",
      "h1",
      "h2",
      "h3",
      "p",
      "a",
      "button",
      "[role='button']",
      "img",
      "video",
    ];

    const interesting = Array.from(
      document.querySelectorAll(interestingSelectors.join(","))
    )
      .filter(visible)
      .map(summarize);

    const bodyChildren = Array.from(document.body.children)
      .filter(visible)
      .map(summarize);

    const topLevelText = Array.from(document.querySelectorAll("h1, h2, h3, p, a, button"))
      .filter(visible)
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        text: (element.textContent || "").replace(/\s+/g, " ").trim(),
      }))
      .filter((item) => item.text)
      .slice(0, 120);

    return {
      title: document.title,
      bodyClass: document.body.className,
      scrollHeight: document.documentElement.scrollHeight,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
      bodyChildren,
      interesting,
      topLevelText,
    };
  });

  const scrollHeight = analysis.scrollHeight;
  const stops = [0, Math.round(scrollHeight * 0.18), Math.round(scrollHeight * 0.38), Math.round(scrollHeight * 0.62), Math.max(scrollHeight - desktop.height, 0)];

  for (const [index, y] of stops.entries()) {
    await page.evaluate((value) => window.scrollTo({ top: value, behavior: "instant" }), y);
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(outputDir, `${label}-scroll-${index + 1}.png`),
      fullPage: false,
    });
  }

  await saveJson(path.join(outputDir, `${label}-analysis.json`), analysis);
}

const browser = await chromium.launch({ headless: true });

try {
  await ensureDir(outputDir);

  const desktopPage = await browser.newPage({ viewport: desktop });
  await inspectPage(desktopPage, "desktop");
  await desktopPage.screenshot({
    path: path.join(outputDir, "desktop-full.png"),
    fullPage: true,
  });
  await desktopPage.close();

  const mobilePage = await browser.newPage({
    viewport: mobile,
    isMobile: true,
    hasTouch: true,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  await inspectPage(mobilePage, "mobile");
  await mobilePage.screenshot({
    path: path.join(outputDir, "mobile-full.png"),
    fullPage: true,
  });
  await mobilePage.close();
} finally {
  await browser.close();
}
