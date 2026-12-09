import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Lock } from "lucide-react"
import { cn } from "cn"

import errorIcon from "@/assets/figma/input-error.svg"

/*
 * Netcracker X 2.0 Text Input (nodes 116922:61803 filled, 116941:63790 outlined).
 * variant: filled, outline. size: sm (32), md (44).
 * The label is the placeholder; in md it floats up once there is a value or focus.
 * State comes from props (error, disabled, readOnly) and the browser (hover, focus).
 */
const fieldVariants = cva(
  [
    "group/field relative flex w-full items-center gap-2 rounded-md border px-[11px] transition-colors",
    "not-focus-within:not-data-disabled:not-data-error:hover:border-field-border-hover",
    "not-focus-within:data-error:border-destructive",
    "focus-within:border-primary focus-within:ring-1 focus-within:ring-primary focus-within:ring-inset",
  ],
  {
    variants: {
      variant: {
        filled: "border-transparent bg-field-filled data-disabled:bg-field-filled-disabled",
        outline: "border-field-border bg-background",
      },
      size: { sm: "h-8", md: "h-11" },
    },
    defaultVariants: { variant: "filled", size: "md" },
  }
)

type InputShadcnProps = Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof fieldVariants> & {
    label?: string
    /** Marks the field as invalid and shows the error icon. */
    error?: boolean
    /** Helper text under the field; red when error is set. */
    hint?: React.ReactNode
    /** Unit text at the end, for example "kg". */
    postfix?: string
    /** Icon at the end of the field. */
    icon?: React.ReactNode
    /** Class for the outer element; className goes to the <input>. */
    containerClassName?: string
  }

function InputShadcn({
  variant,
  size = "md",
  label,
  error = false,
  hint,
  postfix,
  icon,
  className,
  containerClassName,
  disabled,
  readOnly,
  required,
  id,
  ...props
}: InputShadcnProps) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const hintId = `${inputId}-hint`
  const floats = size === "md"

  return (
    <div data-slot="input" className={cn("flex w-full flex-col gap-1", containerClassName)}>
      <div
        className={fieldVariants({ variant, size })}
        data-error={error || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        <div className="relative h-full min-w-0 flex-1">
          <input
            id={inputId}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={error || undefined}
            aria-describedby={hint ? hintId : undefined}
            // A space keeps :placeholder-shown working, so the label can tell empty from filled.
            placeholder={label ? " " : props.placeholder}
            className={cn(
              "peer h-full w-full min-w-0 bg-transparent text-sm leading-5 text-foreground outline-none",
              "placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:text-field-disabled-text",
              label && floats && "pt-[18px] pb-1",
              className
            )}
            {...props}
          />
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "pointer-events-none absolute left-0 truncate text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "peer-focus:text-primary group-data-error/field:text-destructive group-data-disabled/field:text-field-disabled-text",
                floats
                  ? "top-1 text-2xs leading-[14px] tracking-[0.03em] peer-placeholder-shown:peer-not-focus:top-[10px] peer-placeholder-shown:peer-not-focus:text-sm peer-placeholder-shown:peer-not-focus:leading-5 peer-placeholder-shown:peer-not-focus:tracking-normal"
                  : "top-1/2 -translate-y-1/2 text-sm leading-5 peer-not-placeholder-shown:hidden"
              )}
            >
              {label}
              {required && <span className="ml-px align-top text-[10px] text-destructive">*</span>}
            </label>
          )}
        </div>
        {postfix && <span className="w-5 shrink-0 text-right text-xs text-muted-foreground">{postfix}</span>}
        {icon && <span className="flex size-5 shrink-0 items-center justify-center">{icon}</span>}
        {error && <img alt="" src={errorIcon} className="size-5 shrink-0" />}
        {readOnly && !error && <Lock aria-hidden strokeWidth={1.5} className="size-5 shrink-0 text-secondary-foreground" />}
      </div>
      {hint && (
        <p id={hintId} className={cn("px-3 text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground", error && "text-destructive")}>
          {hint}
        </p>
      )}
    </div>
  )
}

export { InputShadcn, fieldVariants as inputShadcnVariants }
