import * as React from "react"
import { cn } from "cn"
import { CalendarDays } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import {
  CalendarShadcn,
  type CalendarPreset,
} from "@/components/ui/calendar-shadcn"
import { InputShadcn } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Date Picker (page 12. Date Picker, "1. Date Picker" 117453:117722 filled, "2. Date Picker Outlined" 117453:169930).
 * A text field (the Input component: filled or outline, sizes sm 32 and md 44, label, error, hint, disabled) with a calendar icon at the end.
 * The format is yyyy/mm/dd by default (`format` can swap the order of the parts). The text has a mask: type digits and the slashes are added. `range` takes two dates
 * ("yyyy/mm/dd - yyyy/mm/dd").
 * Behaviour (guide): Tab focuses the field and you can type at once, the calendar is NOT shown on focus; click the icon or the field to open it
 * (Alt + Arrow Down also opens it). Arrow Up / Arrow Down change the date by one day (a day with Shift: a month) in the field, the mask shows it but it is not confirmed
 * until Enter. Enter confirms and the calendar collapses. Esc closes it and brings back the last confirmed date.
 * The label is the placeholder (as in Input), so no format text is shown until you type. Not built: the calendar with a time input (see Date&Time Picker).
 */
type DateValue = Date | null
type RangeValue = [DateValue, DateValue]

type DatePickerShadcnProps = Omit<
  React.ComponentProps<typeof InputShadcn>,
  "value" | "defaultValue" | "onChange" | "icon" | "type"
> & {
  range?: boolean
  value?: DateValue | RangeValue
  onValueChange?: (value: DateValue | RangeValue) => void
  presets?: CalendarPreset[]
  isDisabled?: (date: Date) => boolean
}

const pad = (n: number, l = 2) => String(n).padStart(l, "0")
const fmt = (d: Date | null) =>
  d ? `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())}` : ""
const SEP = " - "

/** Applies the mask to digits typed so far: yyyy/mm/dd (and a second date for a range). */
function mask(raw: string, range: boolean) {
  const digits = raw.replace(/\D/g, "").slice(0, range ? 16 : 8)
  const one = (s: string) =>
    [s.slice(0, 4), s.slice(4, 6), s.slice(6, 8)].filter(Boolean).join("/")
  return range && digits.length > 8
    ? `${one(digits.slice(0, 8))}${SEP}${one(digits.slice(8))}`
    : one(digits)
}

function parse(text: string): Date | null {
  const m = /^(\d{4})\/(\d{2})\/(\d{2})$/.exec(text.trim())
  if (!m) return null
  const d = new Date(+m[1], +m[2] - 1, +m[3])
  return d.getFullYear() === +m[1] &&
    d.getMonth() === +m[2] - 1 &&
    d.getDate() === +m[3]
    ? d
    : null
}

function DatePickerShadcn({
  range = false,
  value,
  onValueChange,
  presets,
  isDisabled,
  error,
  disabled,
  readOnly,
  placeholder,
  label = "Label",
  ...props
}: DatePickerShadcnProps) {
  const [inner, setInner] = React.useState<DateValue | RangeValue>(
    range ? [null, null] : null
  )
  const current = value !== undefined ? value : inner
  const [a, b] = Array.isArray(current) ? current : [current, null]
  const confirmed = range
    ? a
      ? `${fmt(a)}${b ? SEP + fmt(b) : ""}`
      : ""
    : fmt(a)
  const [text, setText] = React.useState(confirmed)
  const [open, setOpen] = React.useState(false)
  const [invalid, setInvalid] = React.useState(false)
  const [lastConfirmed, setLastConfirmed] = React.useState(confirmed)
  if (lastConfirmed !== confirmed) {
    setLastConfirmed(confirmed)
    setText(confirmed)
  }
  const anchorRef = React.useRef<HTMLDivElement>(null)

  const commit = (v: DateValue | RangeValue) => {
    setInner(v)
    onValueChange?.(v)
  }
  const confirm = () => {
    if (text === "") {
      setInvalid(false)
      commit(range ? [null, null] : null)
      return true
    }
    if (range) {
      const [x, y] = text.split(SEP).map(parse)
      if (x && y) {
        setInvalid(false)
        commit(y < x ? [y, x] : [x, y])
        return true
      }
    } else {
      const d = parse(text)
      if (d && !isDisabled?.(d)) {
        setInvalid(false)
        commit(d)
        return true
      }
    }
    setInvalid(true)
    return false
  }
  const nudge = (dir: 1 | -1, month: boolean) => {
    const base = range ? parse(text.split(SEP)[0]) : parse(text)
    const from = base ?? new Date()
    const next = month
      ? new Date(from.getFullYear(), from.getMonth() + dir, from.getDate())
      : new Date(from.getFullYear(), from.getMonth(), from.getDate() + dir)
    setText(
      range
        ? `${fmt(next)}${text.includes(SEP) ? SEP + text.split(SEP)[1] : ""}`
        : fmt(next)
    )
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div
          ref={anchorRef}
          data-slot="date-picker"
          className={cn("w-full", range ? "max-w-[300px]" : "max-w-[240px]")}
        >
          <InputShadcn
            {...props}
            label={label}
            placeholder={placeholder}
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            error={error || invalid}
            inputMode="numeric"
            autoComplete="off"
            onChange={(e) => {
              setInvalid(false)
              setText(mask(e.target.value, range))
            }}
            onClick={() => !disabled && !readOnly && setOpen(true)}
            onKeyDown={(e) => {
              props.onKeyDown?.(e)
              if (e.key === "Enter") {
                e.preventDefault()
                if (confirm()) setOpen(false)
              } else if (e.key === "Escape") {
                setText(confirmed)
                setInvalid(false)
                setOpen(false)
              } else if (e.key === "ArrowDown" && e.altKey) {
                e.preventDefault()
                setOpen(true)
              } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault()
                nudge(e.key === "ArrowUp" ? 1 : -1, e.shiftKey)
              }
            }}
            icon={
              <button
                type="button"
                aria-label="Open calendar"
                tabIndex={-1}
                disabled={disabled || readOnly}
                onClick={() => setOpen((o) => !o)}
                className="flex size-5 items-center justify-center text-secondary-foreground outline-none"
              >
                <CalendarDays className="size-5" strokeWidth={1.5} />
              </button>
            }
          />
        </div>
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={4}
          collisionPadding={8}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => {
            if (anchorRef.current?.contains(e.target as Node))
              e.preventDefault()
          }}
          className="z-50 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
        >
          <CalendarShadcn
            mode={range ? "range" : "single"}
            months={range ? 2 : 1}
            presets={presets}
            isDisabled={isDisabled}
            value={range ? [a, b] : a}
            defaultMonth={a ?? undefined}
            onValueChange={(v) => {
              commit(v as DateValue | RangeValue)
              setInvalid(false)
              setOpen(false)
            }}
          />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { DatePickerShadcn }
