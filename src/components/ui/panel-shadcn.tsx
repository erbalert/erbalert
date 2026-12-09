import * as React from "react"
import { cn } from "cn"
import { Dialog as DialogPrimitive } from "radix-ui"

import closeIcon from "@/assets/figma/popover-close.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"

/*
 * Netcracker X 2.0 panels (pages 38. Context Panel and 39. Side & Bottom Panel).
 * SidePanelShadcn: appears at the left or right edge, 400px wide (Figma "1. Side Panel"), white, shadow. The content area has 24px side padding;
 * the header is 15/22 semibold with a close button (16px above and below), the buttons at the bottom are 100px min and 8px apart, 24px below.
 * It can always be closed (that is the difference from a Split Panel). By default it does not block the page (no backdrop, the page stays usable);
 * `modal` adds a backdrop and traps the focus, like a modal window. Esc and the close button close it.
 * BottomPanelShadcn: the same at the bottom of the screen, full width, for more content. Not modal (unlike a popup). Header with 24px side padding,
 * 20px above and below; buttons row 16px above and below. `separator` draws a line under the header.
 * ContextPanelShadcn: details and actions of the selected object. 272px wide card (it cannot be resized), radius 10, padding 16 / 12,
 * opens at the top right corner of the screen over the content. Header is up to 3 lines (about 80 characters), a tooltip shows the full title.
 * Buttons stack vertically, full width.
 */
function PanelClose({ label = "Close" }: { label?: string }) {
  return (
    <DialogPrimitive.Close asChild>
      <ButtonShadcn variant="light" size="icon-xs" aria-label={label}>
        <img alt="" src={closeIcon} className="size-5" />
      </ButtonShadcn>
    </DialogPrimitive.Close>
  )
}

type EdgePanelProps = Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> & {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title: React.ReactNode
  /** Buttons at the bottom. */
  footer?: React.ReactNode
  /** Backdrop, focus trap, a click outside closes (a modal window). */
  modal?: boolean
  /** Line under the header. */
  separator?: boolean
  trigger?: React.ReactNode
}

function EdgePanel({
  open,
  defaultOpen,
  onOpenChange,
  title,
  footer,
  modal = false,
  separator = false,
  trigger,
  side,
  className,
  children,
  onInteractOutside,
  ...props
}: EdgePanelProps & { side: "left" | "right" | "bottom" }) {
  const bottom = side === "bottom"
  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} modal={modal}>
      {trigger && <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        {modal && (
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[rgba(53,60,78,0.4)] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        )}
        <DialogPrimitive.Content
          data-slot={bottom ? "bottom-panel" : "side-panel"}
          data-side={side}
          aria-describedby={undefined}
          onInteractOutside={(event) => {
            if (!modal) event.preventDefault()
            onInteractOutside?.(event)
          }}
          className={cn(
            "fixed z-50 flex flex-col bg-card text-sm text-card-foreground shadow-popover outline-none",
            bottom ? "inset-x-0 bottom-0 max-h-[80vh]" : "inset-y-0 w-[400px] max-w-full",
            side === "left" && "left-0 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:animate-in data-[state=open]:slide-in-from-left",
            side === "right" && "right-0 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right",
            bottom && "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom",
            className
          )}
          {...props}
        >
          <div className={cn("flex min-h-0 flex-1 flex-col", bottom ? "px-6" : "px-6")}>
            <div className={cn("flex items-start gap-2", bottom ? "py-5" : "pt-6 pb-4", separator && "border-b border-border")}>
              <DialogPrimitive.Title className={cn("min-w-0 flex-1 py-px text-base font-semibold", bottom && "py-0")}>{title}</DialogPrimitive.Title>
              <PanelClose />
            </div>
            <div className="nc-scrollbar min-h-0 flex-1 overflow-y-auto py-2">{children}</div>
          </div>
          {footer && <div className={cn("flex gap-2 px-6", bottom ? "py-4" : "pt-4 pb-6")}>{footer}</div>}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function SidePanelShadcn({ side = "right", ...props }: EdgePanelProps & { side?: "left" | "right" }) {
  return <EdgePanel side={side} {...props} />
}

function BottomPanelShadcn(props: EdgePanelProps) {
  return <EdgePanel side="bottom" {...props} />
}

type ContextPanelShadcnProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  onClose?: () => void
  /** Line under the header and between content and buttons. */
  separator?: boolean
  /** Buttons at the bottom, stacked. */
  footer?: React.ReactNode
}

function ContextPanelShadcn({ title, onClose, separator = true, footer, className, children, ...props }: ContextPanelShadcnProps) {
  return (
    <div
      role="complementary"
      aria-label={typeof title === "string" ? title : undefined}
      data-slot="context-panel"
      className={cn("flex w-[272px] flex-col gap-2 rounded-[10px] bg-card px-4 pt-3 pb-4 text-sm text-card-foreground shadow-popover", className)}
      {...props}
    >
      <div className={cn("flex items-start gap-1 pb-1", separator && "border-b border-border pb-2")}>
        <div title={typeof title === "string" ? title : undefined} className="line-clamp-3 min-w-0 flex-1 py-px text-base font-semibold break-words">
          {title}
        </div>
        {onClose && (
          <ButtonShadcn variant="light" size="icon-xs" aria-label="Close" onClick={onClose}>
            <img alt="" src={closeIcon} className="size-5" />
          </ButtonShadcn>
        )}
      </div>
      {children && <div className={cn(separator && footer && "border-b border-border pb-2")}>{children}</div>}
      {footer && <div className="flex flex-col gap-2 [&>button]:w-full">{footer}</div>}
    </div>
  )
}

export { SidePanelShadcn, BottomPanelShadcn, ContextPanelShadcn }
