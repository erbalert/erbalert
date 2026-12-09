import { useState } from "react"

import { PaginationShadcn } from "@/components/ui/pagination-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-6 overflow-x-auto rounded-lg bg-secondary/60 p-6"

function Live({ style, count, advanced }: { style: "default" | "light"; count: number; advanced?: boolean }) {
  const [page, setPage] = useState(count > 7 ? 60 : 1)
  const [size, setSize] = useState(20)
  const pages = advanced ? Math.ceil(100 / size) : count
  return (
    <PaginationShadcn
      style={style}
      page={Math.min(page, pages)}
      pageCount={pages}
      onPageChange={setPage}
      advanced={advanced ? { total: 100, pageSize: size, onPageSizeChange: setSize } : undefined}
      className={advanced ? "w-[860px]" : undefined}
    />
  )
}

export function PaginationPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Pagination</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Стиль и количество страниц</h2>
        <div className={box}>
          <Live style="default" count={5} />
          <Live style="light" count={5} />
          <Live style="default" count={100} />
          <Live style="light" count={100} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Много страниц: 1 … p-2 p-1 [p] p+1 p+2 … последняя. Tab ходит по страницам, Enter открывает.</p>
      </section>

      <section>
        <h2 className={heading}>Advanced: счётчик, размер страницы, Go to</h2>
        <div className={box}>
          <Live style="default" count={5} advanced />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">В поле Go to введи номер и нажми Enter.</p>
      </section>
    </main>
  )
}
