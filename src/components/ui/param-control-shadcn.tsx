import * as React from "react"
import { cn } from "cn"

import { InlineEditShadcn } from "@/components/ui/inline-edit-shadcn"

/*
 * Netcracker X 2.0 Parameter Control (page 47. Parameter Control): a label and a parameter value together. Used in cards and parameter lists.
 * Horizontal: the label stands on the left (12px grey #626d82, line 16; its width is yours to set, 101px by default) and the value to the right, 24px apart.
 * Main rows are 32px high, `compact` rows 24px. Vertical: the label on top, the value (13px, 20px line) under it, no extra padding.
 * The value can carry a status dot (8px, green by default), a left and a right 20px icon, an action (a button at the end) or chips (pass them as children).
 * An empty value shows a dash. Read only by default; `inline` makes the value editable in place with the Inline Edit component (hover pencil, Enter to edit,
 * the same editors: text, textarea or your own `renderEditor`). Not built: the Param Control "Vertical" Status / Chips-count variants as separate presets, the `.in/` sub-parts.
 */
type ParamControlShadcnProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  /** The value as text; for rich values (chips, links) use `children`. */
  value?: string
  children?: React.ReactNode
  orientation?: "horizontal" | "vertical"
  compact?: boolean
  /** Width of the label column of the horizontal control. */
  labelWidth?: number | string
  status?: string | boolean
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  action?: React.ReactNode
  /** Makes the value editable in place. */
  inline?: Omit<
    React.ComponentProps<typeof InlineEditShadcn>,
    "value" | "defaultValue" | "iconLeft" | "iconRight" | "status" | "className"
  >
}

function ParamControlShadcn({
  label,
  value,
  children,
  orientation = "horizontal",
  compact = false,
  labelWidth = 101,
  status,
  iconLeft,
  iconRight,
  action,
  inline,
  className,
  ...props
}: ParamControlShadcnProps) {
  const dot =
    status === true
      ? "#00bb5b"
      : typeof status === "string"
        ? status
        : undefined
  const horizontal = orientation === "horizontal"
  const empty = (children === undefined || children === null) && !value

  const body =
    inline && horizontal ? (
      <InlineEditShadcn
        {...inline}
        value={value ?? ""}
        status={dot}
        iconLeft={iconLeft}
        iconRight={iconRight}
        placeholder="—"
        aria-label={typeof label === "string" ? label : undefined}
      />
    ) : (
      <div
        className={cn(
          "flex min-w-0 items-center gap-1.5 text-[13px] leading-5 text-foreground",
          horizontal && (compact ? "min-h-6 py-0.5" : "min-h-8 py-1.5")
        )}
      >
        {iconLeft && (
          <span className="flex size-5 shrink-0 items-center justify-center text-secondary-foreground">
            {iconLeft}
          </span>
        )}
        {dot && (
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-full"
            style={{ background: dot }}
          />
        )}
        <span className="min-w-0 flex-1 break-words">
          {empty ? (
            <span className="text-muted-foreground">—</span>
          ) : (
            (children ?? value)
          )}
        </span>
        {iconRight && (
          <span className="flex size-5 shrink-0 items-center justify-center text-secondary-foreground">
            {iconRight}
          </span>
        )}
        {action}
      </div>
    )

  if (!horizontal) {
    return (
      <div
        data-slot="param-control"
        className={cn("flex flex-col", className)}
        {...props}
      >
        <span className="text-xs leading-4 text-muted-foreground">{label}</span>
        {body}
      </div>
    )
  }
  return (
    <div
      data-slot="param-control"
      className={cn("flex items-start gap-6", className)}
      {...props}
    >
      <span
        style={{ width: labelWidth }}
        className={cn(
          "shrink-0 text-xs leading-4 text-muted-foreground",
          compact ? "pt-[5px]" : "pt-[9px]"
        )}
      >
        {label}
      </span>
      <div className="min-w-0 flex-1">{body}</div>
    </div>
  )
}

export { ParamControlShadcn }
