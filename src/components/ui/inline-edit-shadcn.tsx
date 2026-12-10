import * as React from "react"
import { cn } from "cn"
import { Check, Pencil, X } from "lucide-react"

/*
 * Netcracker X 2.0 Inline Edit (page 18. Inline Edit): edit a value right on the layout.
 * Text state: 32px high, no line, the value (13px) in the layout. Hover: 1px #b4bfcf line and a pencil on the right. Focus (editing): fill #f2f3f5, 2px blue line,
 * and two white 32px buttons (1px #d5dce3, radius 6, 4px apart): a green check (save) and a cross (cancel).
 * Buttons position (guide): "right" by default; "bottom" for text inputs when there is no room on the right; "top" when the droplist takes the bottom. Select has no buttons:
 * choosing a value saves at once (`renderEditor` + `save(value)`). Other droplists close the list but not the editing.
 * Types built in: "text" and "textarea" (min 72px high, the Text Area). Anything else (Select, Date Picker, Chips...) comes through `renderEditor`, which gets { draft, setDraft, save, cancel }.
 * Keyboard (guide "Keyboard Control": Tab, Tab, Enter): Tab reaches the value, Enter starts editing, Enter saves (Ctrl / Cmd + Enter in the textarea), Esc cancels, Tab moves on to the buttons.
 * `status` adds the 8px dot on the left (colour of your choice); `iconLeft` / `iconRight` are the optional 20px icons.
 * Not built: the Date Range, Date&Time and Chips examples as ready editors (use renderEditor with the matching pickers).
 */
type EditorApi = {
  draft: string
  setDraft: (v: string) => void
  /** Saves `v`, or the draft when it is omitted, and leaves editing. */
  save: (v?: string) => void
  cancel: () => void
}

type InlineEditShadcnProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  type?: "text" | "textarea"
  /** Default "right"; a custom editor has none unless you set this. */
  buttons?: "right" | "bottom" | "top" | false
  /** Custom editor (Select, pickers...). Shown instead of the built-in input. */
  renderEditor?: (api: EditorApi) => React.ReactNode
  /** Text shown for an empty value. */
  placeholder?: string
  /** Colour of the 8px status dot, for example "#00bb5b". */
  status?: string
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  /** What is shown in text state, when it should differ from the value (for a select: the label). */
  display?: React.ReactNode
  disabled?: boolean
  className?: string
  "aria-label"?: string
}

const iconButton =
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#d5dce3] bg-card shadow-control outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"

function InlineEditShadcn({
  value,
  defaultValue = "",
  onValueChange,
  type = "text",
  buttons,
  renderEditor,
  placeholder = "Empty",
  status,
  iconLeft,
  iconRight,
  display,
  disabled,
  className,
  "aria-label": ariaLabel,
}: InlineEditShadcnProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value !== undefined ? value : inner
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(current)
  const fieldRef = React.useRef<HTMLElement>(null)
  const viewRef = React.useRef<HTMLDivElement>(null)
  const wasEditing = React.useRef(false)

  const start = () => {
    if (disabled) return
    setDraft(current)
    setEditing(true)
  }
  const save = (v?: string) => {
    const next = v ?? draft
    setInner(next)
    onValueChange?.(next)
    setEditing(false)
  }
  const cancel = () => setEditing(false)

  // Put focus in the editor when editing starts and back on the value when it ends.
  React.useEffect(() => {
    if (editing) {
      const el = fieldRef.current as
        HTMLInputElement | HTMLTextAreaElement | null
      el?.focus()
      if (el && "select" in el) el.select()
    } else if (wasEditing.current) viewRef.current?.focus()
    wasEditing.current = editing
  }, [editing])

  if (!editing) {
    return (
      <div
        ref={viewRef}
        data-slot="inline-edit"
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        onClick={start}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            start()
          }
        }}
        className={cn(
          "group/ie flex min-h-8 w-full items-center gap-2 rounded-md border border-transparent px-[11px] text-[13px] leading-5 text-foreground outline-none",
          !disabled &&
            "cursor-text hover:border-[#b4bfcf] focus-visible:border-[#b4bfcf] focus-visible:outline-2 focus-visible:outline-ring",
          disabled && "opacity-50",
          className
        )}
      >
        {iconLeft && (
          <span className="flex size-5 shrink-0 items-center justify-center">
            {iconLeft}
          </span>
        )}
        {status && (
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-full"
            style={{ background: status }}
          />
        )}
        <span
          className={cn(
            "min-w-0 flex-1 truncate",
            type === "textarea" && "whitespace-pre-wrap",
            current === "" && !display && "text-muted-foreground"
          )}
        >
          {display ?? (current === "" ? placeholder : current)}
        </span>
        {iconRight && (
          <span className="flex size-5 shrink-0 items-center justify-center">
            {iconRight}
          </span>
        )}
        {!disabled && (
          <Pencil
            aria-hidden
            className="hidden size-5 shrink-0 text-[#353c4e] group-hover/ie:block group-focus-visible/ie:block"
            strokeWidth={1.5}
          />
        )}
      </div>
    )
  }

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault()
      e.stopPropagation()
      cancel()
    } else if (
      e.key === "Enter" &&
      (type === "text" || e.ctrlKey || e.metaKey)
    ) {
      e.preventDefault()
      save()
    }
  }
  const editor = renderEditor ? (
    renderEditor({ draft, setDraft, save, cancel })
  ) : type === "textarea" ? (
    <textarea
      ref={fieldRef as React.Ref<HTMLTextAreaElement>}
      aria-label={ariaLabel}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={keys}
      className="block min-h-[72px] w-full resize-y rounded-md border-2 border-primary bg-field-filled px-[10px] py-[4px] text-[13px] leading-5 text-foreground outline-none"
    />
  ) : (
    <input
      ref={fieldRef as React.Ref<HTMLInputElement>}
      aria-label={ariaLabel}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={keys}
      className="block h-8 w-full rounded-md border-2 border-primary bg-field-filled px-[10px] text-[13px] leading-5 text-foreground outline-none"
    />
  )
  const where = buttons ?? (renderEditor ? false : "right")
  const confirm = where !== false && (
    <div className="flex shrink-0 gap-1">
      <button
        type="button"
        aria-label="Save"
        onClick={() => save()}
        className={iconButton}
      >
        <Check className="size-5 text-[#00bb5b]" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={cancel}
        className={iconButton}
      >
        <X className="size-5 text-secondary-foreground" strokeWidth={1.5} />
      </button>
    </div>
  )
  const row = where === "right" || where === false
  return (
    <div
      data-slot="inline-edit"
      data-editing
      className={cn(
        "flex w-full gap-1",
        row ? "items-start" : "flex-col",
        where === "top" && "flex-col-reverse",
        className
      )}
      onKeyDown={(e) =>
        e.key === "Escape" && renderEditor && (e.stopPropagation(), cancel())
      }
    >
      <div className="min-w-0 flex-1">{editor}</div>
      {confirm}
    </div>
  )
}

export { InlineEditShadcn }
export type { EditorApi }
