# Changelog

All notable project changes will be recorded here.

## Unreleased

### Added
- Established the StudentFlow project repository and initial documentation.
- Defined Firefox for Android as the first implementation target and Chrome Desktop as a later target.
- Confirmed \`https://moeisins.moe.gov.my\` as the initial target origin with strict origin allowlisting.
- Defined the MOEIS staging workflow: IC-first search, full-name fallback, row checkbox selection, per-row class dropdown selection, and clearing the search between students.
- Confirmed that checkbox and class dropdown selections persist after clearing the search field, based on the user's manual test.
- Defined that the TETAPAN MURID modal must remain open; automation must not press KEMBALI or the modal's top-level close X.
- Added the reusable Element Picker module and its documentation.
- Added a Firefox Android Manifest V2 prototype with an exact MOEIS origin match.
- Added a movable, minimizable Shadow DOM floating panel integrated with Element Picker.
- Added Android device setup and testing instructions.
- Recorded Firefox for Android 162.0.2 on Android 16 as the first test environment.

### Validation pending
- Run \`web-ext lint\` using the Android prototype minimum version 162.0.
- Install the extension temporarily on Firefox for Android 162.0.2.
- Verify panel display, drag, minimize/restore, and Element Picker touch selection on MOEIS.

### Planned
- Excel import and Google Sheets integration.
- Student search, matching, staging, and progress reporting.
- Chrome Desktop browser adapter and package.
