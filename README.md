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

`pdf` and `txt` depend on `html` — they will regenerate `output.html` automatically if run standalone.

## Files

- `resume.json` — source of truth for all resume content
- `styles.css` — controls HTML/PDF appearance
- `generate-html.js` — JSON → HTML
- `generate-pdf.js` — HTML → PDF (via Puppeteer)
- `generate-txt.js` — HTML → plain text
