import { ScrollAreaShadcn } from "@/components/ui/scroll-area-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const lines = Array.from(
  { length: 14 },
  (_, i) => `Line ${i + 1}: some text to make the box scroll`
)

export function ScrollbarPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Scrollbar</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Размеры и стили</h2>
        <div className="grid grid-cols-4 gap-6">
          {(
            [
              ["md", "default", "bg-card"],
              ["sm", "default", "bg-card"],
              ["md", "transparent", "bg-field-filled"],
              ["sm", "transparent", "bg-field-filled"],
            ] as const
          ).map(([size, style, bg]) => (
            <div key={size + style} className="flex flex-col gap-2">
              <span className={caption}>
                {size} · {style}
              </span>
              <ScrollAreaShadcn
                size={size}
                scrollbarStyle={style}
                className={`h-40 rounded-md border border-border p-2 ${bg}`}
              >
                {lines.map((l) => (
                  <p key={l} className="py-0.5">
                    {l}
                  </p>
                ))}
              </ScrollAreaShadcn>
            </div>
          ))}
        </div>
        <p className={`${caption} mt-2`}>
          md: ползунок 6px, для страниц. sm: 4px, для компонентов и списков.
          transparent: когда цвет полосы совпадает с фоном.
        </p>
      </section>

      <section>
        <h2 className={heading}>Горизонтальная</h2>
        <ScrollAreaShadcn
          orientation="horizontal"
          className="max-w-[420px] rounded-md border border-border bg-card p-2 pb-3 whitespace-nowrap"
        >
          {lines.join("  ·  ")}
        </ScrollAreaShadcn>
      </section>
    </main>
  )
}
