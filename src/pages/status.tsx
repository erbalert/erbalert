import { StatusShadcn } from "@/components/ui/status-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-4 rounded-lg bg-secondary/60 p-6"
const rows = [
  ["blue", "Open", "Начальные статусы"],
  ["violet", "Processing", "Системные: меняются сами"],
  ["green", "Completed", "Основной положительный цикл"],
  ["yellow", "Financial Approval Pending", "Ждёт пользователя"],
  ["red", "Failed", "Необратимая ошибка"],
  ["grey", "Cancelled", "Нейтральное, неактивное"],
] as const

export function StatusPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Status</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Размеры и цвета</h2>
        <div className={box}>
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="flex items-center gap-3">
              <span className="w-8 text-xs text-muted-foreground">{size}</span>
              {rows.map(([color]) => (
                <StatusShadcn key={color} size={size} color={color}>
                  Status
                </StatusShadcn>
              ))}
              {rows.slice(0, 3).map(([color]) => (
                <StatusShadcn key={color} size={size} color={color} info="Пояснение к статусу">
                  Status
                </StatusShadcn>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Иконка «i» открывает подсказку при наведении и фокусе (Tab).</p>
      </section>

      <section>
        <h2 className={heading}>Как выбрать цвет</h2>
        <div className={box}>
          {rows.map(([color, label, rule]) => (
            <div key={color} className="flex items-center gap-4">
              <span className="w-56">
                <StatusShadcn color={color}>{label}</StatusShadcn>
              </span>
              <span className="text-xs text-muted-foreground">{rule}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
