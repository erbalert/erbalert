# Netcracker X design system on shadcn/ui

Components are shadcn components tuned to the Netcracker X 2.0 Figma library. Every component
carries the `Shadcn` mark: `ButtonShadcn`, `button-shadcn.tsx`.

- Catalog of all components: open the site root and go to `#components`.
- Develop: `npm run dev`. Check: `npm run build`, `npm run lint`.

## For design system maintainers

| Task | Command |
|---|---|
| Add a shadcn component and mark it | `npm run add -- dialog` |
| Mark components added by plain `shadcn add` | `npm run mark-shadcn` |
| Build the registry into `public/r` | `npm run build:registry` |
| Pack the Claude skill into `release/` (offline install) | `npm run build:skill` |

A new component also needs a showcase page and an entry in `src/pages/catalog.tsx`, and an item in
`scripts/build-registry.mjs` to be installable by teams.

Publishing: push to `main`; `.github/workflows/pages.yml` builds the registry and the catalog and
publishes them to GitHub Pages (enable Settings, Pages, Source: GitHub Actions once).

## For product teams: installing components

Requirements: a Vite or Next project with Tailwind v4, shadcn initialised (`components.json`),
and the alias `@/` pointing to `src/`.

1. Add the registry to `components.json` (once), replacing the address with your site:

   ```json
   { "registries": { "@nc": "https://erbalert.github.io/erbalert/r/{name}.json" } }
   ```

2. Install a component. Tokens and other components it needs come with it:

   ```bash
   npx shadcn@latest add @nc/button-shadcn
   ```

3. Once, import the tokens in your main CSS, after `tailwindcss` and `tw-animate-css`:

   ```css
   @import "./styles/tokens/index.css";
   ```

Components are copied into your project, so you can adjust them. To take a newer version, run
`add` again with `--overwrite` and review the diff.
