import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2];
if (!base) throw new Error("Pass the running application's base URL.");
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  // The pass badge is populated from local storage after React hydrates.
  await page.addInitScript(() => {
    localStorage.setItem("lumen-progress-v1", JSON.stringify({ state: { passed: { scale: true } }, version: 0 }));
  });
  await page.goto(new URL("/lesson/scale", base).href);
  await page.getByText("· Check passed", { exact: true }).waitFor();
  const check = page.locator("section").filter({ has: page.getByRole("heading", { name: "Check", exact: true }) });
  await check.getByRole("radio", { name: "20 μm", exact: true }).click();
  await check.getByRole("button", { name: "Answer", exact: true }).click();
  await check.getByRole("button", { name: "Next question" }).click();
  await page.getByRole("link", { name: "Two designs" }).click();
  await page.waitForURL("**/lesson/kinds");
  assert.match(await check.innerText(), /1\s*\/\s*3/);
  assert.equal(await check.getByRole("radio", { checked: true }).count(), 0);
  assert.equal(await check.getByRole("button", { name: "Answer", exact: true }).isDisabled(), true);
} finally {
  await browser.close();
}
