# Mind maps

## Mermaid mind map

Static, server-rendered, themeable through Mermaid's `init` directive.

```mermaid
mindmap
  root((Topic))
    Branch 1
      Leaf 1.1
      Leaf 1.2
    Branch 2
      Leaf 2.1
      Leaf 2.2
    Branch 3
      Leaf 3.1
```

## Markmap (interactive)

Markmap renders a Markdown outline as an interactive, collapsible mind map.
`markmap-autoloader` is already loaded via `extra_javascript` in `mkdocs.yml`.

<div class="markmap" style="height:600px">
<script type="text/template">
# Root
## Branch A
### A.1
### A.2
## Branch B
### B.1
#### B.1.1
## Branch C
### C.1
### C.2
</script>
</div>
