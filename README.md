# LaTeX for your library: a free kit for librarians

This is the source of the kit published at
https://bibby-ai-team.github.io/latex-for-librarians/

It is for librarians who need to support students using LaTeX: a short
explanation of what LaTeX is and why students need it, a checked list of free
resources, sections that can be pasted straight into a LibGuide, starter
templates that compile, and a 90-minute workshop a librarian can run without
knowing LaTeX beforehand.

Everything here is free to copy, adapt and republish. No attribution required.

## What each file is for

| File | What it is |
| --- | --- |
| `index.html` | The main page: what LaTeX is, why students need it, the free resources table, four paste-ready blocks, the template list, links to the workshop kit and the zip. |
| `workshop.html` | The workshop kit: what the session does, a preparation checklist, the 90-minute timed outline, four exercises with expected results, a troubleshooting table, a slide outline, the printable handout, and notes for the facilitator. |
| `assets/style.css` | The one stylesheet both pages use. No external fonts or scripts. |
| `files/article-starter.tex` | A one-page article: title, abstract, section, equation, table, figure placeholder. Compiles as supplied. |
| `files/thesis-chapter.tex` | A chapter-style document with numbered sections, cross-references and a bibliography. Compiles as supplied. |
| `files/table-example.tex` | Three table patterns: a simple table, a wide table that fits the text width, and a table with a note. Compiles as supplied. |
| `files/references.bib` | Four bibliography entries for the citation exercise. |
| `files/cheat-sheet.tex` | A one-page LaTeX cheat sheet: document shape, headings, maths, tables, figures, citations, the five errors beginners hit. Compiles as supplied. |
| `files/cheat-sheet.pdf` | The compiled cheat sheet, ready to print. |
| `files/desk-guide.tex` | One page for the service desk: five questions that decide whether LaTeX is the right tool. Compiles as supplied. |
| `files/desk-guide.pdf` | The compiled desk guide, ready to print. |
| `files/workshop-handout.md` | The one-page handout as plain text, for printing or pasting into a document. |
| `files/slide-outline.md` | The twelve-slide outline as plain text. |
| `files/libguide-blocks.html` | All four paste-ready blocks as HTML in one file, separated by comments. |
| `files/libguide-blocks.txt` | The same four blocks as plain text, for a rich-text box where HTML source is not available. |
| `latex-for-librarians-kit.zip` | The whole kit in one download. |

## How to use it

- **Pasting into your own guide.** Open `index.html`, find the block you want,
  click "Copy HTML", and paste it into a LibGuides rich-text box switched to
  HTML source. If your box does not accept HTML, paste the plain-text version
  and re-link the words.
- **Running the workshop.** Read `workshop.html` end to end once, then follow
  the timed outline. Print the handout section. Put the four files in
  `files/` somewhere attendees can download them.
- **Using the templates.** Compile them with pdfLaTeX. `article-starter.tex`
  and `table-example.tex` need one pass; `thesis-chapter.tex` needs the
  bibliography step: `pdflatex`, `bibtex`, `pdflatex`, `pdflatex`.

## What was checked, and when

Checked on 19 December 2026:

- Every link on both pages was loaded and returned a working page.
- The four free tools were loaded individually and each returned its own page:
  the BibTeX validator, DOI to BibTeX, the LaTeX table generator and BibTeX to
  CSV.
- `article-starter.tex`, `thesis-chapter.tex` and `table-example.tex` were each
  compiled with pdfLaTeX, including the bibliography step, and each produced a
  PDF with no errors and no warnings.
- Both pages were opened in a browser and read after publication.

## What this kit deliberately does not claim

- The templates are ours, written for this kit. They are not official
  templates for any journal or university. For those, use the publisher's or
  the graduate school's own class file.
- No statistics about LaTeX adoption are quoted, because we have not measured
  them. The statements about journals and theses are general and are worded as
  such.

## About

Made by the Bibby AI team. Bibby AI is a LaTeX editor for researchers; the
tools and materials linked here are free and require no account.
