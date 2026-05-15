# Agent Instruction
- this file is the masterplan for this project. follow the plan and check the plan if successful
- add useful commands to a makefile if exists. otherwise, create one
- all commands must be run locally within this folder. for example, if python, use venv. if java, use local mvnw
- if you think everything in masterplan and plan is done, set status to DONE
- if status is set to DONE, stop working

# Masterplan
functions:
- convert a resume pdf into an html format while persisting all information in resume
- convert the html into a pdf
- convert the html into very basic .txt file

# Step-by-step Plan

1. [x] Locate or obtain the resume PDF file in this directory
2. [x] Extract all text and structure from the PDF (name, contact info, summary, experience, education, skills, etc.)
3. [x] Design an HTML layout that mirrors the PDF's visual structure and section ordering
4. [x] Write `index.html` with semantic HTML tags preserving all extracted content
5. [x] Write `styles.css` to replicate the resume's typography, spacing, and formatting
6. [x] Verify all information from the PDF is present and correctly rendered in the browser
7. [x] Add a `Makefile` with a `serve` target to preview locally and an `open` target to open in browser
8. [x] Add HTML-to-PDF conversion capability (using headless browser or wkhtmltopdf) and a `pdf` Makefile target
9. [x] Add HTML-to-TXT conversion and a `txt` Makefile target

# Status (PROCESSING|DONE)
DONE
