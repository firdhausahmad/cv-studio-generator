# CV Studio — Version 20

A responsive executive CV generator with live preview, configurable employment history, rule-based CV content assessments and restorable activity checkpoints. Built with vanilla HTML, CSS and JavaScript.

> **Private portfolio version:** The original CV is embedded in the source, including personal contact and career information. Use a private repository and local or access-controlled hosting until you intentionally replace the sample with fictional or approved public data. A private GitHub repository does not automatically make a deployed website private.

## Two ways to use the same project

| Format | Entry point | Best for |
|---|---|---|
| All-in-one HTML | `standalone/CV_Generator_V20.html` | Quick review, sharing privately, opening a single file |
| Separated source | `index.html` | GitHub, VS Code, maintenance and deployment |

Both contain the same V20 application. The separated source is the recommended development version. No framework, package install or compilation is required.

## Features

- Executive, comprehensive and HR screening CV formats; featured companies and employment-history summary options.
- Editable professional experience with suggestions based on Heuristic Evaluation, UX Laws and FIRST Principles.
- Optional reasons for leaving including VSS, MSS, retrenchment and new opportunities.
- Editable CV upload (TXT, MD, PDF, DOCX), subject to extraction limitations.
- Live CV preview and three automated, rule-based content assessment summaries.
- Save, restore saved, 30-second Undo and activity history with preview and restore (up to 30 checkpoints).
- Selectable-text PDF export and browser Print / Save as PDF.
- Optional AI-review interface requiring a separately configured server endpoint.

## Repository structure

```text
cv-generator-v20-hybrid/
├── index.html                   # Main application entry
├── css/
│   └── styles.css                # Responsive layout, navy theme, print styles
├── js/
│   └── app.js                    # CV data, engine, assessment, PDF, history
├── standalone/
│   └── CV_Generator_V20.html     # Complete one-file review copy
├── docs/
│   ├── ARCHITECTURE.md           # Data flow, storage and design rationale
│   ├── DEPLOYMENT.md             # GitHub and Vercel instructions
│   └── TESTING.md                # QA checklist and validation status
├── scripts/
│   └── build_standalone.py       # Regenerate/check single-file copy
├── .gitignore
└── README.md
```

## Run locally

**Quick review:** open the standalone HTML in a modern browser.

**Recommended for development and dependable browser storage:** open this folder in VS Code, then use Live Server on the root `index.html`, or start a local HTTP server:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ for the separated version, or http://localhost:8000/standalone/CV_Generator_V20.html for the one-file version.

Browser storage is scoped to the website origin (scheme, hostname, port) and browser profile. Use a consistent local URL or deployed domain. Local-file storage behavior can vary across browsers. Clearing browser data or moving to a different origin will not carry your checkpoints automatically.

## Developer workflow

1. Edit the root HTML, CSS or JavaScript.
2. Run the relevant scenarios in [Testing](docs/TESTING.md).
3. Regenerate the all-in-one review file:

   ```bash
   python scripts/build_standalone.py
   ```

4. Verify both variants match:

   ```bash
   python scripts/build_standalone.py --check
   node --check js/app.js
   ```

5. Commit both the separated source and regenerated standalone file.

Python and Node are optional development tools; neither is needed to run the static site.

## GitHub and Vercel

Recommended repository name: `cv-studio-generator`.

Suggested description: Executive CV generator with live assessment, editable experience, version history and PDF export using vanilla HTML, CSS and JavaScript.

Upload the extracted files and directories to the repository root. The root `index.html` is the preferred deployment entry point. Read the [deployment instructions](docs/DEPLOYMENT.md) for new and existing repositories and static hosting settings.

## AI, privacy and limitations

Local CV assessment works without an AI service. The existing optional review sends CV text and target-role information only after user consent, to `POST /api/assess`. This package is the frontend only; the server endpoint is not included. Do not place an OpenAI API key in HTML, JavaScript, GitHub or client-visible environment variables. A public AI service requires a server-side integration with abuse controls, privacy disclosures, consent, and cost limits.

PDF and DOCX extraction uses remotely loaded libraries; those import formats need network access. Scanned PDFs may require OCR. The built-in PDF download uses a limited character encoding; use browser print for richer Unicode and formatting. Browser storage holds the CV contents and assessment notes, not cloud backups. History does not capture unsubmitted editor text or AI results.

The three assessment scores are editorial heuristics, not validated usability testing, ATS screening or an employment decision.

## Documentation

- [Architecture and UX design](docs/ARCHITECTURE.md)
- [GitHub / Vercel deployment](docs/DEPLOYMENT.md)
- [QA and functional testing](docs/TESTING.md)

Version 20 is a personal CV prototype. No license has been assigned; decide on a license and anonymise content before making it publicly reusable.
