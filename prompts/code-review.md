# Code Review & Understanding

HTML beats the default GitHub diff view for: inline annotations, severity
coding, sticky navigation, focusing on a specific subsystem. Save outputs into
`artifacts/code-review/<name>.html`.

## PR walkthrough

```
Help me review this PR by creating an HTML artifact that describes it. I'm not
very familiar with the streaming/backpressure logic so focus on that. Render
the actual diff with inline margin annotations, color-code findings by
severity and whatever else might be needed to convey the concept well.
```

## Tips

- Replace "streaming/backpressure logic" with the slice you actually want
  attention on.
- Attach the resulting HTML link to your PR description for reviewers.
- Reference `artifacts/code-review/pr-walkthrough.html` for the layout — file
  sidebar, summary block, severity badges, sticky TOC.
