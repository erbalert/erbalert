import * as React from "react"
import { cn } from "cn"
import {
  CircleAlert,
  CloudUpload,
  File as FileIcon,
  Trash2,
} from "lucide-react"

import { AlertNotificationShadcn } from "@/components/ui/notification-shadcn"
import { LineProgressShadcn } from "@/components/ui/loader-shadcn"

/*
 * Netcracker X 2.0 Upload & Attachments (page 43. Upload & Attachments).
 * UploadShadcn ("1. Upload"): a dashed drop area (1px #b4bfcf, radius 10, fill #f2f3f5 at 40%) with a cloud icon, "Drop files here to attach or" and a blue "Browse" button.
 * Type "default" is 56px icon over the text (padding 32 / 48); "compact" is one line, 44px high, with a 20px icon; "compact-no-bg" is the same without the dashed box.
 * `error` puts the red Alert "Please upload a file" 8px under the area. Dragging files over the area (or, with `dropAnywhere`, anywhere in the window)
 * shows "Drop files here to attach" and "Moved files will be uploaded directly to attachments". The guide says drag-n-drop must always be doubled by the button, so the button is always there;
 * Browse opens the file dialog (Enter / Space on the focused button).
 * AttachmentShadcn ("2. Attachment"): "default" = document icon, blue 13px file name, grey size, trash button; "uploading" = name over a progress line with a cancel cross;
 * "error" = the same with a red line and "Upload Error" (red, 12px, with an error icon) under it.
 * shortenName: long names lose the middle part ("Driving Licence Arthur Objartel 1...890.jpg"); the last 3 characters of the name and the extension are always kept.
 */
type UploadShadcnProps = Omit<React.ComponentProps<"div">, "onDrop"> & {
  type?: "default" | "compact" | "compact-no-bg"
  /** Called with the files chosen with the button or dropped. */
  onFiles?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  /** Shows the red message under the area. */
  error?: React.ReactNode
  /** Catch drops on the whole window, not only on the area. */
  dropAnywhere?: boolean
  browseLabel?: string
}

function UploadShadcn({
  type = "default",
  onFiles,
  accept,
  multiple = true,
  disabled,
  error,
  dropAnywhere = false,
  browseLabel,
  className,
  ...props
}: UploadShadcnProps) {
  const compact = type !== "default"
  const [dragging, setDragging] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const depth = React.useRef(0)

  const take = React.useCallback(
    (list: FileList | null) => {
      if (!list || list.length === 0 || disabled) return
      const files = Array.from(list)
      onFiles?.(multiple ? files : files.slice(0, 1))
    },
    [onFiles, multiple, disabled]
  )

  // Drag over the whole window: a counter copes with enter / leave firing on children.
  React.useEffect(() => {
    if (!dropAnywhere || disabled) return
    const hasFiles = (e: DragEvent) => e.dataTransfer?.types.includes("Files")
    const enter = (e: DragEvent) => {
      if (!hasFiles(e)) return
      depth.current += 1
      setDragging(true)
    }
    const leave = (e: DragEvent) => {
      if (!hasFiles(e)) return
      depth.current = Math.max(0, depth.current - 1)
      if (depth.current === 0) setDragging(false)
    }
    const over = (e: DragEvent) => hasFiles(e) && e.preventDefault()
    const drop = (e: DragEvent) => {
      if (!hasFiles(e)) return
      e.preventDefault()
      depth.current = 0
      setDragging(false)
      take(e.dataTransfer?.files ?? null)
    }
    window.addEventListener("dragenter", enter)
    window.addEventListener("dragleave", leave)
    window.addEventListener("dragover", over)
    window.addEventListener("drop", drop)
    return () => {
      window.removeEventListener("dragenter", enter)
      window.removeEventListener("dragleave", leave)
      window.removeEventListener("dragover", over)
      window.removeEventListener("drop", drop)
    }
  }, [dropAnywhere, disabled, take])

  const browse = (
    <button
      type="button"
      disabled={disabled}
      onClick={() => input.current?.click()}
      className={cn(
        "-my-1 rounded-md px-0.5 py-1 text-primary outline-none hover:underline focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        compact
          ? "text-[15px] leading-[22px]"
          : "text-[13px] leading-5 font-medium"
      )}
    >
      {browseLabel ?? (compact ? "browse" : "Browse")}
    </button>
  )

  return (
    <div
      data-slot="upload"
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    >
      <div
        data-dragging={dragging || undefined}
        onDragOver={(e) => {
          if (disabled) return
          e.preventDefault()
          if (!dropAnywhere) setDragging(true)
        }}
        onDragLeave={() => !dropAnywhere && setDragging(false)}
        onDrop={(e) => {
          if (disabled || dropAnywhere) return
          e.preventDefault()
          setDragging(false)
          take(e.dataTransfer.files)
        }}
        className={cn(
          "flex items-center justify-center rounded-[10px] text-[15px] leading-[22px] text-secondary-foreground",
          type !== "compact-no-bg" &&
            "border border-dashed border-[#b4bfcf] bg-[#f2f3f5]/40 data-dragging:border-primary data-dragging:bg-[#e1f0fe]",
          type === "compact-no-bg" && "data-dragging:bg-[#e1f0fe]",
          compact
            ? "min-h-11 gap-2 px-12 py-1.5"
            : "flex-col gap-2.5 px-12 py-[31px]",
          disabled && "opacity-50"
        )}
      >
        {dragging ? (
          <div className="flex flex-col items-center gap-1 text-center">
            <span>Drop files here to attach</span>
            <span className="text-xs leading-4 text-muted-foreground">
              Moved files will be uploaded directly to attachments
            </span>
          </div>
        ) : (
          <>
            <CloudUpload
              aria-hidden
              className={compact ? "size-5 shrink-0" : "size-14"}
              strokeWidth={compact ? 1.5 : 1.25}
            />
            <span
              className={cn(
                "flex items-center gap-1 whitespace-nowrap",
                !compact && "min-h-11"
              )}
            >
              Drop files here to attach or {browse}
            </span>
          </>
        )}
        <input
          ref={input}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            take(e.target.files)
            e.target.value = ""
          }}
        />
      </div>
      {error && (
        <AlertNotificationShadcn type="error">{error}</AlertNotificationShadcn>
      )}
    </div>
  )
}

/** Cuts the middle of a long name: "Driving Licence Arthur Objartel 1...890.jpg". Keeps 3 characters before the extension and the extension. */
function shortenName(name: string, max = 26) {
  if (name.length <= max) return name
  const dot = name.lastIndexOf(".")
  const ext = dot > 0 ? name.slice(dot) : ""
  const base = dot > 0 ? name.slice(0, dot) : name
  const tail = base.slice(-3) + ext
  const head = Math.max(1, max - tail.length - 3)
  return `${base.slice(0, head)}...${tail}`
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024)
    return `${(bytes / 1024).toFixed(1).replace(/\.0$/, "")} KB`
  if (bytes < 1024 ** 3)
    return `${(bytes / 1024 / 1024).toFixed(1).replace(/\.0$/, "")} MB`
  return `${(bytes / 1024 ** 3).toFixed(1).replace(/\.0$/, "")} GB`
}

type AttachmentShadcnProps = Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  /** File size in bytes. */
  size?: number
  state?: "default" | "uploading" | "error"
  /** 0 to 100, while uploading. */
  progress?: number
  /** Trash button of a finished file. */
  onRemove?: () => void
  /** Cross of an upload in progress or failed. */
  onCancel?: () => void
  errorText?: string
  /** Longest name before the middle is cut. */
  maxNameLength?: number
}

function AttachmentShadcn({
  name,
  size,
  state = "default",
  progress = 0,
  onRemove,
  onCancel,
  errorText = "Upload Error",
  maxNameLength = 26,
  className,
  ...props
}: AttachmentShadcnProps) {
  const shown = shortenName(name, maxNameLength)
  if (state === "default") {
    return (
      <div
        data-slot="attachment"
        className={cn(
          "flex min-h-6 items-center justify-between gap-6",
          className
        )}
        {...props}
      >
        <div className="flex min-w-0 items-center gap-1 py-0.5 text-[13px] leading-5 text-[#0054e5]">
          <FileIcon aria-hidden className="size-5 shrink-0" strokeWidth={1.5} />
          <span title={name} className="truncate">
            {shown}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          {size !== undefined && (
            <span className="text-[13px] leading-5 text-muted-foreground">
              {formatSize(size)}
            </span>
          )}
          <button
            type="button"
            aria-label={`Remove ${name}`}
            onClick={onRemove}
            className="flex size-6 items-center justify-center rounded-md text-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Trash2 className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    )
  }
  const failed = state === "error"
  return (
    <div
      data-slot="attachment"
      data-state={state}
      className={cn("flex flex-col", className)}
      {...props}
    >
      <span
        title={name}
        className="truncate text-[13px] leading-5 text-foreground"
      >
        {shown}
      </span>
      <LineProgressShadcn
        value={failed ? 100 : progress}
        percent={false}
        error={failed}
        onCancel={onCancel}
        label={`Uploading ${name}`}
        className="[&_svg[aria-label=Error]]:hidden"
      />
      {failed && (
        <span className="flex items-center gap-1.5 text-xs leading-4 text-[#ff5260]">
          <CircleAlert
            aria-hidden
            className="size-4 shrink-0"
            strokeWidth={1.75}
          />
          {errorText}
        </span>
      )}
    </div>
  )
}

export { UploadShadcn, AttachmentShadcn, shortenName, formatSize }
