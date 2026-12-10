import * as React from "react"
import { cn } from "cn"
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  ChevronDown,
  Italic,
  Link2,
  List,
  ListOrdered,
  Paperclip,
  Redo2,
  Smile,
  Type,
  Underline,
  Undo2,
} from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import errorIcon from "@/assets/figma/input-error.svg"
import { RequiredMark } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Rich Text Editor (page 19. Rich Text Editor): a field for formatted text.
 * The box is the filled Input look (fill #f2f3f5, radius 6): label on top (13px grey, 11px blue when it floats), 1px #8f9eb4 line on hover, 2px blue on focus,
 * 1px red line and the error icon at the top right with `error`. Below the text a 1px #d5dce3 line and the toolbar (32px buttons, 4px apart, groups split by 24px separators):
 * undo / redo | text size (15, 18, 20, 24), bold, underline, italic, colour (9 colours, a check on the chosen one) | alignment (droplist), bullets, numbers | link, emoji, attachment.
 * Link window ("2. Link window"): a field "URL" and a blue "Create link" button; with text selected it links the selection, with none it adds the URL as the text.
 * The value is HTML. Built on contentEditable and the browser's execCommand (it is old but still works in every browser and needs no editor library);
 * if you need a document model, collaboration or markdown, swap the inside for TipTap or Lexical and keep this look.
 * Not built: the "Not Enough Space" overflow menu of the toolbar, links hover card ("hover of link"), "Change link", inserting pictures.
 */
type RichTextEditorShadcnProps = {
  /** HTML. */
  value?: string
  defaultValue?: string
  onValueChange?: (html: string) => void
  label?: string
  required?: boolean
  error?: boolean
  hint?: React.ReactNode
  disabled?: boolean
  /** Files chosen with the paperclip. */
  onAttach?: (files: File[]) => void
  className?: string
}

const COLORS = [
  ["Black", "#000000"],
  ["Dark Blue", "#002b80"],
  ["Gray", "#626d82"],
  ["Red", "#ff5260"],
  ["Yellow", "#ef9206"],
  ["Green", "#19a128"],
  ["Blue", "#0068ff"],
  ["Purple", "#bd00ff"],
  ["Pink", "#ff2ec4"],
] as const
const SIZES = [15, 18, 20, 24]
const ALIGNS = [
  ["justifyLeft", AlignLeft, "Align left"],
  ["justifyCenter", AlignCenter, "Align center"],
  ["justifyRight", AlignRight, "Align right"],
  ["justifyFull", AlignJustify, "Justify"],
] as const
const EMOJI = [
  "😀",
  "😂",
  "😊",
  "😍",
  "👍",
  "👏",
  "🙏",
  "🎉",
  "🔥",
  "✅",
  "❌",
  "⚠️",
  "💡",
  "📎",
  "⭐",
  "❤️",
]

const toolButton =
  "flex h-8 min-w-8 shrink-0 cursor-pointer items-center justify-center gap-0 rounded-md px-0.5 text-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 data-[active=true]:bg-overlay-active"

function Sep() {
  return <span aria-hidden className="h-5 w-px shrink-0 bg-[#d5dce3]" />
}

/** A toolbar droplist: opens above the button, keeps the text selection, closes after a choice. */
function ToolMenu({
  trigger,
  title,
  disabled,
  children,
}: {
  trigger: React.ReactNode
  title: string
  disabled?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          title={title}
          aria-label={title}
          disabled={disabled}
          onMouseDown={(e) => e.preventDefault()}
          className={toolButton}
        >
          {trigger}
          <ChevronDown
            className="size-3.5 text-secondary-foreground"
            strokeWidth={1.5}
          />
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side="top"
          align="start"
          sideOffset={4}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onClick={() => setOpen(false)}
          className="z-50 rounded-md bg-popover p-1 text-sm shadow-popover outline-none"
        >
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

function RichTextEditorShadcn({
  value,
  defaultValue = "",
  onValueChange,
  label = "Label",
  required,
  error,
  hint,
  disabled,
  onAttach,
  className,
}: RichTextEditorShadcnProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const range = React.useRef<Range | null>(null)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const [focused, setFocused] = React.useState(false)
  const [empty, setEmpty] = React.useState(!(value ?? defaultValue))
  const [state, setState] = React.useState({
    b: false,
    i: false,
    u: false,
    ul: false,
    ol: false,
    align: "justifyLeft",
    color: "#000000",
  })
  const [link, setLink] = React.useState("")
  const [linkOpen, setLinkOpen] = React.useState(false)

  // Fill the editor with the initial / outside value, without moving the caret while typing.
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const next = value ?? defaultValue
    if (el.innerHTML !== next && (value !== undefined || el.innerHTML === "")) {
      el.innerHTML = next
      setEmpty(!el.textContent)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const inside = (n: Node | null) => !!n && !!ref.current?.contains(n)
  const refresh = React.useCallback(() => {
    const sel = document.getSelection()
    if (!sel || !sel.rangeCount || !inside(sel.anchorNode)) return
    range.current = sel.getRangeAt(0).cloneRange()
    const q = (c: string) => {
      try {
        return document.queryCommandState(c)
      } catch {
        return false
      }
    }
    const align =
      (["justifyCenter", "justifyRight", "justifyFull"] as const).find(q) ??
      "justifyLeft"
    const c = document.queryCommandValue("foreColor")
    const m = /rgb\((\d+), (\d+), (\d+)\)/.exec(c)
    const color = m
      ? "#" +
        [m[1], m[2], m[3]]
          .map((x) => (+x).toString(16).padStart(2, "0"))
          .join("")
      : "#000000"
    setState({
      b: q("bold"),
      i: q("italic"),
      u: q("underline"),
      ul: q("insertUnorderedList"),
      ol: q("insertOrderedList"),
      align,
      color,
    })
  }, [])
  React.useEffect(() => {
    document.addEventListener("selectionchange", refresh)
    return () => document.removeEventListener("selectionchange", refresh)
  }, [refresh])

  const emit = () => {
    const el = ref.current
    if (!el) return
    setEmpty(!el.textContent && !el.querySelector("img"))
    onValueChange?.(el.innerHTML)
  }
  const restore = () => {
    ref.current?.focus()
    const sel = document.getSelection()
    if (range.current && sel) {
      sel.removeAllRanges()
      sel.addRange(range.current)
    }
  }
  const run = (cmd: string, arg?: string) => {
    restore()
    document.execCommand("styleWithCSS", false, "true")
    document.execCommand(cmd, false, arg)
    emit()
    refresh()
  }
  const setSize = (px: number) => {
    restore()
    document.execCommand("fontSize", false, "7")
    ref.current?.querySelectorAll("font[size='7']").forEach((f) => {
      const span = document.createElement("span")
      span.style.fontSize = `${px}px`
      span.innerHTML = f.innerHTML
      f.replaceWith(span)
    })
    emit()
  }
  const createLink = () => {
    let url = link.trim()
    if (!url) return
    // Only web, mail and phone links: no "javascript:" and the like. Bare addresses get https://.
    if (!/^(https?:|mailto:|tel:|\/|#)/i.test(url)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return
      url = `https://${url}`
    }
    restore()
    const sel = document.getSelection()
    if (sel && sel.isCollapsed)
      document.execCommand(
        "insertHTML",
        false,
        `<a href="${url.replace(/"/g, "&quot;")}">${url.replace(/</g, "&lt;")}</a>`
      )
    else document.execCommand("createLink", false, url)
    setLink("")
    setLinkOpen(false)
    emit()
  }

  const keep = (e: React.MouseEvent) => e.preventDefault()
  const flat = (
    cmd: string,
    Icon: typeof Bold,
    title: string,
    active?: boolean
  ) => (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      data-active={active}
      disabled={disabled}
      onMouseDown={keep}
      onClick={() => run(cmd)}
      className={toolButton}
    >
      <Icon className="size-5" strokeWidth={1.5} />
    </button>
  )
  const menu = (
    trigger: React.ReactNode,
    title: string,
    content: React.ReactNode
  ) => (
    <ToolMenu trigger={trigger} title={title} disabled={disabled}>
      {content}
    </ToolMenu>
  )
  const AlignIcon = ALIGNS.find((a) => a[0] === state.align)?.[1] ?? AlignLeft
  const floats = focused || !empty

  return (
    <div
      data-slot="rich-text-editor"
      className={cn("flex w-full flex-col gap-1", className)}
    >
      <div
        data-error={error || undefined}
        data-disabled={disabled || undefined}
        className={cn(
          "relative flex flex-col rounded-md border bg-field-filled transition-colors",
          error
            ? "border-destructive"
            : "border-transparent hover:border-[#8f9eb4]",
          "focus-within:border-primary focus-within:ring-1 focus-within:ring-primary focus-within:ring-inset",
          "data-disabled:pointer-events-none data-disabled:opacity-50"
        )}
      >
        <div className="relative min-h-[151px] px-3 pt-3">
          <span
            className={cn(
              "pointer-events-none absolute left-3 text-muted-foreground transition-[top,font-size,line-height] duration-100",
              floats
                ? "top-[5px] text-[11px] leading-[14px]"
                : "top-3 text-[13px] leading-5",
              focused && "text-primary",
              error && "text-destructive"
            )}
          >
            {label}
            {required && <RequiredMark />}
          </span>
          <div
            ref={ref}
            role="textbox"
            aria-multiline
            aria-label={label}
            aria-required={required}
            aria-invalid={error || undefined}
            contentEditable={!disabled}
            suppressContentEditableWarning
            onInput={emit}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyUp={refresh}
            onMouseUp={refresh}
            className={cn(
              "min-h-[132px] pr-6 text-[13px] leading-5 text-foreground outline-none",
              "[&_a]:text-(--nc-blue-denim) [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5",
              floats && "pt-[9px]"
            )}
          />
          {error && (
            <img
              alt=""
              src={errorIcon}
              className="absolute top-3 right-3 size-5"
            />
          )}
        </div>

        <div
          role="toolbar"
          aria-label="Text formatting"
          className="flex flex-col gap-2 px-3 pb-2"
        >
          <div className="h-px bg-[#d5dce3]" />
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              title="Undo"
              aria-label="Undo"
              disabled={disabled}
              onMouseDown={keep}
              onClick={() => run("undo")}
              className={toolButton}
            >
              <Undo2 className="size-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              title="Redo"
              aria-label="Redo"
              disabled={disabled}
              onMouseDown={keep}
              onClick={() => run("redo")}
              className={toolButton}
            >
              <Redo2 className="size-5" strokeWidth={1.5} />
            </button>
            <Sep />
            {menu(
              <Type className="size-5" strokeWidth={1.5} />,
              "Text size",
              <ul className="flex w-[100px] flex-col">
                {SIZES.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onMouseDown={keep}
                      onClick={() => setSize(s)}
                      style={{ fontSize: s }}
                      className="flex h-9 w-full cursor-pointer items-center rounded-sm px-3 outline-none hover:bg-overlay-hover focus-visible:bg-overlay-hover"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {flat("bold", Bold, "Bold", state.b)}
            {flat("underline", Underline, "Underline", state.u)}
            {flat("italic", Italic, "Italic", state.i)}
            {menu(
              <span
                className="size-5 rounded-full"
                style={{ background: state.color }}
              />,
              "Text colour",
              <div className="grid grid-cols-3 gap-2 p-2">
                {COLORS.map(([name, hex]) => (
                  <button
                    key={hex}
                    type="button"
                    title={name}
                    aria-label={name}
                    onMouseDown={keep}
                    onClick={() => run("foreColor", hex)}
                    className="flex size-6 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring"
                    style={{ background: hex }}
                  >
                    {state.color === hex && (
                      <Check className="size-4 text-white" strokeWidth={2} />
                    )}
                  </button>
                ))}
              </div>
            )}
            <Sep />
            {menu(
              <AlignIcon className="size-5" strokeWidth={1.5} />,
              "Alignment",
              <div className="flex gap-1">
                {ALIGNS.map(([cmd, Icon, title]) => (
                  <button
                    key={cmd}
                    type="button"
                    title={title}
                    aria-label={title}
                    onMouseDown={keep}
                    onClick={() => run(cmd)}
                    className={cn(
                      toolButton,
                      state.align === cmd && "bg-overlay-active"
                    )}
                  >
                    <Icon className="size-5" strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            )}
            {flat("insertUnorderedList", List, "Bulleted list", state.ul)}
            {flat("insertOrderedList", ListOrdered, "Numbered list", state.ol)}
            <Sep />
            <PopoverPrimitive.Root open={linkOpen} onOpenChange={setLinkOpen}>
              <PopoverPrimitive.Trigger asChild>
                <button
                  type="button"
                  title="Link"
                  aria-label="Link"
                  disabled={disabled}
                  onMouseDown={keep}
                  className={toolButton}
                >
                  <Link2 className="size-5" strokeWidth={1.5} />
                </button>
              </PopoverPrimitive.Trigger>
              <PopoverPrimitive.Portal>
                <PopoverPrimitive.Content
                  side="top"
                  align="start"
                  sideOffset={4}
                  onCloseAutoFocus={(e) => e.preventDefault()}
                  className="z-50 flex w-[266px] flex-col gap-3 rounded-[10px] bg-popover p-3 shadow-popover outline-none"
                >
                  <input
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        createLink()
                      }
                    }}
                    placeholder="URL"
                    aria-label="URL"
                    className="h-8 rounded-md bg-field-filled px-3 text-[13px] outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={createLink}
                    className="h-8 self-start rounded-md bg-primary px-3 text-[13px] font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Create link
                  </button>
                </PopoverPrimitive.Content>
              </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>
            {menu(
              <Smile className="size-5" strokeWidth={1.5} />,
              "Emoji",
              <div className="grid w-[184px] grid-cols-6 gap-0.5">
                {EMOJI.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onMouseDown={keep}
                    onClick={() => run("insertText", m)}
                    className="flex size-7 cursor-pointer items-center justify-center rounded-sm text-base outline-none hover:bg-overlay-hover focus-visible:bg-overlay-hover"
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              title="Attach files"
              aria-label="Attach files"
              disabled={disabled}
              onMouseDown={keep}
              onClick={() => fileRef.current?.click()}
              className={toolButton}
            >
              <Paperclip className="size-5" strokeWidth={1.5} />
            </button>
            <input
              ref={fileRef}
              type="file"
              multiple
              hidden
              onChange={(e) => {
                if (e.target.files?.length)
                  onAttach?.(Array.from(e.target.files))
                e.target.value = ""
              }}
            />
          </div>
        </div>
      </div>
      {hint && (
        <p
          className={cn(
            "px-3 text-[11px] leading-[14px] text-muted-foreground",
            error && "text-destructive"
          )}
        >
          {hint}
        </p>
      )}
    </div>
  )
}

export { RichTextEditorShadcn }
