import * as React from "react"
import { Box } from "lucide-react"

import { SegmentedItemShadcn, SegmentedShadcn } from "@/components/ui/segmented-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"
const sizes = ["sm", "md", "lg"] as const

function Text({ count = 3, ...props }: React.ComponentProps<typeof SegmentedShadcn> & { count?: number }) {
  const labels = ["One", "Two", "Three", "Four", "Five"].slice(0, count)
  return (
    <SegmentedShadcn defaultValue="One" {...props}>
      {labels.map((label) => (
        <SegmentedItemShadcn key={label} value={label}>
          {label}
        </SegmentedItemShadcn>
      ))}
    </SegmentedShadcn>
  )
}

function Icons(props: React.ComponentProps<typeof SegmentedShadcn>) {
  return (
    <SegmentedShadcn defaultValue="1" {...props}>
      {["1", "2", "3"].map((value) => (
        <SegmentedItemShadcn key={value} value={value} aria-label={`View ${value}`}>
          <Box />
        </SegmentedItemShadcn>
      ))}
    </SegmentedShadcn>
  )
}

export function SegmentedPage() {
  const [period, setPeriod] = React.useState("Daily")
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Segmented</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Размер и тип</h2>
        <div className="grid grid-cols-[90px_auto_auto] items-center gap-x-8 gap-y-4">
          <span />
          <span className={caption}>Text</span>
          <span className={caption}>Icon</span>
          {sizes.map((size) => (
            <div key={size} className="contents">
              <span>{size}</span>
              <div><Text size={size} /></div>
              <div><Icons size={size} /></div>
            </div>
          ))}
        </div>
        <p className={`${caption} mt-3`}>Hover: наведите курсор на неактивный сегмент. Фокус: Tab, затем стрелки.</p>
      </section>

      <section>
        <h2 className={heading}>Количество сегментов</h2>
        <div className="flex flex-wrap items-center gap-6">
          {[2, 3, 4, 5].map((count) => (
            <Text key={count} count={count} />
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Fill container</h2>
        <div className="flex w-[420px] flex-col gap-4">
          <Text fill />
          <Icons fill />
        </div>
      </section>

      <section>
        <h2 className={heading}>Disabled</h2>
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col gap-3">
            <span className={caption}>All component</span>
            <Text disabled />
            <Icons disabled />
          </div>
          <div className="flex flex-col gap-3">
            <span className={caption}>One segment</span>
            <SegmentedShadcn defaultValue="Daily">
              <SegmentedItemShadcn value="Daily">Daily</SegmentedItemShadcn>
              <SegmentedItemShadcn value="Monthly">Monthly</SegmentedItemShadcn>
              <SegmentedItemShadcn value="Yearly" disabled>Yearly</SegmentedItemShadcn>
            </SegmentedShadcn>
            <SegmentedShadcn defaultValue="1">
              <SegmentedItemShadcn value="1" aria-label="View 1"><Box /></SegmentedItemShadcn>
              <SegmentedItemShadcn value="2" aria-label="View 2"><Box /></SegmentedItemShadcn>
              <SegmentedItemShadcn value="3" aria-label="View 3" disabled><Box /></SegmentedItemShadcn>
            </SegmentedShadcn>
          </div>
        </div>
      </section>

      <section>
        <h2 className={heading}>Управляемый</h2>
        <SegmentedShadcn value={period} onValueChange={setPeriod}>
          {["Daily", "Monthly", "Yearly"].map((value) => (
            <SegmentedItemShadcn key={value} value={value}>
              {value}
            </SegmentedItemShadcn>
          ))}
        </SegmentedShadcn>
        <p className={`${caption} mt-3`}>Выбрано: {period}</p>
      </section>
    </main>
  )
}
