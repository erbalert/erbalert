import { Volume1, Volume2 } from "lucide-react"

import { SliderShadcn } from "@/components/ui/slider-shadcn"

const marks = [0, 25, 50, 75, 100]

export function SliderPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Slider</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      {[
        { name: "Idle", props: {} },
        { name: "Disabled", props: { disabled: true } },
      ].map((row) => (
        <section key={row.name}>
          <h2 className="mb-10 text-base font-semibold">{row.name}</h2>
          <div className="grid grid-cols-3 gap-x-10 gap-y-14">
            <SliderShadcn defaultValue={[60]} {...row.props} />
            <SliderShadcn defaultValue={[60]} marks={marks} {...row.props} />
            <SliderShadcn defaultValue={[8]} max={24} marks={[0, 8, 16, 24]} {...row.props} />
            <SliderShadcn defaultValue={[20, 70]} {...row.props} />
            <SliderShadcn defaultValue={[20, 70]} marks={marks} {...row.props} />
            <SliderShadcn defaultValue={[4, 18]} max={24} marks={[0, 8, 16, 24]} {...row.props} />
          </div>
        </section>
      ))}
      <section>
        <h2 className="mb-10 text-base font-semibold">Иконки и формат подсказки</h2>
        <div className="flex gap-10">
          <SliderShadcn defaultValue={[80]} startIcon={<Volume1 />} endIcon={<Volume2 />} formatValue={(v) => `${v}%`} />
          <SliderShadcn defaultValue={[80]} disabled startIcon={<Volume1 />} endIcon={<Volume2 />} />
        </div>
      </section>
      <p className="text-xs text-muted-foreground">Подсказка со значением появляется при наведении на ползунок.</p>
    </main>
  )
}
