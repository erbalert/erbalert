import * as React from "react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Checkbox (node 94080:509302, 2. Checkbox Large, 3. Checkbox Round).
 * size: sm (14px), md (16px), lg (20px, 15px label). shape: square, round (for cards; 20px, lg 24px, no label).
 * checked can be true, false or "indeterminate". Space toggles, Tab focuses (Radix).
 * Checked is a blue box with a white check. Indeterminate ("Partly") is a white box with a grey border and a blue dash.
 * Disabled: grey box, check and dash in grey, 50% opacity. Error: 2px red border.
 * Hover fills (as in Figma): grey, but sm/md with error and lg without error use the lighter grey.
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

/** Check mark from Figma (9 x 7 at md); the width sets the size. */
function CheckMark({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 9 7.01" className={cn("fill-current in-data-[state=indeterminate]:hidden", className)}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.67573 0.26285C9.08285 0.63604 9.11035 1.26861 8.73716 1.67573L4.29324 6.52365C3.69873 7.1722 2.67628 7.1722 2.08177 6.52365L0.26285 4.53937C-0.11034 4.13225 -0.08284 3.49968 0.32428 3.12649C0.7314 2.75330 1.36397 2.78080 1.73716 3.18792L3.18751 4.77011L7.26285 0.32428C7.63604 -0.08284 8.26861 -0.11034 8.67573 0.26285Z"
      />
    </svg>
  )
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
  const checkWidth = round ? (size === "lg" ? "w-[12.5px]" : "w-[10.75px]") : size === "lg" ? "w-2.5" : size === "md" ? "w-[9px]" : "w-2"
  const dashWidth = round ? (size === "lg" ? "w-3" : "w-2.5") : size === "lg" ? "w-2.5" : "w-2"
  // Hover fill: --control-hover, except where Figma uses the lighter grey (sm/md with error, lg without error).
  const lightHover = size === "lg" ? !error : error
  return (
    <label
      data-slot="checkbox-field"
      className={cn(
        "group/cb inline-flex cursor-pointer items-start gap-1.5 has-disabled:cursor-not-allowed has-disabled:opacity-50",
        size === "lg" ? "text-base leading-[22px]" : size === "md" ? "text-sm leading-5" : "text-xs leading-4",
        containerClassName
      )}
    >
      <CheckboxPrimitive.Root
        data-slot="checkbox"
        aria-invalid={error || undefined}
        className={cn(
          "peer flex shrink-0 items-center justify-center border text-primary-foreground transition-colors outline-none",
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "border-control-border bg-background",
          lightHover
            ? "group-hover/cb:not-data-disabled:bg-secondary"
            : "group-hover/cb:not-data-disabled:bg-control-hover",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary group-hover/cb:not-data-disabled:data-[state=checked]:border-primary-hover group-hover/cb:not-data-disabled:data-[state=checked]:bg-primary-hover",
          "data-[state=indeterminate]:not-data-disabled:text-primary group-hover/cb:not-data-disabled:data-[state=indeterminate]:bg-secondary",
          "aria-invalid:border-2 aria-invalid:border-destructive",
          "data-disabled:border-control-border! data-disabled:bg-secondary! data-disabled:text-control-mark-disabled",
          round
            ? cn("rounded-full", size === "lg" ? "size-6" : "size-5")
            : cn("rounded-[4px]", size === "lg" ? "mt-px size-5" : size === "md" ? "mt-0.5 size-4" : "mt-px size-3.5"),
          className
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center">
          <CheckMark className={checkWidth} />
          <span aria-hidden className={cn("hidden h-1 rounded-full bg-current in-data-[state=indeterminate]:block", dashWidth)} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && <span className="whitespace-nowrap">{label}</span>}
    </label>
  )
}

export { CheckboxShadcn }
