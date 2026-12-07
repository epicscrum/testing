import type { Locator, Page } from "@playwright/test";
import { LOADING_INDICATOR_SELECTOR } from "./loading-indicator.selector.js";

export { LOADING_INDICATOR_SELECTOR } from "./loading-indicator.selector.js";

export const DEFAULT_SKELETON_TIMEOUT_MS = 15_000;
export const DEFAULT_CONTENT_ANCHOR_TIMEOUT_MS = 20_000;

/** Base Page Object enforcing L49 `<main>` scoping. */
export abstract class BasePage {
  readonly page: Page;
  readonly scope: Locator;

  constructor(page: Page) {
    this.page = page;
    this.scope = page.locator("main");
  }
}

export async function waitForSkeletonClearance(
  page: Page,
  options: { timeoutMs?: number } = {}
): Promise<void> {
  const timeout = options.timeoutMs ?? DEFAULT_SKELETON_TIMEOUT_MS;
  const spinner = page
    .locator(LOADING_INDICATOR_SELECTOR)
    .or(page.locator("text=/^loading\\b.*/i"))
    .first();

  await spinner.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
  await spinner.waitFor({ state: "hidden", timeout });
}

/** L48 Double-Anchor wait: skeleton clearance followed by domain anchor visibility. */
export async function waitForDoubleAnchor(
  page: Page,
  anchor: Locator,
  options: { skeletonTimeoutMs?: number; anchorTimeoutMs?: number } = {}
): Promise<void> {
  await waitForSkeletonClearance(page, { timeoutMs: options.skeletonTimeoutMs });
  await anchor.waitFor({
    state: "visible",
    timeout: options.anchorTimeoutMs ?? DEFAULT_CONTENT_ANCHOR_TIMEOUT_MS,
  });
}

/** Visit-once in-place dark mode toggle for fast visual matrix captures. */
export async function toggleDarkClassInPlace(page: Page, enabled: boolean): Promise<void> {
  await page.evaluate((on) => {
    document.documentElement.classList.toggle("dark", on);
  }, enabled);
}
