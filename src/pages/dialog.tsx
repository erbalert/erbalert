import { useState } from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { CheckboxShadcn } from "@/components/ui/checkbox-shadcn"
import {
  DialogCloseShadcn,
  DialogContentShadcn,
  DialogShadcn,
  DialogTriggerShadcn,
} from "@/components/ui/dialog-shadcn"

const heading = "mb-3 text-base font-semibold"
const swap =
  "flex h-8 items-center justify-center rounded-[10px] border border-dashed border-field-border-hover bg-secondary/40 px-12 text-2xs font-medium tracking-[0.03em] text-muted-foreground"

function Demo({
  label,
  title,
  description,
  icon,
  content,
  confirm,
  tone,
}: {
  label: string
  title: string
  description?: string
  icon?: boolean
  content?: React.ReactNode
  confirm: string
  tone?: "danger"
}) {
  return (
    <DialogShadcn>
      <DialogTriggerShadcn asChild>
        <ButtonShadcn variant="secondary">{label}</ButtonShadcn>
      </DialogTriggerShadcn>
      <DialogContentShadcn
        title={title}
        description={description}
        icon={icon}
        footer={
          <>
            <DialogCloseShadcn asChild>
              <ButtonShadcn tone={tone}>{confirm}</ButtonShadcn>
            </DialogCloseShadcn>
            <DialogCloseShadcn asChild>
              <ButtonShadcn variant="secondary">Cancel</ButtonShadcn>
            </DialogCloseShadcn>
          </>
        }
      >
        {content}
      </DialogContentShadcn>
    </DialogShadcn>
  )
}

export function DialogPage() {
  const [asked, setAsked] = useState(false)
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Dialog</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Варианты: иконка, описание, свой контент</h2>
        <div className="flex flex-wrap gap-3">
          <Demo
            label="Icon + description"
            title="Dialog Header"
            icon
            description="Physical space is often conceived in three linear dimensions, but physicists calling it spacetime."
            confirm="Apply"
          />
          <Demo
            label="Description"
            title="Dialog Header"
            description="Physical space is often conceived in three linear dimensions, but physicists calling it spacetime."
            confirm="Apply"
          />
          <Demo label="Only header" title="Are you sure you want to delete this item?" confirm="Delete" tone="danger" />
          <Demo
            label="Your content"
            title="Dialog Header"
            icon
            description="Physical space is often conceived in three linear dimensions."
            content={<div className={swap}>SWAP WITH YOUR COMPONENT</div>}
            confirm="Apply"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Esc и крестик закрывают. Клик по фону не закрывает. Фокус держится внутри и возвращается на кнопку.
        </p>
      </section>

      <section>
        <h2 className={heading}>Примеры из Figma</h2>
        <div className="flex flex-wrap gap-3">
          <Demo
            label="Action"
            title="Line Suspension"
            icon
            description="After suspending the line, EA will cancel the portability of the line automatically if no action is taken within 30 calendar days."
            confirm="Yes, Suspend"
          />
          <Demo
            label="Danger"
            title="Account Deletion"
            icon
            description="You are going to delete that person’s account. This action cannot be undone."
            confirm="Delete"
            tone="danger"
          />
          <Demo
            label="Question"
            title="Update eNB7101?"
            description="Refetence configuration of entire network element “eNB7101” will be updated according to the active configuration."
            confirm="Yes, Update"
          />
          <Demo
            label="With checkbox"
            title="Turn on Caret Browsing"
            description="This adds a cursor on Text so you can select text with your keyboard."
            content={
              <label className="flex items-center gap-2">
                <CheckboxShadcn checked={asked} onCheckedChange={(v) => setAsked(v === true)} />
                Don’t ask me again
              </label>
            }
            confirm="Turn on"
          />
        </div>
      </section>
    </main>
  )
}
