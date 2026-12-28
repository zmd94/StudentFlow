# Development Guide

## Current stage

StudentFlow is in the planning and repository-foundation stage. Firefox for Android is the first implementation target. The initial target origin is `https://moeisins.moe.gov.my`. No website-specific automation has been implemented yet.

## Development principles

- Keep shared logic independent of browser APIs.
- Isolate Firefox-specific behavior behind a browser adapter.
- Add Chrome Desktop support in a later phase without duplicating the core.
- Keep MOEIS-specific selectors and action definitions in a separate configuration layer.
- Restrict initial host access to the exact HTTPS origin `https://moeisins.moe.gov.my`; do not add wildcard domains or sibling hosts without a reviewed need.
- Recheck the active URL before every workflow and sensitive action.
- Prefer small, testable modules over one large content script.
- Use descriptive English commit messages.
- Document important architectural decisions in `docs/architecture.md`.

## Planned source layout

The layout below is a target structure, not a claim that implementation files already exist.

```text
src/
  core/
    data-manager.js
    queue-manager.js
    search-engine.js
    matching-engine.js
    action-engine.js
    report-manager.js
  browser/
    firefox-adapter.js
  content/
    content.js
    page-detector.js
    floating-panel/
  data-sources/
    excel-reader.js
    sheets-reader.js
  config/
    target-site.js
  ui/
    popup/
  shared/
    messages.js
    constants.js
```

Later, Chrome-specific manifest and adapter files can be added without changing the shared core.

## Initial development workflow

1. Confirm the target website and authorized workflow. The initial origin is confirmed; exact page paths and action sequence remain to be documented.
2. Inspect the approved MOEIS page structure and identify stable selectors.
3. Confirm the minimum Firefox Android version and required WebExtensions APIs.
4. Choose and document the manifest/background approach.
5. Build the floating panel prototype on an allowlisted test page.
6. Implement Excel import and record validation.
7. Implement search and strict match verification.
8. Add one reviewed action at a time, with success checks.
9. Add Google Sheets authorization and import.
10. Test pause, stop, recovery, and reporting.

## Testing expectations

- Test on the actual minimum supported Firefox Android version.
- Test narrow and wide phone viewports and touch interactions.
- Test missing, duplicate, malformed, and leading-zero IC values.
- Test zero, one, and multiple search results.
- Test slow loading, missing elements, navigation, and unexpected dialogs.
- Verify that disallowed URLs never activate the panel or automation.
- Verify that redirects outside the approved origin do not activate automation.
- Use synthetic student data during development.
- Never use real student identity data in screenshots, test fixtures, or public issue reports.

## Git conventions

Use concise English commit messages, for example:

- `docs: define initial project architecture`
- `feat: add floating panel shell`
- `fix: prevent duplicate action execution`
- `test: cover student identity matching`

## Safety rule

Do not enable unattended record-changing actions until the target website, selectors, action sequence, authorization, and confirmation behavior have been reviewed and tested.
