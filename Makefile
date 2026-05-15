.PHONY: html pdf txt all

all: html pdf txt

html:
	node generate-html.js

pdf: html
	node generate-pdf.js

txt:
	node generate-txt.js
