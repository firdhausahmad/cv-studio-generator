# Architecture and UX design

## Technology

HTML defines layout, controls, dialogs, editable upload and live CV preview. CSS defines the navy-blue visual system, responsive columns, breathable experience spacing and print-only presentation. JavaScript provides the CV data, state, assessment logic, file imports, PDF output and storage.

```mermaid
flowchart LR
  A[CV upload or original data] --> B[CV configuration and edits]
  B --> C[Live CV preview]
  C --> D[Rule-based CV assessment]
  B --> E[Save and activity snapshots]
  E --> F[Browser localStorage]
  F --> G[History preview and restore]
  G --> B
  C --> H[PDF / Print]
  C --> I[Optional consented AI review]
  I -. separate server endpoint .-> J[OpenAI]
```

## State and persistence

| Key | Purpose |
|---|---|
| `cv-studio-v7-draft` | Latest manually saved CV draft |
| `cv-studio-reason-visibility` | Reason-for-leaving visibility preference |
| `cv-studio-activity-v20` | Recent CV state checkpoints and read-only previews |

History retains up to 30 checkpoints, subject to a size budget and available browser storage. It is not user-account storage and is not retroactive to older versions. A restore captures the current CV first; the previous version becomes the working draft, with a 30-second undo option. Save to make it the main draft.

Both distribution formats use the same existing storage keys. If served at the same web origin in the same browser profile, their saved state and history are shared. Different origins or browser profiles do not automatically migrate data.

## Assessment philosophy

- **Heuristic Evaluation:** editorial rules and guidance, with manual checks for criteria not captured automatically.
- **UX Laws Assessment:** content clarity, structure, skimmability and other rule-based checks.
- **FIRST Principles:** Fast, Intuitive, Reliable, Simple and Tailored evaluation framework.

These scores are guidance for improving CV communication, not empirically validated usability research or hiring metrics.

## Interaction design rationale

| Design choice | Rationale |
|---|---|
| Primary Save action and confirmation toast | Visibility of system status; reliable feedback |
| History preview before restore | Recognition rather than recall; informed user control |
| Checkpoint and Undo | Error recovery and reversible operations |
| Navy styling and breathable spacing | Visual consistency and grouping through proximity |
| Right-side assessments | Feedback remains near the CV during editing |
| Optional reasons for leaving | Tailoring without altering actual employment dates |

## Dependencies and data boundaries

- Core generator: vanilla browser APIs; no server required.
- Imported TXT/MD: local text read.
- Imported PDF/DOCX: loads PDF.js or Mammoth from external CDNs; relies on network and compatible documents. The parser processes the file in the browser.
- Optional AI: explicitly consented transmission of the current CV and target role to a separately implemented endpoint; AI responses are not included in activity snapshots.
- No external library is required by the built-in basic PDF writer.
- The current source includes the original personal CV. Remove or replace it before public distribution.
