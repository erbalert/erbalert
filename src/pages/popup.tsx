import { useState } from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { PopupCloseShadcn, PopupContentShadcn, PopupShadcn, PopupTriggerShadcn } from "@/components/ui/popup-shadcn"

const heading = "mb-3 text-base font-semibold"
const swap =
  "flex h-[340px] items-center justify-center rounded-[10px] border border-dashed border-field-border-hover bg-secondary/40 px-12 text-2xs font-medium tracking-[0.03em] text-muted-foreground"

function Basic({ label, back, third, confirm }: { label: string; back?: boolean; third?: boolean; confirm?: boolean }) {
  const [asking, setAsking] = useState(false)
  return (
    <PopupShadcn onOpenChange={(open) => !open && setAsking(false)}>
      <PopupTriggerShadcn asChild>
        <ButtonShadcn variant="secondary">{label}</ButtonShadcn>
      </PopupTriggerShadcn>
      <PopupContentShadcn
        title="Header Name"
        onBack={back ? () => {} : undefined}
        extraAction={third ? <ButtonShadcn variant="secondary">Button</ButtonShadcn> : undefined}
        footer={
          <>
            <ButtonShadcn onClick={() => confirm && setAsking(true)}>Button</ButtonShadcn>
            {!back && (
              <PopupCloseShadcn asChild>
                <ButtonShadcn variant="secondary">Cancel</ButtonShadcn>
              </PopupCloseShadcn>
            )}
          </>
        }
        confirmation={
          asking
            ? {
                title: "Dialog Header",
                description: "Physical space is often conceived in three linear dimensions, but physicists calling it spacetime.",
                onDismiss: () => setAsking(false),
                footer: (
                  <>
                    <PopupCloseShadcn asChild>
                      <ButtonShadcn>Button</ButtonShadcn>
                    </PopupCloseShadcn>
                    <ButtonShadcn variant="secondary" onClick={() => setAsking(false)}>
                      Cancel
                    </ButtonShadcn>
                  </>
                ),
              }
            : null
        }
      >
        <div className={swap}>SWAP WITH YOUR COMPONENT</div>
      </PopupContentShadcn>
    </PopupShadcn>
  )
}

export function PopupPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Popup</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      <section>
        <h2 className={heading}>Варианты</h2>
        <div className="flex flex-wrap gap-3">
          <Basic label="Basic" />
          <Basic label="Back button" back />
          <Basic label="3rd button" third />
          <Basic label="Confirmation" confirm />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Esc и крестик закрывают, клик по фону нет. В Confirmation нажми Button: тёмная панель закрывает низ попапа, Esc закрывает только её.
        </p>
      </section>
    </main>
  )
}
