// Builds the shadcn registry into public/r. Teams install with:
//   npx shadcn add <REGISTRY_URL>/r/button-shadcn.json
// REGISTRY_URL is where the site is hosted (GitHub Pages sets it in the workflow).
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const url = (process.env.REGISTRY_URL ?? "http://localhost:4173").replace(/\/$/, "")
const item = (name) => `${url}/r/${name}.json`

const ui = (name) => ({ path: `src/components/ui/${name}-shadcn.tsx`, type: "registry:ui" })
const asset = (name) => ({
  path: `src/assets/figma/${name}.svg`,
  type: "registry:file",
  target: `src/assets/figma/${name}.svg`,
})
const token = (name) => ({
  path: `src/styles/tokens/${name}.css`,
  type: "registry:file",
  target: `src/styles/tokens/${name}.css`,
})
const cn = ["cn", "class-variance-authority"]

const items = [
  {
    name: "tokens",
    type: "registry:file",
    title: "Netcracker X tokens",
    description:
      "Colors, typography, spacing and shadows. After adding, add the line @import ./styles/tokens/index.css to your main CSS file, after tailwindcss and tw-animate-css.",
    dependencies: ["tw-animate-css", "inter-ui", "@fontsource-variable/roboto-mono"],
    files: ["index", "primitives", "semantic", "components", "theme", "typography", "spacing", "utilities", "charts"].map(token),
  },
  {
    name: "button-shadcn",
    type: "registry:ui",
    title: "Button",
    dependencies: [...cn, "radix-ui"],
    registryDependencies: [item("tokens"), item("loader-shadcn")],
    files: [ui("button")],
  },
  {
    name: "input-shadcn",
    type: "registry:ui",
    title: "Input",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens"), item("tooltip-shadcn")],
    files: [ui("input"), asset("input-error"), asset("input-clear"), asset("input-eye"), asset("input-eye-off"), asset("input-lock")],
  },
  {
    name: "select-shadcn",
    type: "registry:ui",
    title: "Select",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn")],
    files: [ui("select"), asset("select-chevron-down")],
  },
  {
    name: "select-search-shadcn",
    type: "registry:ui",
    title: "Select with search",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn"), item("loader-shadcn")],
    files: [ui("select-search")],
  },
  {
    name: "multi-select-shadcn",
    type: "registry:ui",
    title: "Multiple Select",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn"), item("select-search-shadcn")],
    files: [ui("multi-select"), asset("select-chevron-down"), asset("input-clear"), asset("input-error"), asset("input-lock")],
  },
  {
    name: "switch-shadcn",
    type: "registry:ui",
    title: "Switch",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens")],
    files: [ui("switch")],
  },
  {
    name: "segmented-shadcn",
    type: "registry:ui",
    title: "Segmented",
    dependencies: ["cn", "radix-ui", "class-variance-authority"],
    registryDependencies: [item("tokens")],
    files: [ui("segmented")],
  },
  {
    name: "tooltip-shadcn",
    type: "registry:ui",
    title: "Tooltip",
    dependencies: ["cn", "radix-ui", "class-variance-authority"],
    registryDependencies: [item("tokens")],
    files: [ui("tooltip")],
  },
  {
    name: "popover-shadcn",
    type: "registry:ui",
    title: "Popover",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens"), item("button-shadcn")],
    files: [ui("popover"), asset("popover-close")],
  },
  {
    name: "dialog-shadcn",
    type: "registry:ui",
    title: "Dialog",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens"), item("button-shadcn")],
    files: [ui("dialog"), asset("popover-close"), asset("dialog-warning")],
  },
  {
    name: "popup-shadcn",
    type: "registry:ui",
    title: "Popup",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens"), item("button-shadcn")],
    files: [ui("popup"), asset("popover-close"), asset("arrow-left"), asset("popup-warning")],
  },
  {
    name: "notification-shadcn",
    type: "registry:ui",
    title: "Notification",
    dependencies: ["cn"],
    registryDependencies: [item("tokens")],
    files: [ui("notification")],
  },
  {
    name: "hint-shadcn",
    type: "registry:ui",
    title: "Hint",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens"), item("button-shadcn")],
    files: [ui("hint"), asset("popover-close")],
  },
  {
    name: "breadcrumbs-shadcn",
    type: "registry:ui",
    title: "Breadcrumbs",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens"), item("button-shadcn")],
    files: [ui("breadcrumbs"), asset("breadcrumb-separator"), asset("more-horizontal"), asset("pin")],
  },
  {
    name: "pagination-shadcn",
    type: "registry:ui",
    title: "Pagination",
    dependencies: [...cn, "radix-ui"],
    registryDependencies: [item("tokens"), item("input-shadcn"), item("select-shadcn")],
    files: [ui("pagination"), asset("chevron-left"), asset("chevron-right")],
  },
  {
    name: "menu-shadcn",
    type: "registry:ui",
    title: "Menu",
    dependencies: ["cn"],
    registryDependencies: [item("tokens"), item("tooltip-shadcn")],
    files: [ui("menu"), asset("arrow-left"), asset("menu-collapse")],
  },
  {
    name: "header-shadcn",
    type: "registry:ui",
    title: "Header",
    dependencies: ["cn", "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("tooltip-shadcn")],
    files: [ui("header"), asset("header-logo"), asset("header-home"), asset("header-plus"), asset("header-bell"), asset("header-cancel"), asset("header-cancel-active"), asset("header-more")],
  },
  {
    name: "wizard-shadcn",
    type: "registry:ui",
    title: "Wizard",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("wizard")],
  },
  {
    name: "badge-shadcn",
    type: "registry:ui",
    title: "Badge",
    dependencies: cn,
    registryDependencies: [item("tokens")],
    files: [ui("badge")],
  },
  {
    name: "chip-shadcn",
    type: "registry:ui",
    title: "Chips",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("chip")],
  },
  {
    name: "status-shadcn",
    type: "registry:ui",
    title: "Status",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens"), item("tooltip-shadcn")],
    files: [ui("status")],
  },
  {
    name: "accordion-shadcn",
    type: "registry:ui",
    title: "Accordion",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("accordion")],
  },
  {
    name: "tree-shadcn",
    type: "registry:ui",
    title: "Tree",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens"), item("checkbox-shadcn"), item("tooltip-shadcn"), item("loader-shadcn")],
    files: [ui("tree")],
  },
  {
    name: "loader-shadcn",
    type: "registry:ui",
    title: "Loader & Progress",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("loader")],
  },
  {
    name: "panel-shadcn",
    type: "registry:ui",
    title: "Side, Bottom and Context Panel",
    dependencies: [...cn, "radix-ui"],
    registryDependencies: [item("tokens"), item("button-shadcn")],
    files: [ui("panel"), asset("popover-close")],
  },
  {
    name: "calendar-shadcn",
    type: "registry:ui",
    title: "Calendar",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("calendar")],
  },
  {
    name: "date-picker-shadcn",
    type: "registry:ui",
    title: "Date Picker",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn"), item("calendar-shadcn")],
    files: [ui("date-picker")],
  },
  {
    name: "time-picker-shadcn",
    type: "registry:ui",
    title: "Time Picker",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn")],
    files: [ui("time-picker")],
  },
  {
    name: "date-time-picker-shadcn",
    type: "registry:ui",
    title: "Date&Time Picker",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn"), item("calendar-shadcn")],
    files: [ui("date-time-picker")],
  },
  {
    name: "upload-shadcn",
    type: "registry:ui",
    title: "Upload & Attachments",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens"), item("notification-shadcn"), item("loader-shadcn")],
    files: [ui("upload")],
  },
  {
    name: "search-shadcn",
    type: "registry:ui",
    title: "Search",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("search")],
  },
  {
    name: "hyperlink-shadcn",
    type: "registry:ui",
    title: "Hyperlink",
    dependencies: cn,
    registryDependencies: [item("tokens")],
    files: [ui("hyperlink")],
  },
  {
    name: "inline-edit-shadcn",
    type: "registry:ui",
    title: "Inline Edit",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("inline-edit")],
  },
  {
    name: "rich-text-editor-shadcn",
    type: "registry:ui",
    title: "Rich Text Editor",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn")],
    files: [ui("rich-text-editor"), asset("input-error")],
  },
  {
    name: "cascader-shadcn",
    type: "registry:ui",
    title: "Cascader",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn"), item("loader-shadcn")],
    files: [ui("cascader"), asset("select-chevron-down")],
  },
  {
    name: "param-control-shadcn",
    type: "registry:ui",
    title: "Parameter Control",
    dependencies: cn,
    registryDependencies: [item("tokens"), item("inline-edit-shadcn")],
    files: [ui("param-control")],
  },
  {
    name: "scroll-area-shadcn",
    type: "registry:ui",
    title: "Scrollbar",
    dependencies: cn,
    registryDependencies: [item("tokens")],
    files: [ui("scroll-area")],
  },
  {
    name: "code-editor-shadcn",
    type: "registry:ui",
    title: "Code Editor",
    dependencies: [...cn, "lucide-react"],
    registryDependencies: [item("tokens"), item("input-shadcn")],
    files: [ui("code-editor")],
  },
  {
    name: "login-shadcn",
    type: "registry:ui",
    title: "Login Page",
    dependencies: [...cn, "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens"), item("button-shadcn"), item("input-shadcn"), item("select-shadcn"), item("notification-shadcn")],
    files: [ui("login"), asset("login-bg")],
  },
  {
    name: "chart-shadcn",
    type: "registry:ui",
    title: "Graphs",
    dependencies: cn,
    registryDependencies: [item("tokens")],
    files: [ui("chart")],
  },
  {
    name: "checkbox-shadcn",
    type: "registry:ui",
    title: "Checkbox",
    dependencies: ["cn", "radix-ui", "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("checkbox")],
  },
  {
    name: "radio-group-shadcn",
    type: "registry:ui",
    title: "Radio",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens")],
    files: [ui("radio-group"), asset("input-error")],
  },
  {
    name: "textarea-shadcn",
    type: "registry:ui",
    title: "Text Area",
    dependencies: ["cn"],
    registryDependencies: [item("tokens"), item("input-shadcn")],
    files: [ui("textarea"), asset("input-error")],
  },
  {
    name: "counter-shadcn",
    type: "registry:ui",
    title: "Counter",
    dependencies: ["cn", "class-variance-authority", "lucide-react"],
    registryDependencies: [item("tokens")],
    files: [ui("counter"), asset("counter-minus"), asset("counter-plus")],
  },
  {
    name: "slider-shadcn",
    type: "registry:ui",
    title: "Slider",
    dependencies: ["cn", "radix-ui"],
    registryDependencies: [item("tokens")],
    files: [ui("slider")],
  },
  {
    name: "tabs-shadcn",
    type: "registry:ui",
    title: "Tabs",
    dependencies: [...cn, "radix-ui"],
    registryDependencies: [item("tokens")],
    files: [ui("tabs")],
  },
  {
    name: "collapsible-shadcn",
    type: "registry:ui",
    title: "Collapsible",
    dependencies: ["radix-ui"],
    files: [ui("collapsible")],
  },
]

// Fail the build when an item imports a file that installing it would not bring.
const byUrl = new Map(items.map((i) => [item(i.name), i]))
const missing = items.flatMap((entry) => {
  const seen = new Set()
  const visit = (i) => {
    if (seen.has(i)) return
    seen.add(i)
    for (const dep of i.registryDependencies ?? []) visit(byUrl.get(dep))
  }
  visit(entry)
  const shipped = new Set([...seen].flatMap((i) => i.files.map((f) => f.path)))
  return entry.files
    .filter((f) => f.path.endsWith(".tsx"))
    .flatMap((f) => [...fs.readFileSync(path.join(root, f.path), "utf8").matchAll(/from "@\/([^"]+)"/g)])
    .map(([, imported]) => `src/${imported}${imported.endsWith(".svg") ? "" : ".tsx"}`)
    .filter((file) => !shipped.has(file))
    .map((file) => `${entry.name}: ${file}`)
})
if (missing.length) {
  console.error(`Registry items miss files:\n${missing.join("\n")}`)
  process.exit(1)
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "netcracker-x",
  homepage: url,
  items,
}

const registryFile = path.join(root, "registry.json")
fs.writeFileSync(registryFile, JSON.stringify(registry, null, 2) + "\n")

const result = spawnSync("npx", ["shadcn", "build"], { cwd: root, stdio: "inherit" })
fs.rmSync(registryFile, { force: true })
process.exit(result.status ?? 1)
