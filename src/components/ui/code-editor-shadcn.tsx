import * as React from "react"
import { cn } from "cn"
import { Check, Copy } from "lucide-react"

import { inputShadcnVariants } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Code Editor (page "~. Code Editor", marked as work in progress in Figma).
 * A box with an optional header (label + copy button, 37px, 1px #d5dce3 separator), a numbers panel and the code in Roboto Mono 13px, row 20px
 * (size "large": 22px). Style: "default" is the grey field (#f2f3f5), "white" is the white one with a 1px border; focus is the 2px blue outline.
 * Editable: a transparent <textarea> lies over the coloured text, so typing, selection and undo are the browser's own.
 * readOnly: lines can be selected (click the number, or Cmd/Ctrl + click in the code) and are tinted #2e3a52 at 10%, as the Figma ".Row Selected=On".
 * The colours (comment #687076, keyword #cd1d8d, string #2333cf, property #793aaf, text #262626) are the ones of the Figma sample;
 * the highlighter is a small JavaScript-like one (`language="js"`); use language="none" for plain text.
 * Figma: up to 99 lines are drawn with numbers. `rows` is the visible height in lines, longer code scrolls.
 * Not built: the autocomplete panel from the "For Devs" frame, the expand button, Tab to indent (Tab moves the focus, so the keyboard is never trapped).
 */
const TOKEN =
  /(\/\/.*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`[^`]*`)|\b(import|true|false|null|undefined)\b|\b(new)\b|\b((?:const|let|var|function|class)\s+)([A-Za-z_$][\w$]*)|\b([A-Za-z_$][\w$]*)(?=\s*:)/g

function highlight(code: string, language: "js" | "none") {
  if (language === "none") return code
  const out: React.ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of code.matchAll(TOKEN)) {
    const at = m.index ?? 0
    if (at > last) out.push(code.slice(last, at))
    const [all, comment, str, kw, nw, decl, declName, prop] = m
    if (comment)
      out.push(
        <span key={k++} className="text-[#687076]">
          {all}
        </span>
      )
    else if (str)
      out.push(
        <span key={k++} className="text-[#2333cf]">
          {all}
        </span>
      )
    else if (kw)
      out.push(
        <span key={k++} className="text-[#cd1d8d]">
          {all}
        </span>
      )
    else if (nw || prop)
      out.push(
        <span key={k++} className="text-[#793aaf]">
          {all}
        </span>
      )
    else if (decl) {
      out.push(decl)
      out.push(
        <span key={k++} className="text-[#793aaf]">
          {declName}
        </span>
      )
    }
    last = at + all.length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

type CodeEditorShadcnProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Text in the header; the header is hidden when there is no label. */
  label?: string
  copy?: boolean
  lineNumbers?: boolean
  readOnly?: boolean
  surface?: "default" | "white"
  size?: "medium" | "large"
  language?: "js" | "none"
  /** Visible height in lines (Figma: 10, 20, 40, 99). */
  rows?: number
  selectedLines?: number[]
  onSelectedLinesChange?: (lines: number[]) => void
  className?: string
}

function CodeEditorShadcn({
  value,
  defaultValue = "",
  onValueChange,
  label,
  copy = true,
  lineNumbers = true,
  readOnly,
  surface = "default",
  size = "medium",
  language = "js",
  rows = 20,
  selectedLines,
  onSelectedLinesChange,
  className,
}: CodeEditorShadcnProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const code = value ?? inner
  const [innerSel, setInnerSel] = React.useState<number[]>([])
  const selected = selectedLines ?? innerSel
  const [copied, setCopied] = React.useState(false)
  const rowH = size === "large" ? 22 : 20
  const count = code.split("\n").length
  const areaRef = React.useRef<HTMLDivElement>(null)

  const setSelected = (next: number[]) => {
    setInnerSel(next)
    onSelectedLinesChange?.(next)
  }
  const toggleLine = (line: number) =>
    setSelected(
      selected.includes(line)
        ? selected.filter((l) => l !== line)
        : [...selected, line]
    )
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard is not available */
    }
  }

  const copyButton = copy && (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy code"}
      onClick={doCopy}
      className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-secondary-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-field-icon-focus focus-visible:outline-solid"
    >
      {copied ? (
        <Check className="size-4" strokeWidth={1.5} />
      ) : (
        <Copy className="size-4" strokeWidth={1.5} />
      )}
    </button>
  )

  return (
    <div
      data-slot="code-editor"
      data-readonly={readOnly || undefined}
      className={cn(
        inputShadcnVariants({
          variant: surface === "white" ? "outline" : "filled",
          size: "md",
        }),
        "h-auto flex-col items-stretch gap-0 overflow-hidden px-0 pb-[5px] text-[13px]",
        className
      )}
    >
      {label && (
        <div className="border-b border-[#d5dce3]">
          <div className="flex items-center justify-between gap-4 px-4 py-1.5">
            <span className="truncate leading-5 text-foreground">{label}</span>
            {copyButton}
          </div>
        </div>
      )}
      <div className="relative">
        <div
          ref={areaRef}
          style={{
            maxHeight: rows * rowH + 5,
            minHeight: Math.min(rows, count) * rowH + 5,
          }}
          className="nc-scrollbar overflow-auto pt-[5px] font-mono leading-5 font-medium text-[#262626]"
        >
          <div className="relative flex w-max min-w-full">
            {selected.map((line) => (
              <div
                key={line}
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bg-[#2e3a52]/10"
                style={{ top: (line - 1) * rowH, height: rowH }}
              />
            ))}
            {lineNumbers && (
              <div
                aria-hidden
                className="relative shrink-0 pr-[18px] pl-4 text-right text-muted-foreground select-none"
              >
                {Array.from({ length: count }, (_, i) => (
                  <div
                    key={i}
                    style={{ height: rowH, lineHeight: `${rowH}px` }}
                    className={cn("min-w-4", readOnly && "cursor-pointer")}
                    onClick={() => readOnly && toggleLine(i + 1)}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            )}
            <div
              className={cn(
                "relative grid min-w-0 flex-1 pr-4",
                !lineNumbers && "pl-4"
              )}
              onClick={(e) => {
                if (!readOnly || !(e.metaKey || e.ctrlKey)) return
                const top = e.currentTarget.getBoundingClientRect().top
                toggleLine(
                  Math.min(
                    count,
                    Math.max(1, Math.floor((e.clientY - top) / rowH) + 1)
                  )
                )
              }}
            >
              <pre
                aria-hidden
                className="col-start-1 row-start-1 m-0 font-[inherit] whitespace-pre"
                style={{ lineHeight: `${rowH}px` }}
              >
                {highlight(code, language)}
                {"\n"}
              </pre>
              <textarea
                aria-label={label ?? "Code"}
                value={code}
                readOnly={readOnly}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                wrap="off"
                onChange={(e) => {
                  setInner(e.target.value)
                  onValueChange?.(e.target.value)
                }}
                style={{ lineHeight: `${rowH}px` }}
                className={cn(
                  "col-start-1 row-start-1 m-0 resize-none overflow-hidden border-0 bg-transparent p-0 font-[inherit] whitespace-pre text-transparent caret-black outline-none",
                  readOnly && "cursor-default"
                )}
              />
            </div>
          </div>
        </div>
        {!label && copyButton && (
          <div className="absolute top-1 right-3">{copyButton}</div>
        )}
      </div>
    </div>
  )
}

export { CodeEditorShadcn }
