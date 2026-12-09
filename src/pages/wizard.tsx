import { useState } from "react"
import { Package, Receipt, ShoppingCart, Truck } from "lucide-react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { WizardShadcn, type WizardStep } from "@/components/ui/wizard-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-8 rounded-lg bg-secondary/60 p-6"

const base: WizardStep[] = [
  { value: "cart", label: "Shopping Cart", icon: <ShoppingCart /> },
  { value: "delivery", label: "Delivery Address", icon: <Truck /> },
  { value: "payment", label: "Payment Method", icon: <Receipt /> },
  { value: "preview", label: "Preview Order", icon: <Package /> },
]

function Live(props: Partial<React.ComponentProps<typeof WizardShadcn>> & { steps?: WizardStep[]; start?: string }) {
  const { steps = base, start = "delivery", ...rest } = props
  const [value, setValue] = useState(start)
  return <WizardShadcn steps={steps} value={value} onValueChange={setValue} {...rest} />
}

function Flow() {
  const [i, setI] = useState(0)
  const steps = Array.from({ length: 7 }, (_, n) => ({ value: String(n), label: "Step Name" }))
  return (
    <div className="flex h-[380px] overflow-hidden rounded-lg bg-card shadow-popover">
      <div className="w-[140px] shrink-0 border-r border-border p-4">
        <WizardShadcn orientation="vertical" steps={steps} value={String(i)} onValueChange={(v) => setI(Number(v))} />
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex-1 p-4 text-sm font-medium">Delivery Address</div>
        <div className="flex justify-end gap-2 border-t border-border p-4">
          <ButtonShadcn variant="outline" size="sm" disabled={i === 0} onClick={() => setI(i - 1)}>
            Back
          </ButtonShadcn>
          <ButtonShadcn size="sm" disabled={i === 6} onClick={() => setI(i + 1)}>
            Next
          </ButtonShadcn>
        </div>
      </div>
    </div>
  )
}

export function WizardPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Wizard</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Тип: числа, иконки, точки</h2>
        <div className={box}>
          <Live type="number" />
          <Live type="icon" />
          <Live type="dot" />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">По умолчанию кликаются только пройденные шаги и текущий. Tab ходит по ним, Enter открывает.</p>
      </section>

      <section>
        <h2 className={heading}>Все шаги доступны (Available) и описание</h2>
        <div className={box}>
          <Live available steps={base.map((s) => ({ ...s, description: "This is a description" }))} start="cart" />
        </div>
      </section>

      <section>
        <h2 className={heading}>Загрузка и ошибка</h2>
        <div className={box}>
          <Live steps={base.map((s, i) => (i === 1 ? { ...s, status: "loading" as const } : s))} type="icon" />
          <Live steps={base.map((s, i) => (i === 2 ? { ...s, status: "error" as const } : s))} start="payment" type="icon" />
        </div>
      </section>

      <section>
        <h2 className={heading}>Слева, много шагов</h2>
        <div className="rounded-lg bg-secondary/60 p-6">
          <Flow />
        </div>
      </section>
    </main>
  )
}
