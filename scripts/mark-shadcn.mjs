// Marks every shadcn component: button.tsx -> button-shadcn.tsx, Button -> ButtonShadcn.
// Run after `shadcn add` (npm run add does both). Safe to run repeatedly.
import fs from "node:fs"
import path from "node:path"
import ts from "typescript"

const root = path.resolve(import.meta.dirname, "..")
const src = path.join(root, "src")
const uiDir = path.join(src, "components", "ui")
const SUFFIX = "-shadcn"
const UI_ALIAS = "@/components/ui/"

// Button -> ButtonShadcn, buttonVariants -> buttonShadcnVariants
const mark = (name) =>
  name.includes("Shadcn")
    ? name
    : name.endsWith("Variants")
      ? name.replace(/Variants$/, "ShadcnVariants")
      : `${name}Shadcn`

const parse = (file, text) =>
  ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

const has = (node, kind) => node.modifiers?.some((m) => m.kind === kind)

function exportedNames(source) {
  const names = []
  for (const node of source.statements) {
    if (ts.isExportDeclaration(node) && !node.moduleSpecifier) {
      node.exportClause?.elements.forEach((e) => names.push(e.name.text))
    } else if (has(node, ts.SyntaxKind.ExportKeyword)) {
      if (ts.isVariableStatement(node)) {
        node.declarationList.declarations.forEach((d) => names.push(d.name.text))
      } else if (node.name) names.push(node.name.text)
    }
  }
  return names
}

// Is this identifier a property/attribute name rather than a reference?
function isPropertyName(node) {
  const p = node.parent
  return (
    (ts.isPropertyAccessExpression(p) && p.name === node) ||
    (ts.isQualifiedName(p) && p.right === node) ||
    (ts.isPropertyAssignment(p) && p.name === node) ||
    (ts.isPropertySignature(p) && p.name === node) ||
    (ts.isJsxAttribute(p) && p.name === node) ||
    (ts.isBindingElement(p) && p.propertyName === node) ||
    // `import { Tabs as TabsPrimitive } from "radix-ui"`: Tabs belongs to Radix.
    (ts.isImportSpecifier(p) && p.propertyName === node) ||
    (ts.isExportSpecifier(p) &&
      p.propertyName === node &&
      Boolean(p.parent.parent.moduleSpecifier))
  )
}

function rewrite(file, ownNames) {
  const text = fs.readFileSync(file, "utf8")
  const source = parse(file, text)
  const edits = []
  const replace = (node, value) =>
    edits.push([node.getStart(source), node.getEnd(), value])
  const renames = new Map(ownNames.map((n) => [n, mark(n)]))

  // Point imports of ui modules at the marked file and marked names.
  for (const node of source.statements) {
    if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) continue
    const spec = node.moduleSpecifier
    if (!spec) continue
    const isUi =
      spec.text.startsWith(UI_ALIAS) ||
      (path.dirname(file) === uiDir && spec.text.startsWith("./"))
    if (!isUi) continue
    if (!spec.text.endsWith(SUFFIX)) replace(spec, `"${spec.text}${SUFFIX}"`)
    const bindings = node.importClause?.namedBindings ?? node.exportClause
    for (const el of bindings?.elements ?? []) {
      const original = (el.propertyName ?? el.name).text
      if (original.includes("Shadcn")) continue
      if (el.propertyName) replace(el.propertyName, mark(original))
      else renames.set(original, mark(original))
    }
  }

  const visit = (node) => {
    if (ts.isIdentifier(node) && renames.has(node.text) && !isPropertyName(node)) {
      const to = renames.get(node.text)
      if (ts.isShorthandPropertyAssignment(node.parent)) {
        replace(node, `${node.text}: ${to}`)
      } else {
        replace(node, to)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)

  if (!edits.length) return false
  let out = text
  for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) {
    out = out.slice(0, start) + value + out.slice(end)
  }
  fs.writeFileSync(file, out)
  return true
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) return walk(full)
    return /\.tsx?$/.test(e.name) ? [full] : []
  })

// 1. Mark the component files themselves.
for (const file of walk(uiDir)) {
  const { dir, name, ext } = path.parse(file)
  if (name.endsWith(SUFFIX)) continue
  const target = path.join(dir, `${name}${SUFFIX}${ext}`)
  if (fs.existsSync(target)) {
    // The CLI re-created a component we already have (as a dependency of a new one).
    fs.rmSync(file)
    console.log(`kept ${name}${SUFFIX}${ext}, removed the fresh ${name}${ext}`)
    continue
  }
  rewrite(file, exportedNames(parse(file, fs.readFileSync(file, "utf8"))))
  fs.renameSync(file, target)
  console.log(`marked ${name}${ext} -> ${name}${SUFFIX}${ext}`)
}

// 2. Update everything that calls them.
for (const file of walk(src)) {
  if (rewrite(file, [])) console.log(`updated ${path.relative(root, file)}`)
}
