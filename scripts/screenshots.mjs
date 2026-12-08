import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const OUT = "screenshots";

const pages = [
  ["01-home", "/"],
  ["02-how-it-works", "/how-it-works"],
  ["03-how-we-earn", "/how-we-earn"],
  ["04-learn", "/learn"],
  ["05-guide-what-is-a-sip", "/learn/what-is-a-sip"],
  ["06-guide-what-is-a-folio", "/learn/what-is-a-folio"],
  ["07-guide-index-or-flexi-cap", "/learn/index-or-flexi-cap"],
  ["08-guide-what-is-kyc", "/learn/what-is-kyc"],
  ["09-guide-what-is-expense-ratio", "/learn/what-is-expense-ratio"],
  ["10-guide-how-much-risk", "/learn/how-much-risk"],
  ["11-about", "/about"],
  ["12-contact", "/contact"],
  ["13-legal", "/legal"],
];

const devices = [
  ["desktop", { width: 1440, height: 900 }, false],
  ["mobile", { width: 390, height: 844 }, true],
];

const themes = ["light", "dark"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const failed = [];

async function scrollThrough(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = page.viewportSize().height;
  for (let y = 0; y < h; y += Math.round(vh * 0.6)) {
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      y
    );
    await sleep(250);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(700);
}

async function shoot(context, path, file, fullPage, stepsFolder) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    // attempt 3 hides the 3D moon, which is the slow part without a graphics card
    const hideMoon = attempt === 3;
    const page = await context.newPage();
    page.setDefaultTimeout(120000);
    page.setDefaultNavigationTimeout(120000);
    try {
      await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
      await page.addStyleTag({
        content:
          "nextjs-portal{display:none!important}" +
          (hideMoon ? "canvas{visibility:hidden!important}" : ""),
      });
      await sleep(3500);

      if (stepsFolder) {
        const h = await page.evaluate(
          () => document.documentElement.scrollHeight
        );
        const vh = page.viewportSize().height;
        let n = 1;
        for (let y = 0; y < h; y += Math.round(vh * 0.8)) {
          await page.evaluate(
            (top) => window.scrollTo({ top, behavior: "instant" }),
            y
          );
          await sleep(1200);
          const f = `${stepsFolder}/home-step-${String(n).padStart(2, "0")}.png`;
          if (!fs.existsSync(f)) await page.screenshot({ path: f });
          n++;
        }
      } else {
        await scrollThrough(page);
        await page.screenshot({ path: file, fullPage });
      }
      await page.close();
      return true;
    } catch (e) {
      console.log(`   attempt ${attempt} failed (${e.name}). Trying again...`);
      await page.close().catch(() => {});
      await sleep(3000);
    }
  }
  failed.push(file ?? path);
  console.log("   SKIPPED: " + (file ?? path));
  return false;
}

const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

for (const [deviceName, viewport, isMobile] of devices) {
  for (const theme of themes) {
    const folder = `${OUT}/${deviceName}-${theme}`;
    fs.mkdirSync(folder, { recursive: true });

    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
      isMobile,
    });
    await context.addInitScript((t) => {
      try {
        localStorage.setItem("theme", t);
      } catch {}
    }, theme);

    for (const [name, path] of pages) {
      const file = `${folder}/${name}.png`;
      if (fs.existsSync(file)) {
        console.log(`skip (already done): ${deviceName} / ${theme} / ${name}`);
        continue;
      }
      console.log(`${deviceName} / ${theme} / ${name}`);
      await shoot(context, path, file, true, null);
    }

    if (deviceName === "desktop" && theme === "light") {
      const existing = fs
        .readdirSync(folder)
        .filter((f) => f.startsWith("home-step-")).length;
      if (existing === 0) {
        console.log("home step-by-step shots");
        await shoot(context, "/", null, false, folder);
      } else {
        console.log("skip (already done): home step-by-step shots");
      }
    }

    await context.close();
  }
}

await browser.close();
console.log("");
console.log("Done. Open the 'screenshots' folder.");
if (failed.length) {
  console.log("These were skipped, tell me and I will make another version:");
  failed.forEach((f) => console.log(" - " + f));
}