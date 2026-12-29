# Development Guide

## Current stage

StudentFlow is at the first implementation stage. Firefox for Android is the first target platform. The initial target origin is `https://moeisins.moe.gov.my`. The initial Firefox Android package now includes `manifest.json`, `src/content/element-picker.js`, and `src/content/content.js`. The content script adds a Shadow DOM panel on the approved MOEIS origin and connects the picker.

The user's current test environment is Firefox for Android **162.0.2** on **Android 16** (GeckoView 162.0.2). This is the first test target, not yet the minimum version declared for release.\n\nThe intended MOEIS workflow is to search students, select matching rows, set their class dropdowns, clear the search, and leave the final submission button for the user. The user has confirmed that selected checkboxes and class dropdown values persist after clearing the search field.

## Development principles

- Keep shared logic independent of browser APIs.
- Isolate Firefox-specific behavior behind a browser adapter.
- Add Chrome Desktop support in a later phase without duplicating the core.
- Keep MOEIS-specific selectors and action definitions in a separate configuration layer.
- Restrict initial host access to the exact HTTPS origin `https://moeisins.moe.gov.my`; do not add wildcard domains or sibling hosts without a reviewed need.
- Recheck the active URL before every workflow and sensitive action.
- Use one Element Picker for all supported interactive elements.
- Scope repeated row controls to the verified student row; never select the first checkbox or dropdown globally.
- Clear only the Carian field. Its internal X clear icon is allowed.
- Never activate the TETAPAN MURID modal's KEMBALI control or its top-level X close control while processing.
- Never automate the final MOEIS **Tetapan Kelas** submission button.
- Prefer small, testable modules over one large content script.
- Use descriptive English commit messages.
- Document important architectural decisions in `docs/architecture.md`.

## Firefox Android compatibility approach

Mozilla's current extension-development guidance recommends Manifest V2 for Firefox for Android because Android does not have full Manifest V3 feature parity; background service workers are not supported there, while event pages are the alternative for MV3 background execution.

For the first Android package:
1. Start with a Firefox-compatible Manifest V2 design.
2. Declare Android compatibility separately using `browser_specific_settings.gecko_android`.
3. The prototype currently sets `gecko_android.strict_min_version` to `162.0` to lint against the user's test environment. Revisit this floor before public release.
4. Run `web-ext lint` with explicit `gecko` and `gecko_android` version settings.
5. Install and test the add-on on the user's Firefox Android 162.0.2 / Android 16 device.
6. Check Android-specific APIs and UI behavior on-device; lint alone does not prove full runtime compatibility.

The later Chrome Desktop build will have its own manifest and browser adapter as needed.\n\nThe Android package files and device test instructions are documented in [Firefox Android starter](firefox-android-starter.md).

## Current source layout

```text
src/
  content/
    element-picker.js
    content.js
```

## Planned source layout

The remaining layout is a target structure, not a claim that these files already exist.

```text
src/
  core/
    data-manager.js
    queue-manager.js
    search-engine.js
    matching-engine.js
    staging-engine.js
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
  shared/
    messages.js
    constants.js
```

Later, Chrome-specific manifest and adapter files can be added without changing the shared core.

## Initial development workflow

1. Confirm the target website and authorized workflow. The target origin, manual final-submit rule, and modal safety behavior are confirmed.
2. Run `web-ext lint`, then load the starter package on the Firefox Android test device and verify the panel and picker.
3. Confirm the minimum Firefox Android version and required WebExtensions APIs.
4. Choose and document the manifest/background approach.
5. Validate the picker on the live MOEIS page and confirm stable selectors and row context.
6. Implement Excel import and record validation for IC, full name, and target class.
7. Implement IC-first search and exact full-name fallback.
8. Verify a unique student row, tick its checkbox, and select the target class in that same row.
9. Clear only the search field; retain the checked row and class selection. Never close or leave the TETAPAN MURID modal during the queue.
10. Add Google Sheets authorization and import.
11. Test pause, stop, recovery, staged-state tracking, and reporting.

## Element Picker integration contract

The content script exposes `window.StudentFlowElementPicker`.

Start selection mode with:

```js
StudentFlowElementPicker.start({
  excludeRoot: studentFlowPanelHost,
  onSelect(details) {
    // Show the selected element details for user confirmation.
  }
});
```

Stop selection mode with:

```js
StudentFlowElementPicker.stop();
```

The panel host should carry the `data-studentflow-ui` attribute. Pass the host as `excludeRoot` so the user cannot select StudentFlow's own UI.

## Testing expectations

- Test on Firefox for Android 162.0.2 / Android 16.
- Test narrow and wide phone viewports and touch interactions.
- Test missing, duplicate, malformed, and leading-zero IC values.
- Test zero, one, and multiple search results.
- Test slow loading, missing elements, navigation, and unexpected dialogs.
- Verify that disallowed URLs never activate the panel or automation.
- Verify that redirects outside the approved origin do not activate automation.
- Confirm the user-reported persistence behavior on the supported MOEIS interface during implementation testing.
- Verify that the Carian field's X clears only the search text.
- Verify that KEMBALI and the modal's top-level X are never activated by StudentFlow.
- Verify that the final **Tetapan Kelas** button is never clicked by StudentFlow.
- Verify that selecting a button or checkbox in picker mode does not activate or change it.
- Verify that table control selection includes row context.
- Use synthetic student data during development.
- Never use real student identity data in screenshots, test fixtures, or public issue reports.

## Git conventions

Use concise English commit messages, for example:

- `docs: define initial project architecture`
- `feat: add floating panel shell`
- `feat: add MOEIS element picker`
- `fix: prevent duplicate action execution`
- `test: cover student identity matching`

## Safety rule

StudentFlow may prepare the selected rows and class values, but it must not submit the final MOEIS operation. The user reviews the staged list and manually presses the final button. The modal must remain open during automated processing.
