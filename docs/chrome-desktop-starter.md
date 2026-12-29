# Chrome Desktop starter

## Current package

The repository root is now the Chrome Desktop development package.

- \`manifest.json\` — Chrome Manifest V3 configuration.
- \`src/content/element-picker.js\` — shared page Element Picker.
- \`src/content/content.js\` — shared MOEIS floating panel and picker integration.
- \`platforms/firefox-android/manifest.json\` — preserved Firefox Android Manifest V2 prototype manifest; Firefox work is paused for now.

## Scope and permissions

The Chrome manifest matches only:

\`\`\`text
https://moeisins.moe.gov.my/*
\`\`\`

It uses the narrow host permission required for the content script. No \`tabs\`, \`scripting\`, \`storage\`, or background permission is requested because the current prototype does not use those APIs. No service worker is needed for this initial content-script-only prototype.

## Load the unpacked extension

1. On the desktop computer, install or open Google Chrome.
2. Download or clone the StudentFlow repository.
3. Open \`chrome://extensions\`.
4. Turn on **Developer mode**.
5. Click **Load unpacked**.
6. Select the local \`StudentFlow\` repository folder — the folder containing the root \`manifest.json\`.
7. Open \`https://moeisins.moe.gov.my\` and sign in normally.
8. Confirm that the StudentFlow floating panel appears.

After source changes, return to \`chrome://extensions\` and click the extension's **Reload** button before refreshing the MOEIS tab.

## Initial test checklist

Use a non-production/test page or a safe point in the authenticated MOEIS interface. Do not use actual student data for initial UI tests.

- [ ] Chrome loads the unpacked extension without manifest errors.
- [ ] StudentFlow appears on the approved MOEIS HTTPS origin.
- [ ] StudentFlow does not appear on unrelated websites.
- [ ] Panel can be dragged.
- [ ] Panel can be minimized and restored.
- [ ] Element Picker can inspect a textbox without activating it.
- [ ] Element Picker can inspect a button without activating it.
- [ ] Element Picker can inspect a checkbox without changing it.
- [ ] Element Picker can inspect a dropdown without changing its value.
- [ ] Selected element details appear in the panel.
- [ ] Panel and picker still work after switching MOEIS between responsive and desktop layouts, if both layouts are available.

## Safety boundaries

This prototype only identifies page elements. It does not search student records, select checkboxes, change class dropdowns, or submit the MOEIS form.

The later staging workflow must keep the TETAPAN MURID modal open, must not activate KEMBALI or the modal's top-level close X, and must never click the final **Tetapan Kelas** button. Final submission remains a manual user action.

## Validation status

The manifest should be validated locally and loaded in Chrome before claiming browser compatibility. Repository JSON validity alone does not prove the extension runs correctly in Chrome or against the live MOEIS page.
