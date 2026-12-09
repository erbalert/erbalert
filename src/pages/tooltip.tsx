import * as React from "react"
import { Copy, Pencil, Trash2 } from "lucide-react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  TooltipContentShadcn,
  TooltipShadcn,
  TooltipTriggerShadcn,
} from "@/components/ui/tooltip-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

type Content = React.ComponentProps<typeof TooltipContentShadcn>

/** A tooltip that stays open, so every variant can be seen at once. */
function Open({ label = "Tooltip", ...props }: Content & { label?: string }) {
  return (
    <TooltipShadcn open>
      <TooltipTriggerShadcn asChild>
        <span className="inline-block h-8 w-16 rounded-md border border-dashed border-border" />
      </TooltipTriggerShadcn>
      <TooltipContentShadcn avoidCollisions={false} {...props}>
        {label}
      </TooltipContentShadcn>
    </TooltipShadcn>
  )
}

function Cell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className={caption}>{title}</span>
      <div className="flex h-40 items-center justify-center rounded-lg bg-muted/40">{children}</div>
    </div>
  )
}

export function TooltipPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Tooltip</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Тип</h2>
        <div className="grid grid-cols-3 gap-4">
          <Cell title="Default"><Open side="left" /></Cell>
          <Cell title="Error"><Open side="left" variant="error" /></Cell>
          <Cell title="Dark"><Open side="left" variant="dark" /></Cell>
        </div>
      </section>

      <section>
        <h2 className={heading}>Title и Pointer</h2>
        <div className="grid grid-cols-3 gap-4">
          <Cell title="Title on"><Open side="left" title="Title" /></Cell>
          <Cell title="Title on · error"><Open side="left" variant="error" title="Title" /></Cell>
          <Cell title="Pointer off"><Open pointer={false} side="left" /></Cell>
        </div>
      </section>

      <section>
        <h2 className={heading}>Direction и Position</h2>
        <p className={`${caption} mb-3`}>side: top ↓, bottom ↑, left →, right ←. align: start (Left / Up), center (Middle), end (Right / Down).</p>
        <div className="grid grid-cols-3 gap-4">
          {(["top", "bottom"] as const).flatMap((side) =>
            (["start", "center", "end"] as const).map((align) => (
              <Cell key={side + align} title={`side ${side} · align ${align}`}>
                <Open side={side} align={align} title="Title" />
              </Cell>
            ))
          )}
          {(["left", "right"] as const).flatMap((side) =>
            (["start", "center", "end"] as const).map((align) => (
              <Cell key={side + align} title={`side ${side} · align ${align}`}>
                <Open side={side} align={align} title="Title" />
              </Cell>
            ))
          )}
        </div>
      </section>

      <section>
        <h2 className={heading}>Для иконок-кнопок</h2>
        <div className="flex gap-2">
          {[
            { label: "Edit", icon: <Pencil /> },
            { label: "Copy", icon: <Copy /> },
            { label: "Delete", icon: <Trash2 /> },
          ].map(({ label, icon }) => (
            <TooltipShadcn key={label}>
              <TooltipTriggerShadcn asChild>
                <ButtonShadcn variant="light" size="icon" aria-label={label}>
                  {icon}
                </ButtonShadcn>
              </TooltipTriggerShadcn>
              <TooltipContentShadcn>{label}</TooltipContentShadcn>
            </TooltipShadcn>
          ))}
        </div>
        <p className={`${caption} mt-3`}>Наведите курсор или перейдите Tab. Esc закрывает.</p>
      </section>

      <section>
        <h2 className={heading}>Text extend: полный текст без указателя</h2>
        <TooltipShadcn>
          <TooltipTriggerShadcn asChild>
            <p className="w-[320px] cursor-default truncate text-base">Speed Problems: Internet Speed Drops Under 10mbs at Saturday Night</p>
          </TooltipTriggerShadcn>
          <TooltipContentShadcn pointer={false} side="bottom" align="center" sideOffset={4}>
            {"Speed Problems: Internet Speed Drops Under\n10mbs at Saturday Night Repeats Again and Again"}
          </TooltipContentShadcn>
        </TooltipShadcn>
        <p className={`${caption} mt-3`}>Перенос строки только там, где он есть в тексте.</p>
      </section>
    </main>
  )
}
