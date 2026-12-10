import * as React from "react"
import { cn } from "cn"
import { Search, XCircle } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Search (page 15. Search, with its "Autocomplete" behaviour).
 * A field with the word "Search" as placeholder, a clear cross (only while there is text) and a magnifier on the right, 8px apart, 12px from the edge.
 * Styles: "default" (fill #f2f3f5, no line) and "outline" (white, 1px #b4bfcf). Sizes: sm 32, md 44, lg 50 (lg text is 15px, the others 13px).
 * States: hover = 1px #8f9eb4 line, focus = 2px blue (#0068ff) line. Optional hint (11px) under the field.
 * Behaviour: Tab focuses and you can type at once. `suggestions` open a list under the field while you type; Arrow Up / Arrow Down move over it
 * and Enter applies the chosen text and starts the search (onSearch). With no row chosen Enter searches the typed text. Esc closes the list, then clears the text.
 * Not built: the mobile variant of the guide.
 */
type SearchShadcnProps = Omit<
  React.ComponentProps<"input">,
  "size" | "value" | "defaultValue" | "onChange"
> & {
  variant?: "default" | "outline"
  size?: "sm" | "md" | "lg"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called on Enter, on a click on the magnifier and on picking a suggestion. */
  onSearch?: (value: string) => void
  /** Texts offered under the field while typing. The part you typed is shown bold. */
  suggestions?: string[]
  hint?: React.ReactNode
  /** Class for the outer element. */
  containerClassName?: string
}

const heights = { sm: "h-8", md: "h-11", lg: "h-[50px]" } as const

function SearchShadcn({
  variant = "default",
  size = "md",
  value,
  defaultValue = "",
  onValueChange,
  onSearch,
  suggestions,
  hint,
  disabled,
  placeholder = "Search",
  className,
  containerClassName,
  onKeyDown,
  onFocus,
  onBlur,
  ...props
}: SearchShadcnProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value !== undefined ? value : inner
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(-1)
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listId = React.useId()

  const query = text.trim().toLowerCase()
  const list = (suggestions ?? []).filter(
    (s) =>
      query !== "" &&
      s.toLowerCase().includes(query) &&
      s.toLowerCase() !== query
  )
  const showList = open && !disabled && list.length > 0

  const set = (next: string) => {
    setInner(next)
    onValueChange?.(next)
  }
  const apply = (next: string) => {
    set(next)
    setOpen(false)
    setActive(-1)
    onSearch?.(next)
  }

  const bold = (s: string) => {
    const at = s.toLowerCase().indexOf(query)
    if (at < 0 || !query) return s
    return (
      <>
        {s.slice(0, at)}
        <b className="font-semibold">{s.slice(at, at + query.length)}</b>
        {s.slice(at + query.length)}
      </>
    )
  }

  return (
    <PopoverPrimitive.Root open={showList} onOpenChange={setOpen}>
      <div
        data-slot="search"
        className={cn("flex w-full flex-col gap-1", containerClassName)}
      >
        <PopoverPrimitive.Anchor asChild>
          <div
            ref={anchorRef}
            data-disabled={disabled || undefined}
            className={cn(
              "group/search flex items-center gap-1.5 rounded-md border px-3 transition-colors",
              heights[size],
              variant === "default"
                ? "border-transparent bg-field-filled"
                : "border-[#b4bfcf] bg-card",
              "not-focus-within:hover:border-[#8f9eb4]",
              "focus-within:border-primary focus-within:ring-1 focus-within:ring-primary focus-within:ring-inset",
              "data-disabled:pointer-events-none data-disabled:opacity-50",
              className
            )}
          >
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={showList}
              aria-controls={listId}
              aria-autocomplete="list"
              autoComplete="off"
              disabled={disabled}
              placeholder={placeholder}
              value={text}
              onChange={(e) => {
                set(e.target.value)
                setActive(-1)
                setOpen(true)
              }}
              onFocus={(e) => {
                onFocus?.(e)
                setOpen(true)
              }}
              onBlur={(e) => {
                onBlur?.(e)
                if (!anchorRef.current?.contains(e.relatedTarget as Node))
                  setOpen(false)
              }}
              onKeyDown={(e) => {
                onKeyDown?.(e)
                if (e.defaultPrevented) return
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  if (!list.length) return
                  e.preventDefault()
                  setOpen(true)
                  setActive((a) =>
                    e.key === "ArrowDown"
                      ? Math.min(a + 1, list.length - 1)
                      : Math.max(a - 1, -1)
                  )
                } else if (e.key === "Enter") {
                  e.preventDefault()
                  apply(showList && active >= 0 ? list[active] : text)
                } else if (e.key === "Escape") {
                  if (showList) {
                    e.preventDefault()
                    setOpen(false)
                    setActive(-1)
                  } else if (text !== "") {
                    e.preventDefault()
                    set("")
                  }
                }
              }}
              className={cn(
                "min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground",
                size === "lg"
                  ? "text-[15px] leading-5"
                  : "text-[13px] leading-5"
              )}
              {...props}
            />
            <span className="flex shrink-0 items-center gap-2">
              {text !== "" && (
                <button
                  type="button"
                  aria-label="Clear"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    set("")
                    setActive(-1)
                    inputRef.current?.focus()
                  }}
                  className="flex size-5 cursor-pointer items-center justify-center rounded-full text-[#626d82] outline-none"
                >
                  <XCircle
                    className="size-5 fill-[#626d82] text-white"
                    strokeWidth={1.5}
                  />
                </button>
              )}
              <button
                type="button"
                aria-label="Search"
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => apply(text)}
                className="flex size-5 cursor-pointer items-center justify-center text-[#353c4e] outline-none"
              >
                <Search className="size-5" strokeWidth={1.5} />
              </button>
            </span>
          </div>
        </PopoverPrimitive.Anchor>
        {hint && (
          <p className="px-3 text-[11px] leading-[14px] text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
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
          className="z-50 max-h-60 overflow-y-auto rounded-md bg-popover p-1 text-[13px] shadow-popover outline-none"
        >
          <ul role="listbox" id={listId} aria-label="Suggestions">
            {list.map((s, i) => (
              <li
                key={s}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => apply(s)}
                className={cn(
                  "flex min-h-8 cursor-pointer items-center rounded-sm px-2 py-[5px] leading-5",
                  i === active && "bg-overlay-hover"
                )}
              >
                <span className="truncate">{bold(s)}</span>
              </li>
            ))}
          </ul>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { SearchShadcn }
