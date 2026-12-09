import * as React from "react"
import { cn } from "cn"
import { Dialog as DialogPrimitive } from "radix-ui"

import arrowLeft from "@/assets/figma/arrow-left.svg"
import closeIcon from "@/assets/figma/popover-close.svg"
import warningIcon from "@/assets/figma/popup-warning.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"

/*
 * Netcracker X 2.0 Popup (page 32. Popup, node 36625:3732): a modal window for a form or a task, bigger than Dialog.
 * Card 440px wide (change it with className), radius 10, 24px at the sides. Header 16px above and below, title 15px semibold,
 * close button, optional Back button on the left (blue, with an arrow). Then your content. The button row has 24px above and below:
 * the main pair (Button, Cancel; 8px apart) on the left and an optional third button on the right.
 * Confirmation: a dark panel (black 86%) slides over the bottom of the popup with a warning icon, title, description,
 * optional content and its own buttons. When Back is shown, leave Cancel out of the footer, as Figma hides it.
 * Behaviour (Radix): focus stays inside, Esc and the close button close it, focus returns to the trigger, the page does not scroll.
 * A click on the backdrop does not close it. While the confirmation is open, Esc closes only the confirmation.
 * Wizard Popup (page 32, 02. Wizard Popup) comes with the Wizard component.
 */
function PopupShadcn(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="popup" {...props} />
}

function PopupTriggerShadcn(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="popup-trigger" {...props} />
}

function PopupCloseShadcn(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="popup-close" {...props} />
}

type PopupConfirmation = {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: boolean
  content?: React.ReactNode
  /** Buttons of the confirmation, for example Yes and Cancel. */
  footer?: React.ReactNode
  /** Called on Esc while the confirmation is open. */
  onDismiss?: () => void
}

type PopupContentShadcnProps = Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> & {
  title: React.ReactNode
  /** Main buttons (Button, Cancel). */
  footer?: React.ReactNode
  /** Third button on the right of the footer. */
  extraAction?: React.ReactNode
  /** Shows the Back button. */
  onBack?: () => void
  backLabel?: string
  /** Shows the dark confirmation panel over the bottom. */
  confirmation?: PopupConfirmation | null
  dismissOnOverlay?: boolean
}

function PopupContentShadcn({
  className,
  title,
  footer,
  extraAction,
  onBack,
  backLabel = "Back",
  confirmation,
  dismissOnOverlay = false,
  children,
  onInteractOutside,
  onEscapeKeyDown,
  ...props
}: PopupContentShadcnProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="popup-overlay"
        className="fixed inset-0 z-50 bg-[rgba(53,60,78,0.4)] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
      />
      <DialogPrimitive.Content
        data-slot="popup-content"
        aria-describedby={undefined}
        onInteractOutside={(event) => {
          if (!dismissOnOverlay) event.preventDefault()
          onInteractOutside?.(event)
        }}
        onEscapeKeyDown={(event) => {
          if (confirmation) {
            event.preventDefault()
            confirmation.onDismiss?.()
          }
          onEscapeKeyDown?.(event)
        }}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100vh-32px)] w-[440px] max-w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[10px] bg-card px-6 text-sm text-card-foreground shadow-popup outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          className
        )}
        {...props}
      >
        <div className="flex shrink-0 items-start gap-4 py-4">
          {onBack && (
            <ButtonShadcn variant="text" onClick={onBack}>
              <img alt="" src={arrowLeft} className="size-5" />
              {backLabel}
            </ButtonShadcn>
          )}
          <div className="flex min-w-0 flex-1 items-start gap-2 py-1">
            <DialogPrimitive.Title className="min-w-0 flex-1 py-px text-base font-semibold text-foreground">
              {title}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <ButtonShadcn variant="light" size="icon-xs" aria-label="Close">
                <img alt="" src={closeIcon} className="size-5" />
              </ButtonShadcn>
            </DialogPrimitive.Close>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {(footer || extraAction) && (
          <div className="flex shrink-0 items-center gap-10 py-6">
            <div className="flex gap-2">{footer}</div>
            {extraAction && <div className="flex flex-1 justify-end">{extraAction}</div>}
          </div>
        )}
        {confirmation && (
          <div
            data-slot="popup-confirmation"
            role="alertdialog"
            aria-label={typeof confirmation.title === "string" ? confirmation.title : undefined}
            className="absolute inset-x-0 bottom-0 flex items-start gap-4 rounded-b-[10px] bg-black/86 p-6 text-white animate-in fade-in-0 slide-in-from-bottom-2"
          >
            {confirmation.icon !== false && <img alt="" src={warningIcon} className="size-14 shrink-0" />}
            <div className="flex min-w-0 flex-1 flex-col gap-6">
              <div className="flex flex-col gap-1">
                <div className="text-base font-semibold">{confirmation.title}</div>
                {confirmation.description && <div className="text-border">{confirmation.description}</div>}
              </div>
              {confirmation.content}
              {confirmation.footer && <div className="flex gap-2">{confirmation.footer}</div>}
            </div>
          </div>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export { PopupShadcn, PopupTriggerShadcn, PopupCloseShadcn, PopupContentShadcn }
export type { PopupConfirmation }
