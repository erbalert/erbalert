import * as React from "react"
import { cn } from "cn"
import { Ban, Check, CornerDownLeft, Search, X } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import chevronIcon from "@/assets/figma/select-chevron-down.svg"
import clearIcon from "@/assets/figma/input-clear.svg"
import errorIcon from "@/assets/figma/input-error.svg"
import lockIcon from "@/assets/figma/input-lock.svg"
import { inputShadcnVariants, RequiredMark } from "@/components/ui/input-shadcn"
import type { SelectOption } from "@/components/ui/select-search-shadcn"

/*
 * Netcracker X 2.0 Multiple Select (page 11. Multiple Select: "1. Multiple Select" filled and "2. Multiple Select Outlined").
 * A 44px field whose label sits on the line, then one 20px row per chosen value ("check + text", 13px), then the cursor while focused.
 * Idle shows the chevron; focus shows clear-all and the search icon; error adds the red outline and icon; read only shows the lock.
 * Behaviour (page "Behaviour"): Tab focuses the field and you can type to search; the list is NOT shown on focus.
 * Enter / Space (with empty text) / Arrow Down open it; Arrow Up / Down preselect; Enter or Space toggle the preselected value and the list
 * STAYS open; Esc closes it; it also closes when the focus leaves. Values can be removed with the cross on a row (only while focused) or Backspace on empty text.
 * `onCreate`: when the text has no exact match the list adds a "Press Enter to create" row. `maxFieldHeight` limits the field and scrolls it.
 * The error state is for required fields only and the list must not hold invalid values (Figma note): the caller decides when to set `error`.
 * Not built: the error tooltip next to the field; the droplist row style for chosen values (a check mark) is my choice, Figma shows only the field.
 */
type MultiSelectShadcnProps = {
  options: SelectOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  onCreate?: (text: string) => void
  onSearchChange?: (text: string) => void
  label?: string
  required?: boolean
  error?: boolean
  hint?: React.ReactNode
  disabled?: boolean
  readOnly?: boolean
  variant?: "filled" | "outline"
  clearable?: boolean
  /** Field height limit in px; the values scroll inside. */
  maxFieldHeight?: number
  nothingFoundLabel?: string
  createLabel?: string
  className?: string
  id?: string
}

function MultiSelectShadcn({
  options,
  value,
  defaultValue = [],
  onValueChange,
  onCreate,
  onSearchChange,
  label = "Label",
  required,
  error = false,
  hint,
  disabled,
  readOnly,
  variant,
  clearable = true,
  maxFieldHeight,
  nothingFoundLabel = "Nothing found",
  createLabel = "Press Enter to create",
  className,
  id,
}: MultiSelectShadcnProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const [text, setText] = React.useState("")
  const [focused, setFocused] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(-1)
  const fieldRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const autoId = React.useId()
  const inputId = id ?? autoId
  const listId = `${inputId}-list`
  const canEdit = !disabled && !readOnly

  const labelOf = (v: string) => options.find((o) => o.value === v)?.label ?? v
  const query = text.trim().toLowerCase()
  const shown = query
    ? options.filter((o) => o.label.toLowerCase().includes(query))
    : options
  const canCreate =
    Boolean(onCreate) &&
    query !== "" &&
    !options.some((o) => o.label.toLowerCase() === query)
  const rows: ({ kind: "create" } | ({ kind: "option" } & SelectOption))[] = [
    ...(canCreate ? [{ kind: "create" as const }] : []),
    ...shown.map((o) => ({ kind: "option" as const, ...o })),
  ]
  const enabled = rows
    .map((r, i) => (r.kind === "option" && r.disabled ? -1 : i))
    .filter((i) => i >= 0)
  const showList = open && canEdit
  const hasValue = current.length > 0
  const floated = hasValue || focused || text !== ""

  const commit = (next: string[]) => {
    setInner(next)
    onValueChange?.(next)
  }
  const toggle = (v: string) =>
    commit(
      current.includes(v) ? current.filter((x) => x !== v) : [...current, v]
    )
  const create = () => {
    onCreate?.(text.trim())
    setText("")
    setActive(-1)
  }
  const step = (dir: 1 | -1) => {
    if (!enabled.length) return
    const at = enabled.indexOf(active)
    const next =
      at === -1
        ? dir === 1
          ? 0
          : enabled.length - 1
        : Math.min(Math.max(at + dir, 0), enabled.length - 1)
    setActive(enabled[next])
  }
  const activate = () => {
    const row = rows[active]
    if (row?.kind === "create") create()
    else if (row?.kind === "option") toggle(row.value)
    else if (canCreate && rows.length === 1) create()
  }

  // After a change keep the cursor row in view ("Scroll down when clicked" for a limited height).
  React.useEffect(() => {
    const el = bodyRef.current
    if (el && maxFieldHeight) el.scrollTop = el.scrollHeight
  }, [current.length, maxFieldHeight])

  const iconButton =
    "flex size-6 -m-0.5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-field-icon-focus"

  return (
    <div
      data-slot="multi-select"
      className={cn("flex w-full flex-col gap-1", className)}
    >
      <PopoverPrimitive.Root open={showList} onOpenChange={setOpen}>
        <PopoverPrimitive.Anchor asChild>
          <div
            ref={fieldRef}
            className={cn(
              inputShadcnVariants({ variant, size: "md" }),
              "h-auto min-h-11 items-stretch py-1 pr-[11px] pl-[3px] text-[13px]",
              readOnly && "cursor-default"
            )}
            data-error={error || undefined}
            data-disabled={disabled || undefined}
            data-readonly={readOnly || undefined}
            onMouseDown={(e) => {
              if (!canEdit) return
              if ((e.target as HTMLElement).closest("button")) return
              if (e.target !== inputRef.current) e.preventDefault()
              inputRef.current?.focus()
            }}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (fieldRef.current?.contains(e.relatedTarget as Node)) return
              if (
                (e.relatedTarget as HTMLElement | null)?.closest?.(
                  "[data-slot=multi-select-list]"
                )
              )
                return
              setFocused(false)
              setOpen(false)
              setText("")
              setActive(-1)
            }}
          >
            <label
              htmlFor={inputId}
              className={cn(
                "pointer-events-none absolute left-3 truncate text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "group-data-error/field:text-destructive",
                floated
                  ? "top-1 text-2xs leading-[14px] tracking-[0.03em] [--star:currentColor]"
                  : "top-[11px] text-sm leading-5 [--star:var(--destructive)]",
                focused &&
                  "text-primary group-data-error/field:text-destructive"
              )}
            >
              {label}
              {required && !readOnly && <RequiredMark />}
            </label>

            <div className="flex min-w-0 flex-1 flex-col pt-[14px]">
              <div
                ref={bodyRef}
                style={
                  maxFieldHeight
                    ? { maxHeight: maxFieldHeight - 24 }
                    : undefined
                }
                className={cn(
                  "nc-scrollbar flex min-w-0 flex-col",
                  maxFieldHeight && "overflow-y-auto"
                )}
              >
                {current.map((v) => (
                  <div
                    key={v}
                    role="listitem"
                    className={cn(
                      "group/item flex h-5 shrink-0 items-center gap-1 rounded-[3px] px-2 leading-5 text-foreground",
                      focused && canEdit && "hover:bg-overlay-hover"
                    )}
                  >
                    <Check
                      className="size-3 shrink-0"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {labelOf(v)}
                    </span>
                    {focused && canEdit && (
                      <button
                        type="button"
                        tabIndex={-1}
                        aria-label={`Remove ${labelOf(v)}`}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => toggle(v)}
                        className="hidden size-3 shrink-0 cursor-pointer items-center justify-center text-secondary-foreground group-hover/item:flex"
                      >
                        <X className="size-3" strokeWidth={2} />
                      </button>
                    )}
                  </div>
                ))}
                <input
                  id={inputId}
                  ref={inputRef}
                  value={text}
                  disabled={disabled}
                  readOnly={readOnly}
                  role="combobox"
                  aria-expanded={showList}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-invalid={error || undefined}
                  autoComplete="off"
                  className={cn(
                    "h-5 min-w-0 bg-transparent px-2 leading-5 text-foreground outline-none disabled:cursor-not-allowed",
                    !focused && text === "" && "sr-only"
                  )}
                  onChange={(e) => {
                    setText(e.target.value)
                    setActive(-1)
                    setOpen(true)
                    onSearchChange?.(e.target.value)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault()
                      if (!showList) setOpen(true)
                      else step(e.key === "ArrowDown" ? 1 : -1)
                    } else if (
                      e.key === "Enter" ||
                      (e.key === " " && text === "")
                    ) {
                      e.preventDefault()
                      if (!showList) setOpen(true)
                      else activate()
                    } else if (e.key === "Escape" && showList) {
                      e.preventDefault()
                      e.stopPropagation()
                      setOpen(false)
                      setActive(-1)
                    } else if (
                      e.key === "Backspace" &&
                      text === "" &&
                      current.length &&
                      canEdit
                    ) {
                      commit(current.slice(0, -1))
                    }
                  }}
                />
              </div>
            </div>

            <div className="flex h-[34px] shrink-0 items-center gap-2 self-start pl-2">
              {clearable && canEdit && focused && (hasValue || text !== "") && (
                <button
                  type="button"
                  aria-label="Clear"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    commit([])
                    setText("")
                    inputRef.current?.focus()
                  }}
                  className={iconButton}
                >
                  <img alt="" src={clearIcon} className="size-5" />
                </button>
              )}
              {focused && canEdit ? (
                <Search
                  className="size-5 shrink-0 text-secondary-foreground"
                  strokeWidth={1.5}
                  aria-hidden
                />
              ) : (
                !readOnly && (
                  <img alt="" src={chevronIcon} className="size-5 shrink-0" />
                )
              )}
              {error && (
                <img alt="" src={errorIcon} className="size-5 shrink-0" />
              )}
              {readOnly && !error && (
                <img alt="" src={lockIcon} className="size-5 shrink-0" />
              )}
            </div>
          </div>
        </PopoverPrimitive.Anchor>

        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            data-slot="multi-select-list"
            align="start"
            sideOffset={4}
            onOpenAutoFocus={(e) => e.preventDefault()}
            onCloseAutoFocus={(e) => e.preventDefault()}
            onInteractOutside={(e) => {
              if (fieldRef.current?.contains(e.target as Node))
                e.preventDefault()
            }}
            style={{ width: "var(--radix-popover-trigger-width)" }}
            className="nc-scrollbar z-50 max-h-60 overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-sm shadow-popover outline-none"
          >
            {rows.length === 0 && (
              <div className="flex min-h-8 items-center gap-2 px-2 text-muted-foreground">
                <Ban className="size-5 shrink-0" strokeWidth={1.5} />
                {nothingFoundLabel}
              </div>
            )}
            {rows.length > 0 && (
              <ul role="listbox" aria-multiselectable id={listId}>
                {rows.map((r, i) =>
                  r.kind === "create" ? (
                    <li
                      key="create"
                      role="option"
                      aria-selected={false}
                      onMouseEnter={() => setActive(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={create}
                      className={cn(
                        "flex min-h-[54px] cursor-pointer flex-col justify-center rounded-sm px-2 py-[5px] leading-5",
                        i === active && "bg-overlay-hover"
                      )}
                    >
                      <span className="truncate">{text.trim()}</span>
                      <span className="flex items-center gap-2 text-primary">
                        {createLabel}
                        <CornerDownLeft className="size-4" strokeWidth={1.5} />
                      </span>
                    </li>
                  ) : (
                    <li
                      key={r.value}
                      role="option"
                      aria-selected={current.includes(r.value)}
                      aria-disabled={r.disabled || undefined}
                      onMouseEnter={() => !r.disabled && setActive(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => !r.disabled && toggle(r.value)}
                      className={cn(
                        "flex min-h-8 cursor-pointer items-center gap-2 rounded-sm px-2 py-[5px] leading-5",
                        r.disabled && "pointer-events-none opacity-50",
                        i === active && "bg-overlay-hover"
                      )}
                    >
                      <span className="flex size-4 shrink-0 items-center justify-center">
                        {current.includes(r.value) && (
                          <Check
                            className="size-4 text-primary"
                            strokeWidth={2}
                          />
                        )}
                      </span>
                      <span className="min-w-0 truncate">{r.label}</span>
                    </li>
                  )
                )}
              </ul>
            )}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
      {hint && (
        <p
          className={cn(
            "px-3 text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground",
            error && "text-destructive"
          )}
        >
          {hint}
        </p>
      )}
    </div>
  )
}

export { MultiSelectShadcn }
