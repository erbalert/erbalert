import { Settings } from "lucide-react"

import reorderIcon from "@/assets/figma/reorder.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  PopoverCloseShadcn,
  PopoverContentShadcn,
  PopoverShadcn,
  PopoverTriggerShadcn,
} from "@/components/ui/popover-shadcn"
import { SwitchShadcn } from "@/components/ui/switch-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"
const swap =
  "flex h-[200px] items-center justify-center rounded-[10px] border border-dashed border-field-border-hover bg-secondary/40 px-12 text-2xs font-medium tracking-[0.03em] text-muted-foreground"

const properties = ["Event Reference", "Address", "Charge Amount", "Date", "User", "Tags", "Status", "Owner"]

export function PopoverPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Popover</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Кнопки: on / off</h2>
        <div className="flex gap-4">
          <PopoverShadcn>
            <PopoverTriggerShadcn asChild>
              <ButtonShadcn variant="secondary">With buttons</ButtonShadcn>
            </PopoverTriggerShadcn>
            <PopoverContentShadcn
              title="Popover Header"
              className="w-[317px]"
              footer={
                <>
                  <PopoverCloseShadcn asChild>
                    <ButtonShadcn>Apply</ButtonShadcn>
                  </PopoverCloseShadcn>
                  <PopoverCloseShadcn asChild>
                    <ButtonShadcn variant="secondary">Cancel</ButtonShadcn>
                  </PopoverCloseShadcn>
                </>
              }
            >
              <div className={swap}>SWAP WITH YOUR COMPONENT</div>
            </PopoverContentShadcn>
          </PopoverShadcn>

          <PopoverShadcn>
            <PopoverTriggerShadcn asChild>
              <ButtonShadcn variant="secondary">Without buttons</ButtonShadcn>
            </PopoverTriggerShadcn>
            <PopoverContentShadcn title="Popover Header" className="w-[317px]">
              <div className={swap}>SWAP WITH YOUR COMPONENT</div>
            </PopoverContentShadcn>
          </PopoverShadcn>
        </div>
        <p className={`${caption} mt-3`}>Esc или клик снаружи закрывают. Фокус возвращается на кнопку.</p>
      </section>

      <section>
        <h2 className={heading}>Scroll: заголовок остаётся, получает тень</h2>
        <PopoverShadcn>
          <PopoverTriggerShadcn asChild>
            <ButtonShadcn variant="light" size="icon" aria-label="Properties">
              <Settings />
            </ButtonShadcn>
          </PopoverTriggerShadcn>
          <PopoverContentShadcn title="Properties for Main Table" className="max-h-[237px] w-[312px]">
            <div className="flex flex-col gap-3 pb-1">
              {properties.map((name) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="flex flex-1 items-start gap-1">
                    <img alt="" src={reorderIcon} className="size-5" />
                    <span className="flex-1 leading-5">{name}</span>
                  </div>
                  <SwitchShadcn size="sm" defaultChecked aria-label={name} />
                </div>
              ))}
            </div>
          </PopoverContentShadcn>
        </PopoverShadcn>
      </section>
    </main>
  )
}
