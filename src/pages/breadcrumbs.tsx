import { useState } from "react"

import { BreadcrumbsShadcn, type BreadcrumbItem } from "@/components/ui/breadcrumbs-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-6 overflow-x-auto rounded-lg bg-secondary/60 p-6"

function make(n: number): BreadcrumbItem[] {
  return Array.from({ length: n }, (_, i) => ({
    label: i === n - 1 ? "Current Page Name" : `Parrent Page Name ${i + 1}`,
    href: "#components/breadcrumbs",
  }))
}

export function BreadcrumbsPage() {
  const [pinned, setPinned] = useState(false)
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Breadcrumbs</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Уровни 1, 2, 6</h2>
        <div className={box}>
          {[1, 2, 6].map((n) => (
            <BreadcrumbsShadcn key={n} items={make(n)} />
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Больше 6 уровней: «...» открывает скрытые</h2>
        <div className={box}>
          <BreadcrumbsShadcn items={make(8)} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Tab ходит по ссылкам и кнопке «...», Enter открывает.</p>
      </section>

      <section>
        <h2 className={heading}>Кнопка Pin</h2>
        <div className={box}>
          <BreadcrumbsShadcn items={make(2)} pinnable pinned={pinned} onPinnedChange={setPinned} />
          <span className="text-xs text-muted-foreground">pinned: {String(pinned)}</span>
        </div>
      </section>
    </main>
  )
}
