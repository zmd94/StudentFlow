# Development Guide

## Current stage

Chrome Desktop is the active development and test target. The root \`manifest.json\` uses Chrome Manifest V3 and loads the shared content scripts on the approved MOEIS origin.

The initial Firefox Android Manifest V2 manifest is preserved at \`platforms/firefox-android/manifest.json\`. Firefox Android work is paused until the Chrome Desktop workflow is stable.

## Target and safety rules

- Initial target origin: \`https://moeisins.moe.gov.my\`.
- Do not add wildcard domains, sibling subdomains, or HTTP origins without a reviewed need.
- Recheck the active URL before each workflow and sensitive action.
- Use one Element Picker for all supported interactive elements.
- Scope repeated row controls to the verified student row; never select the first checkbox or dropdown globally.
- Clear only the Carian field. Its internal X clear icon is allowed.
- Never activate the TETAPAN MURID modal's KEMBALI control or its top-level X close control while processing.
- Never automate the final MOEIS **Tetapan Kelas** submission button.
- Keep shared workflow logic independent of browser-specific APIs.
- Use descriptive English commit messages and document architectural decisions.

## Chrome Manifest V3 approach

The current prototype needs only statically declared content scripts. It does not yet need a background service worker, popup, \`tabs\`, \`scripting\`, or \`storage\` permission. Avoid adding those capabilities until a concrete feature requires them.

The root manifest declares the exact MOEIS host permission and content-script match. Keep all extension code packaged locally; do not load remote executable scripts.

Official references:
- [Manifest file format](https://developer.chrome.com/docs/extensions/reference/manifest)
- [Content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)
- [Declare permissions](https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions)

## Load the unpacked Chrome extension

1. Clone or pull the repository on the desktop computer.
2. Open \`chrome://extensions\` in Chrome.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository root folder containing \`manifest.json\`.
6. Open the approved MOEIS origin and sign in normally.
7. Confirm the floating panel appears.
8. After code changes, reload the extension from \`chrome://extensions\` and refresh the MOEIS tab.

Follow [Chrome Desktop starter](chrome-desktop-starter.md) for the manual test checklist.

## Current source layout

\`\`\`text
manifest.json
platforms/
  firefox-android/
    manifest.json
src/
  content/
    element-picker.js
    content.js
\`\`\`

## Planned shared source layout

\`\`\`text
src/
  core/
    data-manager.js
    queue-manager.js
    search-engine.js
    matching-engine.js
    staging-engine.js
    report-manager.js
  browser/
    chrome-adapter.js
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
\`\`\`

The planned files are not claimed to exist yet. Chrome is the active target; Firefox-specific adapter and packaging work is deferred.

## Development sequence

1. Load the unpacked Chrome package and confirm it installs.
2. Verify exact-origin injection and that unrelated websites remain unaffected.
3. Test panel drag, minimize, and restore.
4. Test Element Picker on safe page controls and verify that selection does not activate or change them.
5. Validate selectors and table-row context against the live MOEIS page.
6. Implement Excel import and validate IC, full name, and target class.
7. Implement IC-first search and exact full-name fallback.
8. Verify a unique student row, tick its checkbox, and select the target class in that same row.
9. Clear only the search field; retain the checked row and class selection.
10. Add Google Sheets authorization and import.
11. Test pause, stop, recovery, staged-state tracking, and reporting.

## Element Picker integration contract

The content script exposes \`window.StudentFlowElementPicker\`.

\`\`\`js
StudentFlowElementPicker.start({
  excludeRoot: studentFlowPanelHost,
  onSelect(details) {
    // Show the selected element details for user confirmation.
  }
});
\`\`\`

Stop selection mode with:

\`\`\`js
StudentFlowElementPicker.stop();
\`\`\`

The panel host should carry the \`data-studentflow-ui\` attribute and be passed as \`excludeRoot\`.

## Testing expectations

- Test on supported desktop Chrome versions.
- Test standard and maximized browser windows and different viewport sizes.
- Test zero, one, and multiple search results once search automation exists.
- Test slow loading, missing elements, navigation, and unexpected dialogs.
- Verify disallowed URLs never activate the panel or automation.
- Verify redirects outside the approved origin do not activate automation.
- Verify the Carian field's X clears only the search text.
- Verify KEMBALI and the modal's top-level X are never activated by StudentFlow.
- Verify the final **Tetapan Kelas** button is never clicked by StudentFlow.
- Use synthetic student data during development.
- Never commit real student records, IC values, OAuth tokens, or credentials.

## Firefox Android (paused)

The Android prototype manifest is retained at \`platforms/firefox-android/manifest.json\`. Do not use it as the active root package. Resume Android-specific manifest, API, and on-device compatibility work after Chrome Desktop is stable.

## Safety rule

StudentFlow may prepare the selected rows and class values, but it must not submit the final MOEIS operation. The user reviews the staged results and manually presses the final button.
