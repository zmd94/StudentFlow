# Changelog

All notable project changes will be recorded here.

The project is currently in its planning and foundation stage.

## Unreleased

### Added
- Established the StudentFlow project repository.
- Added the initial project overview and documentation structure.
- Defined Firefox for Android as the first implementation target.
- Recorded Chrome Desktop as a later platform target.
- Confirmed `https://moeisins.moe.gov.my` as the initial target origin and documented strict origin allowlisting.
- Defined the MOEIS staging workflow: IC-first search, full-name fallback, row checkbox selection, per-row class dropdown selection, and clearing the search between students.
- Confirmed that checkbox and class dropdown selections persist after clearing the search field, based on the user's manual test.
- Defined that the TETAPAN MURID modal must remain open; automation must not press KEMBALI or the modal's top-level close X.
- Confirmed that the X inside the Carian field may be used to clear the search.
- Added Element Picker requirements for selecting and verifying page controls.

### Planned
- Excel import.
- Google Sheets integration.
- Student search and identity matching.
- Element Picker and website-specific staged workflow.
- Movable and minimizable floating automation panel.
- Progress reporting, pause, stop, and staged-record tracking.
