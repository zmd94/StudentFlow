# StudentFlow Roadmap

## Phase 0 — Project foundation

- [x] Create the GitHub repository and initial documentation.
- [x] Identify the initial target origin: \`https://moeisins.moe.gov.my\`.
- [x] Define the MOEIS staging workflow and manual final-submit rule.
- [x] Confirm that checked rows and selected class dropdown values persist after clearing the search field.
- [x] Define that the TETAPAN MURID modal must remain open; automation must not press KEMBALI or the modal close X.
- [x] Add the reusable Element Picker module and documentation.
- [x] Record Firefox for Android 162.0.2 on Android 16 as the initial test environment.
- [x] Add the initial Firefox Android Manifest V2 package, MOEIS-only content script, floating panel, and picker integration.
- [x] Set the prototype Android minimum to 162.0 for compatibility linting against the current test device.
- [ ] Revisit the minimum supported Firefox Android version before public release.

## Phase 1 — Firefox Android foundation and validation

- [x] Create the initial Firefox Android Manifest V2 package.
- [x] Restrict content-script matching to the exact MOEIS HTTPS origin.
- [x] Build the initial Shadow DOM floating panel.
- [x] Implement drag, minimize, and restore controls.
- [x] Connect Element Picker to the floating panel.
- [ ] Run \`web-ext lint\` and resolve compatibility findings.
- [ ] Test panel visibility and interaction on Firefox for Android 162.0.2 / Android 16.
- [ ] Test picking a textbox, button, checkbox, and dropdown on MOEIS.
- [ ] Validate selector stability and table-row context on the live MOEIS page.
- [ ] Check panel layout at different Android screen sizes and orientations.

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

The Firefox Android starter prototype is committed to GitHub. The manifest is valid JSON and targets only the approved MOEIS origin. The package includes the floating panel and Element Picker integration. No \`web-ext lint\` or on-device test has yet been run; those are the next validation steps.
