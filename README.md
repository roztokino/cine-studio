# Cine Studio

A shared home for interactive cinematography and photography teaching visualisers.

## Folder layout (plain guide)

- `index.html` — The main menu page listing every tool.
- `shared/` — Shared look and behaviour used by every tool (`kit.css` for themes and styling, `shell.js` for drawers, themes, and popups). Change a file here once and every tool gets the update.
- `tools/` — Each individual visualiser lives in its own folder (for example `tools/dof-studio/`, `tools/split-diopter/`).

## Adding a new tool

1. Open a new chat inside the **Cine Studio** project.
2. Tell Antigravity what tool you want to build (it will automatically use the **cine-studio-shell** skill).
3. The new tool goes into `tools/<tool-name>/` and gets linked from `index.html`.
