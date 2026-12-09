import {
  SelectContentShadcn,
  SelectItemShadcn,
  SelectShadcn,
  SelectTriggerShadcn,
} from "@/components/ui/select-shadcn"

const states = [
  { name: "Idle", props: {} },
  { name: "Disabled", props: { disabled: true } },
  { name: "Error", props: { error: true } },
] as const

const columns = [
  { size: "md", value: undefined },
  { size: "md", value: "jane" },
  { size: "sm", value: undefined },
  { size: "sm", value: "jane" },
] as const

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

function Items() {
  return (
    <SelectContentShadcn>
      <SelectItemShadcn value="lucy">Lucy</SelectItemShadcn>
      <SelectItemShadcn value="jane">Jane</SelectItemShadcn>
      <SelectItemShadcn value="bob">Bob</SelectItemShadcn>
    </SelectContentShadcn>
  )
}

export function SelectPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Select</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      {(["filled", "outline"] as const).map((variant) => (
        <section key={variant}>
          <h2 className={heading}>variant: {variant}</h2>
          <div className="grid grid-cols-[90px_repeat(4,200px)] items-center gap-x-5 gap-y-4">
            <span />
            {columns.map(({ size, value }) => (
              <span key={size + value} className={caption}>
                {size} · {value ? "со значением" : "пусто"}
              </span>
            ))}
            {states.map(({ name, props }) => (
              <div key={name} className="contents">
                <span>{name}</span>
                {columns.map(({ size, value }) => (
                  <SelectShadcn key={size + value} defaultValue={value}>
                    <SelectTriggerShadcn variant={variant} size={size} label="Label" required {...props} />
                    <Items />
                  </SelectShadcn>
                ))}
              </div>
            ))}
          </div>
          <p className={`${caption} mt-3`}>Hover, Focus и список: наведите, кликните по полю.</p>
        </section>
      ))}

      <section>
        <h2 className={heading}>Подсказка</h2>
        <div className="grid grid-cols-2 gap-5">
          <SelectShadcn>
            <SelectTriggerShadcn label="Assignee" hint="Hint text" />
            <Items />
          </SelectShadcn>
          <SelectShadcn defaultValue="bob">
            <SelectTriggerShadcn label="Assignee" error hint="Error text" />
            <Items />
          </SelectShadcn>
        </div>
      </section>
    </main>
  )
}
