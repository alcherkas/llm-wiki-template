# Charts

Drop an HTML container in Markdown and bootstrap a chart from
`docs/javascripts/charts.js`. Wire bootstrapping with `document$.subscribe`,
**not** `DOMContentLoaded` — Material's instant navigation reuses the page.

## Chart.js donut

<div id="demo-donut" style="max-width:520px;margin:auto"></div>

## ApexCharts stacked bar

<div id="demo-stacked"></div>

## Adding your own

1. Add a container with a unique `id` to your Markdown.
2. Add an initializer to `docs/javascripts/charts.js` inside the
   `document$.subscribe(() => { ... })` block.
3. Check the element exists (`if (el && window.SomeLib)`) before constructing —
   it'll be missing on every other page.
