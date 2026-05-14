# My LLM Wiki

A Markdown-first knowledge wiki with native diagrams, charts, mind maps, grid
cards, dark mode, full-text search, and per-reader progress tracking — built on
[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) and deployed
to GitHub Pages.

## Start here

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } **Topic 1**

    ---

    The first area of the wiki.

    [:octicons-arrow-right-24: Open](topic-1/index.md)

-   :material-book-open-variant:{ .lg .middle } **Topic 2**

    ---

    The second area of the wiki.

    [:octicons-arrow-right-24: Open](topic-2/index.md)

-   :material-chart-donut:{ .lg .middle } **Diagrams**

    ---

    Mermaid flowcharts, sequence diagrams, pie, sankey, gantt.

    [:octicons-arrow-right-24: Examples](examples/diagrams.md)

-   :material-chart-bar:{ .lg .middle } **Charts**

    ---

    Chart.js and ApexCharts driven from JavaScript.

    [:octicons-arrow-right-24: Examples](examples/charts.md)

-   :material-sitemap:{ .lg .middle } **Mind maps**

    ---

    Interactive Markmap and Mermaid mind maps.

    [:octicons-arrow-right-24: Examples](examples/mindmap.md)

-   :material-github:{ .lg .middle } **Edit on GitHub**

    ---

    Every page has an edit link in the header.

    [:octicons-arrow-right-24: Repository](https://github.com/YOUR-USER/llm-wiki-template)

</div>

## How to use this template

1. Use this repository as a template (or fork it).
2. Edit `mkdocs.yml` — set `site_name`, `site_url`, `repo_url`, `repo_name`,
   and the `nav:` tree.
3. Replace the contents of `docs/` with your own Markdown.
4. Push to `main`.
5. In **Settings → Pages**, set **Source** to **GitHub Actions**.
6. The workflow deploys to `https://<user>.github.io/<repo>/`.

For local preview:

```bash
pip install -r requirements.txt
mkdocs serve
# open http://127.0.0.1:8000
```

!!! tip "What's included"
    Native Mermaid, Chart.js, ApexCharts, Markmap, grid cards, admonitions,
    code tabs, task lists with progress tracking, dark mode, instant
    navigation, and full-text search — all from plain Markdown.
