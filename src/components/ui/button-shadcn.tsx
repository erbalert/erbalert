import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

import { CircularLoaderShadcn } from "@/components/ui/loader-shadcn"

/*
 * Netcracker X 2.0 button (node 55495:378320, set 94050:508897).
 * variant: primary, secondary, outline, light, text. tone: default (blue / black), danger (red), success (green);
 * neutral gives black text, primary gives blue text (Light Blue, Text Black in Figma).
 * default, ghost, link and destructive are shadcn names, kept so its components work unchanged.
 * Sizes: sm 24, md 32, lg 44. Side padding in Figma: filled and bordered 16 / 24 / 28 (border included),
 * light 6 / 8 / 12, text none. Disabled is 50% opacity. A trailing icon (the dropdown chevron) is 20px wide but
 * takes 16px of layout, so it sits tight to the text.
 * loading: a Circular Loader in the text color (16px, 20px in the large size) goes before the text, the button keeps its width,
 * ignores clicks and says aria-busy (Figma has no loading state; the Loader page says it can be integrated into a button).
 */
type BV = "primary" | "default" | "destructive" | "secondary" | "outline" | "light" | "ghost" | "text" | "link"
const FILLED: BV[] = ["primary", "default", "destructive"]
const BORDERED: BV[] = ["secondary", "outline"]
const LIGHT: BV[] = ["light", "ghost"]
const TEXT: BV[] = ["text", "link"]
type BT = "primary" | "default" | "neutral" | "danger" | "success"
const NEUTRAL_TONES: BT[] = ["default", "neutral", "primary"]

const red = "bg-destructive not-disabled:hover:bg-destructive-hover not-disabled:active:bg-destructive-active"
const green = "bg-success not-disabled:hover:bg-success-hover not-disabled:active:bg-success-active"
const blue = "bg-primary not-disabled:hover:bg-primary-hover not-disabled:active:bg-primary-active"
const lightOverlay =
  "border-transparent not-disabled:hover:bg-overlay-hover not-disabled:active:bg-overlay-active aria-[haspopup]:aria-expanded:bg-overlay-hover"
const outlineBlue =
  "border-primary text-primary not-disabled:hover:bg-primary-subtle-hover not-disabled:active:bg-primary-subtle-active"
const outlineRed =
  "border-destructive text-destructive not-disabled:hover:bg-destructive-subtle-hover not-disabled:active:bg-destructive-subtle-active"
const outlineGreen =
  "border-success text-success not-disabled:hover:bg-success-subtle-hover not-disabled:active:bg-success-subtle-active"

const buttonShadcnVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-md border text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&>svg:last-child:not(:first-child)]:-ml-1 [&>svg:last-child:not(:first-child)]:-mr-1",
  {
    variants: {
      variant: {
        primary: "border-transparent text-primary-foreground shadow-button",
        default: "border-transparent text-primary-foreground shadow-button",
        destructive: "border-transparent text-primary-foreground shadow-button",
        secondary:
          "border-border bg-card shadow-control not-disabled:hover:bg-surface-hover not-disabled:active:bg-surface-active aria-[haspopup]:aria-expanded:bg-surface-hover",
        outline: "bg-card",
        light: lightOverlay,
        ghost: lightOverlay,
        text: "border-0",
        link: "border-0",
      },
      tone: {
        default: "",
        neutral: "",
        primary: "",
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
      { variant: [...FILLED, ...BORDERED], size: "sm", className: "min-w-[100px] px-[15px]" },
      { variant: [...FILLED, ...BORDERED], size: ["md", "default"], className: "min-w-[100px] px-[23px]" },
      { variant: [...FILLED, ...BORDERED], size: "lg", className: "min-w-[100px] px-[27px]" },
      // Light: 4 + 2, 2 + 6, 0 + 12 in Figma (spacer plus body padding), minus the 1px border. Text has no padding.
      { variant: LIGHT, size: "sm", className: "px-[5px]" },
      { variant: LIGHT, size: ["md", "default"], className: "px-[7px]" },
      { variant: LIGHT, size: "lg", className: "px-[11px]" },

      // Filled colours.
      { variant: ["primary", "default"], tone: [...NEUTRAL_TONES], className: blue },
      { variant: FILLED, tone: "danger", className: red },
      { variant: "destructive", tone: [...NEUTRAL_TONES], className: red },
      { variant: FILLED, tone: "success", className: green },

      // Secondary: white with a grey border, the text takes the colour.
      { variant: "secondary", tone: [...NEUTRAL_TONES], className: "text-secondary-foreground" },
      { variant: "secondary", tone: "danger", className: "text-destructive" },
      { variant: "secondary", tone: "success", className: "text-success" },

      // Outline: border, text and tinted hover share the colour.
      { variant: "outline", tone: [...NEUTRAL_TONES], className: outlineBlue },
      { variant: "outline", tone: "danger", className: outlineRed },
      { variant: "outline", tone: "success", className: outlineGreen },

      // Light: grey overlay on hover, text colour by tone (black by default).
      { variant: LIGHT, tone: ["default", "neutral"], className: "text-secondary-foreground" },
      { variant: LIGHT, tone: "primary", className: "text-primary" },
      { variant: LIGHT, tone: "danger", className: "text-destructive" },
      { variant: LIGHT, tone: "success", className: "text-success" },

      // Text: the colour itself changes on hover and press. Black text turns blue.
      {
        variant: TEXT,
        tone: ["default", "primary"],
        className: "text-primary not-disabled:hover:text-primary-hover not-disabled:active:text-primary-active",
      },
      {
        variant: TEXT,
        tone: "neutral",
        className: "text-secondary-foreground not-disabled:hover:text-primary not-disabled:active:text-primary-active",
      },
      {
        variant: TEXT,
        tone: "danger",
        className: "text-destructive not-disabled:hover:text-destructive-hover not-disabled:active:text-destructive-active",
      },
      {
        variant: TEXT,
        tone: "success",
        className: "text-success not-disabled:hover:text-success-hover not-disabled:active:text-success-active",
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
  loading = false,
  children,
  disabled,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonShadcnVariants> & {
    asChild?: boolean
    loading?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      disabled={disabled}
      className={cn(buttonShadcnVariants({ variant, tone, size }), loading && "pointer-events-none", className)}
      {...props}
    >
      {loading && !asChild ? (
        <>
          <CircularLoaderShadcn color="current" size={size === "lg" ? 20 : 16} label="Loading" />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { ButtonShadcn, buttonShadcnVariants }
