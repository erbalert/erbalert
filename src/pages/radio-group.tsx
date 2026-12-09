import { RadioGroupItemShadcn, RadioGroupShadcn } from "@/components/ui/radio-group-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

export function RadioGroupPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Radio</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      {(["md", "sm"] as const).map((size) => (
        <section key={size}>
          <h2 className={heading}>size: {size}</h2>
          <div className="grid grid-cols-[90px_repeat(2,140px)] items-start gap-x-5 gap-y-4">
            <span />
            <span className={caption}>off</span>
            <span className={caption}>on</span>
            {[
              { name: "Idle", props: {} },
              { name: "Disabled", props: { disabled: true } },
              { name: "Error", props: { error: true } },
            ].map((row) => (
              <div key={row.name} className="contents">
                <span>{row.name}</span>
                <RadioGroupShadcn>
                  <RadioGroupItemShadcn value="a" size={size} label="Label" {...row.props} />
                </RadioGroupShadcn>
                <RadioGroupShadcn defaultValue="a">
                  <RadioGroupItemShadcn value="a" size={size} label="Label" {...row.props} />
                </RadioGroupShadcn>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className={heading}>Группа</h2>
        <RadioGroupShadcn defaultValue="inter">
          {["Nina Gore", "Inter", "Roboto", "Open Sans"].map((name) => (
            <RadioGroupItemShadcn key={name} value={name.toLowerCase()} label={name} />
          ))}
        </RadioGroupShadcn>
      </section>
      <section>
        <h2 className={heading}>Ошибка группы</h2>
        <RadioGroupShadcn error="Please select an option">
          {["Noto Sans", "Inter", "Roboto", "Open Sans"].map((name) => (
            <RadioGroupItemShadcn key={name} value={name} label={name} />
          ))}
        </RadioGroupShadcn>
      </section>
    </main>
  )
}
