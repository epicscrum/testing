/**
 * 🛡️ LOADING-INDICATOR SELECTOR (pure; no Playwright import so Vitest can exercise it in jsdom)
 * FILEPATH: src/tests/e2e/helpers/loading-indicator.selector.ts
 *
 * Used by `waitForSkeletonClearance` in wait.helper.ts.
 */

/** CSS for every "the page is still loading" indicator (spinners, status regions, loading bars). */
export const LOADING_INDICATOR_SELECTOR = [
  ".animate-pulse",
  "[role='status']:not([data-testid='trial-status-banner']):not([data-testid='offline-banner'])",
  // EPIC-VARIOUS-024: `<Progress>` forwards `value`, so every determinate bar has `aria-valuenow`.
  "[role='progressbar']:not([aria-valuenow])",
].join(", ");
