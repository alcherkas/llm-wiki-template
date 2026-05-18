# Specs, Planning & Exploration

Use HTML files when you want Claude to lay out a problem visually — multiple
options side-by-side, mockups, data flow diagrams, code snippets, and decision
sidebars. Save each output into `artifacts/specs/<name>.html`.

## Explore N approaches

```
I'm not sure what direction to take the onboarding screen. Generate 6 distinctly
different approaches — vary layout, tone, and density — and lay them out as a
single HTML file in a grid so I can compare them side by side. Label each with
the tradeoff it's making.
```

## Implementation plan

```
Create a thorough implementation plan in a HTML file, be sure to make some
mockups, show data flow and add important code snippets I might want to
review. Make it easy to read and digest.
```

## Tips

- Reuse the visual structure of `artifacts/specs/implementation-plan.html` as
  a stylistic reference if you want a consistent look across artifacts.
- For comparing options, ask Claude for a grid layout with one card per option.
- When the plan is good, hand the HTML file(s) to a fresh implementation
  session as context.
