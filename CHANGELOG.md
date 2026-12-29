# Changelog

All notable project changes will be recorded here.

## Unreleased

### Added
- Established the StudentFlow project repository and initial documentation.
- Defined Firefox for Android as the first implementation target and Chrome Desktop as a later target.
- Confirmed `https://moeisins.moe.gov.my` as the initial target origin with strict origin allowlisting.
- Defined the MOEIS staging workflow: IC-first search, full-name fallback, row checkbox selection, per-row class dropdown selection, and clearing the search between students.
- Confirmed that checkbox and class dropdown selections persist after clearing the search field, based on the user's manual test.
- Defined that the TETAPAN MURID modal must remain open; automation must not press KEMBALI or the modal's top-level close X.
- Confirmed that the X inside the Carian field may be used to clear the search.
- Added the first reusable Element Picker module at `src/content/element-picker.js`.
- Added Element Picker documentation and a manual test plan.

- Recorded Firefox for Android 162.0.2 on Android 16 as the first test environment.\n- Documented Manifest V2 as the initial Android packaging direction, pending compatibility linting and on-device tests.\n\n### Planned
- Run `web-ext lint` and resolve compatibility findings.\n- Test the package on Firefox for Android 162.0.2 / Android 16.
- Verify Element Picker behavior on the live MOEIS page and on Firefox Android touch devices.
- Excel import and Google Sheets integration.
- Student search, matching, staging, and progress reporting.
- Chrome Desktop browser adapter and package.
