# Deployment guide

## Before publishing

This package contains the original personal CV in BOTH the standalone file and the separated JavaScript. Publish privately or replace the sample with fictional data, including names, email, phone, links, employment records and generated text. Check commit history and prior deployment previews as well. Do not publish CVs uploaded by visitors, API keys or other secrets. Private repository visibility alone does not restrict access to a hosted app.

## Option A — GitHub web upload (beginner)

1. Extract the ZIP.
2. Create a GitHub repository named `cv-studio-generator` with private visibility.
3. From the repository, choose the upload-files option (on an empty repository, use its upload link).
4. Upload the contents of the extracted folder, keeping `css/`, `js/`, `standalone/`, `docs/` and `scripts/` intact. In particular, verify `.gitignore` is present. If your browser loses folder structure, use Git instead.
5. Commit with the message `Add CV Studio V20 hybrid source and documentation`.
6. Open the repository and confirm that `index.html` and `README.md` are at the top level, not one extra folder deep.

## Option B — Git / VS Code (recommended for folder uploads)

For a NEW empty repository, first create it on GitHub without an initial README, license or gitignore. On your computer, open the extracted project folder in VS Code, review its content and run these commands from its terminal:

```bash
git init
git add .
git commit -m "Add CV Studio V20 hybrid source and documentation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cv-studio-generator.git
git push -u origin main
```

Replace the example URL with your actual repository URL. Authentication to GitHub may be required.

### Updating an existing repository

Clone or open the existing repository. Ensure there are no uncommitted changes and pull the current branch, then copy the extracted project files into the repository root, replacing only the matching project files. Review the diff and preserve unrelated files. Regenerate the standalone copy after edits.

```bash
git status
git pull --ff-only
# Copy the package contents here, then review:
git status
git diff
git add index.html css js standalone docs scripts README.md .gitignore
git commit -m "Update CV Studio to V20 with version history"
git push
```

Do not force-push or delete the repository just to update the application. If existing project settings or files conflict, review them before committing. GitHub commit history tracks code changes; the in-app Activity log tracks browser-local CV checkpoints, not Git commits.

## Connect GitHub to Vercel

After removing personal data or confirming access controls:

1. Sign in to Vercel and add/import a project from the GitHub repository.
2. Authorise access to the intended repository.
3. Set the project root to the directory containing `index.html` (normally the repository root).
4. Use these static-project settings:

| Setting | Value |
|---|---|
| Framework preset | Other |
| Build command | Override enabled; leave blank |
| Output directory | Project root (`.`) |
| Install command | No dependencies needed |
| Environment variables | None for the static generator |

5. Deploy. Check the preview URL and test the generator before sharing.
6. Future pushes to the connected production branch normally trigger a new deployment. Verify the branch in project settings.

Vercel can serve the all-in-one version at `/standalone/CV_Generator_V20.html`, but the root URL runs the maintainable separated version. Do not treat obscured URLs as privacy protection.

## AI integration is a separate milestone

The V20 frontend optionally calls `POST /api/assess` using JSON `{cv, target, consent}`. The client expects a JSON object with `ch`, `cu`, and `cf` arrays, each item containing `criterion`, `observation`, and `recommendation`. A static site does not supply this endpoint.

For a future Vercel server-side integration, keep credentials in server-only environment variables and implement the endpoint separately, including authentication/rate limiting, payload bounds, consent checks, safe output handling, privacy and retention disclosures, and usage/cost controls. Do not deploy a publicly callable paid endpoint without abuse protection. Local rule-based assessment remains usable without this integration.

## Official references

- [GitHub — Adding locally hosted code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [Vercel — Configuring a build](https://vercel.com/docs/builds/configure-a-build)
