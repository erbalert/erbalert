import * as React from "react"
import { Check, Minus } from "lucide-react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Checkbox (node 94080:509302, 2. Checkbox Large, 3. Checkbox Round).
 * size: sm (14px), md (16px), lg (20px, 15px label). shape: square, round (for cards; 20px, lg 24px, no label).
 * checked can be true, false or "indeterminate". Space toggles, Tab focuses (Radix).
 * Spacing rule from Figma: 8px between sm/md items, 12px between lg items.
 */
type CheckboxShadcnProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  size?: "sm" | "md" | "lg"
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
  const iconSize = round ? (size === "lg" ? "size-4" : "size-3.5") : size === "lg" ? "size-3.5" : "size-3"
  return (
    <label
      data-slot="checkbox-field"
      className={cn(
        "group/cb inline-flex cursor-pointer items-start gap-1.5 has-disabled:cursor-not-allowed has-disabled:opacity-50",
        size === "lg" ? "text-[15px] leading-[22px]" : size === "md" ? "text-sm leading-5" : "text-xs leading-4",
        containerClassName
      )}
    >
      <CheckboxPrimitive.Root
        data-slot="checkbox"
        aria-invalid={error || undefined}
        className={cn(
          "peer flex shrink-0 items-center justify-center border text-primary-foreground transition-colors outline-none",
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
          "border-control-border bg-background group-hover/cb:not-data-disabled:bg-control-hover",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary group-hover/cb:not-data-disabled:data-[state=checked]:border-primary-hover group-hover/cb:not-data-disabled:data-[state=checked]:bg-primary-hover",
          "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary group-hover/cb:not-data-disabled:data-[state=indeterminate]:border-primary-hover group-hover/cb:not-data-disabled:data-[state=indeterminate]:bg-primary-hover",
          "aria-invalid:border-2 aria-invalid:border-destructive",
          "data-disabled:border-control-border! data-disabled:bg-secondary! data-disabled:text-muted-foreground",
          round
            ? cn("rounded-full", size === "lg" ? "size-6" : "size-5")
            : cn("rounded-sm", size === "lg" ? "mt-px size-5" : size === "md" ? "mt-0.5 size-4" : "mt-px size-3.5"),
          className
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center">
          {props.checked === "indeterminate" ? (
            <Minus aria-hidden strokeWidth={3} className={iconSize} />
          ) : (
            <Check aria-hidden strokeWidth={3} className={iconSize} />
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && <span className="whitespace-nowrap">{label}</span>}
    </label>
  )
}

export { CheckboxShadcn }
