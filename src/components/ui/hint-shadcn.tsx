import * as React from "react"
import { cn } from "cn"
import { Popover as PopoverPrimitive } from "radix-ui"

import closeIcon from "@/assets/figma/popover-close.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"

/*
 * Netcracker X 2.0 Hint (page 36. Hint, component set 57773:552139): "white large tooltip" for explaining something, for example a new feature
 * or a big warning. White body, radius 5, padding 8 top, 12 sides and bottom, the same shadow and 18x8 tip as the Tooltip.
 * An optional title (13px semibold) and your content, 8px apart, and a close button on the right (12px gap).
 * The tip sits on the side that faces the element: side (top, bottom, left, right) and align (start = Left, center = Middle, end = Right).
 * Rule from Figma: 8px between the element and the hint. Use a line break in text where you need the next line.
 * Behaviour: it opens on a click on the element (Figma examples show a click on an info icon), the close button, Esc and a click outside close it.
 */
function HintShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="hint" {...props} />
}

function HintTriggerShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="hint-trigger" {...props} />
}

function HintAnchorShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="hint-anchor" {...props} />
}

type HintContentShadcnProps = Omit<React.ComponentProps<typeof PopoverPrimitive.Content>, "title"> & {
  title?: React.ReactNode
}

function HintContentShadcn({
  className,
  title,
  children,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  arrowPadding = 8,
  collisionPadding = 8,
  ...props
}: HintContentShadcnProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="hint-content"
        side={side}
        align={align}
        sideOffset={sideOffset}
        arrowPadding={arrowPadding}
        collisionPadding={collisionPadding}
        aria-label={typeof title === "string" ? title : undefined}
        className={cn(
          "z-50 flex w-max max-w-[345px] items-start gap-3 rounded-[5px] bg-card px-3 pt-2 pb-3 text-sm whitespace-pre-line text-card-foreground outline-none [filter:drop-shadow(0_0_1px_rgba(0,0,0,0.2))_drop-shadow(0_6px_10px_rgba(0,0,0,0.15))]",
          className
        )}
        {...props}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {title && <div className="font-semibold text-foreground">{title}</div>}
          <div className={cn(!title && "pt-0.5")}>{children}</div>
        </div>
        <PopoverPrimitive.Close asChild>
          <ButtonShadcn variant="light" size="icon-xs" aria-label="Close" className="shrink-0">
            <img alt="" src={closeIcon} className="size-5" />
          </ButtonShadcn>
        </PopoverPrimitive.Close>
        <PopoverPrimitive.Arrow asChild width={18} height={8}>
          <svg viewBox="0 0 18 8" className="fill-card">
            <path d="M0 0L18 0C14 0 11 8 9 8C7 8 4 0 0 0Z" />
          </svg>
        </PopoverPrimitive.Arrow>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export { HintShadcn, HintTriggerShadcn, HintAnchorShadcn, HintContentShadcn }
