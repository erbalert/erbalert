---
name: netcracker-x-shadcn
description: Netcracker X design system on shadcn/ui (React, Tailwind v4). Use when building or changing UI in the Netcracker X style, or when asked to install its components into a project.
---

# Netcracker X on shadcn/ui

React components and tokens made from the Netcracker X 2.0 Figma library. Everything needed is
bundled here: `registry/` holds the sources, `install.mjs` copies them into a project. Only npm
packages are downloaded.

## Install into a project

The project needs React, Tailwind v4, a `src/` folder and the `@/` alias pointing to `src/`.
`<skill>` is the folder of this file.

```bash
node <skill>/install.mjs <projectDir> button-shadcn input-shadcn
```

- `--all` installs every component, `--list` prints the names.
- Tokens, dependencies between components, npm packages and the CSS imports are handled.
- Files you changed are kept; `--force` replaces them.
- Next.js: pass the main stylesheet with `--css src/app/globals.css` and add `"use client"` where a
  component needs it (not tested).

### New project from scratch

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app && npm install && npm install tailwindcss @tailwindcss/vite
```

Then, before running the installer:

1. In `vite.config.ts` add the `tailwindcss()` plugin and
   `resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } }`.
2. In `tsconfig.app.json` add `"paths": { "@/*": ["./src/*"] }` to `compilerOptions`.
3. Empty `src/index.css` and delete `src/App.css` with its import: the Vite demo styles clash.

## Building UI

1. Read `components.md` for what exists and what each file exports.
2. Install what the screen needs, then read the installed source for the props.
3. `examples/` holds a showcase page per component with all its states. Copy the usage from there.
4. Use components with the `Shadcn` suffix instead of writing your own or adding plain shadcn ones.
5. Take colors, spacing, radii and text styles from the tokens in `src/styles/tokens/`.
   Do not hardcode hex values or fonts.
6. If something is missing from the library, say so before building a substitute.

Catalog to look at online: https://erbalert.github.io/erbalert/
