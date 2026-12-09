import { useState } from "react"
import { Square } from "lucide-react"

import { HeaderBannerShadcn, HeaderShadcn, type HeaderTab } from "@/components/ui/header-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "flex flex-col gap-4 overflow-hidden rounded-lg bg-secondary/60 p-6"
const user = { initials: "AS" }

function makeTabs(n: number): HeaderTab[] {
  return Array.from({ length: n }, (_, i) => ({
    value: `t${i + 1}`,
    label: i === 0 ? "Header Tab Name" : `Header Tab Name ${i + 1}`,
    icon: <Square />,
    actions: i === 0 ? [{ label: "Duplicate", onSelect: () => {} }, { label: "Rename", onSelect: () => {} }] : undefined,
    tooltip: i === 1 ? "Header Tab Name 2 (Ctrl+2)" : undefined,
  }))
}

function WithTabs({ count, banner }: { count: number; banner?: boolean }) {
  const [tabs, setTabs] = useState(() => makeTabs(count))
  const [value, setValue] = useState("t1")
  const [home, setHome] = useState(false)
  return (
    <div>
      {banner && <HeaderBannerShadcn>This notification takes over the top of an interface to show general notifications for the product or system</HeaderBannerShadcn>}
      <HeaderShadcn
        tabs={tabs}
        value={home ? undefined : value}
        onValueChange={(v) => {
          setHome(false)
          setValue(v)
        }}
        onTabClose={(v) => setTabs((t) => t.filter((x) => x.value !== v))}
        onNewTab={() => setTabs((t) => [...t, { value: `n${t.length}-${Date.now()}`, label: "New tab", icon: <Square /> }])}
        onHome={() => setHome(true)}
        homeActive={home}
        notificationBadge
        user={user}
      />
    </div>
  )
}

export function HeaderPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Header</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>С вкладками</h2>
        <div className={box}>
          <WithTabs count={2} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Tab идёт к вкладке, потом к её крестику, потом к следующей. На первой вкладке есть меню действий: Enter, Space или стрелка вниз. У второй есть подсказка.
        </p>
      </section>

      <section>
        <h2 className={heading}>Много вкладок: прокрутка и кнопка «…»</h2>
        <div className={`${box} max-w-[760px]`}>
          <WithTabs count={8} />
        </div>
      </section>

      <section>
        <h2 className={heading}>Simple и Your content</h2>
        <div className={box}>
          <HeaderShadcn title="Tool Name" user={user} />
          <HeaderShadcn user={user} notificationBadge>
            SWAP WITH YOUR COMPONENT
          </HeaderShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Уведомление над шапкой</h2>
        <div className={box}>
          <WithTabs count={2} banner />
          {(["info", "error", "success", "warning"] as const).map((type) => (
            <HeaderBannerShadcn key={type} type={type}>
              This notification takes over the top of an interface to show general notifications
            </HeaderBannerShadcn>
          ))}
        </div>
      </section>
    </main>
  )
}
