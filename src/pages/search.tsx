import * as React from "react"

import { SearchShadcn } from "@/components/ui/search-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const phrases = [
  "mobile app",
  "mobile applications",
  "mobile app development",
  "mobile banking",
  "monitoring",
  "network inventory",
]

function LiveDemo() {
  const [last, setLast] = React.useState("")
  return (
    <div className="flex max-w-[320px] flex-col gap-2">
      <SearchShadcn suggestions={phrases} onSearch={setLast} hint="Hint text" />
      <p className={caption}>
        Введите «mob», стрелки ↑↓ выбирают, Enter ищет. Последний поиск:{" "}
        <b>{last || "—"}</b>
      </p>
    </div>
  )
}

export function SearchPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Search</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      {(["default", "outline"] as const).map((variant) => (
        <section key={variant}>
          <h2 className={heading}>Style: {variant}</h2>
          <div className="grid grid-cols-[80px_repeat(2,240px)] items-center gap-x-6 gap-y-4">
            <span />
            <span className={caption}>пусто</span>
            <span className={caption}>со значением</span>
            {(["sm", "md", "lg"] as const).map((size) => (
              <div key={size} className="contents">
                <span>{size}</span>
                <SearchShadcn variant={variant} size={size} />
                <SearchShadcn
                  variant={variant}
                  size={size}
                  defaultValue="Text"
                />
              </div>
            ))}
            <span>disabled</span>
            <SearchShadcn variant={variant} disabled />
            <SearchShadcn variant={variant} disabled defaultValue="Text" />
          </div>
        </section>
      ))}

      <section>
        <h2 className={heading}>Autocomplete</h2>
        <LiveDemo />
      </section>
    </main>
  )
}
