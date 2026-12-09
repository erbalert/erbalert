import { Bell, Filter } from "lucide-react"

import { BadgeAnchorShadcn, BadgeShadcn } from "@/components/ui/badge-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-wrap items-center gap-10 rounded-lg bg-secondary/60 p-6"
const tile = <span className="block size-6 rounded-md bg-[#dedede]" />
const colors = ["blue", "green", "red", "yellow", "grey"] as const

export function BadgePage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Badge</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Размеры и цвета</h2>
        <div className="flex flex-col gap-6 rounded-lg bg-secondary/60 p-6">
          {(["md", "sm", "xs"] as const).map((size) => (
            <div key={size} className="flex items-center gap-10">
              <span className="w-12 text-xs text-muted-foreground">{size}</span>
              {colors.map((color) => (
                <BadgeAnchorShadcn key={color} size={size} badge={<BadgeShadcn color={color} size={size} count={5} />}>
                  {tile}
                </BadgeAnchorShadcn>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Число, 99+, ноль</h2>
        <div className={box}>
          <BadgeShadcn count={5} />
          <BadgeShadcn count={88} color="grey" />
          <BadgeShadcn count={100} color="red" />
          <BadgeShadcn count={1250} max={999} color="green" />
          <BadgeShadcn count={0} showZero color="yellow" />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Ноль по умолчанию скрыт, showZero его показывает. Выше max пишется «99+».</p>
      </section>

      <section>
        <h2 className={heading}>Примеры</h2>
        <div className={box}>
          {[
            ["14", "Tasks", <BadgeShadcn key="b" color="green" size="sm" count={10} />],
            ["5", "Mails", <BadgeShadcn key="b" color="yellow" size="sm" count={1} />],
            ["202", "Requests", <BadgeShadcn key="b" color="red" size="sm" count={100} />],
          ].map(([n, label, badge]) => (
            <BadgeAnchorShadcn key={label as string} size="sm" badge={badge} className="[&>span:last-child]:-right-2 [&>span:last-child]:-top-2">
              <span className="flex w-[60px] flex-col items-center rounded-md bg-card py-2 shadow-card">
                <span className="text-lg font-semibold">{n}</span>
                <span className="text-2xs">{label}</span>
              </span>
            </BadgeAnchorShadcn>
          ))}
          <BadgeAnchorShadcn badge={<BadgeShadcn size="sm" count={5} />} size="sm">
            <Filter className="size-5" />
          </BadgeAnchorShadcn>
          <BadgeAnchorShadcn badge={<BadgeShadcn size="xs" />} size="xs">
            <Filter className="size-5" />
          </BadgeAnchorShadcn>
          <BadgeAnchorShadcn badge={<BadgeShadcn size="sm" color="red" count={3} />} size="sm">
            <Bell className="size-5" />
          </BadgeAnchorShadcn>
          <BadgeAnchorShadcn badge={<BadgeShadcn size="xs" color="red" />} size="xs">
            <Bell className="size-5" />
          </BadgeAnchorShadcn>
        </div>
      </section>
    </main>
  )
}
