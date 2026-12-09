import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Segmented (page 03. Segmented, node 37427:2585).
 * size: sm (32px, 13px text), md (44px, 13px text), lg (50px, 15px text). The container has 4px padding and a 4px gap.
 * Items hold text or an icon (20px). fill stretches the container and gives every item the same width.
 * Behaviour: always exactly one active item. Tab focuses the active item, arrow keys move and select
 * (Radix RadioGroup), disabled items are skipped. The focus ring sits around the item, 2px, with a 2px gap.
 * disabled fades the whole control to 50%; a disabled item fades only itself. Both show the not-allowed cursor.
 * Icon-only items need aria-label. The Figma example shows a tooltip on them: add it with the Tooltip component.
 */
type SegmentedSize = "sm" | "md" | "lg"

const SegmentedContext = React.createContext<{ size: SegmentedSize; fill: boolean }>({ size: "md", fill: false })

const segmentedVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-md bg-secondary p-1 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  {
    variants: { fill: { true: "flex w-full", false: "" } },
    defaultVariants: { fill: false },
  }
)

const segmentedItemVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[3px] whitespace-nowrap text-secondary-foreground outline-none transition-colors select-none",
    "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring",
    "data-[state=unchecked]:not-data-disabled:hover:bg-overlay-hover",
    "data-[state=checked]:bg-card data-[state=checked]:text-foreground data-[state=checked]:shadow-raised",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        sm: "h-6 px-2.5 text-sm",
        md: "h-9 px-3.5 text-sm",
        lg: "h-[42px] px-[18px] text-base",
      },
    },
    defaultVariants: { size: "md" },
  }
)

type SegmentedShadcnProps = React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  size?: SegmentedSize
  /** Stretch to the container width; items share it equally. */
  fill?: boolean
}

function SegmentedShadcn({ size = "md", fill = false, className, disabled, ...props }: SegmentedShadcnProps) {
  return (
    <SegmentedContext.Provider value={{ size, fill }}>
      <RadioGroupPrimitive.Root
        data-slot="segmented"
        data-size={size}
        data-disabled={disabled || undefined}
        orientation="horizontal"
        disabled={disabled}
        className={cn(segmentedVariants({ fill }), className)}
        {...props}
      />
    </SegmentedContext.Provider>
  )
}

function SegmentedItemShadcn({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  const { size, fill } = React.useContext(SegmentedContext)
  return (
    <RadioGroupPrimitive.Item
      data-slot="segmented-item"
      className={cn(segmentedItemVariants({ size }), fill && "flex-1", className)}
      {...props}
    />
  )
}

export { SegmentedShadcn, SegmentedItemShadcn, segmentedVariants, segmentedItemVariants }
