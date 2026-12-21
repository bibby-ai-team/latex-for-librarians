"use client";
// app/for/librarians/page.tsx
// Renders the librarian page at /for/librarians. Self-contained: inline styles
// only, no Tailwind classes and no imports beyond React, so it drops into the
// existing app without touching the site's design system.
import { useState } from "react";

const BLOCKS = [
  {
    "title": "Getting started with LaTeX",
    "html": "<h2>Getting started with LaTeX</h2>\n<p>LaTeX is a free typesetting system used across the sciences for theses, journal articles and any document with heavy maths or citations. You write in plain text and compile to a PDF.</p>\n<ul>\n  <li><a href=\"https://trybibby.com/learn\">LaTeX documentation and tutorials</a> &ndash; a free course and reference, start here.</li>\n  <li><a href=\"https://trybibby.com/latex/templates\">LaTeX templates</a> &ndash; journal, conference and thesis templates, free to use.</li>\n  <li><a href=\"https://www.latex-project.org/help/documentation/\">LaTeX Project documentation</a> &ndash; the official reference.</li>\n  <li><a href=\"https://en.wikibooks.org/wiki/LaTeX\">The LaTeX Wikibook</a> &ndash; a free book you can browse by topic.</li>\n  <li><a href=\"https://tex.stackexchange.com/\">TeX Stack Exchange</a> &ndash; ask about an error message.</li>\n</ul>\n<p><em>The course and template links are made by the Bibby AI team and are free to use.</em></p>",
    "text": "Getting started with LaTeX\n\nLaTeX is a free typesetting system used across the sciences for theses, journal articles and any document with heavy maths or citations. You write in plain text and compile to a PDF.\n\n- LaTeX documentation and tutorials (a free course, start here): https://trybibby.com/learn\n- LaTeX templates (journal, conference and thesis): https://trybibby.com/latex/templates\n- LaTeX Project documentation: https://www.latex-project.org/help/documentation/\n- The LaTeX Wikibook: https://en.wikibooks.org/wiki/LaTeX\n- TeX Stack Exchange: https://tex.stackexchange.com/"
  },
  {
    "title": "Free LaTeX tools, no account needed",
    "html": "<h2>Free LaTeX tools, no account needed</h2>\n<p>These run in the browser. None of them needs an account, and the ones that take a file do the work on your device.</p>\n<ul>\n  <li><a href=\"https://trybibby.com/bibtex-validator\">BibTeX validator</a> &ndash; find the errors in a .bib file that stop a document compiling.</li>\n  <li><a href=\"https://trybibby.com/bibliography-checker\">Bibliography checker</a> &ndash; check a reference list before submission.</li>\n  <li><a href=\"https://trybibby.com/table-generator-latex\">LaTeX table generator</a> &ndash; build a table and copy the code.</li>\n  <li><a href=\"https://trybibby.com/latex-to-word\">LaTeX to Word converter</a> &ndash; turn a .tex file into a .docx for a co-author or a committee.</li>\n  <li><a href=\"https://trybibby.com/journal-spec\">Journal figure checker</a> &ndash; upload a figure and see the pixel width a venue needs.</li>\n  <li><a href=\"https://trybibby.com/ai-detector\">AI detector</a> &ndash; a free check on how AI-like a passage reads, nothing uploaded.</li>\n  <li><a href=\"https://bibby-ai-team.github.io/bibtex-validator/doi-to-bibtex.html\">DOI to BibTeX</a> &ndash; a small tool the Bibby AI team publishes separately: give it a DOI, get a reference entry.</li>\n  <li><a href=\"https://trybibby.com/free-latex-tools\">All 57 free browser tools</a> &ndash; the full index of what runs without an account.</li>\n</ul>\n<p>Free to try, with limits: <a href=\"https://trybibby.com/paper-review\">AI paper reviewer</a> gives feedback on a draft; results are saved only if you sign in, and unlimited reviews need a paid plan.</p>\n<p>Inside the editor, with an account: <a href=\"https://trybibby.com/academic-diagrams\">academic diagrams</a> and <a href=\"https://trybibby.com/citation-search\">citation search</a>.</p>\n<p><em>These tools are made by the Bibby AI team.</em></p>",
    "text": "Free LaTeX tools, no account needed\n\nThese run in the browser. None of them needs an account, and the ones that take a file do the work on your device.\n\n- BibTeX validator: https://trybibby.com/bibtex-validator\n- Bibliography checker: https://trybibby.com/bibliography-checker\n- LaTeX table generator: https://trybibby.com/table-generator-latex\n- LaTeX to Word converter: https://trybibby.com/latex-to-word\n- Journal figure checker: https://trybibby.com/journal-spec\n- AI detector: https://trybibby.com/ai-detector\n- DOI to BibTeX: https://bibby-ai-team.github.io/bibtex-validator/doi-to-bibtex.html\n- All 57 free browser tools: https://trybibby.com/free-latex-tools\n\nFree to try, with limits: AI paper reviewer: https://trybibby.com/paper-review (results are saved only if you sign in; unlimited reviews need a paid plan).\nInside the editor, with an account: academic diagrams https://trybibby.com/academic-diagrams and citation search https://trybibby.com/citation-search.\n\nThese tools are made by the Bibby AI team."
  },
  {
    "title": "Thesis and dissertation formatting",
    "html": "<h2>Thesis and dissertation formatting in LaTeX</h2>\n<p>If your graduate school publishes a format handbook, check whether a LaTeX template already exists for it before formatting by hand. A template enforces margins, caption styles and page numbering for you.</p>\n<ul>\n  <li><a href=\"https://ctan.org/\">CTAN</a> &ndash; the archive of LaTeX packages and classes, including university thesis classes.</li>\n  <li><a href=\"https://bibby-ai-team.github.io/latex-for-librarians/files/article-starter.tex\">Our article starter</a> and <a href=\"https://bibby-ai-team.github.io/latex-for-librarians/files/thesis-chapter.tex\">thesis chapter starter</a> &ndash; both compile as supplied.</li>\n  <li><a href=\"https://www.latex-project.org/help/documentation/\">LaTeX Project documentation</a> &ndash; structure, front matter and references.</li>\n</ul>",
    "text": "Thesis and dissertation formatting in LaTeX\n\nIf your graduate school publishes a format handbook, check whether a LaTeX template already exists for it before formatting by hand. A template enforces margins, caption styles and page numbering for you.\n\n- CTAN, the archive of LaTeX packages and classes: https://ctan.org/\n- Our article starter: https://bibby-ai-team.github.io/latex-for-librarians/files/article-starter.tex\n- Our thesis chapter starter: https://bibby-ai-team.github.io/latex-for-librarians/files/thesis-chapter.tex\n- LaTeX Project documentation: https://www.latex-project.org/help/documentation/"
  },
  {
    "title": "Workshop announcement",
    "html": "<h2>Workshop: your first LaTeX document</h2>\n<p><strong>When:</strong> [date, time] &nbsp; <strong>Where:</strong> [room or online link] &nbsp; <strong>Bring:</strong> a laptop, or use one of ours.</p>\n<p>A 90-minute hands-on session. You will write and compile a real document, add a table, an equation and a reference list, and leave with a template and a one-page handout. No experience needed, nothing to install.</p>\n<p>Free. <a href=\"[sign-up link]\">Sign up</a>, or just come.</p>",
    "text": "Workshop: your first LaTeX document\n\nWhen: [date, time]   Where: [room or online link]   Bring: a laptop, or use one of ours.\n\nA 90-minute hands-on session. You will write and compile a real document, add a table, an equation and a reference list, and leave with a template and a one-page handout. No experience needed, nothing to install.\n\nFree. Sign up: [sign-up link]"
  }
];

const TOOLS = [
  {
    "name": "BibTeX validator",
    "desc": "Find the errors in a .bib file that stop a document compiling",
    "url": "https://trybibby.com/bibtex-validator"
  },
  {
    "name": "Bibliography checker",
    "desc": "Check a reference list before submission",
    "url": "https://trybibby.com/bibliography-checker"
  },
  {
    "name": "LaTeX table generator",
    "desc": "Build a table and copy the code",
    "url": "https://trybibby.com/table-generator-latex"
  },
  {
    "name": "LaTeX to Word converter",
    "desc": "Turn a .tex file into a .docx for a co-author or a committee",
    "url": "https://trybibby.com/latex-to-word"
  },
  {
    "name": "Journal figure checker",
    "desc": "Upload a figure and see the pixel width a venue needs",
    "url": "https://trybibby.com/journal-spec"
  },
  {
    "name": "AI detector",
    "desc": "A free check on how ai-like a passage reads, nothing uploaded",
    "url": "https://trybibby.com/ai-detector"
  },
  {
    "name": "DOI to BibTeX",
    "desc": "A small tool the Bibby AI team publishes separately: give it a DOI, get a reference entry",
    "url": "https://bibby-ai-team.github.io/bibtex-validator/doi-to-bibtex.html"
  }
];

const KIT = "https://bibby-ai-team.github.io/latex-for-librarians";

const css = `
.tl{--paper:#f3f1e7;--card:#fdfaf5;--ink:#161f1b;--soft:#616c67;--forest:#1e5d4e;--teal:#2d7a6e;--rule:#161f1b1f;--rule2:#161f1b12;
  background:var(--paper);color:var(--ink);font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;line-height:1.6}
.tl *{box-sizing:border-box}
.tl .wrap{max-width:920px;margin:0 auto;padding:0 24px}
.tl .hero{padding:64px 0 40px;border-bottom:1px solid var(--rule)}
.tl .eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--teal);font-weight:700;margin:0 0 14px}
.tl h1{font-family:Fraunces,Georgia,"Times New Roman",serif;font-weight:600;font-size:clamp(32px,5vw,52px);line-height:1.08;margin:0 0 16px;letter-spacing:-.01em}
.tl .lede{font-size:19px;color:var(--soft);max-width:640px;margin:0 0 24px}
.tl .cta{display:flex;gap:12px;flex-wrap:wrap}
.tl a.btn{display:inline-block;text-decoration:none;font-weight:600;font-size:15px;padding:11px 18px;border-radius:4px;border:1px solid var(--forest)}
.tl a.btn.solid{background:var(--forest);color:#fdfaf5}
.tl a.btn.ghost{color:var(--forest);background:transparent}
.tl section{padding:44px 0;border-bottom:1px solid var(--rule2)}
.tl h2{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:26px;margin:0 0 12px;letter-spacing:-.01em}
.tl h3{font-size:17px;margin:22px 0 8px}
.tl p{margin:0 0 14px}
.tl ul{margin:0 0 16px;padding-left:22px}
.tl li{margin:0 0 7px}
.tl a{color:var(--forest)}
.tl .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tl .card{background:var(--card);border:1px solid var(--rule);border-radius:6px;padding:16px 18px}
.tl .card h3{margin:0 0 6px;font-size:16px}
.tl .card p{margin:0;font-size:15px;color:var(--soft)}
.tl .block{background:var(--card);border:1px solid var(--rule);border-radius:6px;margin:0 0 18px;overflow:hidden}
.tl .bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid var(--rule);background:#faf7f0}
.tl .bar strong{font-size:14px}
.tl button.copy{font:inherit;font-size:13px;font-weight:600;color:#fdfaf5;background:var(--forest);border:0;border-radius:4px;padding:7px 12px;cursor:pointer}
.tl button.copy.done{background:var(--teal)}
.tl .body{padding:16px 18px 8px}
.tl details{margin:0 0 12px}
.tl summary{cursor:pointer;font-size:13px;color:var(--soft)}
.tl pre{background:#161f1b;color:#eef3f0;padding:14px;border-radius:4px;overflow:auto;font-size:13px;line-height:1.5;
  font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.tl pre.light{background:#f5f1e8;color:var(--ink);border:1px solid var(--rule)}
.tl .small{font-size:14px;color:var(--soft)}
.tl footer{padding:34px 0 56px;font-size:14px;color:var(--soft)}
@media (max-width:700px){.tl .grid{grid-template-columns:1fr}.tl .hero{padding:44px 0 30px}}
`;

export const metadata = {
  title: "LaTeX for your library | Bibby",
  description:
    "A free kit for librarians: what LaTeX is, why students ask for it, free tools with no account, templates that compile, a paste-ready guide section and a 90-minute workshop kit.",
};

function CopyButton({ id }: { id: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={done ? "copy done" : "copy"}
      onClick={async () => {
        const el = document.getElementById(id);
        if (!el) return;
        try {
          await navigator.clipboard.writeText(el.textContent || "");
        } catch {
          const r = document.createRange();
          r.selectNodeContents(el);
          const s = window.getSelection();
          s?.removeAllRanges();
          s?.addRange(r);
          document.execCommand("copy");
        }
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
    >
      {done ? "Copied" : "Copy HTML"}
    </button>
  );
}

export default function LibrariansPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="tl">
        <div className="wrap hero">
          <p className="eyebrow">For librarians</p>
          <h1>LaTeX support your students can actually use</h1>
          <p className="lede">
            What LaTeX is, why students ask for it at the desk, and a section you can paste into
            your own guide in a minute. Everything here is free, needs no account, and is yours to
            reuse.
          </p>
          <div className="cta">
            <a className="btn solid" href="#blocks">Get the paste-ready section</a>
            <a className="btn ghost" href={`${KIT}/workshop.html`}>Run the workshop</a>
          </div>
        </div>

        <section>
          <div className="wrap">
            <h2>Why students ask for LaTeX</h2>
            <ul>
              <li><strong>Thesis rules.</strong> Graduate schools publish format handbooks with fixed margins, caption styles and page numbering. A template enforces them; memory does not.</li>
              <li><strong>Journal and conference submissions.</strong> A large share of STEM journals and conferences accept, and many require, LaTeX. Students meet the template days before a deadline.</li>
              <li><strong>Long documents.</strong> Numbering, cross-references, a table of contents and a bibliography that rebuild themselves.</li>
              <li><strong>Equations.</strong> Anything past a square root is faster to write in LaTeX, and it looks right.</li>
              <li><strong>Cost.</strong> The software is free, and a browser editor has a free plan. No purchase is a barrier.</li>
            </ul>
            <p className="small">
              One honest caveat to give students: LaTeX has a learning curve of a few hours, and
              collaborative editing is weaker than in a word processor. It is for documents that
              need to be right and long.
            </p>
          </div>
        </section>

        <section id="blocks">
          <div className="wrap">
            <h2>Paste-ready sections for your guide</h2>
            <p>
              Each block is self-contained: headings, short descriptions and links, with no styling
              that will fight your guide's theme. Copy the HTML into a rich-text box switched to
              HTML source, or use the plain-text version and re-link the words.
            </p>
            {BLOCKS.map((b, i) => (
              <div className="block" key={b.title}>
                <div className="bar">
                  <strong>{b.title}</strong>
                  <CopyButton id={`b${i}`} />
                </div>
                <div className="body">
                  <div dangerouslySetInnerHTML={{ __html: b.html }} />
                  <details>
                    <summary>HTML to paste</summary>
                    <pre id={`b${i}`}>{b.html}</pre>
                  </details>
                  <details>
                    <summary>Plain text version</summary>
                    <pre className="light">{b.text}</pre>
                  </details>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>Free tools, no account, nothing uploaded</h2>
            <div className="grid">
              {TOOLS.map((t) => (
                <div className="card" key={t.name}>
                  <h3><a href={t.url}>{t.name}</a></h3>
                  <p>{t.desc}</p>
                </div>
              ))}
            </div>
            <p className="small" style={{ marginTop: 14 }}>
              <a href="https://trybibby.com/free-latex-tools">All 57 free browser tools</a>, in one index.
            </p>
            <p className="small">
              Free to try, with limits: <a href="https://trybibby.com/paper-review">AI paper reviewer</a> gives
              feedback on a draft; results are saved only if you sign in, and unlimited reviews need a paid plan.
            </p>
            <p className="small">
              Inside the editor, with an account: <a href="https://trybibby.com/academic-diagrams">academic diagrams</a> and 
              <a href="https://trybibby.com/citation-search">citation search</a> across eight scholarly databases.
            </p>
            <p className="small">All of these are made by the Bibby AI team.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>Templates that compile</h2>
            <p>
              Small, plain starters rather than elaborate ones: a student can compile them on the
              first try, then grow them. Each was compiled with pdfLaTeX before publication.
            </p>
            <ul>
              <li><a href={`${KIT}/files/article-starter.tex`}>Article starter</a> &ndash; title, abstract, section, equation, table, figure placeholder.</li>
              <li><a href={`${KIT}/files/thesis-chapter.tex`}>Thesis chapter</a> &ndash; numbered sections, cross-references, a bibliography.</li>
              <li><a href={`${KIT}/files/table-example.tex`}>Three table patterns</a> &ndash; simple, wide, and with a note.</li>
              <li><a href={`${KIT}/files/references.bib`}>References file</a> &ndash; four entries for practising citations.</li>
              <li><a href={`${KIT}/files/cheat-sheet.pdf`}>One-page cheat sheet</a> &ndash; print it for a workshop, or hand it out at the desk (source: <a href={`${KIT}/files/cheat-sheet.tex`}>.tex</a>).</li>
              <li><a href={`${KIT}/files/desk-guide.pdf`}>One-page desk guide</a> &ndash; five questions that decide whether LaTeX is the right tool (source: <a href={`${KIT}/files/desk-guide.tex`}>.tex</a>).</li>
            </ul>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>Run a 90-minute workshop yourself</h2>
            <p>
              A timed outline, four exercises that work, a troubleshooting table, a slide outline
              and a printable handout. You do not need to know LaTeX beforehand: the outline says
              what to do at each step, and every exercise has an expected result.
            </p>
            <p><a className="btn ghost" href={`${KIT}/workshop.html`}>Open the workshop kit</a></p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>Written for a specific university</h2>
            <p>
              If your institution already runs a LaTeX guide, there may be a version of these
              blocks written for it, naming the library and its students.
            </p>
            <p><a href={`${KIT}/universities/`}>See the university packs</a></p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>About this page</h2>
            <p>
              This kit is made and maintained by the Bibby AI team. Bibby is a LaTeX editor for
              researchers; the tools and materials linked here are free and need no account. Free
              to copy, adapt and republish, with no attribution required.
            </p>
            <p className="small">Last updated: 19 December 2026.</p>
          </div>
        </section>

        <footer>
          <div className="wrap">
            <p>Made by the Bibby AI team. Free to reuse.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
