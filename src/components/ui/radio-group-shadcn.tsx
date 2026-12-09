import * as React from "react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import errorIcon from "@/assets/figma/input-error.svg"

/*
 * Netcracker X 2.0 Radio (page 05. Radio). size: md (16px), sm (14px).
 * Same box, border and hover as the Checkbox; the selected state is a filled circle with a dot.
 * Keyboard (Radix): Tab reaches the group, arrow keys move and select, no confirmation needed.
 * Group error: pass `error` (a message string, or true for red circles only); the message
 * shows under the group with the error icon, as in the Figma "Default Error".
 */
type RadioGroupShadcnProps = React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  error?: boolean | string
}

function RadioGroupShadcn({ className, error, children, ...props }: RadioGroupShadcnProps) {
  return (
    <div className="flex flex-col gap-2">
      <RadioGroupPrimitive.Root
        data-slot="radio-group"
        data-error={error ? "" : undefined}
        aria-invalid={error ? true : undefined}
        className={cn("group/rg flex flex-col gap-2", className)}
        {...props}
      >
        {children}
      </RadioGroupPrimitive.Root>
      {typeof error === "string" && error && (
        <p role="alert" className="flex items-center gap-1.5 text-sm leading-5 text-destructive">
          <img alt="" src={errorIcon} className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

type RadioGroupItemShadcnProps = React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  size?: "sm" | "md"
  error?: boolean
  label?: React.ReactNode
  /** Class for the outer <label>; className goes to the circle. */
  containerClassName?: string
}

function RadioGroupItemShadcn({
  className,
  containerClassName,
  size = "md",
  error = false,
  label,
  ...props
}: RadioGroupItemShadcnProps) {
  return (
    <label
      data-slot="radio-field"
      className={cn(
        "group/rb inline-flex cursor-pointer items-start gap-1.5 has-disabled:cursor-not-allowed has-disabled:opacity-50",
        size === "md" ? "text-sm leading-5" : "text-xs leading-4",
        containerClassName
      )}
    >
      <RadioGroupPrimitive.Item
        data-slot="radio-group-item"
        aria-invalid={error || undefined}
        className={cn(
          "group/ri flex shrink-0 items-center justify-center rounded-full border transition-colors outline-none",
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "border-control-border bg-background group-hover/rb:not-data-disabled:bg-control-hover",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary group-hover/rb:not-data-disabled:data-[state=checked]:border-primary-hover group-hover/rb:not-data-disabled:data-[state=checked]:bg-primary-hover",
          "aria-invalid:border-2 aria-invalid:border-destructive group-data-error/rg:border-2 group-data-error/rg:border-destructive",
          // Figma: the hover fill with an error is the lighter grey.
          "group-hover/rb:not-data-disabled:aria-invalid:bg-secondary group-hover/rb:not-data-disabled:group-data-error/rg:bg-secondary",
          "data-disabled:border-control-border! data-disabled:bg-secondary!",
          size === "md" ? "mt-0.5 size-4" : "mt-px size-3.5",
          className
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator
          className={cn(
            "block rounded-full bg-primary-foreground group-data-disabled/ri:bg-control-mark-disabled",
            size === "md" ? "size-1.5" : "size-[5px]"
          )}
        />
      </RadioGroupPrimitive.Item>
      {label && <span className="whitespace-nowrap">{label}</span>}
    </label>
  )
}

export { RadioGroupShadcn, RadioGroupItemShadcn }
