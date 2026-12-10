import * as React from "react"

import { InlineEditShadcn } from "@/components/ui/inline-edit-shadcn"
import {
  SelectContentShadcn,
  SelectItemShadcn,
  SelectShadcn,
  SelectTriggerShadcn,
} from "@/components/ui/select-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-[130px_1fr] items-start gap-2">
      <span className="pt-1.5 text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

export function InlineEditPage() {
  const [category, setCategory] = React.useState("Residential")
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-[13px]">
      <header>
        <h1 className="text-base font-semibold">Inline Edit</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Карточка</h2>
        <div className="flex w-[420px] flex-col gap-2 rounded-[10px] bg-card p-6 shadow-card">
          <h3 className="mb-2 text-xl">Cameron Williamson</h3>
          <Row label="Customer Number">
            <InlineEditShadcn
              defaultValue="9145617501813618467"
              aria-label="Customer Number"
            />
          </Row>
          <Row label="Customer Category">
            <InlineEditShadcn
              value={category}
              display={category}
              aria-label="Customer Category"
              renderEditor={({ save, cancel }) => (
                <SelectShadcn
                  defaultOpen
                  defaultValue={category}
                  onValueChange={(v) => {
                    setCategory(v)
                    save(v)
                  }}
                  onOpenChange={(o) => !o && cancel()}
                >
                  <SelectTriggerShadcn size="sm" autoFocus />
                  <SelectContentShadcn>
                    <SelectItemShadcn value="Residential">
                      Residential
                    </SelectItemShadcn>
                    <SelectItemShadcn value="Nonresidential">
                      Nonresidential
                    </SelectItemShadcn>
                  </SelectContentShadcn>
                </SelectShadcn>
              )}
            />
          </Row>
          <Row label="Birthday">
            <InlineEditShadcn defaultValue="2021/01/01" aria-label="Birthday" />
          </Row>
          <p className={`${caption} mt-2`}>
            Tab, Tab, Enter: перейти к значению и начать правку. Enter
            сохраняет, Esc отменяет. У Select кнопок нет: выбор сохраняется
            сразу.
          </p>
        </div>
      </section>

      <section>
        <h2 className={heading}>Положение кнопок</h2>
        <div className="grid grid-cols-3 gap-8">
          {(["right", "bottom", "top"] as const).map((b) => (
            <div key={b} className="flex flex-col gap-2">
              <span className={caption}>{b}</span>
              <InlineEditShadcn
                defaultValue="Text"
                buttons={b}
                aria-label={b}
              />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Text Area и значки</h2>
        <div className="grid grid-cols-2 gap-8">
          <InlineEditShadcn
            type="textarea"
            aria-label="Description"
            defaultValue="For athletes, high altitude produces two contradictory effects on performance"
            buttons="bottom"
          />
          <div className="flex flex-col gap-2">
            <InlineEditShadcn defaultValue="With status dot" status="#00bb5b" />
            <InlineEditShadcn defaultValue="" placeholder="Empty value" />
            <InlineEditShadcn defaultValue="Disabled" disabled />
          </div>
        </div>
        <p className={`${caption} mt-2`}>
          В Text Area Ctrl / Cmd + Enter сохраняет, обычный Enter переносит
          строку.
        </p>
      </section>
    </main>
  )
}
