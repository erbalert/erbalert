import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import minusIcon from "@/assets/figma/counter-minus.svg"
import plusIcon from "@/assets/figma/counter-plus.svg"

/*
 * Netcracker X 2.0 Counter (node 38847:154016, sets 1. Counter and 2. Counter Outlined).
 * variant: filled, outline. size: sm (32), md (44), lg (50). The label is shown in md and lg.
 * The number uses the "Mono Numbers" style (tabular digits, -3% tracking, -4% at 15px).
 * Controlled (value, onValueChange) or uncontrolled (defaultValue); min, max and step clamp the value.
 */
const counterVariants = cva(
  [
    "group/field relative flex w-full items-center gap-1.5 rounded-md border px-[9px] transition-colors",
    "not-focus-within:not-data-disabled:hover:border-field-border-hover",
    "focus-within:border-primary focus-within:ring-1 focus-within:ring-primary focus-within:ring-inset",
    "data-disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        filled: "border-transparent bg-field-filled",
        outline: "border-field-border bg-background",
      },
      size: { sm: "h-8 py-1", md: "h-11 py-[5px]", lg: "h-[50px] py-1.5" },
    },
    defaultVariants: { variant: "filled", size: "md" },
  }
)

type CounterShadcnProps = Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "onChange" | "type"> &
  VariantProps<typeof counterVariants> & {
    label?: string
    hint?: React.ReactNode
    value?: number
    defaultValue?: number
    onValueChange?: (value: number) => void
    min?: number
    max?: number
    step?: number
    /** Class for the outer element; className goes to the <input>. */
    containerClassName?: string
  }

function CounterShadcn({
  variant,
  size = "md",
  label,
  hint,
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  className,
  containerClassName,
  disabled,
  ...props
}: CounterShadcnProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const commit = (n: number) => {
    const next = clamp(n)
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }
  const [draft, setDraft] = React.useState<string | null>(null)
  const showLabel = label && size !== "sm"
  const iconButton =
    "flex shrink-0 cursor-pointer items-center justify-center rounded-md px-0.5 py-0.5 text-foreground outline-none transition-colors hover:bg-overlay-hover active:bg-overlay-active disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:ring-1 focus-visible:ring-primary"

  return (
    <div data-slot="counter" className={cn("flex w-40 flex-col gap-1", containerClassName)}>
      <div className={counterVariants({ variant, size })} data-disabled={disabled || undefined}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Decrease"
          disabled={disabled || value <= min}
          onClick={() => commit(value - step)}
          className={iconButton}
        >
          <img alt="" src={minusIcon} className="size-5" />
        </button>
        <div className="flex min-w-0 flex-1 flex-col items-center justify-center">
          {showLabel && (
            <span
              className={cn(
                "w-full truncate text-center text-muted-foreground",
                size === "lg" ? "text-xs leading-4" : "text-2xs leading-[14px] tracking-[0.03em]",
                "group-focus-within/field:text-primary"
              )}
            >
              {label}
            </span>
          )}
          <input
            inputMode="numeric"
            disabled={disabled}
            aria-label={label}
            value={draft ?? String(value)}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => {
              if (/^-?\d*$/.test(e.target.value)) setDraft(e.target.value)
            }}
            onBlur={() => {
              if (draft !== null) {
                const n = parseInt(draft, 10)
                commit(Number.isNaN(n) ? value : n)
                setDraft(null)
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault()
                setDraft(null)
                commit(value + step)
              } else if (e.key === "ArrowDown") {
                e.preventDefault()
                setDraft(null)
                commit(value - step)
              } else if (e.key === "Enter") e.currentTarget.blur()
            }}
            className={cn(
              "numeric w-full min-w-0 cursor-text bg-transparent text-center text-foreground outline-none disabled:cursor-not-allowed",
              size === "lg" ? "text-base" : "text-sm",
              className
            )}
            {...props}
          />
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Increase"
          disabled={disabled || value >= max}
          onClick={() => commit(value + step)}
          className={iconButton}
        >
          <img alt="" src={plusIcon} className="size-5" />
        </button>
      </div>
      {hint && <p className="px-3 text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground">{hint}</p>}
    </div>
  )
}

export { CounterShadcn, counterVariants }
