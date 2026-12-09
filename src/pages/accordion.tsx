import {
  AccordionContentShadcn,
  AccordionItemShadcn,
  AccordionShadcn,
  AccordionTriggerShadcn,
} from "@/components/ui/accordion-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "grid grid-cols-1 gap-8 rounded-lg bg-secondary/60 p-6 sm:grid-cols-2"
const text =
  "Marketing and Commerce Cloud attracts and drives customer loyalty by leveraging artificial intelligence to anticipate customer needs."

function Demo({ ...props }: Partial<React.ComponentProps<typeof AccordionShadcn>> & Record<string, unknown>) {
  return (
    <div className="w-[260px] bg-card p-0">
      <AccordionShadcn type="single" defaultValue="a" {...(props as object)}>
        {["a", "b", "c"].map((v) => (
          <AccordionItemShadcn key={v} value={v}>
            <AccordionTriggerShadcn>Title</AccordionTriggerShadcn>
            <AccordionContentShadcn>{text}</AccordionContentShadcn>
          </AccordionItemShadcn>
        ))}
      </AccordionShadcn>
    </div>
  )
}

export function AccordionPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Accordion</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Размеры и шеврон</h2>
        <div className={box}>
          {(["sm", "md", "lg"] as const).flatMap((size) =>
            (["left", "right"] as const).map((chevron) => (
              <div key={size + chevron}>
                <div className="mb-2 text-xs text-muted-foreground">
                  {size} / {chevron}
                </div>
                <Demo size={size} chevron={chevron} />
              </div>
            ))
          )}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Tab идёт к заголовку, Enter или Space открывает, стрелки вверх и вниз ходят между заголовками.</p>
      </section>

      <section>
        <h2 className={heading}>Separated и несколько открытых</h2>
        <div className={box}>
          <div>
            <div className="mb-2 text-xs text-muted-foreground">separated, single</div>
            <Demo separated chevron="left" />
          </div>
          <div>
            <div className="mb-2 text-xs text-muted-foreground">multiple</div>
            <div className="w-[260px] bg-card">
              <AccordionShadcn type="multiple" defaultValue={["a", "b"]} separated>
                {["a", "b", "c"].map((v) => (
                  <AccordionItemShadcn key={v} value={v}>
                    <AccordionTriggerShadcn>Title</AccordionTriggerShadcn>
                    <AccordionContentShadcn>{text}</AccordionContentShadcn>
                  </AccordionItemShadcn>
                ))}
              </AccordionShadcn>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
