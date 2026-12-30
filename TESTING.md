# QA checklist

Run both versions from the same local HTTP server, or use a clean browser profile when independent test data is needed. Do not use your real CV when testing uploads on a publicly hosted instance.

| ID | Scenario | Expected result |
|---|---|---|
| T01 | Open root index and standalone HTML | Same navy layout, original CV and controls |
| T02 | Switch CV format | Preview and featured/remaining settings update |
| T03 | Change featured companies and remaining history | Accurate original employment dates retained |
| T04 | Toggle reason visibility and select a reason | Reason content appears only when enabled; preference persists |
| T05 | Edit experience and apply | Updated wording appears in CV and corresponding checkpoint |
| T06 | Save; reload from same origin | Confirmation toast; saved CV is loaded |
| T07 | Reset then Undo within 30 seconds | Previous configuration is recovered |
| T08 | Open Activity log and select earlier entry | Read-only snapshot; current CV unchanged |
| T09 | Restore previous checkpoint | Original state of chosen checkpoint applied; prior current state retained in history |
| T10 | Undo after history restoration; Save | Prior working version recovered and save works |
| T11 | Upload TXT/MD; apply edits | Uploaded CV preview replaces original; history reflects import |
| T12 | Upload text-based PDF/DOCX (online) | Extracted text is shown for editing, or a clear error is shown |
| T13 | Download CV PDF; open downloaded file | PDF contains CV content, not generator chrome |
| T14 | Print / Save as PDF | Generator controls, dialogs and RHS assessment absent |
| T15 | Edit CV content; review assessment | Rule-based scores and recommendations update |
| T16 | AI review without consent or backend | Consent/error feedback; local assessment remains available |
| T17 | Save multiple checkpoints | Most recent history retained within 30-entry and storage limits |
| T18 | Narrow mobile viewport and keyboard navigation | Responsive layout, accessible dialogs and controls |
| T19 | Disable storage / exhaust quota in isolated test | Clear warning; no false assumption of durable history |
| T20 | Open both versions from same origin | Saved draft and activity history remain available |

## Packaging validation

The separated CSS/JS are extracted directly from the existing Version 20 HTML. Run:

```bash
python scripts/build_standalone.py --check
node --check js/app.js
```

The package creation checks standalone byte parity and JavaScript syntax. The prior V20 history logic also passed isolated tests (record, restore, undo, reload, capacity and quota failure). Full browser interaction, mobile/print visual output, live PDF/DOCX imports and deployment remain manual checks; no successful Vercel deployment is claimed.

## Release checklist

- [ ] QA both entry points.
- [ ] Review private data in all source copies.
- [ ] Regenerate standalone after edits and check parity.
- [ ] Confirm hosting access controls or use fictional sample data.
- [ ] If enabling AI, separately verify endpoint security, consent and error handling.
- [ ] Commit and test deployed preview before sharing.
