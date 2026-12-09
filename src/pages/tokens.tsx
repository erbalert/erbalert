import primitives from "@/styles/tokens/primitives.css?raw"
import semantic from "@/styles/tokens/semantic.css?raw"
import components from "@/styles/tokens/components.css?raw"

/** Reads declarations from the token files, so the page cannot drift from them. */
function tokens(css: string) {
  return [...css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => ({
    name,
    value,
  }))
}

const colorGroups = [
  { title: "1. Базовые", items: tokens(primitives) },
  { title: "2. Смысловые", items: tokens(semantic) },
  { title: "3. Компонентные", items: tokens(components) },
]

const type = [
  { size: "text-2xs", spec: "11 / 14", weights: ["font-normal", "font-medium"] },
  { size: "text-xs", spec: "12 / 16", weights: ["font-normal", "font-medium", "font-semibold"], numeric: true },
  { size: "text-sm", spec: "13 / 20", weights: ["font-normal", "font-medium", "font-semibold"], numeric: true },
  { size: "text-base", spec: "15 / 22", weights: ["font-normal", "font-medium", "font-semibold"], numeric: true },
  { size: "text-lg", spec: "18 / 28", weights: ["font-normal", "font-medium", "font-semibold"] },
  { size: "text-xl", spec: "20 / 28", weights: ["font-normal", "font-medium", "font-semibold"] },
  { size: "text-2xl", spec: "24 / 32", weights: ["font-normal", "font-semibold"] },
  { size: "text-3xl", spec: "32 / 40", weights: ["font-normal", "font-semibold"] },
]

const spaces = [0, 4, 8, 12, 16, 20, 24, 32]

const radii = [
  { name: "rounded-sm", spec: "3", className: "rounded-sm" },
  { name: "rounded-md", spec: "6", className: "rounded-md" },
  { name: "rounded-lg", spec: "8", className: "rounded-lg" },
  { name: "rounded-xl", spec: "10", className: "rounded-xl" },
]

const shadows = [
  { name: "shadow-control", className: "shadow-control" },
  { name: "shadow-card", className: "shadow-card" },
  { name: "shadow-raised", className: "shadow-raised" },
]

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

export function TokensPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Токены дизайн-системы</h1>
      </header>

      {colorGroups.map((group) => (
        <section key={group.title}>
          <h2 className={heading}>Цвета. {group.title}</h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3">
            {group.items.map(({ name, value }) => (
              <li key={name} className="flex items-center gap-3">
                <span
                  className="size-10 shrink-0 rounded-full border"
                  style={{ background: `var(${name})` }}
                />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{name}</span>
                  <span className={`${caption} block truncate`}>{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section>
        <h2 className={heading}>Типографика</h2>
        {type.map((item) => (
          <div key={item.size} className="flex items-baseline gap-4 border-b py-3">
            <span className={`${caption} w-40 shrink-0`}>
              {item.size} · {item.spec}
            </span>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1">
              {item.weights.map((weight) => (
                <span key={weight} className={`${item.size} ${weight}`}>
                  AaLlIiGg 01369
                </span>
              ))}
              {item.numeric && <span className={`${item.size} numeric`}>0123456789</span>}
            </div>
          </div>
        ))}
        <p className="flex items-baseline gap-4 py-3">
          <span className={`${caption} w-40 shrink-0`}>font-mono · Roboto Mono</span>
          <span className="font-mono">const city_id = 15</span>
        </p>
      </section>

      <section>
        <h2 className={heading}>Отступы</h2>
        {spaces.map((px) => (
          <div key={px} className="flex items-center gap-4 py-1">
            <span className={`${caption} numeric w-40 shrink-0`}>
              {px}px · p-{px / 4}
            </span>
            <span className="h-4 bg-primary" style={{ width: `var(--space-${px})` }} />
          </div>
        ))}
      </section>

      <section>
        <h2 className={heading}>Скругления</h2>
        <div className="flex gap-6">
          {radii.map((item) => (
            <div key={item.name} className="flex flex-col items-center gap-2">
              <span className={`size-16 border bg-secondary ${item.className}`} />
              <span className={caption}>
                {item.name} · {item.spec}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Тени</h2>
        <div className="flex gap-6">
          {shadows.map((item) => (
            <div key={item.name} className={`rounded-xl bg-card px-8 py-6 ${item.className}`}>
              {item.name}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
