# StudentFlow Roadmap

## Phase 0 — Project foundation

- [x] Create the GitHub repository and initial documentation.
- [x] Identify the initial target origin: \`https://moeisins.moe.gov.my\`.
- [x] Define the MOEIS staging workflow and manual final-submit rule.
- [x] Confirm that checked rows and selected class dropdown values persist after clearing the search field.
- [x] Define that the TETAPAN MURID modal must remain open; automation must not press KEMBALI or the modal close X.
- [x] Add the reusable Element Picker module and floating panel prototype.
- [x] Preserve the initial Firefox Android Manifest V2 prototype separately.

## Phase 1 — Chrome Desktop foundation (active)

- [x] Switch the root manifest to Chrome Manifest V3.
- [x] Restrict content-script matching and host access to the exact MOEIS HTTPS origin.
- [x] Reuse the shared Element Picker and floating panel content scripts.
- [x] Add Chrome Desktop installation and test instructions.
- [ ] Load the unpacked extension in Chrome Desktop.
- [ ] Verify that the extension loads without manifest or runtime errors.
- [ ] Verify the floating panel appears only on the approved MOEIS origin.
- [ ] Test panel drag, minimize, and restore.
- [ ] Test Element Picker on a textbox, button, checkbox, and dropdown without activating or changing the selected control.
- [ ] Test responsive and desktop MOEIS layouts, if both are available.
- [ ] Validate selector stability and table-row context on the live MOEIS page.

## Phase 2 — Excel and student queue

- [ ] Add local Excel import.
- [ ] Add worksheet and column selection for IC, full name, and target class.
- [ ] Validate IC and full-name fields as text.
- [x] Implement sequential queue, progress, pause, and resume.
- [x] Add persistent student matching statuses and skip DIJUMPAI records on repeat searches.
- [x] Add ULANG for unresolved records and 0 / 0 completion state.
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
- [x] Record that staged checkbox and dropdown values persist after clearing the search field, based on the user's test.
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

## Phase 6 — Firefox Android (paused)

- [x] Preserve the initial Firefox Android Manifest V2 prototype manifest.
- [ ] Resume Firefox Android compatibility work after the Chrome Desktop workflow is stable.
- [ ] Validate the extension on Firefox for Android 162.0.2 / Android 16.
- [ ] Revisit the minimum supported Firefox Android version before release.

## Phase 7 — Release preparation

- [ ] Review permissions and privacy behavior.
- [ ] Prepare Chrome Web Store release documentation.
- [ ] Prepare Firefox Add-ons release documentation if/when Firefox development resumes.

## Current status

Chrome Desktop is the active target. The root manifest is Manifest V3 and references the existing shared content scripts, with host access restricted to the approved MOEIS HTTPS origin. The Firefox Android Manifest V2 prototype is preserved separately. The Chrome package has not yet been loaded or tested in Chrome; that is the immediate next task.
