#!/usr/bin/env node
// Installs Netcracker X (shadcn) components from the bundled registry into a project.
//   node install.mjs <projectDir> <component...> | --all  [--force] [--no-npm] [--css <file>]
//   node install.mjs --list
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const registry = path.join(import.meta.dirname, "registry")
const read = (name) => {
  const file = path.join(registry, `${name}.json`)
  if (!fs.existsSync(file)) fail(`Unknown component "${name}". Run: node install.mjs --list`)
  return JSON.parse(fs.readFileSync(file, "utf8"))
}
function fail(message) {
  console.error(message)
  process.exit(1)
}
const names = fs.readdirSync(registry).map((f) => f.replace(/\.json$/, "")).filter((n) => n !== "registry")

const args = process.argv.slice(2)
const flag = (name) => args.includes(name) && Boolean(args.splice(args.indexOf(name), 1))
const option = (name) => (args.includes(name) ? args.splice(args.indexOf(name), 2)[1] : undefined)

if (flag("--list")) {
  console.log(names.sort().join("\n"))
  process.exit(0)
}
const all = flag("--all")
const force = flag("--force")
const noNpm = flag("--no-npm")
const cssOption = option("--css")
const [dir, ...picked] = args
if (!dir || (!all && !picked.length)) fail("Usage: node install.mjs <projectDir> <component...> | --all")

const project = path.resolve(dir)
const manifest = path.join(project, "package.json")
if (!fs.existsSync(manifest)) fail(`No package.json in ${project}`)
if (!fs.existsSync(path.join(project, "src"))) fail(`No src/ folder in ${project}`)

// The picked components plus everything they depend on.
const items = new Map()
const queue = ["tokens", ...(all ? names : picked)]
while (queue.length) {
  const name = queue.pop()
  if (items.has(name)) continue
  const item = read(name)
  items.set(name, item)
  for (const dep of item.registryDependencies ?? []) queue.push(path.basename(dep, ".json"))
}

const written = new Set()
const skipped = new Set()
for (const item of items.values()) {
  for (const file of item.files ?? []) {
    const target = file.target || `src/components/ui/${path.basename(file.path)}`
    const to = path.join(project, target)
    if (fs.existsSync(to) && fs.readFileSync(to, "utf8") !== file.content && !force) {
      skipped.add(target)
      continue
    }
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.writeFileSync(to, file.content)
    written.add(target)
  }
}

// Import the tokens in the main CSS file.
const css = [cssOption, "src/index.css", "src/app/globals.css", "src/styles.css"]
  .filter(Boolean)
  .map((f) => path.resolve(project, f))
  .find((f) => fs.existsSync(f))
if (css) {
  let text = fs.readFileSync(css, "utf8")
  const relative = path.relative(path.dirname(css), path.join(project, "src/styles/tokens/index.css"))
  const tokens = relative.startsWith(".") ? relative : `./${relative}`
  const missing = ["tailwindcss", "tw-animate-css", "shadcn/tailwind.css", tokens]
    .filter((source) => !text.includes(`"${source}"`) && !text.includes(`'${source}'`))
    .map((source) => `@import "${source}";`)
  if (missing.length) {
    const lines = text.split("\n")
    const last = lines.findLastIndex((line) => line.startsWith("@import"))
    lines.splice(last + 1, 0, ...missing)
    text = lines.join("\n")
  }
  if (!text.includes("bg-background")) {
    text += `
@custom-variant dark (&:is(.dark *));

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
  html {
    @apply font-sans;
    font-feature-settings: "cv03", "cv04", "cv05", "cv09", "cv10";
  }
}
`
  }
  fs.writeFileSync(css, text)
}

const pkg = JSON.parse(fs.readFileSync(manifest, "utf8"))
const have = { ...pkg.dependencies, ...pkg.devDependencies }
const needed = new Set(["tailwindcss", "shadcn"])
for (const item of items.values()) for (const dep of item.dependencies ?? []) needed.add(dep)
const install = [...needed].filter((dep) => !have[dep])
if (install.length && !noNpm) {
  const result = spawnSync("npm", ["install", ...install], {
    cwd: project,
    stdio: "inherit",
    shell: process.platform === "win32",
  })
  if (result.status !== 0) fail(`npm install failed. Run it yourself: npm install ${install.join(" ")}`)
}

console.log(`\nWritten: ${written.size} files.`)
if (skipped.size) console.log(`Kept your changed files (use --force to replace):\n  ${[...skipped].join("\n  ")}`)
if (install.length && noNpm) console.log(`Install packages: npm install ${install.join(" ")}`)
console.log(css ? `Tokens imported in ${path.relative(project, css)}` : "No main CSS found: import src/styles/tokens/index.css yourself.")
const configs = ["tsconfig.json", "tsconfig.app.json", "jsconfig.json"].map((f) => path.join(project, f))
if (!configs.some((f) => fs.existsSync(f) && fs.readFileSync(f, "utf8").includes('"@/*"')))
  console.log('Add the "@/" alias (-> src/) to tsconfig and the bundler config, the components use it.')
