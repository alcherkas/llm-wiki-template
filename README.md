# LLM Wiki Template

A template repository for shipping a visualization-rich knowledge wiki to
GitHub Pages. Drop Markdown into `docs/`, push to `main`, and get a polished,
searchable, dark-mode site with native diagrams, charts, mind maps, grid cards,
and per-reader progress tracking.

## Stack

- **[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)** — the
  static site generator. Markdown-first, no JSX, no Vue.
- **GitHub Pages** — hosting (free, auto-HTTPS).
- **GitHub Actions** — build and deploy via `actions/deploy-pages@v4`.

## What you get

- Light/dark mode (system-aware)
- Instant-loading SPA-style navigation
- Full-text client-side search
- Mobile-responsive layout
- Native Mermaid: flowcharts, sequence, pie, mindmap, timeline, gantt, sankey,
  ER, state, class, gitGraph, quadrant, architecture
- Chart.js, ApexCharts, Markmap preloaded — add ECharts, D3, Plotly with one
  line in `mkdocs.yml`
- Grid card layouts for link collections / dashboards
- Admonitions (`note`, `tip`, `warning`, `danger`, `abstract`, …)
- Content tabs for code/language alternatives
- Task lists with `localStorage`-persisted progress per reader
- Code copy buttons, syntax highlighting, line anchors
- "Edit on GitHub" links on every page

## Quick start

1. **Use this template** (button at the top of the repo) or fork it.
2. Edit `mkdocs.yml`:
   - `site_name` — display title
   - `site_url` — must match your deployed URL, e.g.
     `https://YOUR-USER.github.io/YOUR-REPO/`
   - `repo_url`, `repo_name` — your repo on GitHub
   - `nav:` — your page tree
3. Replace the contents of `docs/` with your own Markdown.
4. Push to `main`.
5. In **Settings → Pages**, set **Source** to **GitHub Actions**.
6. The workflow at `.github/workflows/deploy.yml` runs and prints the URL.

## Local preview

```bash
pip install -r requirements.txt
mkdocs serve
# open http://127.0.0.1:8000
```

Hot reload on save.

## Repository layout

```
.
├── .github/workflows/deploy.yml   GitHub Pages deploy workflow
├── docs/
│   ├── index.md                   Landing page (grid cards)
│   ├── topic-1/                   Replace with your own sections
│   ├── topic-2/
│   ├── examples/                  Diagrams, charts, mind maps
│   ├── stylesheets/extra.css      Custom CSS
│   └── javascripts/
│       ├── charts.js              Chart.js / ApexCharts bootstrappers
│       └── progress.js            Persists task-list checkboxes per reader
├── mkdocs.yml                     Theme, nav, extensions, extra_js/css
├── requirements.txt               Python deps
└── .gitignore
```

## Gotchas

- `site_url` must match the deployed URL. For project pages this is
  `https://YOUR-USER.github.io/YOUR-REPO/`. Skip it and canonical URLs +
  social cards break.
- Pages source must be **GitHub Actions** (not "Deploy from a branch").
- Workflow permissions `pages: write` and `id-token: write` are mandatory.
- Bootstrap JS charts with `document$.subscribe(() => { ... })`, never
  `DOMContentLoaded` — Material's instant navigation reuses the page.
- Mermaid pie / mindmap / gantt don't auto-inherit Material's palette. Prepend
  `%%{init: {'theme':'base','themeVariables':{...}}}%%` if colors matter.
- Keep `mkdocs build --strict` on — fails the build on broken links.

## Going further

- **Versioned docs:** [`mike`](https://github.com/jimporter/mike)
- **API docs from code:** [`mkdocstrings`](https://mkdocstrings.github.io/)
- **i18n:** built-in `i18n` plugin
- **PDF export:** `mkdocs-with-pdf` or `mkdocs-print-site-plugin`
- **Charts from data:** `mkdocs-charts-plugin` (Vega-Lite from JSON/CSV)
- **Diagrams from text files:** `mkdocs-drawio` or `kroki`
- **Comments:** [Giscus](https://giscus.app/) (GitHub Discussions-backed)
- **Search at scale:** swap built-in lunr for
  [Algolia DocSearch](https://docsearch.algolia.com/) (free for OSS)

## References

- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
- [`actions/deploy-pages`](https://github.com/actions/deploy-pages)
- [Mermaid syntax](https://mermaid.js.org/syntax/)
- [Markmap](https://markmap.js.org/)
- [Chart.js](https://www.chartjs.org/docs/)
- [ApexCharts](https://apexcharts.com/docs/)
