import { useState } from "react"

import { TimePickerShadcn } from "@/components/ui/time-picker-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-wrap items-start gap-6 rounded-lg bg-secondary/60 p-6"
const slots = Array.from(
  { length: 48 },
  (_, i) =>
    `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`
)

export function TimePickerPage() {
  const [time, setTime] = useState("10:23")
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Time Picker</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      <section>
        <h2 className={heading}>24 ч и 12 ч, filled и outline, md и sm</h2>
        <div className={box}>
          <TimePickerShadcn label="Time" value={time} onValueChange={setTime} />
          <TimePickerShadcn label="Time" variant="outline" />
          <TimePickerShadcn label="Time" size="sm" />
          <TimePickerShadcn label="Time" format="12h" />
          <TimePickerShadcn
            label="Time"
            format="12h"
            variant="outline"
            size="sm"
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Значение: {time || "пусто"} (всегда 24 ч). Вводите цифры, двоеточие
          ставится само. Часы больше 23 (или 12) и минуты больше 59 дают ошибку.
        </p>
      </section>
      <section>
        <h2 className={heading}>
          Ошибка, обязательное поле, disabled, с подсказками
        </h2>
        <div className={box}>
          <TimePickerShadcn
            label="Time"
            required
            error
            hint="This field is required"
          />
          <TimePickerShadcn label="Time" disabled />
          <TimePickerShadcn label="With suggestions" suggestions={slots} />
        </div>
      </section>
    </main>
  )
}
