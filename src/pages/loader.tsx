import { useEffect, useState } from "react"

import { CircularLoaderShadcn, LineLoaderShadcn, LineProgressShadcn } from "@/components/ui/loader-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-6 rounded-lg bg-secondary/60 p-6"

function Running() {
  const [v, setV] = useState(32)
  useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 100 ? 0 : x + 4)), 600)
    return () => clearInterval(t)
  }, [])
  return <LineProgressShadcn value={v} onCancel={() => setV(0)} />
}

export function LoaderPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Loader & Progress</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Circular Loader (2–5 секунд)</h2>
        <div className={box}>
          {(["blue", "green", "red"] as const).map((color) => (
            <div key={color} className="flex items-center gap-6">
              {([16, 20, 32, 48] as const).map((size) => (
                <CircularLoaderShadcn key={size} size={size} color={color} />
              ))}
            </div>
          ))}
          <div className="flex items-center gap-6 rounded-md bg-primary p-4">
            {([16, 20, 32, 48] as const).map((size) => (
              <CircularLoaderShadcn key={size} size={size} color="white" />
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className={heading}>Line Loader (до 10–20 секунд)</h2>
        <div className={box}>
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="flex items-center gap-4">
              <span className="w-8 text-xs text-muted-foreground">{size}</span>
              <LineLoaderShadcn size={size} className="w-60" />
              <LineLoaderShadcn size={size} color="green" className="w-60" />
              <LineLoaderShadcn size={size} color="red" className="w-60" />
            </div>
          ))}
          <div className="rounded-md bg-foreground p-4">
            <LineLoaderShadcn background="dark" className="w-60" />
          </div>
        </div>
      </section>

      <section>
        <h2 className={heading}>Line Progress (больше 10 секунд, с процентами)</h2>
        <div className={box}>
          <Running />
          {(["right", "left", "top-left", "top-right", "bottom-left", "bottom-right"] as const).map((p) => (
            <div key={p} className="flex items-center gap-4">
              <span className="w-24 text-xs text-muted-foreground">{p}</span>
              <LineProgressShadcn value={32} percent={p} className="w-60" />
              <LineProgressShadcn value={32} percent={p} error className="w-60" onCancel={() => {}} />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
