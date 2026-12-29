# StudentFlow Roadmap

## Phase 0 — Project foundation

- [x] Create the GitHub repository.
- [x] Add project overview.
- [x] Record initial architecture and development principles.
- [x] Identify the initial target origin: `https://moeisins.moe.gov.my`.
- [x] Define the intended MOEIS workflow: search, select checkbox, set class dropdown, clear search, and leave final submission to the user.
- [x] Confirm from user testing that checked rows and selected class dropdown values persist after clearing the search field, including use of its X clear icon.
- [x] Define that the TETAPAN MURID modal must remain open; automation must not press KEMBALI or the modal close X.
- [x] Add the first reusable Element Picker source module and its documentation.\n- [x] Record Firefox for Android 162.0.2 on Android 16 as the initial test environment.\n- [ ] Select the minimum supported Firefox Android release after compatibility tests.\n- [ ] Verify Firefox Android WebExtensions API and manifest support using Mozilla guidance and `web-ext lint`.
- [ ] Confirm the exact MOEIS page paths and any required cross-origin navigation.
- [ ] Select the minimum supported Firefox Android version.
- [ ] Verify Firefox Android WebExtensions API and manifest support.

## Phase 1 — Firefox Android foundation

- [ ] Create the Firefox Android Manifest V2 package and browser adapter (subject to compatibility validation).
- [ ] Add strict allowlisting for the confirmed MOEIS origin.
- [ ] Build the responsive floating panel.
- [ ] Implement drag, minimize, restore, and viewport constraints.
- [ ] Connect Element Picker to the floating panel.
- [ ] Manually test picker behavior for textboxes, buttons, checkboxes, dropdowns, and links.
- [ ] Validate selectors and row scoping against the live MOEIS page.
- [ ] Test touch selection on Firefox for Android 162.0.2 / Android 16.

## Phase 2 — Excel and student queue

- [ ] Add local Excel import.
- [ ] Add worksheet and column selection for IC, full name, and target class.
- [ ] Validate IC and full-name fields as text.
- [ ] Implement queue, progress, pause, and stop.
- [ ] Track staged records separately from submitted records.
- [ ] Add synthetic-data tests.

## Phase 3 — Search and matching

- [ ] Inspect the approved MOEIS search page and identify stable selectors.
- [ ] Implement IC-first search.
- [ ] Implement exact full-name fallback only when IC search has no match.
- [ ] Stop safely on ambiguous or unexpected results.
- [ ] Implement clearing the search field between records.
- [ ] Verify that each match belongs to the intended student row.

## Phase 4 — Staging workflow

- [ ] Tick only the checkbox in the verified matching row.
- [ ] Set only that row's class dropdown to the target class.
- [x] Confirm that staged checkbox and dropdown values persist after clearing the search field.
- [ ] Verify checkbox and dropdown values after each change.
- [ ] Accumulate all staged student rows in the MOEIS page.
- [ ] Protect the TETAPAN MURID modal from accidental KEMBALI or modal-close X activation.
- [ ] Never automate the final MOEIS **Tetapan Kelas** button.
- [ ] Present a final review summary and leave submission to the user.

## Phase 5 — Google Sheets

- [ ] Configure Google OAuth.
- [ ] Implement authorized spreadsheet selection.
- [ ] Read worksheet data into the shared record format.
- [ ] Handle expired authorization and API errors.

## Phase 6 — Firefox Android testing and release

- [ ] Test on supported Android devices and Firefox versions.
- [ ] Test touch, scrolling, viewport changes, and page navigation.
- [ ] Review permissions and privacy behavior.
- [ ] Prepare release documentation and Firefox Add-ons submission.

## Phase 7 — Chrome Desktop

- [ ] Add Chrome manifest and browser adapter.
- [ ] Reuse shared core modules.
- [ ] Test floating panel and workflows on Chrome Desktop.
- [ ] Prepare Chrome Web Store release.

## Current status

The first reusable Element Picker source module and its documentation have been added. The initial test environment is Firefox for Android 162.0.2 on Android 16. Mozilla's current Android extension guidance recommends Manifest V2 because Android does not support all Manifest V3 features, including background service workers. The Android package direction is therefore Manifest V2, subject to `web-ext lint` and on-device verification. The extension has not yet been packaged or tested on the device or live MOEIS page. The user-confirmed MOEIS staging behavior and manual final-submit rule remain part of the design.
