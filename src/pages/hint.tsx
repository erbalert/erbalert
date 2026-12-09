import type { ComponentProps } from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { HintContentShadcn, HintShadcn, HintTriggerShadcn } from "@/components/ui/hint-shadcn"
import infoIcon from "@/assets/figma/info.svg"

const heading = "mb-3 text-base font-semibold"
const swap =
  "flex h-8 w-[288px] items-center justify-center rounded-[10px] border border-dashed border-field-border-hover bg-secondary/40 px-12 text-2xs font-medium tracking-[0.03em] text-muted-foreground"

type Side = NonNullable<ComponentProps<typeof HintContentShadcn>["side"]>
type Align = NonNullable<ComponentProps<typeof HintContentShadcn>["align"]>

/** Always open, so all positions can be compared at once. */
function Static({ side, align, title }: { side: Side; align: Align; title?: string }) {
  return (
    <div className="flex h-[210px] items-center justify-center">
      <HintShadcn open>
        <HintTriggerShadcn asChild>
          <ButtonShadcn variant="secondary" size="icon" aria-label="Info" tabIndex={-1}>
            <img alt="" src={infoIcon} className="size-5" />
          </ButtonShadcn>
        </HintTriggerShadcn>
        <HintContentShadcn side={side} align={align} title={title} avoidCollisions={false} onOpenAutoFocus={(e) => e.preventDefault()} onInteractOutside={(e) => e.preventDefault()}>
          {title ? "Hint text" : "Hint without title"}
        </HintContentShadcn>
      </HintShadcn>
    </div>
  )
}

export function HintPage() {
  const sides: Side[] = ["bottom", "top", "right", "left"]
  const aligns: Align[] = ["start", "center", "end"]
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Hint</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Живые примеры (клик по иконке)</h2>
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Remaining Limit</span>
            <span className="ml-8">AED 90.00</span>
            <HintShadcn>
              <HintTriggerShadcn asChild>
                <button type="button" aria-label="Limit calculation" className="rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring">
                  <img alt="" src={infoIcon} className="size-5" />
                </button>
              </HintTriggerShadcn>
              <HintContentShadcn title="Limit Calculation" align="start">
                <div className="grid grid-cols-[auto_auto] gap-x-6 text-xs">
                  <span className="text-muted-foreground">Limit Amount</span>
                  <span>AED 100.00</span>
                  <span className="text-muted-foreground">Spended Limit</span>
                  <span>AED 10.00</span>
                  <span className="text-muted-foreground">Remaining Limit</span>
                  <span>AED 90.00</span>
                </div>
              </HintContentShadcn>
            </HintShadcn>
          </div>
          <HintShadcn>
            <HintTriggerShadcn asChild>
              <button type="button" aria-label="Discount" className="rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring">
                <img alt="" src={infoIcon} className="size-5" />
              </button>
            </HintTriggerShadcn>
            <HintContentShadcn side="right">
              {"Discount for the International\ncommunications 25%"}
            </HintContentShadcn>
          </HintShadcn>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Esc, крестик и клик снаружи закрывают. Переносы строк берутся из текста.</p>
      </section>

      <section>
        <h2 className={heading}>Сторона × позиция (start = Left, center = Middle, end = Right)</h2>
        <div className="grid grid-cols-3 gap-x-4 gap-y-2 rounded-lg bg-secondary/60 p-4">
          {sides.flatMap((side) =>
            aligns.map((align) => (
              <div key={side + align}>
                <div className="text-xs text-muted-foreground">
                  {side} / {align}
                </div>
                <Static side={side} align={align} title="Title" />
              </div>
            ))
          )}
        </div>
      </section>

      <section>
        <h2 className={heading}>Без заголовка, со своим контентом</h2>
        <div className="grid grid-cols-2 gap-4 rounded-lg bg-secondary/60 p-4">
          <Static side="bottom" align="center" />
          <div className="flex h-[210px] items-center justify-center">
            <HintShadcn open>
              <HintTriggerShadcn asChild>
                <ButtonShadcn variant="secondary" size="icon" aria-label="Info" tabIndex={-1}>
                  <img alt="" src={infoIcon} className="size-5" />
                </ButtonShadcn>
              </HintTriggerShadcn>
              <HintContentShadcn title="Title" avoidCollisions={false} onInteractOutside={(e) => e.preventDefault()}>
                <div className={swap}>SWAP WITH YOUR COMPONENT</div>
              </HintContentShadcn>
            </HintShadcn>
          </div>
        </div>
      </section>
    </main>
  )
}
