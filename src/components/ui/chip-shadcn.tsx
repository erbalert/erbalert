import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { X } from "lucide-react"

/*
 * Netcracker X 2.0 Chips (page 44. Chips, component set 53310:294204): a small tag, status, number or icon that draws attention to where it is placed.
 * Sizes: xs 16px (12/16 text, px 4), sm 20px (13/20, px 8), md 28px (13/20, px 10, py 4), lg 32px (15/22, px 12, py 5). Radius 3, no gap between text and edges.
 * Type default: a light tint with a dark text. Type bold: a solid color with a white text. Colors: gray, blue, green, red, yellow.
 * Left and right icons (with 4px gap) or an icon only chip (square-ish, no text).
 * Editable and non-editable: a non-editable chip has no hover state and cannot be deleted. An editable chip (it has `onRemove`)
 * shows a close button over the end of the text on hover or focus (a fade of the chip color hides the text under it).
 * Keyboard: Tab goes to the close button of an editable chip, Enter or Space removes it; Delete or Backspace on the chip removes it too.
 */
const chipVariants = cva("group/chip relative inline-flex max-w-full shrink-0 items-center rounded-[3px] whitespace-nowrap", {
  variants: {
    size: {
      xs: "h-4 gap-1 px-1 text-xs leading-4 [--close-w:20px] [--icon:12px]",
      sm: "h-5 gap-1 px-2 text-sm leading-5 [--close-w:24px] [--icon:16px]",
      md: "h-7 gap-1 px-2.5 py-1 text-sm leading-5 [--close-w:24px] [--icon:16px]",
      lg: "h-8 gap-1 px-3 py-[5px] text-base leading-[22px] [--close-w:28px] [--icon:20px]",
    },
    color: { gray: "", blue: "", green: "", red: "", yellow: "" },
    type: { default: "", bold: "text-white" },
    iconOnly: { true: "justify-center", false: "" },
  },
  compoundVariants: [
    { type: "default", color: "gray", className: "bg-overlay-hover text-secondary-foreground [--chip-solid:#ececef] [--close:#626d82]" },
    { type: "default", color: "blue", className: "bg-[#d6edff] text-[#004eae] [--chip-solid:#d6edff] [--close:#004eae]" },
    { type: "default", color: "green", className: "bg-[#d0fad4] text-[#026104] [--chip-solid:#d0fad4] [--close:#026104]" },
    { type: "default", color: "red", className: "bg-[#ffeae9] text-[#aa0100] [--chip-solid:#ffeae9] [--close:#aa0100]" },
    { type: "default", color: "yellow", className: "bg-[#fff4cc] text-[#b25100] [--chip-solid:#fff4cc] [--close:#b25100]" },
    { type: "bold", color: "gray", className: "bg-[#8f9eb4] [--chip-solid:#8f9eb4] [--close:#fff]" },
    { type: "bold", color: "blue", className: "bg-primary [--chip-solid:#0068ff] [--close:#fff]" },
    { type: "bold", color: "green", className: "bg-[#00bb5b] [--chip-solid:#00bb5b] [--close:#fff]" },
    { type: "bold", color: "red", className: "bg-[#ff5260] [--chip-solid:#ff5260] [--close:#fff]" },
    { type: "bold", color: "yellow", className: "bg-[#ef9206] [--chip-solid:#ef9206] [--close:#fff]" },
    { size: "xs", iconOnly: true, className: "px-1 py-0.5" },
    { size: "sm", iconOnly: true, className: "px-1.5 py-0.5" },
    { size: "md", iconOnly: true, className: "px-2 py-1 [--icon:20px]" },
    { size: "lg", iconOnly: true, className: "px-2 py-1.5" },
  ],
  defaultVariants: { size: "md", color: "gray", type: "default", iconOnly: false },
})

type ChipShadcnProps = Omit<React.ComponentProps<"span">, "color"> & {
  size?: "xs" | "sm" | "md" | "lg"
  color?: "gray" | "blue" | "green" | "red" | "yellow"
  type?: "default" | "bold"
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  /** Makes the chip editable: a close button appears on hover or focus. */
  onRemove?: () => void
  removeLabel?: string
}

function ChipShadcn({ size, color, type, leftIcon, rightIcon, onRemove, removeLabel = "Remove", className, children, onKeyDown, ...props }: ChipShadcnProps) {
  const iconOnly = !children && Boolean(leftIcon ?? rightIcon)
  const icon = "flex shrink-0 items-center justify-center size-(--icon) [&_svg]:size-(--icon)"
  return (
    <span
      data-slot="chip"
      data-editable={onRemove ? "" : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (onRemove && (event.key === "Delete" || event.key === "Backspace")) onRemove()
      }}
      className={cn(chipVariants({ size, color, type, iconOnly }), className)}
      {...props}
    >
      {leftIcon && <span className={icon}>{leftIcon}</span>}
      {children && <span className="min-w-0 truncate">{children}</span>}
      {rightIcon && <span className={icon}>{rightIcon}</span>}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="absolute inset-y-0 right-0 flex w-(--close-w) items-center justify-end rounded-r-[3px] bg-[linear-gradient(to_left,var(--chip-solid)_83%,transparent)] pr-1 text-(--close) opacity-0 outline-none group-hover/chip:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          <X className="size-3" strokeWidth={2.25} />
        </button>
      )}
    </span>
  )
}

export { ChipShadcn, chipVariants }
