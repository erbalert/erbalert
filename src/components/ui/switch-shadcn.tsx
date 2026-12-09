import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Switch (node 94795:511602). size: md (40x24), sm (28x18).
 * Pass label to get the text next to it; hovering the text also hovers the switch.
 * mixed: "Bulk Edit" state for several items with different values (blue, thumb in the middle).
 * Keyboard (Radix): Tab focuses, Space or Enter toggles. Disabled fades to 50% with a not-allowed cursor.
 */
type SwitchShadcnProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "md"
  label?: React.ReactNode
  /** Mixed state for bulk edit; clicking still toggles the real value. */
  mixed?: boolean
  /** Class for the outer <label>; className goes to the switch itself. */
  containerClassName?: string
}

function SwitchShadcn({
  className,
  containerClassName,
  size = "md",
  label,
  mixed = false,
  ...props
}: SwitchShadcnProps) {
  return (
    <label
      data-slot="switch-field"
      className={cn(
        "group/sw inline-flex cursor-pointer items-center gap-2 text-sm leading-5 has-disabled:cursor-not-allowed has-disabled:opacity-50",
        containerClassName
      )}
    >
      <SwitchPrimitive.Root
        data-slot="switch"
        data-size={size}
        data-mixed={mixed || undefined}
        className={cn(
          "peer relative inline-flex shrink-0 items-center rounded-full border px-px transition-colors outline-none",
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
          "data-unchecked:border-switch-border data-unchecked:bg-switch-off group-hover/sw:not-data-disabled:data-unchecked:bg-switch-off-hover",
          "data-checked:border-transparent data-checked:bg-primary group-hover/sw:not-data-disabled:data-checked:bg-primary-hover",
          "data-mixed:border-transparent data-mixed:bg-primary",
          "data-disabled:cursor-not-allowed",
          size === "md" ? "h-6 w-10" : "h-[18px] w-7",
          className
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className={cn(
            "pointer-events-none block rounded-full bg-background shadow-raised transition-transform data-unchecked:translate-x-0",
            size === "md"
              ? "size-5 data-checked:translate-x-4 group-has-data-mixed/sw:data-unchecked:translate-x-2"
              : "size-3.5 data-checked:translate-x-2.5 group-has-data-mixed/sw:data-unchecked:translate-x-[5px]"
          )}
        />
      </SwitchPrimitive.Root>
      {label && <span className="whitespace-nowrap">{label}</span>}
    </label>
  )
}

export { SwitchShadcn }
