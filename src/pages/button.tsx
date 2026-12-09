import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { Icon } from "@/components/playground/icon"

const variants = [
  { name: "primary", hover: "bg-primary-hover", active: "bg-primary-active" },
  { name: "secondary", hover: "bg-surface-hover", active: "bg-surface-active" },
  { name: "light", hover: "bg-overlay-hover", active: "bg-overlay-active" },
  { name: "text", hover: "text-primary-hover", active: "text-primary-active" },
  { name: "outline", hover: "bg-primary-subtle-hover", active: "bg-primary-subtle-active" },
] as const

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"
const row = "flex flex-wrap items-center gap-4"

export function ButtonPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Button</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Типы и состояния</h2>
        <div className="grid grid-cols-[100px_repeat(4,1fr)] items-center justify-items-start gap-y-4">
          {["variant", "Idle", "Hover", "Pressed", "Disabled"].map((title) => (
            <span key={title} className={caption}>
              {title}
            </span>
          ))}
          {variants.map(({ name, hover, active }) => (
            <div key={name} className="contents">
              <span>{name}</span>
              <ButtonShadcn variant={name}>Button</ButtonShadcn>
              <ButtonShadcn variant={name} className={hover}>
                Button
              </ButtonShadcn>
              <ButtonShadcn variant={name} className={active}>
                Button
              </ButtonShadcn>
              <ButtonShadcn variant={name} disabled>
                Button
              </ButtonShadcn>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Размеры: sm, md, lg</h2>
        <div className={row}>
          <ButtonShadcn size="sm">Button</ButtonShadcn>
          <ButtonShadcn size="md">Button</ButtonShadcn>
          <ButtonShadcn size="lg">Button</ButtonShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Загрузка (loading)</h2>
        <div className={row}>
          <ButtonShadcn loading size="sm">
            Saving
          </ButtonShadcn>
          <ButtonShadcn loading>Saving</ButtonShadcn>
          <ButtonShadcn loading size="lg">
            Saving
          </ButtonShadcn>
          <ButtonShadcn loading variant="secondary">
            Saving
          </ButtonShadcn>
          <ButtonShadcn loading variant="outline" tone="danger">
            Deleting
          </ButtonShadcn>
          <ButtonShadcn loading variant="light">
            Loading
          </ButtonShadcn>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Кнопка сохраняет ширину текста, не нажимается и сообщает aria-busy.</p>
      </section>

      <section>
        <h2 className={heading}>Цвета: default, danger, success</h2>
        <div className={row}>
          <ButtonShadcn>Save</ButtonShadcn>
          <ButtonShadcn tone="danger">Delete</ButtonShadcn>
          <ButtonShadcn tone="success">Checkout</ButtonShadcn>
          <ButtonShadcn variant="secondary">Cancel</ButtonShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Цвета для каждого типа (Hover и Pressed показаны классами)</h2>
        <div className="grid grid-cols-[100px_repeat(5,1fr)] items-center justify-items-start gap-y-3">
          {["variant", "default", "danger", "success", "neutral", "primary"].map((title) => (
            <span key={title} className={caption}>
              {title}
            </span>
          ))}
          {(["primary", "secondary", "outline", "light", "text"] as const).map((name) => (
            <div key={name} className="contents">
              <span>{name}</span>
              {(["default", "danger", "success", "neutral", "primary"] as const).map((tone) => (
                <ButtonShadcn key={tone} variant={name} tone={tone}>
                  Button
                </ButtonShadcn>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>С иконкой, только иконка, выпадающая</h2>
        <div className={row}>
          <ButtonShadcn variant="light">
            <Icon name="plus" />
            Button
          </ButtonShadcn>
          <ButtonShadcn variant="secondary" size="icon" aria-label="Add">
            <Icon name="plus" />
          </ButtonShadcn>
          <ButtonShadcn variant="light" size="icon" aria-label="Add">
            <Icon name="plus" />
          </ButtonShadcn>
          <ButtonShadcn variant="secondary">
            Button
            <Icon name="chevron-down" />
          </ButtonShadcn>
        </div>
      </section>
    </main>
  )
}
