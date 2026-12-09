import { useState } from "react"

import { DateTimePickerShadcn } from "@/components/ui/date-time-picker-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-wrap items-start gap-6 rounded-lg bg-secondary/60 p-6"

export function DateTimePickerPage() {
  const [value, setValue] = useState<Date | null>(new Date(2024, 5, 12, 9, 41))
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Date&Time Picker</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      <section>
        <h2 className={heading}>Filled и outline, md и sm</h2>
        <div className={box}>
          <DateTimePickerShadcn value={value} onValueChange={setValue} />
          <DateTimePickerShadcn variant="outline" />
          <DateTimePickerShadcn size="sm" />
          <DateTimePickerShadcn size="sm" variant="outline" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Значение: {value ? value.toString().slice(0, 21) : "пусто"}. Клик
          открывает календарь с полем времени; день выбирается и фокус уходит во
          время; Enter подтверждает.
        </p>
      </section>
      <section>
        <h2 className={heading}>Обязательное, ошибка, disabled</h2>
        <div className={box}>
          <DateTimePickerShadcn required />
          <DateTimePickerShadcn required error hint="This field is required" />
          <DateTimePickerShadcn disabled />
        </div>
      </section>
    </main>
  )
}
