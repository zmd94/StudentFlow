# StudentFlow Roadmap

## Phase 0 — Project foundation

- [x] Create the GitHub repository.
- [x] Add project overview.
- [x] Record initial architecture and development principles.
- [x] Identify the initial target origin: `https://moeisins.moe.gov.my`.
- [x] Define the intended MOEIS workflow: search, select checkbox, set class dropdown, clear search, and leave final submission to the user.
- [ ] Confirm the exact MOEIS page paths and any required cross-origin navigation.
- [ ] Verify checkbox and dropdown values persist while clearing search and processing further records.
- [ ] Select the minimum supported Firefox Android version.
- [ ] Verify Firefox Android WebExtensions API and manifest support.

## Phase 1 — Firefox Android foundation

- [ ] Create the Firefox extension manifest and browser adapter.
- [ ] Add strict allowlisting for the confirmed MOEIS origin.
- [ ] Build the responsive floating panel.
- [ ] Implement drag, minimize, restore, and viewport constraints.
- [ ] Add panel states and basic messaging.
- [ ] Implement the Element Picker for textboxes, buttons, checkboxes, dropdowns, and links.
- [ ] Validate selectors and row scoping before saving an element configuration.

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
- [ ] Verify checkbox and dropdown values after each change.
- [ ] Test persistence after clearing search, table redraws, and pagination.
- [ ] Accumulate all staged student rows in the MOEIS page.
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

The repository foundation and target origin are documented. The intended staging workflow is now defined. Implementation has not started; the next important validation is whether MOEIS retains checked rows and per-row class dropdown values after the search field is cleared and the table is refreshed.
