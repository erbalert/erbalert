import * as React from "react"
import { cn } from "cn"
import { Clock } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { InputShadcn } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Time Picker (page 13. Time Picker, "Time Picker" 53945:564655): enter the time in a given format.
 * It is the Input component (filled or outline, sizes sm 32 and md 44, label, required star, error, hint, disabled) with a clock icon at the end.
 * Format "24 h" (hh:mm) or "12 h": the 12 h format adds an AM / PM switch right of the field (8px apart, AM is on by default).
 * Behaviour (page "Behaviour"): the label floats up on focus and the mask "hh : mm" shows; type digits and the colon is added.
 * Hours over 23 (over 12 in the 12 h format) and minutes over 59 are not accepted: the field shows the error. `clearable` shows the cross while there is a value.
 * Enter confirms, Esc brings back the last confirmed time. `suggestions` ("Examples of use / With suggestions") opens a list under the field while you type or press Arrow Down;
 * Arrow Up / Arrow Down move over it, Enter takes the highlighted time. The value is a "hh:mm" string (24 h, even in the 12 h view).
 * Not built: the Large size of Figma (Input has sm and md).
 */
type TimePickerShadcnProps = Omit<
  React.ComponentProps<typeof InputShadcn>,
  "value" | "defaultValue" | "onChange" | "icon" | "type"
> & {
  /** "hh:mm" in 24 hours, or "" for no value. */
  value?: string
  onValueChange?: (value: string) => void
  format?: "24h" | "12h"
  /** Times offered in a list while typing, for example ["10:30", "11:00"]. */
  suggestions?: string[]
}

const pad = (n: number) => String(n).padStart(2, "0")

function maskTime(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d
}

/** Returns [hours, minutes] if the text is a complete valid time, else null. */
function parseTime(text: string, twelve: boolean): [number, number] | null {
  const m = /^(\d{2}):(\d{2})$/.exec(text)
  if (!m) return null
  const h = +m[1]
  const min = +m[2]
  if (min > 59) return null
  if (twelve ? h < 1 || h > 12 : h > 23) return null
  return [h, min]
}

function to12(value: string): { text: string; pm: boolean } {
  const m = /^(\d{2}):(\d{2})$/.exec(value)
  if (!m) return { text: "", pm: false }
  const h = +m[1]
  return { text: `${pad(h % 12 === 0 ? 12 : h % 12)}:${m[2]}`, pm: h >= 12 }
}

function TimePickerShadcn({
  value,
  onValueChange,
  format = "24h",
  suggestions,
  error,
  disabled,
  readOnly,
  clearable = true,
  label = "Label",
  size = "md",
  ...props
}: TimePickerShadcnProps) {
  const twelve = format === "12h"
  const [inner, setInner] = React.useState("")
  const current = value !== undefined ? value : inner
  const view = twelve ? to12(current) : { text: current, pm: false }
  const [text, setText] = React.useState(view.text)
  const [pm, setPm] = React.useState(view.pm)
  const [invalid, setInvalid] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(-1)
  const [lastCurrent, setLastCurrent] = React.useState(current)
  if (lastCurrent !== current) {
    setLastCurrent(current)
    setText(view.text)
    setPm(view.pm)
  }
  const anchorRef = React.useRef<HTMLDivElement>(null)

  const emit = (v: string) => {
    setInner(v)
    onValueChange?.(v)
  }
  const to24 = (h: number, min: number, afternoon: boolean) =>
    `${pad(twelve ? (h % 12) + (afternoon ? 12 : 0) : h)}:${pad(min)}`
  const confirm = (t = text, afternoon = pm) => {
    if (t === "") {
      setInvalid(false)
      emit("")
      return true
    }
    const parsed = parseTime(t, twelve)
    if (!parsed) {
      setInvalid(true)
      return false
    }
    setInvalid(false)
    emit(to24(parsed[0], parsed[1], afternoon))
    return true
  }
  const list = (suggestions ?? []).filter(
    (s) => s.startsWith(twelve ? "" : text.replace(/:$/, "")) || text === ""
  )
  const showList = open && list.length > 0

  const field = (
    <PopoverPrimitive.Root open={showList} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div ref={anchorRef} data-slot="time-picker" className="min-w-0 flex-1">
          <InputShadcn
            {...props}
            label={label}
            size={size}
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            clearable={clearable}
            error={error || invalid}
            inputMode="numeric"
            autoComplete="off"
            onFocus={(e) => {
              props.onFocus?.(e)
              if (suggestions?.length) setOpen(true)
            }}
            onChange={(e) => {
              const next = maskTime(e.target.value)
              setText(next)
              const parsed = next.length === 5 ? parseTime(next, twelve) : null
              setInvalid(next.length === 5 && !parsed)
              setActive(-1)
              setOpen(Boolean(suggestions?.length))
            }}
            onBlur={(e) => {
              props.onBlur?.(e)
              if (!anchorRef.current?.contains(e.relatedTarget as Node))
                setOpen(false)
              if (text !== "" && text.length < 5) setInvalid(true)
            }}
            onKeyDown={(e) => {
              props.onKeyDown?.(e)
              if (e.key === "Enter") {
                e.preventDefault()
                if (showList && active >= 0) {
                  const picked = list[active]
                  setText(twelve ? to12(picked).text : picked)
                  if (twelve) setPm(to12(picked).pm)
                  setInvalid(false)
                  emit(picked)
                  setOpen(false)
                } else if (confirm()) setOpen(false)
              } else if (e.key === "Escape") {
                setText(view.text)
                setPm(view.pm)
                setInvalid(false)
                setOpen(false)
              } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                if (!list.length) return
                e.preventDefault()
                setOpen(true)
                setActive((a) =>
                  e.key === "ArrowDown"
                    ? Math.min(a + 1, list.length - 1)
                    : Math.max(a - 1, 0)
                )
              }
            }}
            icon={
              <Clock
                className="size-5 text-secondary-foreground"
                strokeWidth={1.5}
              />
            }
          />
        </div>
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={4}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => {
            if (anchorRef.current?.contains(e.target as Node))
              e.preventDefault()
          }}
          style={{ width: "var(--radix-popover-trigger-width)" }}
          className="z-50 max-h-60 overflow-y-auto rounded-md bg-popover p-1 text-sm shadow-popover outline-none"
        >
          <ul role="listbox" aria-label="Suggestions">
            {list.map((s, i) => (
              <li
                key={s}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setText(twelve ? to12(s).text : s)
                  if (twelve) setPm(to12(s).pm)
                  setInvalid(false)
                  emit(s)
                  setOpen(false)
                }}
                className={cn(
                  "cursor-pointer rounded-sm px-3 py-1.5",
                  i === active
                    ? "bg-primary text-primary-foreground"
                    : s === current && "bg-overlay-hover"
                )}
              >
                {twelve ? `${to12(s).text} ${to12(s).pm ? "PM" : "AM"}` : s}
              </li>
            ))}
          </ul>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )

  if (!twelve) return <div className="w-full max-w-[240px]">{field}</div>
  return (
    <div className="flex w-full max-w-[320px] items-start gap-2">
      {field}
      <div
        role="radiogroup"
        aria-label="AM or PM"
        className={cn(
          "flex shrink-0 gap-0.5 rounded-md bg-field-filled p-0.5",
          size === "md" ? "h-11 items-center" : "h-8 items-center",
          disabled && "opacity-50"
        )}
      >
        {(["AM", "PM"] as const).map((v) => {
          const on = (v === "PM") === pm
          return (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={disabled || readOnly}
              onClick={() => {
                setPm(v === "PM")
                const parsed = parseTime(text, true)
                if (parsed) emit(to24(parsed[0], parsed[1], v === "PM"))
              }}
              className={cn(
                "h-7 min-w-9 rounded-[4px] px-2 text-xs outline-none focus-visible:outline-2 focus-visible:outline-ring",
                on
                  ? "bg-card font-medium shadow-control"
                  : "text-secondary-foreground"
              )}
            >
              {v}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { TimePickerShadcn }
