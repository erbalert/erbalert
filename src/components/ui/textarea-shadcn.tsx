import * as React from "react"
import { cn } from "cn"

import errorIcon from "@/assets/figma/input-error.svg"
import { inputShadcnVariants } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Text Area (page 17. Text Area), built on the Text Input field:
 * same variants, label behaviour, states and tokens, with a multi-line body.
 * The exact Figma geometry (minimum height, resize handle) was not read from the file.
 */
type TextareaShadcnProps = React.ComponentProps<"textarea"> & {
  variant?: "filled" | "outline"
  label?: string
  error?: boolean
  hint?: React.ReactNode
  /** Class for the outer element; className goes to the <textarea>. */
  containerClassName?: string
}

function TextareaShadcn({
  variant,
  label,
  error = false,
  hint,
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
        className={cn(inputShadcnVariants({ variant, size: "md" }), "h-auto min-h-[88px] items-stretch")}
        data-error={error || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        <div className="relative min-w-0 flex-1">
          <textarea
            id={inputId}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={error || undefined}
            aria-describedby={hint ? hintId : undefined}
            placeholder={label ? " " : props.placeholder}
            className={cn(
              "peer block h-full min-h-[72px] w-full resize-y bg-transparent pb-2 text-sm leading-5 text-foreground outline-none",
              "placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:text-field-disabled-text",
              label ? "pt-[22px]" : "pt-3",
              className
            )}
            {...props}
          />
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "pointer-events-none absolute top-1.5 left-0 truncate text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "peer-focus:text-primary group-data-error/field:text-destructive group-data-disabled/field:text-field-disabled-text",
                "peer-placeholder-shown:peer-not-focus:top-3 peer-placeholder-shown:peer-not-focus:text-sm peer-placeholder-shown:peer-not-focus:leading-5 peer-placeholder-shown:peer-not-focus:tracking-normal"
              )}
            >
              {label}
              {required && <span className="ml-px align-top text-[10px] text-destructive">*</span>}
            </label>
          )}
        </div>
        {error && <img alt="" src={errorIcon} className="mt-3 size-5 shrink-0" />}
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
