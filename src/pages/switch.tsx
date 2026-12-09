import { SwitchShadcn } from "@/components/ui/switch-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

export function SwitchPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Switch</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Размеры и состояния</h2>
        <div className="grid grid-cols-[90px_repeat(4,140px)] items-center gap-x-5 gap-y-4">
          <span />
          {["md · off", "md · on", "sm · off", "sm · on"].map((title) => (
            <span key={title} className={caption}>
              {title}
            </span>
          ))}
          {[
            { name: "Idle", props: {} },
            { name: "Disabled", props: { disabled: true } },
          ].map(({ name, props }) => (
            <div key={name} className="contents">
              <span>{name}</span>
              <SwitchShadcn label="Label" {...props} />
              <SwitchShadcn label="Label" defaultChecked {...props} />
              <SwitchShadcn size="sm" label="Label" {...props} />
              <SwitchShadcn size="sm" label="Label" defaultChecked {...props} />
            </div>
          ))}
        </div>
        <p className={`${caption} mt-3`}>Hover: наведите курсор на переключатель или подпись.</p>
      </section>

      <section>
        <h2 className={heading}>Без подписи</h2>
        <div className="flex gap-4">
          <SwitchShadcn aria-label="Off" />
          <SwitchShadcn aria-label="On" defaultChecked />
        </div>
      </section>
    </main>
  )
}
