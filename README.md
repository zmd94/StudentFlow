# StudentFlow

StudentFlow is a browser extension project for preparing student class assignments through a guided, multi-step workflow on an explicitly allowed website.

The first development target is **Firefox for Android**. Chrome Desktop support is planned as a later phase, using the same shared core wherever browser APIs permit.

## Initial target website

- **MOEIS:** https://moeisins.moe.gov.my
- **Allowed origin:** `https://moeisins.moe.gov.my`
- Initial host access is restricted to this exact HTTPS origin. Other domains and subdomains are not included by default.

## Initial Android test environment

- Firefox for Android **162.0.2**.
- Android **16**.
- GeckoView **162.0.2**.

This is the first test environment, not yet the minimum supported version for release.

## Planned capabilities

- Import student records from Excel files.
- Read records from Google Sheets with user-authorized access.
- Search by student IC number, with full-name fallback when no IC match is found.
- Use an Element Picker to identify textboxes, checkboxes, dropdowns, and other page controls.
- Verify the student row before selecting it.
- Tick the matching student's checkbox and set the requested class dropdown.
- Clear the search and continue through the input list. The user has confirmed that checkbox and dropdown selections remain in place after clearing the search field.
- Display progress and report staged, missing, ambiguous, and failed records.
- Provide a movable floating panel with minimize/restore controls.

**Important:** StudentFlow only stages the selected student rows and class dropdown values. It does not click the final MOEIS **Tetapan Kelas** button. The user reviews the staged results and submits manually. StudentFlow must keep the TETAPAN MURID modal open and must not activate KEMBALI or the modal's top-level X. The X inside the Carian field may be used to clear the search.

## Project status

**Status: Initial implementation**

The first reusable Element Picker module has been added at `src/content/element-picker.js`, with integration notes and a manual test plan in `docs/element-picker.md`. It can identify page elements, collect selector candidates and table-row context, and intercept the selection click so the inspected control is not activated.

The Firefox Android starter package now includes a Manifest V2 manifest, a MOEIS-only content script, a movable/minimizable Shadow DOM panel, and Element Picker integration. It has not yet passed `web-ext lint` or been tested on the phone or against the live MOEIS DOM.

## Platform roadmap

1. Firefox for Android — initial implementation and testing.
2. Chrome Desktop — subsequent cross-browser adaptation.

## Repository guide

- `docs/architecture.md` — system architecture and technical decisions.
- `docs/development.md` — development workflow and conventions.
- `docs/roadmap.md` — planned implementation phases.
- `docs/element-picker.md` — Element Picker behavior and manual test plan.\n- `docs/firefox-android-starter.md` — package setup and Android installation/test instructions.
- `CHANGELOG.md` — project change history.

## Privacy and safety

Student identity data is sensitive. The design prioritizes local processing where practical, minimal permissions, explicit website allowlisting, and clear user control. Google Sheets access will use an authorization flow rather than collecting a user's Google password.

The extension must not bypass authentication, CAPTCHA, access controls, or website security protections. StudentFlow prepares the MOEIS form but leaves the final submission action to the user.

## License

A license has not been selected. Until one is added, all rights are reserved by the repository owner.
