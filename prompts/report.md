# Reports, Research & Learning

Synthesize across code, git history, MCPs, and the web into a single readable
explainer. SVG diagrams beat ASCII; sections beat walls of text. Save outputs
into `artifacts/reports/<name>.html`.

## Single-page explainer

```
I don't understand how our rate limiter actually works. Read the relevant
code and produce a single HTML explainer page: a diagram of the token-bucket
flow, the 3–4 key code snippets annotated, and a "gotchas" section at the
bottom. Optimize it for someone reading it once.
```

## Tips

- "Optimize it for someone reading it once" is the magic phrase — it pushes
  Claude toward density and SVG diagrams instead of long prose.
- Reference `artifacts/reports/rate-limiter-explainer.html` for the layout:
  lede, animated SVG diagram, code paths with annotations, collapsible gotchas.
- Variations: weekly status reports, incident retros, "explain this concept
  to me" learning notes.
