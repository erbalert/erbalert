import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Tooltip (page 35. Tooltip, node 44385:480926).
 * variant: default (white), error (white, red text, for validation), dark (black).
 * title adds a bold first line. Without a title the text is one line; in the error variant it is red and bold.
 * pointer (default on) draws the 18x8 tip. side sets the direction, align the tip position along the edge:
 * start / center / end are Figma "Left / Middle / Right" (or "Up / Middle / Down").
 * Rules from Figma: 8px between the element and the tooltip, and a line break only where the text has one (Enter).
 * Shows on hover and on keyboard focus of the trigger, closes on Esc, on leaving and on scroll (Radix).
 * Figma does not give a show delay: 200ms is used. Near a screen edge Radix flips to the opposite side.
 */
const tooltipVariants = cva(
  "z-50 flex w-fit flex-col gap-0.5 rounded-[5px] px-3 py-2 text-sm whitespace-pre-line [filter:drop-shadow(0_0_1px_rgba(0,0,0,0.2))_drop-shadow(0_6px_10px_rgba(0,0,0,0.15))]",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        error: "bg-card text-card-foreground",
        dark: "bg-foreground text-card",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function TooltipProviderShadcn({
  delayDuration = 200,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />
}

function TooltipShadcn(props: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProviderShadcn>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProviderShadcn>
  )
}

function TooltipTriggerShadcn(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

type TooltipContentShadcnProps = React.ComponentProps<typeof TooltipPrimitive.Content> &
  VariantProps<typeof tooltipVariants> & {
    /** Bold first line. */
    title?: React.ReactNode
    /** Show the tip. */
    pointer?: boolean
  }

function TooltipContentShadcn({
  className,
  variant = "default",
  title,
  pointer = true,
  side = "top",
  sideOffset = 8,
  arrowPadding = 4,
  children,
  ...props
}: TooltipContentShadcnProps) {
  const red = variant === "error"
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        data-variant={variant}
        side={side}
        sideOffset={sideOffset}
        arrowPadding={arrowPadding}
        className={cn(tooltipVariants({ variant }), className)}
        {...props}
      >
        {title ? (
          <>
            <div className={cn("font-semibold", red && "text-destructive")}>{title}</div>
            <div>{children}</div>
          </>
        ) : (
          <div className={cn(red && "font-semibold text-destructive")}>{children}</div>
        )}
        {pointer && (
          <TooltipPrimitive.Arrow asChild width={18} height={8}>
            <svg viewBox="0 0 18 8" className={variant === "dark" ? "fill-foreground" : "fill-card"}>
              {/* Tip from Figma (node 37586:207091), turned so that it points away from the body. */}
              <path d="M0 0L18 0C14 0 11 8 9 8C7 8 4 0 0 0Z" />
            </svg>
          </TooltipPrimitive.Arrow>
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export {
  TooltipShadcn,
  TooltipTriggerShadcn,
  TooltipContentShadcn,
  TooltipProviderShadcn,
  tooltipVariants,
}
