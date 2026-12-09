import * as React from "react"
import { cn } from "cn"

import errorIcon from "@/assets/figma/input-error.svg"
import lockIcon from "@/assets/figma/input-lock.svg"
import { inputShadcnVariants } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Text Area (page 17. Text Area, sets Text Area and Text Area Outlined).
 * Same field as Text Input: variants, label that floats, states, tokens.
 * hugContent: starts at 44px and grows with the text (Figma "Hug Content = On").
 * Default (fixed): 142px tall with a resize handle and scrolling.
 * The resize handle is the three dots from Figma (4px from the outer corner), drawn over the native handle.
 * readOnly shows the lock icon, error shows the error icon; disabled fades the field to 50%.
 * The text column is 196px wide (192px when hugging) so the icon column never changes the wrapping.
 * The required mark here is a 12px asterisk glyph (Figma "Required Mark"), unlike the drawn star of Text Input.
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
              hugContent ? "pr-[35px] pl-[11px]" : "pr-[31px] pl-[11px]",
              label ? "pt-[18px] pb-1" : "py-3",
              className
            )}
            {...props}
          />
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "pointer-events-none absolute top-1 left-[11px] truncate text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "[--star:currentColor] peer-focus:text-primary group-data-error/field:text-destructive group-data-error/field:peer-focus:text-destructive",
                "peer-placeholder-shown:peer-not-focus:top-[11px] peer-placeholder-shown:peer-not-focus:text-sm peer-placeholder-shown:peer-not-focus:leading-5 peer-placeholder-shown:peer-not-focus:tracking-[-0.0025em] peer-placeholder-shown:peer-not-focus:[--star:var(--destructive)]"
              )}
            >
              {label}
              {required && !readOnly && (
                <span aria-hidden className="inline-block w-1.5 align-top">
                  <span className="-mt-px block text-xs leading-4 text-(--star)">*</span>
                </span>
              )}
            </label>
          )}
        </div>
        {error ? (
          <img alt="" src={errorIcon} className="absolute top-[11px] right-[11px] size-5" />
        ) : (
          readOnly && <img alt="" src={lockIcon} className="absolute top-[11px] right-[11px] size-5" />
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
