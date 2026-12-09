import { useState } from "react"

import { DatePickerShadcn } from "@/components/ui/date-picker-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-wrap items-start gap-6 rounded-lg bg-secondary/60 p-6"

export function DatePickerPage() {
  const [date, setDate] = useState<Date | null>(null)
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Date Picker</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      <section>
        <h2 className={heading}>Filled и outline, md и sm</h2>
        <div className={box}>
          <DatePickerShadcn
            value={date}
            onValueChange={(v) => setDate(v as Date | null)}
          />
          <DatePickerShadcn variant="outline" />
          <DatePickerShadcn size="sm" label="Date" />
          <DatePickerShadcn size="sm" variant="outline" label="Date" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Выбрано: {date ? date.toDateString() : "ничего"}. Календарь
          открывается по клику; Tab, ввод цифр с маской, стрелки вверх и вниз
          меняют день, Enter подтверждает.
        </p>
      </section>
      <section>
        <h2 className={heading}>Диапазон, ошибка, disabled</h2>
        <div className={box}>
          <DatePickerShadcn range label="Period" />
          <DatePickerShadcn error hint="Date is required" label="Error" />
          <DatePickerShadcn disabled label="Disabled" />
        </div>
      </section>
    </main>
  )
}
