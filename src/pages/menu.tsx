import { useState } from "react"
import { LayoutGrid, Receipt, Ticket, User } from "lucide-react"

import { MenuShadcn, type MenuItem } from "@/components/ui/menu-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex gap-10 overflow-x-auto rounded-lg bg-secondary/60 p-6"

const items: MenuItem[] = [
  { value: "overview", label: "Overview", icon: <LayoutGrid /> },
  { value: "billing", label: "Billing Accounts", icon: <Receipt /> },
  { value: "contracts", label: "Contracts", icon: <User /> },
  { value: "tickets", label: "Tickets", icon: <Ticket /> },
]

function Demo({ height = 300, ...props }: Partial<React.ComponentProps<typeof MenuShadcn>> & { height?: number }) {
  const [value, setValue] = useState("overview")
  return (
    <div style={{ height }} className="shrink-0">
      <MenuShadcn items={items} value={value} onValueChange={setValue} {...props} />
    </div>
  )
}

export function MenuPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Menu</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Развёрнутое и свёрнутое</h2>
        <div className={box}>
          <Demo />
          <Demo defaultCollapsed />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Tab фокусирует пункт, стрелки вверх и вниз двигают фокус, Enter и Space открывают. Свёрнутое меню показывает названия в подсказках.
        </p>
      </section>

      <section>
        <h2 className={heading}>Кнопка Back</h2>
        <div className={box}>
          <Demo onBack={() => {}} height={340} />
        </div>
      </section>

      <section>
        <h2 className={heading}>Маленький экран: поверх страницы, закрывается само</h2>
        <div className={`${box} relative`}>
          <Demo overlay />
          <div className="flex-1 rounded-lg bg-card p-4 text-muted-foreground">Содержимое страницы. Меню открывается кнопкой Expand и закрывается после выбора, клика вне меню и Esc.</div>
        </div>
      </section>

      <section>
        <h2 className={heading}>Много пунктов: список прокручивается, Collapse остаётся внизу</h2>
        <div className={box}>
          <div className="h-[260px] shrink-0">
            <MenuShadcn
              items={Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: `Menu Item ${i + 1}`, icon: <LayoutGrid /> }))}
              value="0"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
