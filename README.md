# StudentFlow

StudentFlow is a browser extension project for preparing student class assignments through a guided, multi-step workflow on an explicitly allowed website.

## Current development priority

**Chrome Desktop is now the active development and test target.** Firefox for Android development is paused and its initial Manifest V2 prototype is preserved under \`platforms/firefox-android/\` for later continuation.

The root \`manifest.json\` is the Chrome Manifest V3 development manifest. The existing Element Picker and floating panel are shared content-script modules.

## Target website

- **MOEIS:** https://moeisins.moe.gov.my
- **Allowed origin:** \`https://moeisins.moe.gov.my\`
- The extension is restricted to this exact HTTPS origin. Other domains and subdomains are not included by default.

## Planned capabilities

- Import student records from Excel files.
- Read records from Google Sheets with user-authorized access.
- Search by exact full name first, then by IC when a name match is not found (IC is optional).
- Use an Element Picker to identify textboxes, checkboxes, dropdowns, and other page controls.
- Verify the student row before selecting it.
- Read the MOEIS-selected class and tick only the verified matching student's checkbox when the class matches the saved target.
- Clear the search and continue through the input list. The user has confirmed that checkbox and dropdown selections remain in place after clearing the search field.
- Display persistent student statuses (BELUM BERMULA, DIJUMPAI, BELUM DIJUMPAI) and retry only unresolved records.
- Provide a movable floating panel with minimize/restore controls.

**Important:** StudentFlow only stages the selected student rows and class dropdown values. It does not click the final MOEIS **Tetapan Kelas** button. The user reviews the staged results and submits manually. StudentFlow must keep the TETAPAN MURID modal open and must not activate KEMBALI or the modal's top-level X. The X inside the Carian field may be used to clear the search.

## Project status

**Status: Chrome Desktop starter prototype**

The root package now uses Manifest V3 and loads the shared MOEIS content scripts only on the approved origin. The floating panel and Element Picker are present in the repository, but the Chrome package has not yet been loaded in Chrome or tested against the live MOEIS page.

## Repository guide

- \`manifest.json\` — Chrome Manifest V3 development package.
- \`src/content/element-picker.js\` — shared Element Picker.
- \`src/content/content.js\` — shared floating panel and picker integration.
- \`platforms/firefox-android/manifest.json\` — preserved Firefox Android Manifest V2 prototype manifest.
- \`docs/architecture.md\` — system architecture and technical decisions.
- \`docs/development.md\` — development workflow and conventions.
- \`docs/roadmap.md\` — implementation phases and current status.
- \`docs/chrome-desktop-starter.md\` — Chrome installation and test instructions.
- \`docs/firefox-android-starter.md\` — paused Firefox Android test instructions.
- \`CHANGELOG.md\` — project change history.

## Privacy and safety

Student identity data is sensitive. The design prioritizes local processing where practical, minimal permissions, explicit website allowlisting, and clear user control. Google Sheets access will use an authorization flow rather than collecting a user's Google password.

The extension must not bypass authentication, CAPTCHA, access controls, or website security protections. StudentFlow prepares the MOEIS form but leaves the final submission action to the user.

## License

A license has not been selected. Until one is added, all rights are reserved by the repository owner.
