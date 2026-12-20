import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { stat, mkdir } from "node:fs/promises";
import { join } from "node:path";

const url = process.env.SITE_URL || "http://127.0.0.1:3117";
const output = process.env.SCREENSHOTS;
if (output) await mkdir(output, { recursive: true });
const chrome = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  const page = await chrome.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(6500);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (res) => {
    if (res.status() >= 400) errors.push(res.url() + " " + res.status());
  });
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const snap = async (name, fullPage = false) => {
    if (!output) return;
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].filter((i) => i.complete).map((i) => i.decode()),
      );
    });
    await page.waitForTimeout(230);
    await page.screenshot({
      path: join(output, name + ".jpg"),
      quality: 92,
      fullPage,
    });
  };
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() =>
    document.querySelectorAll("img").forEach((i) => (i.loading = "eager")),
  );
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
    [1024, 768],
    [900, 700],
    [768, 1024],
    [640, 780],
    [390, 844],
    [375, 812],
    [320, 670],
  ]) {
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(() => ({
      overflow: document.body.scrollWidth - innerWidth,
      film: [
        ...document.querySelectorAll(".strip button,.hero-actions button"),
      ].every((b) => b.getBoundingClientRect().right <= innerWidth),
      fonts: document.fonts.check('italic 400 40px "Instrument Serif"'),
    }));
    assert.equal(layout.overflow, 0, "Page width at " + width);
    assert.ok(layout.film && layout.fonts, "Controls and fonts at " + width);
    if (width === 1440 || width === 390 || width === 320) {
      await snap("hero-" + width);
      await snap("page-" + width, true);
    }
    console.log("Layout passed", width);
  }
  for (const width of [1440, 390]) {
    const mobile = width === 390;
    await page.setViewportSize({ width, height: mobile ? 844 : 900 });
    await page.goto(url, { waitUntil: "networkidle" });
    await btn("Next photo").click();
    assert.equal(await page.locator(".filename").innerText(), "IMG_1044.JPG");
    await page.keyboard.press("ArrowLeft");
    await btn("Rate 3 stars").click();
    await btn("Flag as a pick").click();
    await page.locator(".strip button").nth(6).click();
    await btn("Next photo").click();
    assert.equal(
      await btn("Rate 3 stars").getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(
      await btn("Flag as a pick").getAttribute("aria-pressed"),
      "false",
    );
    await btn("Take a tour").click();
    await page.locator("dialog[open]").waitFor();
    await btn("Next step").click();
    await snap("tour-" + width);
    await btn("Zoom into screenshot").click();
    assert.ok(
      await page
        .locator(".zoom-window")
        .evaluate((el) => el.scrollWidth > el.clientWidth),
    );
    await btn("Fit screenshot").click();
    await page.keyboard.press("ArrowRight");
    await btn("Next step").click();
    await page.locator("dialog .primary").click();
    const files = page.locator("a[download]");
    assert.equal(await files.count(), 3);
    await snap("download-" + width);
    for (const file of await files.all()) {
      const href = await file.getAttribute("href");
      const expected = await stat(join("public", href));
      const response = await page.request.head(new URL(href, url).href);
      assert.equal(response.status(), 200);
      assert.equal(Number(response.headers()["content-length"]), expected.size);
    }
    await page.keyboard.press("Escape");
    await page.locator("dialog").waitFor({ state: "detached" });
    if (mobile) await btn("Open menu").click();
    await page.getByRole("link", { name: "Workflow", exact: true }).click();
    await btn("Export").click();
    assert.equal(
      await page.locator(".app-trigger img").getAttribute("src"),
      "/images/export.webp",
    );
    await btn("Expand Export screen").click();
    await btn("Close").click();
    await page.locator("summary").first().click();
    assert.ok(
      await page
        .locator("details")
        .first()
        .evaluate((el) => el.open),
    );
    await page.getByRole("link", { name: "Back to top" }).click();
    await page.waitForFunction(() => window.scrollY < 2);
    console.log("Interaction and download checks passed", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await chrome.close();
}
