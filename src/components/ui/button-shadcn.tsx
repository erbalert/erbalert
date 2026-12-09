import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * Netcracker X 2.0 button (node 55495:378320).
 * variant: primary, secondary, outline, light, text. tone recolours primary only.
 * default, ghost, link and destructive are shadcn names, kept so its components work unchanged.
 */
const primary =
  "bg-primary text-primary-foreground shadow-button not-disabled:hover:bg-primary-hover not-disabled:active:bg-primary-active"
const light =
  "text-secondary-foreground not-disabled:hover:bg-overlay-hover not-disabled:active:bg-overlay-active aria-[haspopup]:aria-expanded:bg-overlay-hover"
const text =
  "text-primary not-disabled:hover:text-primary-hover not-disabled:active:text-primary-active"

const buttonShadcnVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-md border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        primary,
        default: primary,
        secondary:
          "border-border bg-card text-secondary-foreground shadow-control not-disabled:hover:bg-surface-hover not-disabled:active:bg-surface-active aria-[haspopup]:aria-expanded:bg-surface-hover",
        outline:
          "border-primary bg-card text-primary not-disabled:hover:bg-primary-subtle-hover not-disabled:active:bg-primary-subtle-active",
        light,
        ghost: light,
        text,
        link: text,
        destructive: primary,
      },
      tone: {
        default: "",
        danger: "",
        success: "",
      },
      size: {
        sm: "h-6",
        md: "h-8",
        default: "h-8",
        lg: "h-11",
        "icon-xs": "size-6",
        "icon-sm": "size-6",
        icon: "size-8",
        "icon-lg": "size-11",
      },
    },
    compoundVariants: [
      // Filled and bordered buttons: side padding includes the 1px border; at least 100px wide.
      { variant: ["primary", "default", "secondary", "outline", "destructive"], size: "sm", className: "min-w-[100px] px-[15px]" },
      { variant: ["primary", "default", "secondary", "outline", "destructive"], size: ["md", "default"], className: "min-w-[100px] px-[23px]" },
      { variant: ["primary", "default", "secondary", "outline", "destructive"], size: "lg", className: "min-w-[100px] px-[27px]" },
      { variant: ["light", "ghost"], size: "sm", className: "px-[3px]" },
      { variant: ["light", "ghost"], size: ["md", "default"], className: "px-[7px]" },
      { variant: ["light", "ghost"], size: "lg", className: "px-[11px]" },
      {
        variant: ["primary", "default"],
        tone: "danger",
        className: "bg-destructive not-disabled:hover:bg-destructive-hover not-disabled:active:bg-destructive-active",
      },
      {
        variant: "destructive",
        className: "bg-destructive not-disabled:hover:bg-destructive-hover not-disabled:active:bg-destructive-active",
      },
      {
        variant: ["primary", "default"],
        tone: "success",
        className: "bg-success not-disabled:hover:bg-success-hover not-disabled:active:bg-success-active",
      },
    ],
    defaultVariants: {
      variant: "primary",
      tone: "default",
      size: "md",
    },
  }
)

function ButtonShadcn({
  className,
  variant = "primary",
  tone = "default",
  size = "md",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonShadcnVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonShadcnVariants({ variant, tone, size }), className)}
      {...props}
    />
  )
}

export { ButtonShadcn, buttonShadcnVariants }
