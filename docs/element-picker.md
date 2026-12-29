# Element Picker — first implementation

## Purpose

The Element Picker lets a user select an element directly on the MOEIS page. It records the element's type, useful HTML attributes, a CSS selector candidate, and (for table controls) the surrounding row context.

## Current source

- `src/content/element-picker.js`

The file exposes `window.StudentFlowElementPicker` from a content-script context.

## Integration contract

Start selection mode from the StudentFlow floating panel:

```js
StudentFlowElementPicker.start({
  excludeRoot: studentFlowPanelHost,
  onSelect(details) {
    // Render details in the panel for user review.
  }
});
```

Stop selection mode if the user cancels:

```js
StudentFlowElementPicker.stop();
```

The picker uses pointer events, so touch input and mouse input share the same selection path. While selection mode is active, clicking a page element is intercepted so that the inspected control is not accidentally activated.

## Captured information

- Element tag and inferred type.
- Input type where relevant.
- Selected stable attributes such as id, name, type, placeholder, aria-label, role, title, data-testid, and autocomplete.
- A CSS selector candidate.
- For table controls, the nearest table row, row text, and a selector candidate for the control.

The picker prefers unique IDs and stable attributes. If those are unavailable, it falls back to a structural CSS path. Structural paths may change when the website layout changes and must be revalidated before use.

## Important safety behavior

- The picker does not click the selected element.
- The picker does not submit forms.
- The picker only describes elements in the page DOM.
- Repeated checkboxes and dropdowns must be scoped to a row whose student identity has been verified. A selector for a generic checkbox or dropdown is not sufficient.
- The picker should be started only on the approved MOEIS origin.
- The StudentFlow panel must be passed as `excludeRoot` so users cannot accidentally select the extension's own controls.

## Current limitation

This is the first reusable picker engine, not yet a complete installable Firefox Android extension. It has not yet been connected to the floating panel, manifest, storage, or the MOEIS-specific workflow. The exact Firefox Android manifest and background setup will be chosen after the minimum supported Firefox Android version is agreed and tested.

## Manual test plan

1. Load the picker as a content script on a local test page or approved development build.
2. Start picker mode from a temporary test control.
3. Tap a textbox, button, checkbox, and select element.
4. Confirm that the selected element is outlined while hovering or pointing.
5. Confirm that selecting a button does not activate it.
6. Confirm that selecting a checkbox does not change its checked state.
7. Confirm that table controls include row text and row context.
8. Confirm that the picker stops after one selection.
9. Confirm that the StudentFlow panel itself is excluded.
10. Repeat using touch on the target Firefox Android version.
