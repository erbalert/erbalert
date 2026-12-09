import * as React from "react"
import { cn } from "cn"
import { CalendarClock } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { CalendarShadcn } from "@/components/ui/calendar-shadcn"
import { InputShadcn } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Date&Time Picker (page 14. Date&Time Picker, "1. Date&Time Picker" 94041:512545 and "2. ... Outlined" 94041:518039).
 * Sets the date and the time in one field ("2024-06-12, 09:41", the mask is "YYYY-MM-DD, hh:mm" as in the Figma frames). It is the Input component
 * (filled or outline, sizes sm 32 and md 44, label, required, error, hint, clearable, disabled) with a calendar icon. The calendar has a time field under the days.
 * Behaviour (page guide): Tab focuses the field and you can type at once, the calendar is NOT shown on focus; click the field or the icon (or Alt + Arrow Down) to open it.
 * Arrow Up / Arrow Down change the day by one in the field (not confirmed until Enter); Enter confirms and the calendar collapses.
 * In the calendar, Tab moves to the time field without applying the chosen date (Shift + Tab goes back); Enter or Space on a day sets the date and moves the focus to the time field;
 * Enter in the time field confirms and closes. Esc closes and brings back the last confirmed value.
 * A date range with time is not possible in one input (use two Date&Time pickers); Figma's Range variant is not built.
 */
type DateTimePickerShadcnProps = Omit<
  React.ComponentProps<typeof InputShadcn>,
  "value" | "defaultValue" | "onChange" | "icon" | "type"
> & {
  value?: Date | null
  onValueChange?: (value: Date | null) => void
  isDisabled?: (date: Date) => boolean
}

const pad = (n: number) => String(n).padStart(2, "0")
const fmt = (d: Date | null) =>
  d
    ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}, ${pad(d.getHours())}:${pad(d.getMinutes())}`
    : ""

function mask(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 12)
  const date = [d.slice(0, 4), d.slice(4, 6), d.slice(6, 8)]
    .filter(Boolean)
    .join("-")
  const time =
    d.length > 8
      ? `${d.slice(8, 10)}${d.length > 10 ? ":" + d.slice(10) : ""}`
      : ""
  return d.length > 8 ? `${date}, ${time}` : date
}

function parse(text: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2}), (\d{2}):(\d{2})$/.exec(text)
  if (!m) return null
  const [y, mo, da, h, mi] = m.slice(1).map(Number)
  const d = new Date(y, mo - 1, da, h, mi)
  return d.getFullYear() === y &&
    d.getMonth() === mo - 1 &&
    d.getDate() === da &&
    h < 24 &&
    mi < 60
    ? d
    : null
}

function DateTimePickerShadcn({
  value,
  onValueChange,
  isDisabled,
  error,
  disabled,
  readOnly,
  clearable = true,
  label = "Date & Time",
  ...props
}: DateTimePickerShadcnProps) {
  const [inner, setInner] = React.useState<Date | null>(null)
  const current = value !== undefined ? value : inner
  const confirmed = fmt(current)
  const [text, setText] = React.useState(confirmed)
  const [lastConfirmed, setLastConfirmed] = React.useState(confirmed)
  if (lastConfirmed !== confirmed) {
    setLastConfirmed(confirmed)
    setText(confirmed)
  }
  const [open, setOpen] = React.useState(false)
  const [invalid, setInvalid] = React.useState(false)
  const [pendingDate, setPendingDate] = React.useState<Date | null>(null)
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const timeRef = React.useRef<HTMLInputElement>(null)

  const emit = (d: Date | null) => {
    setInner(d)
    onValueChange?.(d)
  }
  const [datePart, timePart = ""] = text.split(", ")
  const calendarDate =
    parse(`${datePart}, ${timePart.length === 5 ? timePart : "00:00"}`) ??
    pendingDate

  const confirm = () => {
    if (text === "") {
      setInvalid(false)
      emit(null)
      return true
    }
    const d = parse(text)
    if (d && !isDisabled?.(d)) {
      setInvalid(false)
      emit(d)
      return true
    }
    setInvalid(true)
    return false
  }
  const nudge = (dir: 1 | -1) => {
    const base = parse(text) ?? calendarDate ?? new Date()
    setText(
      fmt(
        new Date(
          base.getFullYear(),
          base.getMonth(),
          base.getDate() + dir,
          base.getHours(),
          base.getMinutes()
        )
      )
    )
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div
          ref={anchorRef}
          data-slot="date-time-picker"
          className="w-full max-w-[260px]"
        >
          <InputShadcn
            {...props}
            label={label}
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            clearable={clearable}
            error={error || invalid}
            inputMode="numeric"
            autoComplete="off"
            onChange={(e) => {
              setInvalid(false)
              setText(mask(e.target.value))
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
                nudge(e.key === "ArrowUp" ? 1 : -1)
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
                <CalendarClock className="size-5" strokeWidth={1.5} />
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
          onEscapeKeyDown={() => {
            setText(confirmed)
            setInvalid(false)
          }}
          className={cn(
            "z-50 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
          )}
        >
          <CalendarShadcn
            isDisabled={isDisabled}
            value={calendarDate}
            defaultMonth={calendarDate ?? undefined}
            time={timePart}
            timeInputRef={timeRef}
            onValueChange={(v) => {
              const d = v as Date
              setPendingDate(d)
              setInvalid(false)
              setText(
                `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}, ${timePart.length === 5 ? timePart : ""}`.replace(
                  /, $/,
                  ", "
                )
              )
              timeRef.current?.focus()
            }}
            onTimeChange={(t) => {
              setInvalid(false)
              setText(`${datePart || fmt(new Date()).slice(0, 10)}, ${t}`)
            }}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                (e.target as HTMLElement).tagName === "INPUT"
              ) {
                e.preventDefault()
                if (confirm()) setOpen(false)
              }
            }}
          />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { DateTimePickerShadcn }
