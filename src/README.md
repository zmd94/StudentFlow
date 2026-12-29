# Source Code

StudentFlow implementation source is being added incrementally.

## Current shared content modules

- \`content/element-picker.js\` — reusable page element selection engine. It captures element details and table-row context without activating the selected control.
- \`content/content.js\` — MOEIS-only content script that mounts the Shadow DOM floating panel and connects the picker.

## Platform manifests

- Root \`manifest.json\` — active Chrome Manifest V3 development package.
- \`platforms/firefox-android/manifest.json\` — preserved Firefox Android Manifest V2 prototype; Android development is paused.

## Planned modules

The broader source layout is described in [the development guide](../docs/development.md). Shared workflow logic, Excel and Google Sheets readers, queue processing, and MOEIS staging automation will be added incrementally.
