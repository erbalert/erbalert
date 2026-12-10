// Packs the design system into a Claude skill: release/netcracker-x-shadcn.zip
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const name = "netcracker-x-shadcn"
const out = path.join(root, "release", name)
const at = (...parts) => path.join(root, ...parts)

const run = (cmd, args, options) => {
  const result = spawnSync(cmd, args, { cwd: root, stdio: "inherit", ...options })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
run("node", ["scripts/build-registry.mjs"])

fs.rmSync(at("release"), { recursive: true, force: true })
fs.mkdirSync(path.join(out, "registry"), { recursive: true })
fs.mkdirSync(path.join(out, "examples"))
fs.copyFileSync(at("skill/install.mjs"), path.join(out, "install.mjs"))
fs.copyFileSync(at("skill/SKILL.md"), path.join(out, "SKILL.md"))

const items = []
for (const file of fs.readdirSync(at("public/r")).sort()) {
  fs.copyFileSync(at("public/r", file), path.join(out, "registry", file))
  if (file !== "registry.json") items.push(JSON.parse(fs.readFileSync(at("public/r", file), "utf8")))
}
for (const file of fs.readdirSync(at("src/pages"))) {
  if (file !== "catalog.tsx") fs.copyFileSync(at("src/pages", file), path.join(out, "examples", file))
}

const rows = items
  .filter((item) => item.name !== "tokens")
  .map((item) => {
    const source = item.files[0].content
    const names = [...source.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1])
    for (const [, list] of source.matchAll(/^export \{([^}]*)\}/gm))
      names.push(...list.split(",").map((s) => s.trim()).filter((s) => s && !s.startsWith("type ")))
    const file = path.basename(item.files[0].path, ".tsx")
    return `| ${item.title} | \`${item.name}\` | \`@/components/ui/${file}\` | ${[...new Set(names)].join(", ")} |`
  })
fs.writeFileSync(
  path.join(out, "components.md"),
  `# Components\n\n| Title | Install name | Import from | Exports |\n|---|---|---|---|\n${rows.join("\n")}\n`
)

run("zip", ["-qr", `${name}.zip`, name], { cwd: at("release") })
console.log(`release/${name}.zip: ${rows.length} components`)
