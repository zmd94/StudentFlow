> **Status: Paused.** Chrome Desktop is currently the active development target. The Firefox Android manifest has been preserved at `platforms/firefox-android/manifest.json`; do not load this prototype using the root Chrome package. Resume these instructions only when Firefox Android development restarts.

# Firefox Android starter package

## Included files

- `manifest.json` — Manifest V2 package, restricted to the exact MOEIS HTTPS origin.
- `src/content/element-picker.js` — reusable Element Picker.
- `src/content/content.js` — Shadow DOM floating panel and picker integration.

## Current panel behavior

- Appears only on `https://moeisins.moe.gov.my/*`.
- Can be dragged using its header.
- Can be minimized to a small SF handle and restored.
- Uses Shadow DOM to isolate its UI styles from MOEIS.
- Starts the Element Picker and displays the selected element's type, attributes, selector candidate, and table-row context.
- Does not automate student searches, change checkboxes, change dropdowns, or submit MOEIS forms.

## Permissions

The manifest grants access only to `https://moeisins.moe.gov.my/*`. No broad host wildcard, background script, storage permission, or external network access is requested at this stage.

## Firefox Android compatibility

The package declares Firefox Android compatibility with `browser_specific_settings.gecko_android`. The prototype sets `gecko_android.strict_min_version` to `162.0` so linting targets the user's Firefox 162.0.2 test device. Revisit this minimum before public release. Mozilla recommends validating Android compatibility with `web-ext lint` and then testing on a real Android device.

## Local checks on the development computer

From the repository root, install or update Mozilla's web-ext command line tool, then run:

```bash
npx web-ext lint --source-dir .
```

## Run temporarily on the Android phone

Mozilla's documented workflow uses Android Debug Bridge (ADB) and web-ext:

1. Enable Developer options and USB debugging on the Android phone.
2. Connect the phone to the development computer and approve its debugging prompt.
3. Install/update `web-ext` and Android Platform Tools on the computer.
4. From the extension repository root, run:

```bash
npx web-ext run --target=firefox-android --firefox-apk=org.mozilla.firefox
```

If more than one Android device is connected, add `--android-device=DEVICE_ID` using the ID printed by `adb devices`.

This temporarily loads the add-on for development. It is not a signed release package. Do not try to install an unsigned ZIP directly into the normal Firefox release browser.

## First device test

1. Open `https://moeisins.moe.gov.my` and sign in normally.
2. Open a page on the approved MOEIS origin.
3. Confirm the StudentFlow panel appears.
4. Drag it to a different position.
5. Minimize it and restore it using the SF handle.
6. Activate **PILIH ELEMEN** and tap a textbox that is safe to inspect.
7. Confirm the selected element details appear in the panel.
8. Repeat with a button, checkbox, and dropdown only when safe. Picker mode intercepts the selection click so the inspected control should not be activated.
9. Confirm the panel does not appear on an unrelated website.

Do not use real student records for this initial test. The next step after this test is to fix any Android-specific UI or touch issues before implementing search automation.
