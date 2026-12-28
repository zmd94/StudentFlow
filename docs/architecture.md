# StudentFlow Architecture

## 1. Purpose

StudentFlow is a browser extension that reads a user-provided student list, searches for each student on an explicitly allowed website, verifies the result, and runs a predefined sequence of page actions.

The first target is Firefox for Android. Chrome Desktop is a later target.

## 2. Confirmed target website

The initial target website has been identified:

- **Base URL:** https://moeisins.moe.gov.my
- **Allowed origin:** https://moeisins.moe.gov.my
- **Scheme:** HTTPS only.
- **Host:** moeisins.moe.gov.my

The initial allowlist must be restricted to this exact origin. Do not automatically include sibling domains, subdomains, alternate hosts, HTTP, or external identity-provider pages. If the workflow legitimately navigates to another host, assess and approve that host separately before adding the minimum required permission.

The website could not be inspected through the available page-fetching facility. Therefore, no login behavior, page structure, selectors, search fields, or workflow steps are assumed or documented as verified.

## 3. High-level design

The implementation is divided into independent layers:

1. **Data sources** — Excel files and Google Sheets.
2. **Data manager** — validates and normalizes imported rows.
3. **Queue manager** — processes one student record at a time and tracks progress.
4. **Search and matching engine** — enters a search value and verifies the result.
5. **Action engine** — performs an explicitly configured sequence of page interactions.
6. **Floating panel** — movable, minimizable controls embedded in the allowed page.
7. **Browser adapter** — isolates browser-specific APIs.
8. **Report manager** — records outcomes without unnecessarily retaining identity data.

## 4. Conceptual flow

```text
Excel / Google Sheets
        |
        v
Data Manager -> Validation -> Queue Manager
                                |
                                v
                         Search Engine
                                |
                                v
                         Match Verification
                                |
                    +-----------+-----------+
                    |                       |
                 No match              Unique match
                    |                       |
                 Report                Action Engine
                                            |
                                            v
                                      Result checks
                                            |
                                            v
                                      Report Manager
```

If no result is found, multiple possible matches are found, or the page state is unexpected, the workflow must stop for that record rather than guessing.

## 5. Browser and manifest strategy

Shared business logic should remain independent of browser-specific APIs. A small adapter layer will provide the required browser functions.

Firefox for Android is the first target. The exact manifest version, background execution model, permissions, and supported APIs must be verified against the minimum Firefox Android version selected for release. Do not assume that Chrome Manifest V3 service-worker behavior maps directly to Firefox Android.

Chrome Desktop support will be implemented later with its own manifest and adapter where necessary.

## 6. Website allowlisting

- Permit only the exact HTTPS origin `https://moeisins.moe.gov.my` initially.
- Do not inject scripts into unrelated websites.
- Do not use broad wildcard host permissions.
- Check the active URL before showing the floating panel or running an action.
- Revalidate the URL and page state before every workflow run and before each sensitive action.
- Keep MOEIS-specific selectors and action sequences separate from the shared engine.
- Treat redirects to other hosts as outside the allowlist unless separately reviewed and approved.
- Do not attempt to bypass authentication, CAPTCHA, access controls, or other website security protections.

## 7. Floating panel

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

## 8. Data sources

### Excel

- Read supported workbook files locally in the browser.
- Let the user choose the worksheet and map the IC and full-name columns.
- Treat identity numbers as text to preserve leading zeroes and formatting.
- Validate required columns and report invalid rows.
- Bundle and review the selected spreadsheet parser dependency; do not load executable libraries from an untrusted remote source at runtime.

### Google Sheets

- Use Google OAuth authorization and the Google Sheets API.
- Request only the access scope required for the selected workflow.
- Never request or store the user's Google password.
- Explain what spreadsheet data is read and when it is refreshed.

Both sources should produce the same internal record format.

## 9. Record matching

The internal record should preserve identity values as strings.

Preferred matching order:

1. Exact IC match, when an IC value is available.
2. Exact full-name match only when the MOEIS workflow explicitly permits it.
3. If more than one candidate matches, mark the record as ambiguous and stop.

Name normalization may be used to help compare whitespace and letter casing, but it must not silently turn a fuzzy or partial match into permission to act.

## 10. Action engine

Actions must be declarative and limited to reviewed operations such as:

- Find an element using an approved selector.
- Click an element.
- Enter text into a field.
- Wait for an element or a known page state.
- Verify expected text or state.

Each step needs a timeout, a clear success condition, and an error outcome. Avoid fixed sleeps as the only synchronization mechanism.

The engine must stop when the expected element is missing, the page changes unexpectedly, or a verification fails. Destructive or record-changing actions require explicit user confirmation.

No MOEIS-specific action sequence or selector has been approved yet.

## 11. Queue, interruption, and reporting

The queue processes records sequentially by default. It must support pause and stop controls.

Resume is permitted only when the extension can reliably determine the current record and page state. After a navigation or browser restart, require state revalidation before continuing; never blindly repeat a potentially completed action.

Report statuses should distinguish at least:

- Pending
- Processing
- Completed
- Not found
- Ambiguous
- Skipped
- Failed
- Needs confirmation

Reports should avoid including full IC values unless the user explicitly needs them. Prefer masked identifiers.

## 12. Privacy and security principles

- Process Excel data locally where practical.
- Minimize storage and retention of student identity data.
- Do not transmit student data to an unrelated server.
- Restrict permissions to the approved MOEIS origin and selected Google Sheets access.
- Do not bypass authentication, CAPTCHA, rate limits, or access controls.
- Do not automate actions that the user is not authorized to perform.
- Keep a clear audit trail of workflow outcomes without exposing unnecessary personal data.
- Use synthetic student data during development and never commit real student records, IC values, OAuth tokens, or credentials.

## 13. Remaining decisions and dependencies

The target origin is confirmed, but implementation details still require verification:

- Exact MOEIS page paths and any legitimate cross-origin navigation.
- Minimum supported Firefox Android version.
- Manifest version and background execution model.
- Search field and result selectors.
- Exact ordered action sequence and expected result at each step.
- Which steps change records and require confirmation.
- Google OAuth application configuration.
- Excel worksheet and column-mapping defaults.
