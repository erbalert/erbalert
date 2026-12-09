import * as React from "react"
import { Lock } from "lucide-react"
import { cn } from "cn"

import errorIcon from "@/assets/figma/input-error.svg"
import { inputShadcnVariants } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Text Area (page 17. Text Area, sets Text Area and Text Area Outlined).
 * Same field as Text Input: variants, label that floats, states, tokens.
 * hugContent: starts at 44px and grows with the text (Figma "Hug Content = On").
 * Default (fixed): 142px tall with a resize handle and scrolling.
 * The resize handle is the three dots from Figma (4px from the outer corner), drawn over the native handle.
 * readOnly shows the lock icon, error shows the error icon; disabled fades the field to 50%.
 */
type TextareaShadcnProps = React.ComponentProps<"textarea"> & {
  variant?: "filled" | "outline"
  label?: string
  error?: boolean
  hint?: React.ReactNode
  /** Grow with the content instead of a fixed height. */
  hugContent?: boolean
  /** Class for the outer element; className goes to the <textarea>. */
  containerClassName?: string
}

function TextareaShadcn({
  variant,
  label,
  error = false,
  hint,
  hugContent = false,
  className,
  containerClassName,
  disabled,
  readOnly,
  required,
  id,
  ...props
}: TextareaShadcnProps) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const hintId = `${inputId}-hint`

  return (
    <div data-slot="textarea" className={cn("flex w-full flex-col gap-1", containerClassName)}>
      <div
        className={cn(
          inputShadcnVariants({ variant, size: "md" }),
          "items-start",
          hugContent ? "h-auto min-h-11" : "h-[142px]"
        )}
        data-error={error || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        <div className={cn("relative -mx-[11px] min-w-0 flex-1", !hugContent && "h-full")}>
          <textarea
            id={inputId}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            rows={hugContent ? 1 : undefined}
            aria-invalid={error || undefined}
            aria-describedby={hint ? hintId : undefined}
            placeholder={label ? " " : props.placeholder}
            className={cn(
              "peer block w-full bg-transparent text-sm leading-5 text-foreground outline-none",
              "placeholder:text-muted-foreground disabled:cursor-not-allowed",
              hugContent ? "field-sizing-content resize-none" : "textarea-resizer h-full resize-y",
              "px-[11px]", (error || readOnly) && "pr-10",
              label ? "pt-[19px] pb-[5px]" : "py-3",
              className
            )}
            {...props}
          />
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "pointer-events-none absolute top-[5px] left-[11px] truncate text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "peer-focus:text-primary group-data-error/field:text-destructive group-data-error/field:peer-focus:text-destructive",
                "peer-placeholder-shown:peer-not-focus:top-3 peer-placeholder-shown:peer-not-focus:text-sm peer-placeholder-shown:peer-not-focus:leading-5 peer-placeholder-shown:peer-not-focus:tracking-normal"
              )}
            >
              {label}
              {required && !readOnly && (
                <span className="ml-px align-top text-[10px] text-destructive">*</span>
              )}
            </label>
          )}
        </div>
        {error ? (
          <img alt="" src={errorIcon} className="absolute top-3 right-[11px] size-5" />
        ) : (
          readOnly && <Lock aria-hidden strokeWidth={1.5} className="absolute top-3 right-[11px] size-5 text-secondary-foreground" />
        )}
      </div>
      {hint && (
        <p id={hintId} className={cn("px-3 text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground", error && "text-destructive")}>
          {hint}
        </p>
      )}
    </div>
  )
}

export { TextareaShadcn }
