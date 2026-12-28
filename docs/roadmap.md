# StudentFlow Roadmap

## Phase 0 — Project foundation

- [x] Create the GitHub repository.
- [x] Add project overview.
- [x] Record initial architecture and development principles.
- [x] Identify the initial target origin: `https://moeisins.moe.gov.my`.
- [ ] Confirm the exact MOEIS page paths and any required cross-origin navigation.
- [ ] Document the real search and authorized action workflow.
- [ ] Select the minimum supported Firefox Android version.
- [ ] Verify Firefox Android WebExtensions API and manifest support.

## Phase 1 — Firefox Android foundation

- [ ] Create the Firefox extension manifest and browser adapter.
- [ ] Add strict allowlisting for the confirmed MOEIS origin.
- [ ] Build the responsive floating panel.
- [ ] Implement drag, minimize, restore, and viewport constraints.
- [ ] Add panel states and basic messaging.

## Phase 2 — Excel and student queue

- [ ] Add local Excel import.
- [ ] Add worksheet and column selection.
- [ ] Validate IC and full-name fields as text.
- [ ] Implement queue, progress, pause, and stop.
- [ ] Add synthetic-data tests.

## Phase 3 — Search and matching

- [ ] Inspect the approved MOEIS search page and identify stable selectors.
- [ ] Implement target-page search interaction.
- [ ] Verify exact IC matches.
- [ ] Handle exact-name matches only under an approved rule.
- [ ] Stop safely on ambiguous or unexpected results.

## Phase 4 — Multi-step automation

- [ ] Define reviewed, declarative action sequences.
- [ ] Add element-based waits and timeouts.
- [ ] Add per-step success checks.
- [ ] Add confirmation for record-changing actions.
- [ ] Add safe interruption and recovery behavior.
- [ ] Add masked result reporting.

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

The repository foundation and planning documents have been added. The initial target origin is confirmed as `https://moeisins.moe.gov.my`. Implementation has not started. The next dependency is confirming the exact page and authorized workflow within MOEIS.
