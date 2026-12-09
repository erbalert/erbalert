import * as React from "react"
import { Check, Minus } from "lucide-react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Checkbox (node 94080:509302). size: md (16px), sm (14px).
 * shape: square, round (for cards). checked can be true, false or "indeterminate".
 * Round has one size (20px) in Figma, so size does not change it.
 */
type CheckboxShadcnProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  size?: "sm" | "md"
  shape?: "square" | "round"
  error?: boolean
  label?: React.ReactNode
  /** Class for the outer <label>; className goes to the box. */
  containerClassName?: string
}

function CheckboxShadcn({
  className,
  containerClassName,
  size = "md",
  shape = "square",
  error = false,
  label,
  ...props
}: CheckboxShadcnProps) {
  const round = shape === "round"
  return (
    <label
      data-slot="checkbox-field"
      className={cn(
        "group/cb inline-flex cursor-pointer items-start gap-1.5 has-disabled:cursor-not-allowed has-disabled:opacity-50",
        size === "md" ? "text-sm leading-5" : "text-xs leading-4",
        containerClassName
      )}
    >
      <CheckboxPrimitive.Root
        data-slot="checkbox"
        aria-invalid={error || undefined}
        className={cn(
          "peer flex shrink-0 items-center justify-center border text-primary-foreground transition-colors outline-none",
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "border-control-border bg-background group-hover/cb:not-data-disabled:bg-control-hover",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary group-hover/cb:not-data-disabled:data-[state=checked]:border-primary-hover group-hover/cb:not-data-disabled:data-[state=checked]:bg-primary-hover",
          "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary group-hover/cb:not-data-disabled:data-[state=indeterminate]:border-primary-hover group-hover/cb:not-data-disabled:data-[state=indeterminate]:bg-primary-hover",
          "aria-invalid:border-2 aria-invalid:border-destructive",
          round ? "size-5 rounded-full" : cn("rounded-sm", size === "md" ? "mt-0.5 size-4" : "mt-px size-3.5"),
          className
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center">
          {props.checked === "indeterminate" ? (
            <Minus aria-hidden strokeWidth={3} className={round ? "size-3.5" : "size-3"} />
          ) : (
            <Check aria-hidden strokeWidth={3} className={round ? "size-3.5" : "size-3"} />
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && <span className="whitespace-nowrap">{label}</span>}
    </label>
  )
}

export { CheckboxShadcn }
