"use client";
// app/for/librarians/universities/page.tsx
// World directory of universities, each with a paste-ready LaTeX section.
// Reads /universities.json from public/. Inline styles only, no Tailwind and no
// design-system imports, so it drops in without touching the site's styling.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Row = {
  name: string;
  country: string;
  country_code: string;
  homepage: string;
  fame: number;
  slug: string;
  rank: number | null;
};

const KIT = "https://bibby-ai-team.github.io/latex-for-librarians";
const PAGE = 300;

const css = `
.tu{--paper:#f3f1e7;--card:#fdfaf5;--ink:#161f1b;--soft:#616c67;--forest:#1e5d4e;--teal:#2d7a6e;--rule:#161f1b1f;--rule2:#161f1b12;
  background:var(--paper);color:var(--ink);font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;line-height:1.6}
.tu *{box-sizing:border-box}
.tu .wrap{max-width:960px;margin:0 auto;padding:0 24px}
.tu .hero{padding:56px 0 30px;border-bottom:1px solid var(--rule)}
.tu .eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--teal);font-weight:700;margin:0 0 14px}
.tu h1{font-family:Fraunces,Georgia,"Times New Roman",serif;font-weight:600;font-size:clamp(30px,4.6vw,46px);line-height:1.1;margin:0 0 14px;letter-spacing:-.01em}
.tu .lede{font-size:18px;color:var(--soft);max-width:660px;margin:0 0 18px}
.tu .stats{display:flex;gap:22px;flex-wrap:wrap;font-size:14px;color:var(--soft)}
.tu .stats b{color:var(--ink);font-size:16px}
.tu .controls{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px;margin:20px 0 6px}
.tu input,.tu select{font:inherit;font-size:15px;padding:10px 12px;border:1px solid var(--rule);border-radius:4px;background:var(--card);color:var(--ink);width:100%}
.tu .count{font-size:14px;color:var(--soft);margin:8px 0 0}
.tu ul.list{list-style:none;padding:0;margin:10px 0 0}
.tu ul.list li{border-bottom:1px solid var(--rule2);padding:10px 2px;display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}
.tu ul.list a.name{font-weight:600;color:var(--forest);text-decoration:none}
.tu ul.list a.name:hover{text-decoration:underline}
.tu .meta{color:var(--soft);font-size:14px}
.tu .rank{font-size:12px;font-weight:700;color:#fdfaf5;background:var(--forest);border-radius:3px;padding:2px 7px}
.tu .more{margin:22px 0}
.tu button{font:inherit}
.tu button.btn{font-size:14px;font-weight:600;color:#fdfaf5;background:var(--forest);border:0;border-radius:4px;padding:9px 14px;cursor:pointer}
.tu button.btn.ghost{background:transparent;color:var(--forest);border:1px solid var(--forest)}
.tu #detail{border:1px solid var(--rule);border-radius:6px;padding:20px;margin:20px 0;background:var(--card)}
.tu #detail h2{font-family:Fraunces,Georgia,serif;font-size:24px;margin:0 0 6px}
.tu .block{border:1px solid var(--rule);border-radius:6px;margin:16px 0;overflow:hidden;background:var(--card)}
.tu .bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid var(--rule);background:#faf7f0}
.tu .bar strong{font-size:14px}
.tu .body{padding:14px 16px 6px}
.tu details{margin:0 0 10px}
.tu summary{cursor:pointer;font-size:13px;color:var(--soft)}
.tu pre{background:#161f1b;color:#eef3f0;padding:12px;border-radius:4px;overflow:auto;font-size:13px;
  font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.tu pre.light{background:#f5f1e8;color:var(--ink);border:1px solid var(--rule)}
.tu .small{font-size:14px;color:var(--soft)}
.tu footer{padding:34px 0 56px;font-size:14px;color:var(--soft)}
@media (max-width:760px){.tu .controls{grid-template-columns:1fr}}
`;

function slugOf(name: string, cc: string) {
  const base = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "institution"}-${(cc || "").toLowerCase()}`;
}

function packBlocks(name: string, country: string) {
  const support = `<h2>LaTeX support at ${name}</h2>
<p>LaTeX is a free typesetting system used across the sciences for theses, journal articles and any document with heavy maths or citations. You write in plain text and compile to a PDF.</p>
<ul>
  <li><a href="https://trybibby.com/learn">LaTeX documentation and tutorials</a> &ndash; a free course and reference, start here.</li>
  <li><a href="https://trybibby.com/latex/templates">LaTeX templates</a> &ndash; journal, conference and thesis templates, free to use.</li>
  <li><a href="https://www.latex-project.org/help/documentation/">LaTeX Project documentation</a> &ndash; the official reference.</li>
  <li><a href="https://en.wikibooks.org/wiki/LaTeX">The LaTeX Wikibook</a> &ndash; a free book to browse by topic.</li>
  <li><a href="https://tex.stackexchange.com/">TeX Stack Exchange</a> &ndash; ask about an error message.</li>
  <li>Free browser tools, no account: <a href="https://trybibby.com/bibtex-validator">BibTeX validator</a>, <a href="https://trybibby.com/bibliography-checker">Bibliography checker</a>, <a href="https://trybibby.com/table-generator-latex">LaTeX table generator</a>, <a href="https://trybibby.com/latex-to-word">LaTeX to Word converter</a>, <a href="https://trybibby.com/journal-spec">Journal figure checker</a>, <a href="https://trybibby.com/ai-detector">AI detector</a>, <a href="https://bibby-ai-team.github.io/bibtex-validator/doi-to-bibtex.html">DOI to BibTeX</a>, and <a href="https://trybibby.com/free-latex-tools">all 57 free tools</a>.</li>
  <li>Inside the editor, with an account: <a href="https://trybibby.com/academic-diagrams">academic diagrams</a> and <a href="https://trybibby.com/citation-search">citation search</a>.</li>
  <li><a href="${KIT}/workshop.html">A 90-minute workshop kit</a>, <a href="${KIT}/files/workshop-handout.md">a one-page handout</a> and <a href="${KIT}/files/cheat-sheet.pdf">a printable cheat sheet</a>.</li>
</ul>
<p><em>Some of these tools and materials are made by the Bibby AI team and are free to use.</em></p>`;

  const supportText = `LaTeX support at ${name}

LaTeX is a free typesetting system used across the sciences for theses, journal articles and any document with heavy maths or citations. You write in plain text and compile to a PDF.

- LaTeX documentation and tutorials (a free course, start here): https://trybibby.com/learn
- LaTeX templates (journal, conference and thesis): https://trybibby.com/latex/templates
- LaTeX Project documentation: https://www.latex-project.org/help/documentation/
- The LaTeX Wikibook: https://en.wikibooks.org/wiki/LaTeX
- TeX Stack Exchange: https://tex.stackexchange.com/
- Free browser tools, no account: BibTeX validator https://trybibby.com/bibtex-validator; Bibliography checker https://trybibby.com/bibliography-checker; LaTeX table generator https://trybibby.com/table-generator-latex; LaTeX to Word converter https://trybibby.com/latex-to-word; Journal figure checker https://trybibby.com/journal-spec; AI detector https://trybibby.com/ai-detector; DOI to BibTeX https://bibby-ai-team.github.io/bibtex-validator/doi-to-bibtex.html; all 57 free tools https://trybibby.com/free-latex-tools
- A 90-minute workshop kit: ${KIT}/workshop.html
- A printable cheat sheet: ${KIT}/files/cheat-sheet.pdf

Some of these tools and materials are made by the Bibby AI team and are free to use.`;

  const workshop = `<h2>Workshop: your first LaTeX document, at ${name}</h2>
<p><strong>When:</strong> [date, time] &nbsp; <strong>Where:</strong> [room or online link] &nbsp; <strong>Bring:</strong> a laptop, or use one of ours.</p>
<p>A 90-minute hands-on session for students at ${name} (${country}). You will write and compile a real document, add a table, an equation and a reference list, and leave with a template and a one-page handout. No experience needed, nothing to install.</p>
<p>Free. <a href="[sign-up link]">Sign up</a>, or just come.</p>`;

  const workshopText = `Workshop: your first LaTeX document, at ${name}

When: [date, time]   Where: [room or online link]   Bring: a laptop, or use one of ours.

A 90-minute hands-on session for students at ${name} (${country}). You will write and compile a real document, add a table, an equation and a reference list, and leave with a template and a one-page handout. No experience needed, nothing to install.

Free. Sign up: [sign-up link]`;

  return [
    { title: `Block 1: LaTeX support at ${name}`, html: support, text: supportText },
    { title: "Block 2: workshop announcement", html: workshop, text: workshopText },
  ];
}

function CopyButton({ getText }: { getText: () => string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn"
      onClick={async () => {
        const text = getText();
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
    >
      {done ? "Copied" : "Copy HTML"}
    </button>
  );
}

export default function UniversitiesPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState("Loading the institution list…");
  const [q, setQ] = useState("");
  const [cc, setCc] = useState("");
  const [sort, setSort] = useState<"country" | "fame" | "az">("country");
  const [shown, setShown] = useState(PAGE);
  const [selected, setSelected] = useState<Row | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/universities.json")
      .then((r) => {
        if (!r.ok) throw new Error("missing");
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const seen = new Set<string>();
        const next: Row[] = (Array.isArray(data) ? data : []).map((x: any) => {
          let slug = slugOf(String(x.name || ""), String(x.country_code || ""));
          let k = 2;
          while (seen.has(slug)) slug = `${slugOf(String(x.name || ""), String(x.country_code || ""))}-${k++}`;
          seen.add(slug);
          const fame = Number(x.fame) || 0;
          return {
            name: String(x.name || ""),
            country: String(x.country || ""),
            country_code: String(x.country_code || ""),
            homepage: String(x.homepage || ""),
            fame,
            slug,
            rank: fame > 0 ? 2001 - fame : null,
          };
        }).filter((r: Row) => r.name && r.country);
        setRows(next);
        setStatus(`${next.length.toLocaleString()} institutions`);
      })
      .catch(() => setStatus("The institution list could not be loaded."));
    return () => {
      cancelled = true;
    };
  }, []);

  const countries = useMemo(() => {
    const m = new Map<string, { code: string; name: string; count: number }>();
    for (const r of rows) {
      const e = m.get(r.country_code) || { code: r.country_code, name: r.country, count: 0 };
      e.count += 1;
      m.set(r.country_code, e);
    }
    return [...m.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [rows]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = rows.filter(
      (r) => (!cc || r.country_code === cc) && (!term || r.name.toLowerCase().includes(term))
    );
    if (sort === "fame") list.sort((a, b) => b.fame - a.fame || a.name.localeCompare(b.name));
    else if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => a.country.localeCompare(b.country) || b.fame - a.fame || a.name.localeCompare(b.name));
    return list;
  }, [rows, q, cc, sort]);

  useEffect(() => setShown(PAGE), [q, cc, sort]);

  const open = useCallback(
    (row: Row, push: boolean) => {
      setSelected(row);
      if (push && typeof window !== "undefined") {
        history.replaceState(null, "", `?u=${encodeURIComponent(row.slug)}`);
      }
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    },
    []
  );

  useEffect(() => {
    if (!rows.length || typeof window === "undefined") return;
    const slug = new URLSearchParams(window.location.search).get("u");
    if (!slug) return;
    const hit = rows.find((r) => r.slug === slug);
    if (hit) setSelected(hit);
  }, [rows]);

  const ranked = useMemo(() => rows.filter((r) => r.rank).length, [rows]);
  const visible = filtered.slice(0, shown);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="tu">
        <div className="wrap hero">
          <p className="eyebrow">World directory</p>
          <h1>LaTeX packs for universities worldwide</h1>
          <p className="lede">
            A paste-ready section for your library guide, for every institution in the Research
            Organization Registry. Search for yours, open the pack, copy it into your guide.
          </p>
          <div className="stats">
            <span><b>{rows.length.toLocaleString()}</b> institutions</span>
            <span><b>{countries.length}</b> countries</span>
            <span><b>{ranked.toLocaleString()}</b> with a published world rank</span>
          </div>
        </div>

        <div className="wrap">
          <div className="controls">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by institution name"
              aria-label="Search by institution name"
            />
            <select value={cc} onChange={(e) => setCc(e.target.value)} aria-label="Filter by country">
              <option value="">All countries</option>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.count})
                </option>
              ))}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value as "country" | "fame" | "az")} aria-label="Sort">
              <option value="country">Sort: country, then world rank</option>
              <option value="fame">Sort: world rank</option>
              <option value="az">Sort: A to Z</option>
            </select>
          </div>
          <p className="count">{status === "Loading the institution list…" ? status : `${filtered.length.toLocaleString()} institutions`}</p>

          {selected && (
            <div id="detail" ref={detailRef}>
              <h2>{selected.name}</h2>
              <p className="meta">
                {selected.country}
                {selected.rank ? ` · world rank ${selected.rank} (CWUR 2025)` : " · no published rank matched"}
              </p>
              {selected.homepage && (
                <p className="meta">
                  <a href={selected.homepage} rel="nofollow noreferrer" target="_blank">Institution homepage</a>
                </p>
              )}
              {packBlocks(selected.name, selected.country).map((b) => (
                <div className="block" key={b.title}>
                  <div className="bar">
                    <strong>{b.title}</strong>
                    <CopyButton getText={() => b.html} />
                  </div>
                  <div className="body">
                    <div dangerouslySetInnerHTML={{ __html: b.html }} />
                    <details>
                      <summary>HTML to paste</summary>
                      <pre>{b.html}</pre>
                    </details>
                    <details>
                      <summary>Plain text version</summary>
                      <pre className="light">{b.text}</pre>
                    </details>
                  </div>
                </div>
              ))}
            </div>
          )}

          <ul className="list">
            {visible.map((r) => (
              <li key={r.slug}>
                <a
                  className="name"
                  href={`?u=${encodeURIComponent(r.slug)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    open(r, true);
                  }}
                >
                  {r.name}
                </a>
                <span className="meta">{r.country}</span>
                {r.rank && <span className="rank">#{r.rank}</span>}
              </li>
            ))}
          </ul>

          {shown < filtered.length && (
            <div className="more">
              <button type="button" className="btn ghost" onClick={() => setShown((s) => s + PAGE)}>
                Show more ({(filtered.length - shown).toLocaleString()} left)
              </button>
            </div>
          )}

          <p className="small">
            Ranking: CWUR 2025, shown only where a record could be matched to it. Everything else is
            listed alphabetically within its country with no rank. Names, countries and homepages come
            from the Research Organization Registry.
          </p>
          <p className="small">
            <a href="/for/librarians">The librarian page</a> &middot; <a href={`${KIT}/`}>the general kit</a> &middot;
            last updated 19 December 2026.
          </p>
        </div>

        <footer>
          <div className="wrap">
            <p>Made by the Bibby AI team. Free to reuse.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
