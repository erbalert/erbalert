import * as React from "react"
import { cn } from "cn"
import { Popover as PopoverPrimitive } from "radix-ui"

import closeIcon from "@/assets/figma/popover-close.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"

/*
 * Netcracker X 2.0 Popover (page 34. Popover, node 55371:373214).
 * A white panel, 10px radius, popover shadow. Header: title (13px semibold) and a close button, 12px above and below, 16px at the sides.
 * The body has 16px at the sides and the bottom. footer (usually Apply and Cancel, 8px apart) sits 16px under the body.
 * Behaviour: opens under the trigger with a 4px gap (Radix flips it above when there is no room), Esc and a click outside
 * close it, the focus returns to the trigger. Scroll: when the content is taller than the room, only the body scrolls,
 * the header stays and gets a shadow once the content is scrolled under it. The scrollbar is 4px, #D5DCE3, 4px from the edge.
 * Width comes from the content: set it with className (Figma examples use 268, 312 and 608).
 */
function PopoverShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTriggerShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchorShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverCloseShadcn(props: React.ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

type PopoverContentShadcnProps = Omit<React.ComponentProps<typeof PopoverPrimitive.Content>, "title"> & {
  title?: React.ReactNode
  /** Show the close button in the header. */
  closable?: boolean
  /** Buttons under the body, for example Apply and Cancel. */
  footer?: React.ReactNode
}

function PopoverContentShadcn({
  className,
  title,
  closable = true,
  footer,
  children,
  sideOffset = 4,
  align = "start",
  collisionPadding = 8,
  ...props
}: PopoverContentShadcnProps) {
  const [scrolled, setScrolled] = React.useState(false)
  const hasHeader = title != null || closable

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        sideOffset={sideOffset}
        align={align}
        collisionPadding={collisionPadding}
        aria-label={typeof title === "string" ? title : undefined}
        className={cn(
          "z-50 flex max-h-(--radix-popover-content-available-height) w-max flex-col overflow-hidden rounded-[10px] bg-card text-sm text-card-foreground shadow-popover outline-none",
          className
        )}
        {...props}
      >
        {hasHeader && (
          <div
            data-slot="popover-header"
            data-scrolled={scrolled || undefined}
            className="relative z-10 flex shrink-0 items-center gap-4 bg-card px-4 py-3 transition-shadow data-scrolled:shadow-[0_1px_3px_rgba(0,0,0,0.15),0_0.5px_0.25px_rgba(0,0,0,0.07)]"
          >
            <div className="min-w-0 flex-1 font-semibold">{title}</div>
            {closable && (
              <PopoverPrimitive.Close asChild>
                <ButtonShadcn variant="light" size="icon-xs" aria-label="Close">
                  <img alt="" src={closeIcon} className="size-5" />
                </ButtonShadcn>
              </PopoverPrimitive.Close>
            )}
          </div>
        )}
        <div
          data-slot="popover-body"
          onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
          className={cn("nc-scrollbar min-h-0 flex-1 overflow-y-auto px-4", footer ? "pb-0" : "pb-4", !hasHeader && "pt-4")}
        >
          {children}
        </div>
        {footer && (
          <div data-slot="popover-footer" className="flex shrink-0 gap-2 px-4 pt-4 pb-4">
            {footer}
          </div>
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export {
  PopoverShadcn,
  PopoverTriggerShadcn,
  PopoverAnchorShadcn,
  PopoverCloseShadcn,
  PopoverContentShadcn,
}
