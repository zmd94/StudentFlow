# Source Code

StudentFlow implementation source is being added incrementally.

## Current modules

- `content/element-picker.js` — reusable page element selection engine. It captures element details and table-row context without activating the selected control.\n- `content/content.js` — MOEIS-only content script that mounts the Shadow DOM floating panel and connects the picker.

## Planned modules

The broader source layout is described in [the development guide](../docs/development.md). The floating panel, browser adapter, manifest, data import, queue, and MOEIS workflow will be added in subsequent steps.

The Element Picker has not yet been integrated into an installable Firefox Android extension.