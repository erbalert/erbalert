import { useState } from "react"
import { Tag } from "lucide-react"

import { ChipShadcn } from "@/components/ui/chip-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-4 rounded-lg bg-secondary/60 p-6"
const colors = ["gray", "blue", "green", "red", "yellow"] as const
const sizes = ["xs", "sm", "md", "lg"] as const

function Removable() {
  const [tags, setTags] = useState(["INC-20200410-0001", "Noise Problems", "Mobile K175", "Fixed Internet"])
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <ChipShadcn key={t} color="blue" onRemove={() => setTags((x) => x.filter((v) => v !== t))} removeLabel={`Remove ${t}`}>
          {t}
        </ChipShadcn>
      ))}
      {tags.length === 0 && <span className="text-xs text-muted-foreground">Все удалены, обнови страницу.</span>}
    </div>
  )
}

export function ChipPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Chips</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      {(["default", "bold"] as const).map((type) => (
        <section key={type}>
          <h2 className={heading}>Тип {type}: размеры и цвета</h2>
          <div className={box}>
            {sizes.map((size) => (
              <div key={size} className="flex items-center gap-3">
                <span className="w-8 text-xs text-muted-foreground">{size}</span>
                {colors.map((color) => (
                  <ChipShadcn key={color} size={size} color={color} type={type}>
                    Chips
                  </ChipShadcn>
                ))}
                <ChipShadcn size={size} type={type} color="blue" leftIcon={<Tag />}>
                  Left
                </ChipShadcn>
                <ChipShadcn size={size} type={type} color="green" leftIcon={<Tag />} rightIcon={<Tag />}>
                  Both
                </ChipShadcn>
                <ChipShadcn size={size} type={type} color="gray" leftIcon={<Tag />} aria-label="Tag" />
              </div>
            ))}
          </div>
        </section>
      ))}

      <section>
        <h2 className={heading}>Редактируемые и нередактируемые</h2>
        <div className={box}>
          <Removable />
          <div className="flex gap-2">
            <ChipShadcn color="green">Non-editable, hover нет</ChipShadcn>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Крестик появляется при наведении и фокусе. Tab идёт к крестику, Enter удаляет, Delete или Backspace на чипе тоже.</p>
      </section>
    </main>
  )
}
