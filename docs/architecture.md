# StudentFlow Architecture

## 1. Purpose

StudentFlow is a browser extension that reads a user-provided student list, searches for each student on an explicitly allowed website, verifies the result, and stages the requested selections for a user-confirmed operation.

Chrome Desktop is the active development and test target. Firefox for Android development is paused; its initial Manifest V2 prototype manifest is preserved at platforms/firefox-android/manifest.json.

## 2. Confirmed target website

- **Base URL:** https://moeisins.moe.gov.my
- **Allowed origin:** https://moeisins.moe.gov.my
- **Scheme:** HTTPS only.
- **Host:** moeisins.moe.gov.my

The initial allowlist is restricted to this exact origin. Do not automatically include sibling domains, subdomains, alternate hosts, HTTP, or external identity-provider pages. If the workflow legitimately navigates to another host, assess and approve that host separately before adding the minimum required permission.

The supplied screenshots show a MOEIS modal titled **TETAPAN MURID**, with a search field labelled **Carian**, a student table, a checkbox on each row, a **PENETAPAN KELAS** dropdown on each row, and a final **Tetapan Kelas** button. These are user-provided visual references; the underlying DOM selectors and exact behavior still need to be inspected and verified in the live page.

## 3. High-level design

The implementation is divided into independent layers:

1. **Data sources** — Excel files and Google Sheets.
2. **Data manager** — validates and normalizes imported rows.
3. **Queue manager** — processes one student record at a time and tracks progress.
4. **Search and matching engine** — searches by IC first, then full name if no IC match is found.
5. **Element Picker** — lets the user identify the search field, row checkbox, class dropdown, and other required page elements by tapping/clicking them.
6. **Staging engine** — checks the matched student's checkbox and chooses the requested class, but does not submit the final operation.
7. **Floating panel** — movable, minimizable controls embedded in the allowed page.
8. **Browser adapter** — isolates browser-specific APIs.
9. **Report manager** — records staged, missing, ambiguous, and failed outcomes without unnecessarily retaining identity data.

## 4. Intended MOEIS workflow

The user prepares a data source containing a student full name (required), an IC number (optional), and a target class name.

The user opens the MOEIS **TETAPAN MURID** interface and uses Element Picker to identify the search field, a row checkbox, and the class dropdown. The user also configures or confirms the search-clear interaction if it is not safely handled by the search field itself.

When the user presses **MULA**, StudentFlow processes eligible records sequentially:

1. Search using the student's exact full name.
2. If no exact name match is found, search using the IC number when available.
3. Verify that exactly one student row matches the source record. Do not act on ambiguous or uncertain results.
4. Tick the checkbox belonging to that exact row.
5. Read the class already selected automatically by MOEIS and compare it with the saved target class. Do not change the dropdown.
6. If the class matches, tick and verify the checkbox in that same row. If it differs, do not tick the checkbox.
7. Clear the search field. The user has confirmed that the checked state and selected class values remain in place after the search is cleared.
8. Continue with the next eligible student.

**StudentFlow must not click the final MOEIS button labelled “Tetapan Kelas”.** Once all eligible records have been processed, the user reviews the selected rows and class values, then manually clicks that button to perform the final submission.

The final button must not be included in the automated action sequence, even as an optional default action. Any future change to this policy requires a separate explicit product decision.

During automated processing, StudentFlow must keep the **TETAPAN MURID** modal open. It must not click the modal's **KEMBALI** control or its top-level **X** close control. The **X inside the Carian search field** is safe to use to clear the search text. These controls must be distinguished as separate elements in the Element Picker configuration.

## 5. Element Picker

A single Element Picker is intended for all relevant page elements, including textboxes, buttons, row checkboxes, dropdowns, links, and other supported controls.

- The user activates selection mode from the StudentFlow panel.
- The user taps/clicks the desired element on the MOEIS page.
- StudentFlow inspects the selected DOM element and gathers stable attributes and context.
- StudentFlow proposes a selector and shows a preview for user confirmation.
- The selector is tested against the live page and must resolve to the intended element uniquely where appropriate.
- For repeated table controls, the configuration must describe how to scope the control to the uniquely matched student row; a generic selector that chooses the first checkbox or dropdown is unsafe.
- Store semantic selector information where possible (stable id, name, label, accessible name, role, and row relationship) rather than screen coordinates.
- Revalidate the selector and target row before every interaction.
- Clearly distinguish the search-field clear icon from the modal close icon and the **KEMBALI** control. The latter two are prohibited during the automated run.

Element Picker must not infer that a visually nearby control belongs to the intended student without verifying the row context.

## 6. Browser and manifest strategy

Shared workflow logic and content scripts should remain independent of browser-specific APIs. Platform manifests and any required adapters are kept separate.

### Chrome Desktop — active

- The repository root manifest.json is the active Chrome Manifest V3 package.
- It statically loads the shared content scripts on the exact MOEIS HTTPS origin.
- The current prototype needs no background service worker, popup, tabs, scripting, or storage permission. Add these only when an implemented feature requires them.
- Keep executable code packaged locally; do not load remote scripts.
- Chrome Desktop is the first browser target for installation and live-page validation.

### Firefox Android — paused

- The initial Manifest V2 prototype is preserved at platforms/firefox-android/manifest.json.
- Firefox Android packaging and on-device testing are paused until the Chrome Desktop workflow is stable.
- When resumed, verify Android-specific manifest keys, APIs, minimum version, and runtime behavior using Mozilla guidance, web-ext lint, and on-device tests.
- Do not assume Chrome Manifest V3 service-worker behavior maps directly to Firefox Android.

## 7. Website allowlisting

- Permit only the exact HTTPS origin `https://moeisins.moe.gov.my` initially.
- Do not inject scripts into unrelated websites.
- Do not use broad wildcard host permissions.
- Check the active URL before showing the floating panel or running an action.
- Revalidate the URL and page state before every workflow run and before each sensitive action.
- Keep MOEIS-specific selectors and action sequences separate from the shared engine.
- Treat redirects to other hosts as outside the allowlist unless separately reviewed and approved.
- Do not attempt to bypass authentication, CAPTCHA, access controls, or other website security protections.

## 8. Floating panel

The panel is injected by the content script only on an allowed MOEIS page.

Planned behavior:

- Drag using touch and pointer interactions.
- Minimize into a compact floating handle.
- Restore with one tap.
- Keep within the visible viewport.
- Adapt its dimensions to a phone screen.
- Persist panel position and minimized state where supported.
- Isolate panel styles and markup using Shadow DOM to reduce conflicts with the host page.

The panel must not obscure essential website controls. It must provide visible running, paused, stopped, and error states.

## 9. Data sources

### Excel

- Read supported workbook files locally in the browser.
- Let the user choose the worksheet and map the IC, full-name, and target-class columns.
- Treat identity numbers as text to preserve leading zeroes and formatting.
- Validate required columns and report invalid rows.
- Bundle and review the selected spreadsheet parser dependency; do not load executable libraries from an untrusted remote source at runtime.

### Google Sheets

- Use Google OAuth authorization and the Google Sheets API.
- Request only the access scope required for the selected workflow.
- Never request or store the user's Google password.
- Explain what spreadsheet data is read and when it is refreshed.

Both sources should produce the same internal record format.

## 10. Record matching

The internal record should preserve identity values as strings.

Current matching order:

1. Exact normalized full-name match (NAMA is required).
2. If no exact name match is found, exact IC match when an IC value is available.
3. If more than one candidate matches, mark the record as ambiguous and do not select a row.
4. A unique verified student is recorded as DIJUMPAI. If the MOEIS-selected class differs from the target class, leave the checkbox untouched but retain the DIJUMPAI identity status.

Name normalization may be used to help compare whitespace and letter casing, but it must not silently turn a fuzzy or partial match into permission to act. Where the full name is not unique, request manual review rather than selecting a likely candidate.

## 11. Staging engine and final user action

Staging is deliberately separate from final submission.

For each uniquely matched row, StudentFlow:

- Reads the class name already selected automatically by MOEIS in that row.
- Compares it with the saved StudentFlow target class.
- If the class does not match, skips the student without changing the dropdown or checkbox.
- If the class matches, selects only that row's checkbox.
- Verifies that the checkbox is selected and the displayed class still matches.
- Clears the search using the search field's clear control or a verified input-clearing action.
- Leaves previously staged checkbox selections intact, as confirmed by the user.
- Does not activate the final **Tetapan Kelas** button.

The user has manually confirmed that checkbox selections and per-row dropdown values remain after clearing the search field, including when using the **X inside the search field**. This behavior is therefore treated as a confirmed MOEIS workflow property, based on the user's observation.

The modal itself must remain open during the whole queue run. StudentFlow must not click **KEMBALI** or the modal's top-level **X**, because the user reports that these controls close the modal and discard the staged choices.

After the queue finishes, the MOEIS page should show the accumulated checked rows and their selected class values. The user reviews this staged set and manually presses the final button.

## 12. Queue, interruption, and reporting

The queue processes records sequentially by default. It must support pause and stop controls.

Report statuses should distinguish at least:

- Pending
- Searching
- Staged — match found, checkbox selected, and target class selected and verified
- Not found
- Ambiguous
- Skipped
- Failed
- Needs review

Each imported student record has a persistent status: BELUM BERMULA, DIJUMPAI, or BELUM DIJUMPAI. DIJUMPAI records are skipped on later runs. ULANG retries only BELUM DIJUMPAI and BELUM BERMULA records. The status is saved after each processed record and shown in the PRATONTON DATA table. The floating-panel progress reaches 0 / 0 only when every imported student has DIJUMPAI status.

Do not treat “Staged” as “Submitted” or “Completed”: the final MOEIS button is user-operated. If the page is refreshed, the modal is closed, or the browser session is interrupted before the user submits, the extension must re-check the actual MOEIS state and ask the user to review uncertain records rather than blindly assuming the staging remains in place.

Reports should avoid including full IC values unless the user explicitly needs them. Prefer masked identifiers.

## 13. Privacy and security principles

- Process Excel data locally where practical.
- Minimize storage and retention of student identity data.
- Do not transmit student data to an unrelated server.
- Restrict permissions to the approved MOEIS origin and selected Google Sheets access.
- Do not bypass authentication, CAPTCHA, rate limits, or access controls.
- Do not automate actions that the user is not authorized to perform.
- Keep a clear audit trail of workflow outcomes without exposing unnecessary personal data.
- Use synthetic student data during development and never commit real student records, IC values, OAuth tokens, or credentials.

## 14. Remaining decisions and dependencies

- Exact MOEIS page paths and any legitimate cross-origin navigation.
- Actual DOM selectors and row-scoping strategy identified using Element Picker.
- Exact search-clear behavior and result-loading signals.
- How to verify that the user's final manual submission succeeded, if the user wants StudentFlow to track that.
- Google OAuth application configuration.
- Excel worksheet and column-mapping defaults.
- Firefox Android minimum version and packaging decisions when Android work resumes.
