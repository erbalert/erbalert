import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"

import chevronLeft from "@/assets/figma/chevron-left.svg"
import chevronRight from "@/assets/figma/chevron-right.svg"
import { InputShadcn } from "@/components/ui/input-shadcn"
import { SelectContentShadcn, SelectItemShadcn, SelectShadcn, SelectTriggerShadcn } from "@/components/ui/select-shadcn"

/*
 * Netcracker X 2.0 Pagination (page 29. Pagination, component set 37424:333, items .in/. Number Default / Light, .in/.Icon Default / Light).
 * Style default: the row sits in a grey panel (grey 6%, radius 6, 4px padding and gap), items are 28x24 (radius 3, text 13px #353C4E);
 * hover is grey 9%, the current page is a white chip with the raised shadow and black text.
 * Style light: no panel, items are 32x32 (radius 6, black text); hover is grey 9%, the current page is grey 6%.
 * Arrows are 20px chevrons; the first page disables "previous" and the last page disables "next" (50%).
 * Count few: all pages. Count a lot: 1 ... p-2 p-1 [p] p+1 p+2 ... last (the dots are not clickable).
 * Advanced: on the right "100 items, 1-20 shown" (12px), a page size Select (128px) and a "Go to" field (72px, Enter jumps to the page).
 * Keyboard: Tab goes through the pages, Enter or Space opens the page.
 */
type PaginationStyle = "default" | "light"

const itemVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-[3px] text-sm outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      style: {
        default: "h-6 min-w-7 px-2 py-0.5 text-secondary-foreground",
        light: "h-8 min-w-8 rounded-md px-2.5 py-1.5 text-foreground",
      },
      current: { true: "", false: "hover:bg-overlay-hover" },
    },
    compoundVariants: [
      { style: "default", current: true, className: "bg-card text-foreground shadow-raised" },
      { style: "light", current: true, className: "bg-overlay-idle" },
    ],
  }
)

type PageToken = number | "dots-start" | "dots-end"

function pageTokens(page: number, count: number): PageToken[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  const wanted = new Set([1, count, page - 2, page - 1, page, page + 1, page + 2].filter((n) => n >= 1 && n <= count))
  const sorted = [...wanted].sort((a, b) => a - b)
  const tokens: PageToken[] = []
  sorted.forEach((n, i) => {
    const prev = sorted[i - 1]
    if (prev !== undefined && n - prev > 1) {
      if (n - prev === 2) tokens.push(prev + 1)
      else tokens.push(prev === 1 ? "dots-start" : "dots-end")
    }
    tokens.push(n)
  })
  return tokens
}

type PaginationAdvanced = {
  /** Total number of items. */
  total: number
  pageSize: number
  onPageSizeChange: (size: number) => void
  pageSizeOptions?: number[]
}

type PaginationShadcnProps = Omit<React.ComponentProps<"nav">, "onChange"> & {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  style?: PaginationStyle
  /** Shows the item counter, page size Select and "Go to" field. */
  advanced?: PaginationAdvanced
}

function PaginationShadcn({
  page,
  pageCount,
  onPageChange,
  style = "default",
  advanced,
  className,
  ...props
}: PaginationShadcnProps) {
  const light = style === "light"
  const go = (n: number) => onPageChange(Math.min(Math.max(1, n), pageCount))
  const [goTo, setGoTo] = React.useState("")

  const pages = (
    <div
      className={cn("flex items-center", light ? "gap-1" : "gap-1 rounded-md bg-overlay-idle p-1")}
      data-slot="pagination-pages"
    >
      <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => go(page - 1)} className={cn(itemVariants({ style, current: false }), light ? "px-1.5" : "px-1")}>
        <img alt="" src={chevronLeft} className="size-5" />
      </button>
      {pageTokens(page, pageCount).map((token) =>
        typeof token === "string" ? (
          <span key={token} aria-hidden className={cn(itemVariants({ style, current: false }), "pointer-events-none")}>
            ...
          </span>
        ) : (
          <button
            key={token}
            type="button"
            aria-label={`Page ${token}`}
            aria-current={token === page ? "page" : undefined}
            onClick={() => go(token)}
            className={itemVariants({ style, current: token === page })}
          >
            {token}
          </button>
        )
      )}
      <button type="button" aria-label="Next page" disabled={page >= pageCount} onClick={() => go(page + 1)} className={cn(itemVariants({ style, current: false }), light ? "px-1.5" : "px-1")}>
        <img alt="" src={chevronRight} className="size-5" />
      </button>
    </div>
  )

  if (!advanced) {
    return (
      <nav data-slot="pagination" aria-label="Pagination" className={cn("w-fit", className)} {...props}>
        {pages}
      </nav>
    )
  }

  const { total, pageSize, onPageSizeChange, pageSizeOptions = [10, 20, 50, 100] } = advanced
  const from = Math.min((page - 1) * pageSize + 1, total)
  const to = Math.min(page * pageSize, total)

  return (
    <nav data-slot="pagination" aria-label="Pagination" className={cn("flex items-center justify-between gap-6", className)} {...props}>
      {pages}
      <div className="flex items-center gap-2" data-slot="pagination-controls">
        <span className="text-xs leading-4 whitespace-nowrap text-secondary-foreground">
          {total} items, {from}–{to} shown
        </span>
        <SelectShadcn value={String(pageSize)} onValueChange={(v) => onPageSizeChange(Number(v))}>
          <SelectTriggerShadcn size="sm" aria-label="Items per page" containerClassName="w-32" />
          <SelectContentShadcn position="popper">
            {pageSizeOptions.map((n) => (
              <SelectItemShadcn key={n} value={String(n)}>
                {n} per page
              </SelectItemShadcn>
            ))}
          </SelectContentShadcn>
        </SelectShadcn>
        <InputShadcn
          size="sm"
          label="Go to"
          inputMode="numeric"
          containerClassName="w-[72px]"
          value={goTo}
          onChange={(e) => setGoTo(e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && goTo) {
              go(Number(goTo))
              setGoTo("")
            }
          }}
        />
      </div>
    </nav>
  )
}

export { PaginationShadcn, itemVariants as paginationItemVariants }
