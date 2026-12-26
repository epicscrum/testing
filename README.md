# @epicscrum/testing

Shared testing harness for `@epicscrum/*` applications: a standardized Vitest in-memory Firestore fake, Playwright `BasePage` POM and Double-Anchor wait helpers, and adversarial boundary fixtures for South African (SA) business data.

This package exists so every `@epicscrum/*` app tests Firestore reads/writes, page-load waits, and locale-edge-case data the same way, instead of each app reinventing its own fakes and wait helpers.

## When to use this package

Use it when a project:

- Mocks or fakes Firestore (Admin SDK shape) in Vitest unit/integration tests.
- Builds Playwright Page Object Models and needs consistent "page finished loading" wait semantics (skeleton clearance + domain anchor visibility).
- Needs adversarial test data (long strings, special characters, numeric boundary values, SA-specific identifiers) to stress-test forms, exports, and calculations.

Do **not** use this package when:

- You need a real Firestore emulator or integration against live GCP services — this is an in-memory fake for unit/integration speed, not a Firestore emulator replacement.
- You need generic, non-SA-flavored fixture data — the fixtures here are intentionally adversarial and SA-locale-specific.
- The project doesn't use Vitest and/or Playwright — both entry points declare those as optional peer dependencies and the package provides no value without them.

For guidance on choosing between this and other shared `@epicscrum/*` packages, see the [Package Selection Guide](https://github.com/epicscrum/EpicScrum/blob/main/docs/package-selection-guide.md).

## Install

Pin exactly — this package follows semver, but shared test harnesses should be upgraded deliberately, not pulled in automatically by a caret/tilde range:

```sh
npm install -D --save-exact @epicscrum/testing
```

### Peer dependencies

`@playwright/test` and `vitest` are declared as **optional peer dependencies**. Install whichever one(s) your project actually uses — you do not need both:

```sh
npm install -D --save-exact vitest@^3.0.0
npm install -D --save-exact @playwright/test@^1.50.0
```

Any `vitest@>=2.0.0` and `@playwright/test@>=1.40.0` satisfy the declared peer ranges; the versions above match what this package is developed and tested against.

## Exports

This package is ESM/CJS dual-published with full type definitions. All subpaths below resolve under both `import` and `require`.

### `@epicscrum/testing` (root)

Re-exports everything from `./vitest` and `./fixtures` for convenience. Does **not** re-export `./playwright` (it imports `@playwright/test` types, which Vitest-only consumers should not need to pull in).

### `@epicscrum/testing/vitest`

In-memory Firestore (Admin SDK shape) fake for Vitest.

- `createFakeFirestore()` — creates an isolated fake Firestore instance backed by a `Map`. Supports `collection(name).doc(id)` with `get`/`set`/`update`/`delete`, `where(field, "==", value).limit(n).get()` queries, and `runTransaction(fn)`. Every write is recorded so a test can assert exactly what was (and wasn't) written, via the returned `writes` array, `reset()`, and `writesTo(prefix)`.
- `fakeFirestore` — a shared singleton instance of the above, useful when a `vi.mock` factory and the test body need to see the same state.
- `type RecordedWrite` — the shape of each recorded write (`op`, `path`, `data`).
- `type FakeFirestore` — the return type of `createFakeFirestore()`.

### `@epicscrum/testing/playwright`

Playwright Page Object Model base class and loading-state wait helpers.

- `BasePage` — abstract base class for Page Object Models. Scopes all locators to the page's `<main>` element.
- `waitForSkeletonClearance(page, options?)` — waits for loading indicators (spinners, `role="status"` regions, indeterminate progress bars) to disappear.
- `waitForDoubleAnchor(page, anchor, options?)` — waits for skeleton clearance, then for a domain-specific anchor locator to become visible. Use this instead of a bare `anchor.waitFor()` to avoid races against content that briefly flashes "loading" states.
- `toggleDarkClassInPlace(page, enabled)` — toggles the `dark` class on `<html>` in place, for fast visual-matrix screenshot captures without a full page reload.
- `LOADING_INDICATOR_SELECTOR`, `DEFAULT_SKELETON_TIMEOUT_MS`, `DEFAULT_CONTENT_ANCHOR_TIMEOUT_MS` — the underlying selector and default timeouts, exported for callers that need to compose their own waits.

### `@epicscrum/testing/fixtures`

Adversarial South African business-data fixtures for exercising forms, exports, and calculations at their edges.

- `BASELINE_SA_FIXTURE` — a well-formed, "normal" SA organisation record (name, VAT number, email, phone, amount) to use as a control case.
- `ADVERSARIAL_FIXTURES` — boundary and edge-case data, grouped by concern:
  - `LONG_OVERFLOW` — unusually long organisation/contact names and line items, for layout/truncation testing.
  - `SYMBOLS_AND_ESCAPE` — names and notes containing quotes, HTML-like tags, currency symbols, and accented characters, for escaping/XSS and encoding checks.
  - `MATH_BOUNDARY` — zero, large, and fractional amounts (including a half-cent VAT base) for rounding and currency-calculation checks.

### `@epicscrum/testing/package.json`

The package's own `package.json`, exposed as a subpath export so tooling (and AI agents) can resolve package metadata (e.g. `version`) without reaching outside the package's declared export map.

## Verification

Before relying on a change to this package, run:

```sh
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run build       # emits dual ESM/CJS + type declarations to dist/
npm run smoke       # imports the built ESM entry point to catch broken dist output
```

`npm run prepublishOnly` runs all four in sequence and is what `npm publish` invokes automatically.

## Related

- [Package Selection Guide](https://github.com/epicscrum/EpicScrum/blob/main/docs/package-selection-guide.md) — how to choose between this and other shared `@epicscrum/*` packages.
