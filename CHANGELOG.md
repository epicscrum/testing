# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `.gitattributes` enforcing LF line endings for all text files.
- `CODEOWNERS` assigning review ownership to `@epicscrum/maintainers`.
- `./package.json` subpath export so consumers can resolve package metadata directly.
- `publishConfig.provenance` for npm publish provenance attestation.
- Expanded `README.md` with install, usage, and subpath export documentation for human and AI developers.

## [1.0.1] - 2026-01-01

### Fixed

- Explicit ESM `.js` extensions on internal imports and a post-build dist smoke check.

## [1.0.0] - 2026-01-01

### Added

- Initial release: Vitest in-memory Firestore harness (`@epicscrum/testing/vitest`), Playwright `BasePage` POM and Double-Anchor wait helpers (`@epicscrum/testing/playwright`), and adversarial SA boundary fixtures (`@epicscrum/testing/fixtures`).

[Unreleased]: https://github.com/epicscrum/testing/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/epicscrum/testing/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/epicscrum/testing/releases/tag/v1.0.0
