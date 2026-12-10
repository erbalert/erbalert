import * as React from "react"
import { cn } from "cn"
import { ChevronRight } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import chevronIcon from "@/assets/figma/select-chevron-down.svg"
import { InputShadcn } from "@/components/ui/input-shadcn"
import { CircularLoaderShadcn } from "@/components/ui/loader-shadcn"

/*
 * Netcracker X 2.0 Cascader (page 21. Input ↳ Cascader): a Select whose droplist is a row of lists, each opening the next one (a tree of choices).
 * The field is the Input look with a chevron and shows the chosen path: "Transacció comercial / Alta / Mobil Prepagament".
 * Lists (".in/.Cascader List"): 240px wide, white, radius 6, 4px padding, 12 elements high at most (392px) and then a scrollbar; the next lists stand to the right of the first,
 * split by a 1px #d5dce3 line, and the whole row has the popover shadow. Guide: at most 3 lists; it opens under the field and moves above when there is no room below, and to the left when there is none on the right.
 * Elements (".in/.Cascader Element"): 32px (50px with a 12px grey caption), radius 3, text 13px, optional 20px start icon, chevron right when the element opens a list (off at the end of the path).
 * Hover = #2e3a52 at 10%, selected = blue #0068ff with white text, disabled is dimmed.
 * Behaviour: `selection="leaf"` (default): only an element at the end of the path can be chosen; choosing it closes the cascader at once. `selection="any"`: any element can be chosen and the value changes
 * with each click; the choice is confirmed by clicking outside (or Enter / Esc). `loadChildren` is for lists that cannot load at once: the circular loader shows in the next list until it comes.
 * Keyboard (not in Figma, usual for a tree): Arrow Down / Space / Enter open, Arrow Up / Down move in the list, Arrow Right goes into the next list, Arrow Left back, Enter chooses, Esc closes.
 * Not built: searching inside the field ("put the caret at the start and search" in the Russian note).
 */
type CascaderOption = {
  value: string
  label: string
  caption?: string
  icon?: React.ReactNode
  disabled?: boolean
  children?: CascaderOption[]
  /** Has children that `loadChildren` will bring. */
  lazy?: boolean
}

type CascaderShadcnProps = Omit<
  React.ComponentProps<typeof InputShadcn>,
  "value" | "defaultValue" | "onChange" | "icon" | "type"
> & {
  options: CascaderOption[]
  /** Path of values, for example ["billing", "plans", "prepaid"]. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (path: string[], labels: string[]) => void
  selection?: "leaf" | "any"
  loadChildren?: (
    option: CascaderOption,
    path: string[]
  ) => Promise<CascaderOption[]>
  separator?: string
}

function CascaderShadcn({
  options,
  value,
  defaultValue = [],
  onValueChange,
  selection = "leaf",
  loadChildren,
  separator = " / ",
  disabled,
  readOnly,
  label = "Label",
  size = "md",
  clearable = true,
  onKeyDown,
  ...props
}: CascaderShadcnProps) {
  const [inner, setInner] = React.useState<string[]>(defaultValue)
  const path = value ?? inner
  const [open, setOpen] = React.useState(false)
  const [cursor, setCursor] = React.useState<string[]>([])
  const [loaded, setLoaded] = React.useState<Record<string, CascaderOption[]>>(
    {}
  )
  const [pending, setPending] = React.useState<Record<string, boolean>>({})
  const anchorRef = React.useRef<HTMLDivElement>(null)

  const kids = (o: CascaderOption) => o.children ?? loaded[o.value]
  const hasKids = (o: CascaderOption) =>
    Boolean(o.children?.length || o.lazy || loaded[o.value]?.length)

  /** The options of every level along `p`: levels[0] = roots, levels[1] = children of p[0], ... */
  const levelsFor = (p: string[]) => {
    const levels: CascaderOption[][] = [options]
    let list = options
    for (const v of p) {
      const o = list.find((x) => x.value === v)
      const c = o ? kids(o) : undefined
      if (!c) break
      levels.push(c)
      list = c
    }
    return levels
  }
  const labelsFor = (p: string[]) => {
    const out: string[] = []
    let list = options
    for (const v of p) {
      const o = list.find((x) => x.value === v)
      if (!o) break
      out.push(o.label)
      list = kids(o) ?? []
    }
    return out
  }

  const text = labelsFor(path).join(separator)
  const levels = levelsFor(cursor)

  const emit = (p: string[]) => {
    setInner(p)
    onValueChange?.(p, labelsFor(p))
  }
  const fetchKids = (o: CascaderOption, p: string[]) => {
    if (
      !o.lazy ||
      o.children ||
      loaded[o.value] ||
      pending[o.value] ||
      !loadChildren
    )
      return
    setPending((s) => ({ ...s, [o.value]: true }))
    loadChildren(o, p).then((c) => {
      setLoaded((s) => ({ ...s, [o.value]: c }))
      setPending((s) => ({ ...s, [o.value]: false }))
    })
  }
  const optionAt = (p: string[]) => {
    let list = options
    let found: CascaderOption | undefined
    for (const v of p) {
      found = list.find((x) => x.value === v)
      if (!found) return undefined
      list = kids(found) ?? []
    }
    return found
  }

  const openList = () => {
    if (disabled || readOnly) return
    setCursor(path.length ? path : options[0] ? [options[0].value] : [])
    setOpen(true)
  }
  /** Click or Enter on an element at `p`. */
  const activate = (p: string[]) => {
    const o = optionAt(p)
    if (!o || o.disabled) return
    const opens = hasKids(o)
    setCursor(p)
    if (opens) fetchKids(o, p)
    if (selection === "any") {
      emit(p)
      return
    }
    if (!opens) {
      emit(p)
      setOpen(false)
    }
  }
  const move = (dir: 1 | -1) => {
    const level = levels[cursor.length - 1] ?? options
    const idx = level.findIndex((x) => x.value === cursor[cursor.length - 1])
    let next = idx
    for (let i = idx + dir; i >= 0 && i < level.length; i += dir) {
      if (!level[i].disabled) {
        next = i
        break
      }
    }
    if (next !== idx || idx === -1)
      setCursor([...cursor.slice(0, -1), level[Math.max(next, 0)].value])
  }
  const into = () => {
    const o = optionAt(cursor)
    if (!o || !hasKids(o)) return
    fetchKids(o, cursor)
    const c = kids(o)
    if (c?.length)
      setCursor([...cursor, (c.find((x) => !x.disabled) ?? c[0]).value])
  }

  return (
    <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div
          ref={anchorRef}
          data-slot="cascader"
          className="w-full"
          onClick={() => !open && openList()}
        >
          <InputShadcn
            {...props}
            label={label}
            size={size}
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            clearable={clearable}
            role="combobox"
            aria-expanded={open}
            aria-haspopup="tree"
            autoComplete="off"
            className="cursor-pointer caret-transparent"
            onChange={(e) => {
              // The field only shows the path; clearing it (the cross) empties the value.
              if (e.target.value === "") {
                emit([])
                setCursor([])
              }
            }}
            onKeyDown={(e) => {
              onKeyDown?.(e)
              if (e.defaultPrevented) return
              if (!open) {
                if (
                  e.key === "ArrowDown" ||
                  e.key === "Enter" ||
                  e.key === " "
                ) {
                  e.preventDefault()
                  openList()
                }
                return
              }
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault()
                move(e.key === "ArrowDown" ? 1 : -1)
              } else if (e.key === "ArrowRight") {
                e.preventDefault()
                into()
              } else if (e.key === "ArrowLeft") {
                e.preventDefault()
                if (cursor.length > 1) setCursor(cursor.slice(0, -1))
              } else if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                if (selection === "any" && e.key === "Enter") {
                  emit(cursor)
                  setOpen(false)
                } else if (
                  hasKids(optionAt(cursor) ?? { value: "", label: "" }) &&
                  selection === "leaf"
                )
                  into()
                else activate(cursor)
              } else if (e.key === "Escape") {
                e.preventDefault()
                setOpen(false)
              } else if (e.key === "Tab") setOpen(false)
              else if (e.key.length === 1) e.preventDefault()
            }}
            icon={
              <img
                alt=""
                src={chevronIcon}
                className="pointer-events-none size-5"
              />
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
          className="z-50 flex items-stretch rounded-md bg-popover text-[13px] shadow-popover outline-none"
        >
          {levels.map((list, depth) => {
            const parentPath = cursor.slice(0, depth)
            return (
              <ul
                key={depth}
                role="tree"
                aria-label={`List ${depth + 1}`}
                className={cn(
                  "nc-scrollbar max-h-[392px] w-60 shrink-0 overflow-y-auto p-1",
                  depth === 0 ? "rounded-l-md" : "border-l border-[#d5dce3]",
                  depth === levels.length - 1 && "rounded-r-md"
                )}
              >
                {list.map((o) => {
                  const p = [...parentPath, o.value]
                  const inCursor = cursor[depth] === o.value
                  const chosen =
                    path[depth] === o.value &&
                    path.slice(0, depth).join("\u0000") ===
                      parentPath.join("\u0000")
                  const selected =
                    selection === "any"
                      ? chosen && inCursor && depth === cursor.length - 1
                      : chosen && depth === path.length - 1
                  return (
                    <li
                      key={o.value}
                      role="treeitem"
                      aria-selected={selected}
                      aria-disabled={o.disabled || undefined}
                      aria-expanded={
                        hasKids(o)
                          ? inCursor && depth < cursor.length - 1
                          : undefined
                      }
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => activate(p)}
                      className={cn(
                        "flex min-h-8 cursor-pointer items-center gap-1.5 rounded-[3px] px-2 py-1.5 leading-5",
                        o.disabled && "pointer-events-none opacity-50",
                        selected
                          ? "bg-primary text-primary-foreground"
                          : inCursor && "bg-overlay-hover"
                      )}
                    >
                      {o.icon && (
                        <span className="flex size-5 shrink-0 items-center justify-center">
                          {o.icon}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">{o.label}</span>
                        {o.caption && (
                          <span
                            className={cn(
                              "block truncate text-xs leading-4",
                              selected
                                ? "text-primary-foreground"
                                : "text-muted-foreground"
                            )}
                          >
                            {o.caption}
                          </span>
                        )}
                      </span>
                      {pending[o.value] ? (
                        <CircularLoaderShadcn
                          size={16}
                          color={selected ? "white" : "blue"}
                          label="Loading"
                        />
                      ) : (
                        hasKids(o) && (
                          <ChevronRight
                            className={cn(
                              "size-5 shrink-0",
                              selected
                                ? "text-primary-foreground"
                                : "text-muted-foreground"
                            )}
                            strokeWidth={1.5}
                          />
                        )
                      )}
                    </li>
                  )
                })}
              </ul>
            )
          })}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { CascaderShadcn }
export type { CascaderOption }
