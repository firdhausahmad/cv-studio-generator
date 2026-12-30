# CV Studio V22 · Hybrid edition

Build an executive CV, review its content, save local checkpoints and export a PDF. This hybrid edition includes the separated application, a matching single HTML file in `standalone/` and a script to rebuild it.

**Upgrading an existing repository?** Follow the [GitHub update guide](docs/DEPLOYMENT.md). The root `index.html` is the website entry point.

> **Check privacy before uploading.** This copy includes personal contact details and employment history. Anyone with access to the deployed application can read its frontend files. Check the repository and deployment access settings before committing. Use fictional data for a public demo.

## Quick start

1. Extract the project with its folder structure intact.
2. Open `index.html` using VS Code Live Server, or run `python -m http.server 8000 --bind 127.0.0.1` from the project folder and visit <http://127.0.0.1:8000/>.
3. Use **Customize Your CV** to choose a format, select featured roles and manage reasons for leaving. Save to store the applied draft in the current browser.

For a one-file review, open `standalone/CV_Generator_V22.html` directly in your browser.

## Project files

    index.html
    css/styles.css
    js/app.js
    standalone/CV_Generator_V22.html
    scripts/build_standalone.py
    .gitignore
    README.md
    docs/ARCHITECTURE.md
    docs/DEPLOYMENT.md
    docs/TESTING.md

## What changed in V22

On screens up to 850 CSS pixels wide, the CV Studio header stays at the top while you scroll through **Home** or **Assessment**. Save and the **…** menu remain available. The fixed bottom navigation stays in place. Wider screens keep the original scrolling header. The header and navigation are hidden when printing the CV.

## Using the editor

The floating paintbrush opens the customization panel. At widths up to 850 CSS pixels the panel slides up from the bottom. **Home** contains the CV uploader and preview. **Assessment** contains Heuristic Evaluation, UX Laws Assessment, FIRST Principles, evaluator notes and the report download. The top **…** menu provides access to Restore saved, Activity log and PDF export on small screens.

On larger screens, the assessment appears beside the preview. Use the paintbrush to open the right-side panel. After applying an upload, the panel provides a shortcut to the imported text editor.

## Drafts and activity history

V22 retains the V20 and V21 storage keys for the saved draft, the reason visibility preference and the activity log. Use the same browser profile and origin (scheme, domain and port) for continuity. A preview deployment with its own URL will have separate storage. Save or export important work before switching URLs or clearing browser data.

The activity log retains up to 30 local checkpoints, subject to available browser storage. Applied edits are included. Unapplied text and AI responses are excluded. Restoring a checkpoint preserves the prior working version. Use Undo within 30 seconds or select another checkpoint.

## Development

Edit the page in `index.html`, styles in `css/styles.css` and application logic and default CV data in `js/app.js`. The site runs as static files. Node.js is optional for checking syntax with `node --check js/app.js`.

After changes, regenerate the all-in-one file from the repository root and check it matches the split files.

```bash
python scripts/build_standalone.py
python scripts/build_standalone.py --check
```

Commit the regenerated copy alongside your changes.

## Service dependencies

The rule-based scores provide editorial suggestions. PDF and DOCX import require a network connection to load the extraction libraries. Scanned documents may require OCR. For multilingual text, browser printing can preserve more characters than the built-in PDF writer.

Optional AI review requires a separately configured `POST /api/assess` backend. This package includes only the client. Keep server credentials out of frontend code and Git history.

## More information

- [GitHub update and Vercel deployment](docs/DEPLOYMENT.md)
- [Architecture and UX](docs/ARCHITECTURE.md)
- [QA checklist](docs/TESTING.md)
