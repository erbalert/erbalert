// `npm run add -- dialog` = `shadcn add dialog` + the Shadcn mark.
import { spawnSync } from "node:child_process"

const run = (cmd, args) => spawnSync(cmd, args, { stdio: "inherit" }).status ?? 1

const status = run("npx", ["shadcn", "add", ...process.argv.slice(2)])
// Mark even after a failed or partial add, so no unmarked file is left behind.
process.exit(run("node", ["scripts/mark-shadcn.mjs"]) || status)
