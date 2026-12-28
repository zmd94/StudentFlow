# StudentFlow

StudentFlow is a browser extension project for automating student record searches and predefined multi-step workflows on explicitly allowed websites.

The first development target is **Firefox for Android**. Chrome Desktop support is planned as a later phase, using the same shared core wherever browser APIs permit.

## Initial target website

- **MOEIS:** https://moeisins.moe.gov.my
- **Allowed origin:** `https://moeisins.moe.gov.my`
- Initial host access is restricted to this exact HTTPS origin. Other domains and subdomains are not included by default.

## Planned capabilities

- Import student records from Excel files.
- Read records from Google Sheets with user-authorized access.
- Search by student identity number (IC) or full name.
- Verify search results before acting on a record.
- Execute configurable, ordered actions on the target website.
- Display a movable floating panel with minimize/restore controls.
- Track progress and report successful, missing, ambiguous, and failed records.
- Restrict operation to explicitly configured website URL patterns.

## Project status

**Status: Planning and foundation**

The repository currently contains project documentation and architecture plans. The MOEIS target origin has been identified, but exact page paths, selectors, and authorized action sequences have not yet been verified. Automation code has not started.

## Platform roadmap

1. Firefox for Android — initial implementation and testing.
2. Chrome Desktop — subsequent cross-browser adaptation.

## Repository guide

- `docs/architecture.md` — system architecture and technical decisions.
- `docs/development.md` — development workflow and conventions.
- `docs/roadmap.md` — planned implementation phases.
- `CHANGELOG.md` — project change history.

## Privacy and safety

Student identity data is sensitive. The design prioritizes local processing where practical, minimal permissions, explicit website allowlisting, and clear user control. Google Sheets access will use an authorization flow rather than collecting a user's Google password.

The extension must not bypass authentication, CAPTCHA, access controls, or website security protections. Actions that modify records must include appropriate verification and user confirmation.

## License

A license has not been selected. Until one is added, all rights are reserved by the repository owner.
