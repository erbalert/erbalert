import { useState } from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { BottomPanelShadcn, ContextPanelShadcn, SidePanelShadcn } from "@/components/ui/panel-shadcn"

const heading = "mb-3 text-base font-semibold"
const lorem = "For athletes, high altitude produces two contradictory effects on performance. For explosive events the reduction in atmospheric pressure means there is less resistance."

const buttons = (
  <>
    <ButtonShadcn className="min-w-[100px]">Button</ButtonShadcn>
    <ButtonShadcn variant="secondary" className="min-w-[100px]">
      Cancel
    </ButtonShadcn>
  </>
)

export function PanelPage() {
  const [context, setContext] = useState(true)
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Side, Bottom и Context Panel</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Side Panel (400px, не блокирует страницу; modal блокирует)</h2>
        <div className="flex flex-wrap gap-3">
          <SidePanelShadcn side="right" title="Side Panel Header" footer={buttons} trigger={<ButtonShadcn variant="secondary">Справа</ButtonShadcn>}>
            {lorem}
          </SidePanelShadcn>
          <SidePanelShadcn side="left" title="Side Panel Header" footer={buttons} trigger={<ButtonShadcn variant="secondary">Слева</ButtonShadcn>}>
            {lorem}
          </SidePanelShadcn>
          <SidePanelShadcn modal title="Modal Side Panel" footer={buttons} trigger={<ButtonShadcn variant="secondary">Modal</ButtonShadcn>}>
            {lorem}
          </SidePanelShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Bottom Panel</h2>
        <div className="flex flex-wrap gap-3">
          <BottomPanelShadcn title="Bottom Panel Header" footer={buttons} trigger={<ButtonShadcn variant="secondary">Снизу</ButtonShadcn>}>
            {lorem} {lorem}
          </BottomPanelShadcn>
          <BottomPanelShadcn separator title="With separator" footer={buttons} trigger={<ButtonShadcn variant="secondary">С разделителем</ButtonShadcn>}>
            {lorem}
          </BottomPanelShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Context Panel (272px)</h2>
        <div className="flex flex-wrap items-start gap-6 rounded-lg bg-secondary/60 p-6">
          {context ? (
            <ContextPanelShadcn
              title="Waiting for completion of ‘Create LAN IP Range in RI’ ID 12312491-20391-230..."
              onClose={() => setContext(false)}
              footer={
                <>
                  <ButtonShadcn variant="secondary">Button</ButtonShadcn>
                  <ButtonShadcn variant="secondary">Button</ButtonShadcn>
                </>
              }
            >
              {lorem}
            </ContextPanelShadcn>
          ) : (
            <ButtonShadcn onClick={() => setContext(true)}>Показать</ButtonShadcn>
          )}
          <ContextPanelShadcn title="Without buttons" separator={false}>
            {lorem}
          </ContextPanelShadcn>
        </div>
      </section>
    </main>
  )
}
