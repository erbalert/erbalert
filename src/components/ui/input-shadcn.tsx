import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import errorIcon from "@/assets/figma/input-error.svg"
import clearIcon from "@/assets/figma/input-clear.svg"
import eyeIcon from "@/assets/figma/input-eye.svg"
import eyeOffIcon from "@/assets/figma/input-eye-off.svg"
import lockIcon from "@/assets/figma/input-lock.svg"
import { TooltipContentShadcn, TooltipShadcn, TooltipTriggerShadcn } from "@/components/ui/tooltip-shadcn"

/*
 * Netcracker X 2.0 Text Input (nodes 116922:61803 filled, 116941:63790 outlined).
 * variant: filled, outline. size: sm (32), md (44).
 * The label is the placeholder; in md it floats up once there is a value or focus.
 * State comes from props (error, disabled, readOnly) and the browser (hover, focus).
 * clearable: a clear button shows while the field has a value and is hovered or focused.
 * type="password": an eye button shows or hides the text (reachable with the keyboard).
 * errorTooltip: with error set, hovering or focusing the field shows an error Tooltip on the right ("Validation Tooltip" in Figma).
 *   A string is the one-line form; { title, message } adds a bold title. Radix flips it to the left when there is no room.
 * Not built yet: autocomplete list, tooltip for cut-off labels.
 */
const fieldVariants = cva(
  [
    "group/field relative flex w-full items-center gap-2 rounded-md border px-[11px] transition-colors",
    "not-field-focus:not-data-disabled:not-data-error:hover:border-field-border-hover",
    "not-field-focus:data-error:border-destructive",
    "field-focus:border-primary field-focus:ring-1 field-focus:ring-primary field-focus:ring-inset",
    "field-focus:data-error:border-destructive field-focus:data-error:ring-destructive",
    "data-disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        filled: "border-transparent bg-field-filled",
        outline: "border-field-border bg-background",
      },
      size: { sm: "h-8", md: "h-11" },
    },
    defaultVariants: { variant: "filled", size: "md" },
  }
)

/** The red star after a required label (Figma "Star Mark": 4.28 x 4.5, 2px from the top of the line). Colour comes from --star. */
function RequiredMark() {
  return (
    <span aria-hidden className="inline-block align-top pt-0.5">
      <svg width="4.28" height="4.5" viewBox="0 0 4.28125 4.5" className="block fill-(--star)">
        <path d="M1.76562 4.5L1.82813 2.78125L0.375 3.70313L0 3.04688L1.53125 2.25L0 1.45312L0.375 0.796875L1.82813 1.71875L1.76562 0H2.51562L2.45312 1.71875L3.90625 0.796875L4.28125 1.45312L2.75 2.25L4.28125 3.04688L3.90625 3.70313L2.45312 2.78125L2.51562 4.5H1.76562Z" />
      </svg>
    </span>
  )
}

type InputShadcnProps = Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof fieldVariants> & {
    label?: string
    /** Marks the field as invalid and shows the error icon. */
    error?: boolean
    /** Helper text under the field; red when error is set. */
    hint?: React.ReactNode
    /** Error Tooltip next to the field; shown only while error is set. */
    errorTooltip?: string | { title?: string; message: React.ReactNode }
    /** Show a clear button while there is a value. */
    clearable?: boolean
    /** Text before the value, for example "$". Shown only while there is a value. */
    prefix?: string
    /** Unit text at the end, for example "kg". */
    postfix?: string
    /** Icon at the end of the field. */
    icon?: React.ReactNode
    /** Class for the outer element; className goes to the <input>. */
    containerClassName?: string
  }

type ErrorTip = { title?: string; message: React.ReactNode } | null

function FieldTooltip({ tip, children }: { tip: ErrorTip; children: React.ReactElement }) {
  // Open while the pointer is over the field or the focus is inside it (a click must not close it, as Radix does by default).
  const [hover, setHover] = React.useState(false)
  const [focus, setFocus] = React.useState(false)
  if (!tip) return children
  return (
    <TooltipShadcn open={hover || focus}>
      <TooltipTriggerShadcn
        asChild
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      >
        {children}
      </TooltipTriggerShadcn>
      <TooltipContentShadcn variant="error" side="right" align="center" title={tip.title}>
        {tip.message}
      </TooltipContentShadcn>
    </TooltipShadcn>
  )
}

function InputShadcn({
  variant,
  size = "md",
  label,
  error = false,
  hint,
  errorTooltip,
  prefix,
  postfix,
  icon,
  clearable,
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
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [reveal, setReveal] = React.useState(false)
  const isPassword = props.type === "password"
  const canEdit = !disabled && !readOnly

  const clear = () => {
    const el = inputRef.current
    if (!el) return
    // Go through the native setter so React sees a normal input event (controlled or not).
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(el, "")
    el.dispatchEvent(new Event("input", { bubbles: true }))
    el.focus()
  }
  // 24px hit area around the 20px icon, with the layout kept at 20px; Figma focus ring: 2px, 4px radius.
  const iconButton =
    "hidden size-6 -m-0.5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-field-icon-focus"

  const tip = error && errorTooltip ? (typeof errorTooltip === "string" ? { message: errorTooltip } : errorTooltip) : null
  return (
    <div data-slot="input" className={cn("flex w-full flex-col gap-1", containerClassName)}>
      <FieldTooltip tip={tip}>
      <div
        className={fieldVariants({ variant, size })}
        data-error={error || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        <div className="relative flex h-full min-w-0 flex-1">
          <input
            id={inputId}
            ref={inputRef}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={error || undefined}
            aria-describedby={hint ? hintId : undefined}
            // A space keeps :placeholder-shown working, so the label can tell empty from filled.
            placeholder={label ? " " : (props.placeholder ?? " ")}
            className={cn(
              "peer h-full w-full min-w-0 bg-transparent text-sm leading-5 text-foreground outline-none",
              "placeholder:text-muted-foreground disabled:cursor-not-allowed",
              label && floats && "pt-[18px] pb-1",
              className
            )}
            {...props}
            type={isPassword && reveal ? "text" : props.type}
          />
          {prefix && (
            <span
              className={cn(
                "order-first hidden shrink-0 pr-1.5 text-sm leading-5 text-muted-foreground peer-not-placeholder-shown:block",
                label && floats ? "self-start pt-[18px]" : "self-center"
              )}
            >
              {prefix}
            </span>
          )}
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "pointer-events-none absolute left-0 truncate text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "group-data-error/field:text-destructive",
                floats
                  ? "top-1 text-2xs leading-[14px] tracking-[0.03em] [--star:currentColor] peer-focus:text-primary group-data-error/field:peer-focus:text-destructive peer-placeholder-shown:peer-not-focus:top-[11px] peer-placeholder-shown:peer-not-focus:text-sm peer-placeholder-shown:peer-not-focus:leading-5 peer-placeholder-shown:peer-not-focus:tracking-[-0.0025em] peer-placeholder-shown:peer-not-focus:[--star:var(--destructive)]"
                  : "top-1/2 -translate-y-1/2 text-sm leading-5 [--star:var(--destructive)] peer-not-placeholder-shown:hidden"
              )}
            >
              {label}
              {required && !readOnly && <RequiredMark />}
            </label>
          )}
        </div>
        {clearable && canEdit && (
          <button
            type="button"
            aria-label="Clear"
            onClick={clear}
            className={cn(iconButton, "group-focus-within/field:group-has-[input:not(:placeholder-shown)]/field:flex group-hover/field:group-has-[input:not(:placeholder-shown)]/field:flex")}
          >
            <img alt="" src={clearIcon} className="size-5" />
          </button>
        )}
        {isPassword && canEdit && (
          <button
            type="button"
            aria-label={reveal ? "Hide password" : "Show password"}
            onClick={() => setReveal((v) => !v)}
            className={cn(iconButton, "flex")}
          >
            <img alt="" src={reveal ? eyeOffIcon : eyeIcon} className="size-5" />
          </button>
        )}
        {postfix && <span className="min-w-5 shrink-0 text-center text-xs leading-4 text-muted-foreground">{postfix}</span>}
        {icon && <span className="flex size-5 shrink-0 items-center justify-center">{icon}</span>}
        {error && <img alt="" src={errorIcon} className="size-5 shrink-0" />}
        {readOnly && !error && <img alt="" src={lockIcon} className="size-5 shrink-0" />}
      </div>
      </FieldTooltip>
      {hint && (
        <p id={hintId} className={cn("px-3 text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground", error && "text-destructive")}>
          {hint}
        </p>
      )}
    </div>
  )
}

export { InputShadcn, RequiredMark, fieldVariants as inputShadcnVariants }
