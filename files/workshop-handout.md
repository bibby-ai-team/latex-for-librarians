# Your first LaTeX document: the one page to keep

## The shape of every document

    \documentclass{article}     % the document type
    \usepackage{amsmath}        % packages go in the preamble
    \begin{document}
    Hello, world.
    \end{document}

## The commands you will use today

    \section{Title}            numbered heading
    \label{sec:x}              name something
    \ref{sec:x}                print its number
    $E=mc^2$                   maths inside a sentence
    \begin{equation}...\end{equation}   numbered maths
    \cite{key}                 cite from the .bib file
    \bibliography{references}  the .bib file, without .bib

## When something breaks

- Read the first error, not the last.
- The line number is where the compiler noticed; look a line or two above.
- "Missing $": a maths symbol outside maths mode.
- "??" where a number should be: compile again.
- Citations: run the bibliography step, then compile twice.

## Where to go next

- Free course and docs: https://trybibby.com/learn
- Free templates: https://trybibby.com/latex/templates
- Official documentation: https://www.latex-project.org/help/documentation/
- Free book: https://en.wikibooks.org/wiki/LaTeX
- Templates that compile: https://bibby-ai-team.github.io/latex-for-librarians/files/article-starter.tex
- Ask a question: https://tex.stackexchange.com/
- Free browser tools, no account:
  - BibTeX validator: https://trybibby.com/bibtex-validator
  - Bibliography checker: https://trybibby.com/bibliography-checker
  - LaTeX table generator: https://trybibby.com/table-generator-latex
  - LaTeX to Word converter: https://trybibby.com/latex-to-word
  - Journal figure checker: https://trybibby.com/journal-spec
  - AI detector: https://trybibby.com/ai-detector
  - DOI to BibTeX: https://bibby-ai-team.github.io/bibtex-validator/doi-to-bibtex.html
  - All 57 free tools: https://trybibby.com/free-latex-tools

Workshop kit and free resources: https://bibby-ai-team.github.io/latex-for-librarians/
Made by the Bibby AI team; free to reuse.
