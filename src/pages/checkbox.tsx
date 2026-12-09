import { CheckboxShadcn } from "@/components/ui/checkbox-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const columns = [
  { title: "off", props: {} },
  { title: "on", props: { defaultChecked: true } },
  { title: "partly", props: { checked: "indeterminate" as const } },
]
const rows = [
  { name: "Idle", props: {} },
  { name: "Disabled", props: { disabled: true } },
  { name: "Error", props: { error: true } },
]

export function CheckboxPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Checkbox</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      {(["lg", "md", "sm"] as const).flatMap((size) =>
        (["square", "round"] as const).map((shape) => (
          <section key={size + shape}>
            <h2 className={heading}>
              size: {size} · shape: {shape}
            </h2>
            <div className="grid grid-cols-[90px_repeat(3,120px)] items-center gap-x-5 gap-y-4">
              <span />
              {columns.map((c) => (
                <span key={c.title} className={caption}>
                  {c.title}
                </span>
              ))}
              {rows.map((row) => (
                <div key={row.name} className="contents">
                  <span>{row.name}</span>
                  {columns.map((c) => (
                    <CheckboxShadcn key={c.title} size={size} shape={shape} label="Label" {...c.props} {...row.props} />
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))
      )}
      <p className={caption}>Hover: наведите курсор на значок или подпись.</p>
    </main>
  )
}
