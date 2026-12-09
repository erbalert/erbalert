import { useSyncExternalStore } from "react"

import { CatalogPage } from "@/pages/catalog"
import { PlaygroundPage } from "@/pages/playground"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

// #components or #components/<name> opens the catalog; the older #tokens, #button... still work.
const legacy = ["tokens", "button", "input", "select", "switch"]

export function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  if (hash.startsWith("#components")) return <CatalogPage id={hash.split("/")[1] ?? "tokens"} />
  if (legacy.includes(hash.slice(1))) return <CatalogPage id={hash.slice(1)} />
  return <PlaygroundPage />
}

export default App
