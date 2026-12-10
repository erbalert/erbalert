import * as React from "react"
import { cn } from "cn"
import { Ban, CornerDownLeft, Search } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { InputShadcn } from "@/components/ui/input-shadcn"
import { CircularLoaderShadcn } from "@/components/ui/loader-shadcn"

/*
 * Netcracker X 2.0 Select With Search (page 10. Select, "Search = Yes", with the droplist of page 20).
 * It is the Input component with a search icon at the end; the list is not shown on focus.
 * Behaviour (page "Behaviour"): focus the field with Tab and type to search; Enter or Arrow Down opens the list,
 * Arrow Up / Arrow Down preselect, Enter confirms and closes the list, Esc closes it and brings back the chosen value.
 * Nothing found: a grey "Nothing found" row with a no-entry icon. `onCreate` ("Create New"): when the text has no exact match
 * the list adds the typed text with a blue "Press Enter to create" line; Enter calls onCreate(text). `loading` shows the circular loader in the list
 * (use it while options come from a server and filter them yourself with `filter={false}`).
 * Not built: the phone-number mask example (Multiple Select is in multi-select-shadcn).
 */
type SelectOption = { value: string; label: string; disabled?: boolean }

type SelectSearchShadcnProps = Omit<
  React.ComponentProps<typeof InputShadcn>,
  "value" | "defaultValue" | "onChange" | "icon" | "type"
> & {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the typed text when the user presses Enter on "Press Enter to create". */
  onCreate?: (text: string) => void
  /** Called as the user types, for searching on a server. */
  onSearchChange?: (text: string) => void
  /** Shows the loader instead of the options. */
  loading?: boolean
  /** false when the options are already filtered by the caller. */
  filter?: boolean
  nothingFoundLabel?: string
  createLabel?: string
}

function SelectSearchShadcn({
  options,
  value,
  defaultValue = "",
  onValueChange,
  onCreate,
  onSearchChange,
  loading = false,
  filter = true,
  nothingFoundLabel = "Nothing found",
  createLabel = "Press Enter to create",
  clearable = true,
  label = "Label",
  size = "md",
  disabled,
  readOnly,
  ...props
}: SelectSearchShadcnProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value !== undefined ? value : inner
  const chosen = options.find((o) => o.value === current)?.label ?? ""
  const [text, setText] = React.useState(chosen)
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(-1)
  const [lastChosen, setLastChosen] = React.useState(chosen)
  if (lastChosen !== chosen) {
    setLastChosen(chosen)
    setText(chosen)
  }
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const listId = React.useId()

  const query = text.trim().toLowerCase()
  // While the text is the chosen label itself (nothing typed yet) the whole list is shown.
  const searching = filter && text !== chosen && query !== ""
  const shown = searching
    ? options.filter((o) => o.label.toLowerCase().includes(query))
    : options
  const canCreate =
    Boolean(onCreate) &&
    text.trim() !== "" &&
    text !== chosen &&
    !options.some((o) => o.label.toLowerCase() === query)
  // Row order: the create row first (Figma shows it above the matches), then the options.
  const rows: ({ kind: "create" } | ({ kind: "option" } & SelectOption))[] = [
    ...(canCreate ? [{ kind: "create" as const }] : []),
    ...shown.map((o) => ({ kind: "option" as const, ...o })),
  ]
  const enabled = rows
    .map((r, i) => (r.kind === "option" && r.disabled ? -1 : i))
    .filter((i) => i >= 0)

  const choose = (o: SelectOption) => {
    setInner(o.value)
    setText(o.label)
    setLastChosen(o.label)
    onValueChange?.(o.value)
    setOpen(false)
    setActive(-1)
  }
  const create = () => {
    onCreate?.(text.trim())
    setOpen(false)
    setActive(-1)
  }
  const revert = () => {
    setText(chosen)
    setOpen(false)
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

  const empty = !loading && rows.length === 0
  const showList = open && !disabled && !readOnly

  return (
    <PopoverPrimitive.Root open={showList} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div ref={anchorRef} data-slot="select-search" className="w-full">
          <InputShadcn
            {...props}
            label={label}
            size={size}
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            clearable={clearable}
            role="combobox"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="list"
            autoComplete="off"
            onChange={(e) => {
              const next = e.target.value
              setText(next)
              setActive(-1)
              setOpen(next !== "")
              onSearchChange?.(next)
              if (next === "" && current !== "") {
                setInner("")
                onValueChange?.("")
              }
            }}
            onBlur={(e) => {
              props.onBlur?.(e)
              if (anchorRef.current?.contains(e.relatedTarget as Node)) return
              setText(chosen)
              setOpen(false)
            }}
            onKeyDown={(e) => {
              props.onKeyDown?.(e)
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault()
                if (!showList) setOpen(true)
                else step(e.key === "ArrowDown" ? 1 : -1)
              } else if (e.key === "Enter") {
                e.preventDefault()
                if (!showList) {
                  setOpen(true)
                  return
                }
                const row = rows[active]
                if (row?.kind === "create") create()
                else if (row?.kind === "option") choose(row)
                else if (canCreate && rows.length === 1) create()
              } else if (e.key === "Escape" && showList) {
                e.preventDefault()
                e.stopPropagation()
                revert()
              }
            }}
            icon={
              <Search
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
          {loading && (
            <div className="flex h-8 items-center justify-center">
              <CircularLoaderShadcn size={20} label="Loading" />
            </div>
          )}
          {empty && (
            <div className="flex min-h-8 items-center gap-2 px-2 text-muted-foreground">
              <Ban className="size-5 shrink-0" strokeWidth={1.5} />
              {nothingFoundLabel}
            </div>
          )}
          {!loading && rows.length > 0 && (
            <ul role="listbox" id={listId}>
              {rows.map((r, i) =>
                r.kind === "create" ? (
                  <li
                    key="create"
                    role="option"
                    aria-selected={i === active}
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
                    aria-selected={r.value === current}
                    aria-disabled={r.disabled || undefined}
                    onMouseEnter={() => !r.disabled && setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => !r.disabled && choose(r)}
                    className={cn(
                      "flex min-h-8 cursor-pointer items-center rounded-sm px-2 py-[5px] leading-5",
                      r.disabled && "pointer-events-none opacity-50",
                      r.value === current
                        ? "bg-primary text-primary-foreground"
                        : i === active && "bg-overlay-hover"
                    )}
                  >
                    {r.label}
                  </li>
                )
              )}
            </ul>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { SelectSearchShadcn }
export type { SelectOption }
