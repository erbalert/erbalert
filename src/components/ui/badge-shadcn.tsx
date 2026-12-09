import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/*
 * Netcracker X 2.0 Badge (page 46. Badge, component set 132700:49636): a small number or status dot for other elements.
 * Sizes: medium 20px (number, px 6), small 16px (number, px 4), extra small 6px (a dot, no text). Text 12px.
 * Colors: blue, green, red, yellow (white text) and grey (#D5DCE3, black text). 1px white outline separates it from what is behind.
 * A count above `max` shows "99+". BadgeAnchorShadcn puts a badge on the top right corner of any element (icon, tile).
 */
const badgeVariants = cva("inline-flex shrink-0 items-center justify-center rounded-full border border-card text-xs leading-4 font-normal whitespace-nowrap", {
  variants: {
    color: {
      blue: "bg-primary text-primary-foreground",
      green: "bg-[#00bb5b] text-white",
      red: "bg-[#ff5260] text-white",
      yellow: "bg-[#ffb02e] text-white",
      grey: "bg-[#d5dce3] text-foreground",
    },
    size: {
      md: "h-5 min-w-5 px-1.5 py-0.5",
      sm: "h-4 min-w-4 px-1",
      xs: "size-1.5 p-0",
    },
  },
  defaultVariants: { color: "blue", size: "md" },
})

type BadgeShadcnProps = Omit<React.ComponentProps<"span">, "color"> &
  VariantProps<typeof badgeVariants> & {
    /** The number. Not shown in the extra small size. */
    count?: number
    /** Above this the badge says "max+". */
    max?: number
    showZero?: boolean
  }

function BadgeShadcn({ color, size, count, max = 99, showZero = false, className, children, ...props }: BadgeShadcnProps) {
  if (count !== undefined && count === 0 && !showZero && size !== "xs") return null
  const text = count !== undefined ? (count > max ? `${max}+` : String(count)) : children
  return (
    <span
      data-slot="badge"
      data-size={size ?? "md"}
      aria-hidden={props["aria-label"] ? undefined : size === "xs" ? true : undefined}
      className={cn(badgeVariants({ color, size }), className)}
      {...props}
    >
      {size === "xs" ? null : text}
    </span>
  )
}

/** Places the badge on the top right corner of its child. */
function BadgeAnchorShadcn({
  badge,
  size = "md",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { badge: React.ReactNode; size?: "md" | "sm" | "xs" }) {
  return (
    <span data-slot="badge-anchor" className={cn("relative inline-flex", className)} {...props}>
      {children}
      {badge && <span className={cn("absolute z-10", size === "xs" ? "-top-0.5 -right-0.5" : "-top-1.5 -right-1.5")}>{badge}</span>}
    </span>
  )
}

export { BadgeShadcn, BadgeAnchorShadcn, badgeVariants }
