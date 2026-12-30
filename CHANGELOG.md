# Changelog

All notable project changes will be recorded here.

## Unreleased

### Added
- Added a STATUS column to PRATONTON DATA with BELUM BERMULA, DIJUMPAI, and BELUM DIJUMPAI states.
- Persisted each student's matching status and made ULANG retry only unresolved records.
- Updated floating-panel progress to show 0 / 0 and disable SELESAI and PAUSE when every student is found.
- Established the StudentFlow project and confirmed the MOEIS target origin.
- Defined the MOEIS staging workflow and manual final-submit rule.
- Added the reusable Element Picker module.
- Added the movable, minimizable Shadow DOM floating panel.
- Added a Chrome Manifest V3 root package restricted to the exact MOEIS HTTPS origin.
- Added Chrome Desktop installation and manual test instructions.
- Preserved the Firefox Android Manifest V2 prototype manifest under \`platforms/firefox-android/\`.

### Changed
- Switched the active development priority from Firefox Android to Chrome Desktop at the user's request.
- Reused the existing Element Picker and floating panel as shared content scripts.
- Refined the floating panel header: compact minimize icon, simplified StudentFlow title, bottom-right version label, and Inter-first typography.

### Paused
- Firefox Android package validation and on-device testing are paused until the Chrome Desktop workflow is stable.

### Validation pending
- Load the unpacked extension in Chrome Desktop.
- Verify the panel appears only on the approved MOEIS origin.
- Test panel drag, minimize/restore, and Element Picker interactions.
- Validate selectors and row context on the live MOEIS page.

### Planned
- Excel import and Google Sheets integration.
- Student search, matching, staging, and progress reporting.
- Resume Firefox Android support.
