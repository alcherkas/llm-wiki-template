# Custom Editing Interfaces

Build a throwaway editor for the exact thing you're working on. The trick is
to always end with an export button that turns the result back into something
you can paste into Claude. Save outputs into `artifacts/editors/<name>.html`.

## Ticket triage

```
I need to reprioritize these 30 Linear tickets. Make me an HTML file with
each ticket as a draggable card across Now / Next / Later / Cut columns.
Pre-sort them by your best guess. Add a "copy as markdown" button that
exports the final ordering with a one-line rationale per bucket.
```

## Feature-flag editor

```
Here's our feature flag config. Build a form-based editor for it, group
flags by area, show dependencies between them, warn me if I enable a flag
whose prerequisite is off. Add a "copy diff" button that gives me just the
changed keys.
```

## System-prompt side-by-side

```
I'm tuning this system prompt. Make a side-by-side editor: editable prompt
on the left with the variable slots highlighted, three sample inputs on the
right that re-render the filled template live. Add a character/token counter
and a copy button.
```

## Other shapes that work

- Reordering, triaging, or bucketing anything (tickets, test cases, feedback)
- Editing structured config (feature flags, env vars, JSON/YAML with constraints)
- Tuning prompts, templates, or copy with live preview
- Curating datasets: approve/reject rows, tag examples, export the selection
- Annotating a document, transcript, or diff and exporting the annotations
- Picking values painful to express in text: colors, easing curves, crop regions, cron schedules, regexes

## Tips

- Always include an export button (copy as JSON / Markdown / prompt).
- Reference `artifacts/editors/ticket-triage.html` for a drag-and-drop layout
  pattern with Markdown export.
