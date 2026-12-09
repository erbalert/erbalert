import * as React from "react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Radio (page 05. Radio). size: md (16px), sm (14px).
 * Same box, border and hover as the Checkbox; the selected state is a filled circle with a dot.
 */
function RadioGroupShadcn({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("flex flex-col gap-2", className)} {...props} />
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
          "flex shrink-0 items-center justify-center rounded-full border transition-colors outline-none",
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "border-control-border bg-background group-hover/rb:not-data-disabled:bg-control-hover",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary group-hover/rb:not-data-disabled:data-[state=checked]:border-primary-hover group-hover/rb:not-data-disabled:data-[state=checked]:bg-primary-hover",
          "aria-invalid:border-2 aria-invalid:border-destructive",
          size === "md" ? "mt-0.5 size-4" : "mt-px size-3.5",
          className
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="block size-1.5 rounded-full bg-primary-foreground" />
      </RadioGroupPrimitive.Item>
      {label && <span className="whitespace-nowrap">{label}</span>}
    </label>
  )
}

export { RadioGroupShadcn, RadioGroupItemShadcn }
