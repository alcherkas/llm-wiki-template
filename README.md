# LLM HTML Wiki Template

A GitHub Pages template for hosting a gallery of **self-contained HTML
artifacts** you prompt Claude to generate. Built around the workflow described
in [@trq212's post on HTML over Markdown](https://x.com/trq212/status/2052809885763747935)
and modeled on the reference gallery at
<https://thariqs.github.io/html-effectiveness/>.

There is no SSG, no build step, no Python deps. You push HTML files to `main`,
GitHub Pages serves them.

## Why HTML, not Markdown

Once Claude is the one writing, Markdown becomes restrictive. HTML carries
tables, CSS, SVG, inline `<script>`, animations, and interactive controls — and
renders anywhere a browser does. Read the [full argument](https://x.com/trq212/status/2052809885763747935);
the short version is that you'll actually read what Claude produces, your
colleagues will too, and you can interact with it (sliders, copy-as-JSON
buttons) instead of just consuming it.

## What's in here

```
.
├── index.html                                     Gallery landing page
├── artifacts/
│   ├── specs/implementation-plan.html             Example: planning artifact
│   ├── code-review/pr-walkthrough.html            Example: PR walkthrough
│   ├── design/button-prototype.html               Example: design with sliders
│   ├── reports/rate-limiter-explainer.html        Example: research explainer
│   └── editors/ticket-triage.html                 Example: throwaway editor
├── prompts/                                       Copy-pasteable starter prompts
│   ├── spec.md
│   ├── code-review.md
│   ├── design.md
│   ├── report.md
│   └── editor.md
├── README.md
├── LICENSE
└── .gitignore
```

Each artifact is a single self-contained HTML file: inline CSS, inline JS,
inline SVG, no external dependencies. Open one directly in a browser — no
server needed.

## Quick start

1. Use this repo as a template (or fork it).
2. Open `index.html` locally to preview the gallery.
3. Enable GitHub Pages: **Settings → Pages → Source: "Deploy from a branch" →
   Branch: `main` → Folder: `/ (root)` → Save**.
4. Push to `main`. Pages publishes at `https://<user>.github.io/<repo>/`.

## Adding an artifact

1. Pick a category. Open the matching prompt in `prompts/`.
2. Copy the prompt and run it in Claude Code (or Claude on the web). Adjust to
   your actual task.
3. Save Claude's HTML output as
   `artifacts/<category>/<short-name>.html`.
4. Add a card to `index.html` linking to the new file. (Copy an existing card
   block and adjust the title, description, and SVG thumbnail.)
5. Commit and push. The deployed URL is your shareable link.

For local preview while editing:

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## The categories

| Category | When | Reference |
|---|---|---|
| Specs, Planning & Exploration | Brainstorm options, write an implementation plan with mockups | [`prompts/spec.md`](prompts/spec.md) |
| Code Review & Understanding | Annotated PR walkthroughs, subsystem deep-dives | [`prompts/code-review.md`](prompts/code-review.md) |
| Design & Prototypes | Sketch UI with live tunable parameters | [`prompts/design.md`](prompts/design.md) |
| Reports, Research & Learning | Synthesize across sources into a readable explainer | [`prompts/report.md`](prompts/report.md) |
| Custom Editing Interfaces | Throwaway editors with export buttons | [`prompts/editor.md`](prompts/editor.md) |

## Conventions

- **One file per artifact.** No shared CSS, no shared JS. Each file is
  portable on its own — copy it anywhere, upload it to S3, attach it to an
  email; it still works.
- **No CDN dependencies in artifacts.** The post emphasizes shareable,
  self-contained outputs. CDNs go down; inlined `<style>` and `<script>` do
  not.
- **Always include an export.** For any artifact with interaction, end with
  a button that copies the result as JSON, Markdown, or a Claude prompt.
- **Light + dark mode.** Use `prefers-color-scheme` so the artifact reads
  well wherever it's opened.

## Design tokens

Every artifact ships with the same palette and typography so the gallery feels
like one site. The palette is taken from Anthropic's
[brand guidelines](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md).

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#faf9f5` | `#141413` | Page background |
| `--fg` | `#141413` | `#faf9f5` | Body text |
| `--muted` | `#6e6c63` | `#b0aea5` | Captions, meta, labels |
| `--border` | `#e8e6dc` | `#2a2925` | Hairlines, card edges |
| `--tag` | `#e8e6dc` | `#2a2925` | Subtle backgrounds |
| `--accent` (orange) | `#d97757` | `#d97757` | Primary accent |
| accent-2 (blue) | `#6a9bcc` | `#6a9bcc` | Secondary accent |
| accent-3 (green) | `#788c5d` | `#788c5d` | Tertiary accent |

Accents rotate orange → blue → green across category sections on the gallery
landing page, matching the brand-guideline convention for non-text shapes.

Typography: **Poppins** for headings and UI labels, **Lora** for body. Both
are loaded from Google Fonts with `Arial` and `Georgia` system fallbacks, so
artifacts still render cleanly offline.

When prompting Claude for a new artifact, mention "match the existing palette
and typography" and pass one of the existing artifacts as a style reference.

## Caveats

- **Diffs are noisy.** HTML diffs in PR review are harder to read than
  Markdown. Accept this; the readability win on the artifact side is bigger.
- **Generation takes longer.** Claude takes 2–4× longer to produce HTML than
  Markdown. Worth it.
- **No search across artifacts.** The gallery uses cmd-F. If your wiki grows
  past ~50 artifacts and you need real search, that's the point to graduate
  to an SSG — but most uses don't get there.

## Going further

- The [`frontend-design` Claude Code plugin](https://docs.claude.com/) helps
  Claude produce visually polished HTML by default.
- Maintain a `design-system.html` file in your repo and reference it in
  prompts to keep your gallery's style consistent.
- For shareable but not-public artifacts, swap GitHub Pages for an S3 bucket
  with a CloudFront distribution — same workflow, different host.
