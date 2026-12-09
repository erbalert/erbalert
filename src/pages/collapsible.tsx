import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  CollapsibleContentShadcn,
  CollapsibleShadcn,
  CollapsibleTriggerShadcn,
} from "@/components/ui/collapsible-shadcn"

export function CollapsiblePage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 p-8 text-sm">
      <h1 className="text-base font-semibold">Collapsible</h1>
      <p className="text-xs text-muted-foreground">Поведение без своего вида: стили задаёт место использования.</p>
      <CollapsibleShadcn defaultOpen className="flex flex-col gap-2">
        <CollapsibleTriggerShadcn asChild>
          <ButtonShadcn variant="secondary" className="w-fit">
            Показать или скрыть
          </ButtonShadcn>
        </CollapsibleTriggerShadcn>
        <CollapsibleContentShadcn>Скрываемое содержимое.</CollapsibleContentShadcn>
      </CollapsibleShadcn>
    </main>
  )
}
