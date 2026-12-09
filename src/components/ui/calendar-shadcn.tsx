import * as React from "react"
import { cn } from "cn"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"

/*
 * Netcracker X 2.0 Calendar (page 22. Input / Calendar, "Calendar 2" 57503:547235, cells ".in/.Date New" 123742:47489, ".in/.Day").
 * It is used inside Date Picker and Date&Time Picker (not on its own) and has a fixed width: 264px with one month, 528px with two (`months={2}`).
 * Card radius 10, popover shadow, padding 20 / 16. The header (month and year, 13/20) has 24px arrows. Week days are 12/16 (Su and Sa red, the others #353C4E),
 * the week starts on Sunday. A cell is 32 by 32, text 12/16. Today has a blue 1px ring (28px circle). Hover is grey #ECEDEF (radius 3). Selected is blue with
 * white medium text. Disabled is 50%. A range: start and end are blue, the days between are light blue #D6EDFF.
 * Click the title to see the months of the year, click again to see the years (ten at a time). `presets` adds a row of quick choices under a line.
 * Range (as in the guide): after the start is chosen the end is active at once; if the end comes before the start, they are swapped.
 * Keyboard on the grid: arrows move by day / week, PageUp / PageDown change the month, Home / End go to the start / end of the week, Enter or Space chooses.
 * `time` adds the time field at the bottom (grey, 32px, "hh : mm" with a clock; used by Date&Time Picker): type digits, the colon is added.
 * Not built: the two-panel month and year views (one panel is shown).
 */
type Preset = { label: string; value: Date | [Date, Date] }

type CalendarShadcnProps = Omit<
  React.ComponentProps<"div">,
  "onChange" | "defaultValue"
> & {
  mode?: "single" | "range"
  /** Single: a date. Range: [start, end]. */
  value?: Date | [Date | null, Date | null] | null
  onValueChange?: (value: Date | [Date, Date]) => void
  /** The month shown first. */
  defaultMonth?: Date
  months?: 1 | 2
  presets?: Preset[]
  isDisabled?: (date: Date) => boolean
  /** Shows the time field. "hh:mm" or "". */
  time?: string
  onTimeChange?: (time: string) => void
  timeInputRef?: React.Ref<HTMLInputElement>
}

const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const same = (a?: Date | null, b?: Date | null) =>
  Boolean(a && b && a.getTime() === b.getTime())
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const addMonths = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth() + n, 1)

function MonthGrid({
  month,
  mode,
  start,
  end,
  hover,
  focusDate,
  today,
  isDisabled,
  onPick,
  onHover,
  onKeyDown,
  onFocusCell,
}: {
  month: Date
  mode: "single" | "range"
  start: Date | null
  end: Date | null
  hover: Date | null
  focusDate: Date
  today: Date
  isDisabled?: (d: Date) => boolean
  onPick: (d: Date) => void
  onHover: (d: Date | null) => void
  onKeyDown: (e: React.KeyboardEvent, d: Date) => void
  onFocusCell: (d: Date) => void
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = [
    ...Array(first.getDay()).fill(null),
    ...Array.from(
      { length: count },
      (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)
    ),
  ]
  while (cells.length % 7) cells.push(null)
  const rangeEnd =
    mode === "range"
      ? (end ?? (start && hover && hover > start ? hover : null))
      : null
  return (
    <div
      role="grid"
      aria-label={`${MONTH_NAMES[month.getMonth()]} ${month.getFullYear()}`}
      className="flex flex-col"
    >
      <div role="row" className="flex">
        {WEEK.map((w, i) => (
          <div
            key={w}
            role="columnheader"
            className={cn(
              "flex size-8 items-center justify-center text-xs leading-4",
              i === 0 || i === 6
                ? "text-[#ff5260]"
                : "text-secondary-foreground"
            )}
          >
            {w}
          </div>
        ))}
      </div>
      {Array.from({ length: cells.length / 7 }, (_, row) => (
        <div key={row} role="row" className="flex">
          {cells.slice(row * 7, row * 7 + 7).map((d, i) => {
            if (!d) return <div key={i} role="gridcell" className="size-8" />
            const selected = same(d, start) || same(d, end)
            const isStart = same(d, start) && mode === "range"
            const isEnd =
              mode === "range" && rangeEnd !== null && same(d, rangeEnd)
            const inRange =
              mode === "range" && start && rangeEnd && d > start && d < rangeEnd
            const disabled = isDisabled?.(d)
            return (
              <div
                key={i}
                role="gridcell"
                aria-selected={selected || undefined}
                className={cn(
                  "size-8",
                  inRange && "bg-[#d6edff]",
                  isStart &&
                    rangeEnd &&
                    "bg-linear-to-r from-transparent from-50% to-[#d6edff] to-50%",
                  isEnd &&
                    start &&
                    "bg-linear-to-l from-transparent from-50% to-[#d6edff] to-50%"
                )}
              >
                <button
                  type="button"
                  tabIndex={same(d, focusDate) ? 0 : -1}
                  data-date={d.getTime()}
                  disabled={disabled}
                  aria-label={d.toDateString()}
                  aria-current={same(d, today) ? "date" : undefined}
                  onClick={() => onPick(d)}
                  onMouseEnter={() => onHover(d)}
                  onMouseLeave={() => onHover(null)}
                  onFocus={() => onFocusCell(d)}
                  onKeyDown={(e) => onKeyDown(e, d)}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-[3px] text-xs leading-4 transition-colors outline-none focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
                    selected || (isEnd && !selected)
                      ? "bg-primary font-medium text-primary-foreground"
                      : "hover:bg-[#ecedef]",
                    inRange && "hover:bg-[#c2e2fd]",
                    same(d, today) &&
                      !selected &&
                      "relative after:absolute after:size-7 after:rounded-full after:border after:border-primary after:content-['']"
                  )}
                >
                  {d.getDate()}
                </button>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function CalendarShadcn({
  mode = "single",
  value,
  onValueChange,
  defaultMonth,
  months = 1,
  presets,
  isDisabled,
  time,
  onTimeChange,
  timeInputRef,
  className,
  ...props
}: CalendarShadcnProps) {
  const today = React.useMemo(() => day0(new Date()), [])
  const [innerValue, setInnerValue] = React.useState<
    Date | [Date | null, Date | null] | null
  >(null)
  const current = value !== undefined ? value : innerValue
  const [committedStart, committedEnd] =
    mode === "range"
      ? Array.isArray(current)
        ? current
        : [null, null]
      : [current instanceof Date ? current : null, null]
  const [anchor, setAnchor] = React.useState<Date | null>(null)
  const start = anchor ?? (committedStart ? day0(committedStart) : null)
  const end = anchor ? null : committedEnd ? day0(committedEnd) : null
  const [view, setView] = React.useState<"days" | "months" | "years">("days")
  const [month, setMonth] = React.useState(() => {
    const base = defaultMonth ?? start ?? today
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })
  const [yearPage, setYearPage] = React.useState(month.getFullYear())
  const [focusDate, setFocusDate] = React.useState<Date>(() => start ?? today)
  const [hover, setHover] = React.useState<Date | null>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)

  const commit = (v: Date | [Date, Date]) => {
    setInnerValue(v)
    onValueChange?.(v)
  }
  const pick = (d: Date) => {
    if (mode === "single") return commit(d)
    if (!anchor) {
      setAnchor(d)
      return
    }
    setAnchor(null)
    commit(d < anchor ? [d, anchor] : [anchor, d])
  }
  const goto = (d: Date) => {
    setFocusDate(d)
    const m = new Date(d.getFullYear(), d.getMonth(), 1)
    const shown = [month, ...(months === 2 ? [addMonths(month, 1)] : [])]
    if (!shown.some((s) => same(s, m)))
      setMonth(d < month ? m : months === 2 ? addMonths(m, -1) : m)
    requestAnimationFrame(() =>
      rootRef.current
        ?.querySelector<HTMLElement>(`[data-date="${d.getTime()}"]`)
        ?.focus()
    )
  }
  const onKeyDown = (e: React.KeyboardEvent, d: Date) => {
    const moves: Record<string, Date> = {
      ArrowLeft: addDays(d, -1),
      ArrowRight: addDays(d, 1),
      ArrowUp: addDays(d, -7),
      ArrowDown: addDays(d, 7),
      Home: addDays(d, -d.getDay()),
      End: addDays(d, 6 - d.getDay()),
      PageUp: new Date(d.getFullYear(), d.getMonth() - 1, d.getDate()),
      PageDown: new Date(d.getFullYear(), d.getMonth() + 1, d.getDate()),
    }
    if (moves[e.key]) {
      e.preventDefault()
      goto(moves[e.key])
    }
  }

  const shift = (n: number) => {
    if (view === "days") setMonth(addMonths(month, n))
    else if (view === "months")
      setMonth(new Date(month.getFullYear() + n, month.getMonth(), 1))
    else setYearPage(yearPage + n * 10)
  }
  const decade = Math.floor(yearPage / 10) * 10
  const shown =
    months === 2 && view === "days" ? [month, addMonths(month, 1)] : [month]
  const title = (m: Date) => `${MONTH_NAMES[m.getMonth()]} ${m.getFullYear()}`
  const arrow =
    "flex size-6 items-center justify-center rounded-md text-secondary-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"

  return (
    <div
      ref={rootRef}
      data-slot="calendar"
      className={cn(
        "flex flex-col rounded-[10px] bg-card pt-4 text-sm text-card-foreground shadow-popover",
        months === 2 && view === "days" ? "w-[528px]" : "w-[264px]",
        className
      )}
      {...props}
    >
      <div className="relative px-5 pb-4">
        <div className="flex items-center justify-between pb-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => shift(-1)}
            className={arrow}
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} />
          </button>
          <div className="flex flex-1 justify-around">
            {view === "days" &&
              shown.map((m) => (
                <button
                  key={m.getTime()}
                  type="button"
                  onClick={() => setView("months")}
                  className="rounded-md px-1 text-sm leading-5 font-medium outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {title(m)}
                </button>
              ))}
            {view === "months" && (
              <button
                type="button"
                onClick={() => {
                  setYearPage(month.getFullYear())
                  setView("years")
                }}
                className="rounded-md px-1 text-sm leading-5 font-medium outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
              >
                {month.getFullYear()}
              </button>
            )}
            {view === "years" && (
              <span className="px-1 text-sm leading-5 font-medium">{`${decade}-${decade + 9}`}</span>
            )}
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => shift(1)}
            className={arrow}
          >
            <ChevronRight className="size-5" strokeWidth={1.5} />
          </button>
        </div>
        {view === "days" && (
          <div className="flex gap-10">
            {shown.map((m) => (
              <MonthGrid
                key={m.getTime()}
                month={m}
                mode={mode}
                start={start}
                end={end}
                hover={hover}
                focusDate={focusDate}
                today={today}
                isDisabled={isDisabled}
                onPick={pick}
                onHover={setHover}
                onKeyDown={onKeyDown}
                onFocusCell={setFocusDate}
              />
            ))}
          </div>
        )}
        {view === "months" && (
          <div className="grid grid-cols-3">
            {MONTH_NAMES.map((n, i) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setMonth(new Date(month.getFullYear(), i, 1))
                  setView("days")
                }}
                className={cn(
                  "flex h-8 items-center justify-center rounded-[3px] text-xs outline-none hover:bg-[#ecedef] focus-visible:outline-2 focus-visible:outline-ring",
                  i === month.getMonth() &&
                    "bg-primary font-medium text-primary-foreground hover:bg-primary"
                )}
              >
                {n.slice(0, 3)}
              </button>
            ))}
          </div>
        )}
        {view === "years" && (
          <div className="grid grid-cols-5">
            {Array.from({ length: 10 }, (_, i) => decade + i).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => {
                  setMonth(new Date(y, month.getMonth(), 1))
                  setView("months")
                }}
                className={cn(
                  "flex h-8 items-center justify-center rounded-[3px] text-xs outline-none hover:bg-[#ecedef] focus-visible:outline-2 focus-visible:outline-ring",
                  y === month.getFullYear() &&
                    "bg-primary font-medium text-primary-foreground hover:bg-primary"
                )}
              >
                {y}
              </button>
            ))}
          </div>
        )}
      </div>
      {time !== undefined && view === "days" && (
        <div className="px-5 pb-4">
          <div className="flex h-8 items-center gap-2 rounded-md bg-field-filled px-3 focus-within:ring-1 focus-within:ring-primary focus-within:ring-inset">
            <input
              ref={timeInputRef}
              aria-label="Time"
              inputMode="numeric"
              autoComplete="off"
              placeholder="hh : mm"
              value={time}
              onChange={(e) => {
                const d = e.target.value.replace(/\D/g, "").slice(0, 4)
                onTimeChange?.(
                  d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d
                )
              }}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Clock
              className="size-5 shrink-0 text-secondary-foreground"
              strokeWidth={1.5}
            />
          </div>
        </div>
      )}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-x-1 gap-y-1 border-t border-border px-4 py-3">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                commit(p.value as Date | [Date, Date])
                const d = Array.isArray(p.value) ? p.value[0] : p.value
                setMonth(new Date(d.getFullYear(), d.getMonth(), 1))
                setFocusDate(d)
                setView("days")
              }}
              className="rounded-md px-2 py-0.5 text-sm leading-5 text-secondary-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export { CalendarShadcn }
export type { Preset as CalendarPreset }
