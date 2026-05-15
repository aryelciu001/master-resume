# html-resume

Generate a resume in HTML, PDF, and TXT from a single JSON source.

## Setup

```bash
npm install
```

## Usage

Edit `resume.json` with your details, then run:

| Command | Output |
|---|---|
| `make html` | `output.html` |
| `make pdf` | `output.pdf` |
| `make txt` | `output.txt` |
| `make all` | all three above |

`pdf` depends on `html` and will regenerate `output.html` automatically if run standalone. `txt` reads directly from `resume.json` and has no dependency on `html`.

## Files

- `resume.json` — source of truth for all resume content
- `styles.css` — controls HTML/PDF appearance
- `generate-html.js` — JSON → `output.html`
- `generate-pdf.js` — `output.html` → `output.pdf` (via Puppeteer)
- `generate-txt.js` — JSON → `output.txt`

## resume.json structure

Each experience entry supports: `title`, `project` (optional, rendered in parentheses), `company`, `start`, `end` (both `YYYY-MM`), `technologies`, and `bullets`.
