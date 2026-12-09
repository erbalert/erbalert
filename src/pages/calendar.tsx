import { useState } from "react"

import {
  CalendarShadcn,
  type CalendarPreset,
} from "@/components/ui/calendar-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "rounded-lg bg-secondary/60 p-6"
const d = (n: number) => {
  const x = new Date()
  return new Date(x.getFullYear(), x.getMonth(), x.getDate() + n)
}
const presets: CalendarPreset[] = [
  { label: "Today", value: d(0) },
  { label: "Yesterday", value: d(-1) },
  { label: "Last Week", value: d(-7) },
  { label: "Last Month", value: d(-30) },
  { label: "Last Year", value: d(-365) },
]

export function CalendarPage() {
  const [single, setSingle] = useState<Date | null>(null)
  const [range, setRange] = useState<[Date | null, Date | null]>([null, null])
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Calendar</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      <section>
        <h2 className={heading}>Одна дата и с быстрым выбором</h2>
        <div className={`${box} flex flex-wrap items-start gap-6`}>
          <CalendarShadcn
            value={single}
            onValueChange={(v) => setSingle(v as Date)}
          />
          <CalendarShadcn presets={presets} />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Выбрано: {single ? single.toDateString() : "ничего"}. Стрелки двигают
          день, PageUp и PageDown месяц, клик по названию открывает месяцы и
          годы.
        </p>
      </section>
      <section>
        <h2 className={heading}>Диапазон, два месяца</h2>
        <div className={box}>
          <CalendarShadcn
            mode="range"
            months={2}
            presets={presets.slice(0, 1)}
            value={range}
            onValueChange={(v) => setRange(v as [Date, Date])}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Выбрано: {range[0]?.toDateString() ?? "—"} →{" "}
          {range[1]?.toDateString() ?? "—"}. Если конец раньше начала, даты
          меняются местами.
        </p>
      </section>
    </main>
  )
}
