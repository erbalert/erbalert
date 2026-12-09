import { CounterShadcn } from "@/components/ui/counter-shadcn"

export function CounterPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Counter</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      {(["filled", "outline"] as const).map((variant) => (
        <section key={variant}>
          <h2 className="mb-3 text-base font-semibold">variant: {variant}</h2>
          <div className="grid grid-cols-[60px_repeat(2,160px)] items-center gap-x-6 gap-y-4">
            {(["md", "lg", "sm"] as const).map((size) => (
              <div key={size} className="contents">
                <span>{size}</span>
                <CounterShadcn variant={variant} size={size} label="Label" defaultValue={23} />
                <CounterShadcn variant={variant} size={size} label="Label" defaultValue={23} disabled />
              </div>
            ))}
            <span>hint</span>
            <CounterShadcn variant={variant} label="Label" defaultValue={5} min={0} max={10} hint="От 0 до 10" />
          </div>
        </section>
      ))}
    </main>
  )
}
