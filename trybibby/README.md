# The librarian page for trybibby.com

This folder is the drop-in for **https://trybibby.com/for/librarians**. It is built to match the live
site's own look: the paper background, forest and teal accents, Fraunces headings and Plus Jakarta
Sans body that the /for/universities page uses, taken from the site's live stylesheet.

Two versions of the same page. Use one, not both.

## Option A: the React route (recommended, gives exactly /for/librarians)

1. Copy `LibrariansPage.tsx` to `app/for/librarians/page.tsx`.
2. Nothing else is needed. The component is `"use client"`, imports only React, and carries its
   own inline `<style>`. It does not use Tailwind classes or the site's design-system components,
   so it will not collide with them.
3. The route is then `/for/librarians`.

The component is a client component, so it cannot export `metadata` itself. Add the title and
description next to it, in `app/for/librarians/layout.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LaTeX for your library | Bibby",
  description:
    "A free kit for librarians: what LaTeX is, why students ask for it, free tools with no account, templates that compile, a paste-ready guide section and a 90-minute workshop kit.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
```

## Option B: the static page

`for-librarians.html` is the same page as one self-contained file with no build step.

- Put it at `public/for/librarians.html`. Next.js serves files in `public/` at their exact path,
  so the URL is `/for/librarians.html`, with the extension.
- To get exactly `/for/librarians` without the extension, either use Option A, or add a redirect
  from `/for/librarians` to `/for/librarians.html` in your host config.

## What is on the page

- Why students ask for LaTeX, in five short points, plus one honest caveat.
- Four paste-ready blocks, each with a Copy HTML button, an HTML version and a plain-text
  fallback: getting started, the free tools, thesis formatting, and a workshop announcement with
  placeholders for date, room and sign-up link.
- The four free tools, each linked: BibTeX validator, DOI to BibTeX, LaTeX table generator,
  BibTeX to CSV.
- Four templates that compile, the workshop kit, and the university packs.

## Links that leave trybibby.com

The templates, the workshop kit and the university packs live in the free kit at
`https://bibby-ai-team.github.io/latex-for-librarians/`. Every one of those URLs was loaded and
confirmed before this page was built. If you would rather everything sit on trybibby.com, copy the
kit's `files/`, `workshop.html` and `universities/` into `public/` and repoint the four links at the
top of the templates section and the workshop section.

## About the preview

`https://bibby-ai-team.github.io/latex-for-librarians/` is a **preview copy** of the kit, kept up so
the page can be seen and shared without a deploy. It is not the deliverable. The deliverable is this
folder.

Made by the Bibby AI team. Free to reuse.
