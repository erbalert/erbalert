import * as React from "react"
import { cn } from "cn"
import { Dialog as DialogPrimitive } from "radix-ui"

import closeIcon from "@/assets/figma/popover-close.svg"
import warningIcon from "@/assets/figma/dialog-warning.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"

/*
 * Netcracker X 2.0 Dialog (page 33. Dialog, node 53309:292383).
 * Modal window: backdrop #353C4E at 40%, card 458px wide (width can be changed by className), radius 10, dialog shadow.
 * Padding 16 top, 24 sides and bottom. Optional 56px warning icon on the left, 16px gap. Header 15px semibold with a close button,
 * description 13px #353C4E (32px free on the right), optional content, buttons 8px apart, 16px above them.
 * Behaviour (Radix): the focus is trapped inside, Esc and the close button close it, the focus returns to the trigger,
 * the page behind does not scroll. A click on the backdrop does not close it, as it is a confirmation.
 */
function DialogShadcn(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTriggerShadcn(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogCloseShadcn(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

type DialogContentShadcnProps = Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** Show the 56px warning icon. Pass a node to replace it. */
  icon?: boolean | React.ReactNode
  /** Close button in the header. */
  closable?: boolean
  /** Buttons, for example Apply and Cancel. */
  footer?: React.ReactNode
  /** Let a click on the backdrop close the dialog. */
  dismissOnOverlay?: boolean
}

function DialogContentShadcn({
  className,
  title,
  description,
  icon = false,
  closable = true,
  footer,
  dismissOnOverlay = false,
  children,
  onInteractOutside,
  ...props
}: DialogContentShadcnProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="dialog-overlay"
        className="fixed inset-0 z-50 bg-[rgba(53,60,78,0.4)] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
      />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        onInteractOutside={(event) => {
          if (!dismissOnOverlay) event.preventDefault()
          onInteractOutside?.(event)
        }}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex w-[458px] max-w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 items-start gap-4 overflow-hidden rounded-[10px] bg-card px-6 pt-4 pb-6 text-sm text-card-foreground shadow-dialog outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          className
        )}
        {...props}
      >
        {icon && (
          <div className="size-14 shrink-0">
            {icon === true ? <img alt="" src={warningIcon} className="size-14" /> : icon}
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-col">
            <div className="flex items-start gap-2 py-1">
              <DialogPrimitive.Title className="min-w-0 flex-1 py-px text-base font-semibold text-foreground">
                {title}
              </DialogPrimitive.Title>
              {closable && (
                <DialogPrimitive.Close asChild>
                  <ButtonShadcn variant="light" size="icon-xs" aria-label="Close">
                    <img alt="" src={closeIcon} className="size-5" />
                  </ButtonShadcn>
                </DialogPrimitive.Close>
              )}
            </div>
            {description ? (
              <DialogPrimitive.Description className="pr-8 text-secondary-foreground">{description}</DialogPrimitive.Description>
            ) : (
              <DialogPrimitive.Description className="sr-only">{typeof title === "string" ? title : ""}</DialogPrimitive.Description>
            )}
          </div>
          {children}
          {footer && <div className="flex gap-2">{footer}</div>}
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export { DialogShadcn, DialogTriggerShadcn, DialogCloseShadcn, DialogContentShadcn }
