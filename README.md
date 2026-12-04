# tanmoypaul12.github.io

Tanmoy Paul's portfolio: full-stack web development, backend APIs, algorithms, and open-source contributions.

**Live:** https://tanmoypaul12.github.io/ (GitHub Pages, served from the root of `main`)

## What's on the site

One page, dark by default with a light theme, in these sections:

- **Hero:** who I am, what I'm working on now, and an illustration of the Empire Foundation request lifecycle.
- **Selected work:** four projects (Empire Foundation, Git Tracker, Queen-Puzzle, Rogue Game). Each has a card and an expandable case study: problem, architecture, my part, evaluation, limitations, and links. A case study opens from a link: `/#<project-id>-case`.
- **Journey:** my timeline year by year, beside an illustration that follows along.
- **Lab:** three interactive experiments that run in the browser (RAG retrieval over this site's own content, point-in-polygon zone check, and GPT tokenizer playground).
- **About** and **Contact:** education, open-source highlights, stack, email (with a copy button), GitHub, LinkedIn, résumé.
- **Footer:** live design token controls (accent colour, spacing, corner radius).
- **Command menu** (`Ctrl K` / `⌘K`, `/`, or the Menu button): jump to any section, project, or experiment, switch theme or text size, change design tokens, or copy the email address.

## Technology

- React 19, TypeScript, Vite 8, Tailwind CSS v4
- Self-hosted Fontsource fonts: Bricolage Grotesque (headings), Geist (text), Geist Mono (labels)
- `gpt-tokenizer` (lazy-loaded, Token playground only)
- Tests: Vitest

## How this repo is laid out

GitHub Pages serves this repository's root, so the **built site lives at the root** and the **source lives in `app/`**:

```
app/                         source (Vite root)
  index.html                 HTML shell: SEO, Open Graph, Twitter/X, JSON-LD, pre-paint script
  public/                    copied to the root on build (data/portfolio.json, favicons, og.png, images)
    data/portfolio.json      ← single JSON data source fetched at runtime
  src/
    data/content.ts          TypeScript types and runtime JSON loader
    data/corpus.ts           RAG experiment documents built from portfolio.json
    App.tsx                  main page layout and sections
    components/              CommandPalette, Sketched, CaseStudy, ProjectVisual, SignalFigure,
                             Landscape, RagFlow, ZoneTest, Tokenizer, DesignTokens, layout/
    lib/                     prefs, sketch, rag, tokenize, geometry, utils
    hooks/                   active section, deep links, scroll reveal, off-screen animation pause
tests/unit                   Vitest unit tests
scripts/                     size budget, social preview image, résumé PDF generator, project art
index.html, static/, data/   ← build output, committed. Run `npm run build` to update.
assests/                     résumé PDF (`Tanmoy_Paul_Resume.pdf`)
```

## Working on it

Needs Node 22.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck, then write index.html, static/, and public assets to the root
npm run preview    # serve the built root locally (http://localhost:4173)
```

### Tests and checks

```bash
npm run test:unit  # Vitest: geometry, RAG engine, tokenizers, preferences, pre-paint guard, content, metadata
npm run build      # required before size check
npm run size       # JavaScript/CSS size budget check
npm test           # all of the above, in order
```

### Social preview image

`app/public/og.png` (1200×630) is rendered from the site's own colours and fonts by `npm run og` (`scripts/og-image.mjs`). Run `npm run build` afterwards so the root copy updates.

## Editing the content

All portfolio text, projects, skills, and timeline entries live in `app/public/data/portfolio.json` and are fetched at runtime from `/data/portfolio.json`.

## Résumé

`assests/Tanmoy_Paul_Resume.pdf` is the file the site links to. It can be regenerated from `resume/resume.html`:

```bash
npm run resume     # writes assests/Tanmoy_Paul_Resume.pdf using Playwright Chromium
```

## Accessibility

Semantic landmarks, a skip link, visible focus everywhere, keyboard control of every experiment, reduced-motion support (looping animations pause off screen), a larger-text option, and colour contrast that passes axe-core in both themes.
