import { InputShadcn } from "@/components/ui/input-shadcn"

const states = [
  { name: "Idle", props: {} },
  { name: "Disabled", props: { disabled: true } },
  { name: "Read only", props: { readOnly: true } },
  { name: "Error", props: { error: true } },
] as const

const columns = [
  { size: "md", value: "" },
  { size: "md", value: "Text" },
  { size: "sm", value: "" },
  { size: "sm", value: "Text" },
] as const

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

export function InputPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Input</h1>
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
                  <InputShadcn
                    key={size + value}
                    variant={variant}
                    size={size}
                    label="Label"
                    required
                    defaultValue={value}
                    {...props}
                  />
                ))}
              </div>
            ))}
          </div>
          <p className={`${caption} mt-3`}>Hover и Focus: наведите курсор и кликните по полю.</p>
        </section>
      ))}

      <section>
        <h2 className={heading}>Подсказка, единица, иконка</h2>
        <div className="grid grid-cols-3 gap-5">
          <InputShadcn label="Weight" postfix="kg" hint="Hint text" />
          <InputShadcn label="Email" error hint="Error text" defaultValue="name@" />
          <InputShadcn size="sm" placeholder="Без label" />
          <InputShadcn label="Cost" prefix="$" postfix="USD" defaultValue="999.999" />
          <InputShadcn label="Cost" prefix="$" postfix="USD" defaultValue="999.999" readOnly />
          <InputShadcn size="sm" prefix="$" defaultValue="Text" />
        </div>
      </section>

      <section>
        <h2 className={heading}>Тултип валидации</h2>
        <div className="flex flex-col gap-6">
          <InputShadcn containerClassName="w-[200px]" label="Name" required error errorTooltip="This field is required" />
          <InputShadcn
            containerClassName="w-[200px]"
            label="Name"
            required
            error
            defaultValue="123"
            errorTooltip={{ title: "Invalid Format", message: "Account number must be\n8 or 10 numeric characters" }}
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Наведите курсор на поле или перейдите в него Tab.</p>
      </section>

      <section>
        <h2 className={heading}>Кнопка очистки и пароль</h2>
        <div className="grid grid-cols-3 gap-5">
          <InputShadcn label="First Name" clearable defaultValue="Konstantin" />
          <InputShadcn label="Password" type="password" defaultValue="SuperStrong" />
          <InputShadcn label="Search" clearable size="sm" defaultValue="Query" />
        </div>
      </section>
    </main>
  )
}
