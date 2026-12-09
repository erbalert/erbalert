import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { CircleAlert, X } from "lucide-react"

/*
 * Netcracker X 2.0 Loader & Progress (page 42): three components.
 * CircularLoaderShadcn: shows that a short, indeterminate process runs (2-5 seconds); it can sit inside a button or an input.
 *   Sizes 16 / 20 / 32 / 48 (stroke 1.5 / 2 / 3 / 4), colors blue, white, green, red (or "current": the text color, for buttons).
 * LineLoaderShadcn: an alternative for a process of at most 10-20 seconds, such as loading a page (indeterminate bar).
 *   Sizes small 4px, medium 6px, large 8px; colors blue, red, green; the track is grey 6% on a white background or white 20% on a dark one.
 * LineProgressShadcn: for a long process (more than 10 seconds), it shows the percent of completion. The percent (13/20) can stand left or right of the bar,
 *   or above or below it, on the left or on the right. Optional cancel button (X) and an error state (a red bar and an error icon).
 * The percent is read by screen readers (role progressbar).
 */
const circleSizes = { 16: 1.5, 20: 2, 32: 3, 48: 4 } as const
const circleColors = { current: "text-current", blue: "text-primary", white: "text-white", green: "text-[#00bb5b]", red: "text-[#ff5260]" }

type CircularLoaderShadcnProps = Omit<React.ComponentProps<"svg">, "color"> & {
  size?: keyof typeof circleSizes
  color?: keyof typeof circleColors
  label?: string
}

function CircularLoaderShadcn({ size = 32, color = "blue", label = "Loading", className, ...props }: CircularLoaderShadcnProps) {
  const stroke = circleSizes[size]
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <svg
      data-slot="circular-loader"
      role="status"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn("shrink-0 animate-spin motion-reduce:animate-[spin_2s_linear_infinite]", circleColors[color], className)}
      {...props}
    >
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${c * 0.3} ${c}`}
      />
    </svg>
  )
}

const trackVariants = cva("relative w-full overflow-hidden rounded-full", {
  variants: {
    size: { sm: "h-1", md: "h-1.5", lg: "h-2" },
    background: { light: "bg-overlay-idle", dark: "bg-white/20" },
  },
  defaultVariants: { size: "md", background: "light" },
})
const barColors = { blue: "bg-primary", red: "bg-[#ff5260]", green: "bg-[#00bb5b]" }

type LineLoaderShadcnProps = React.ComponentProps<"div"> & {
  size?: "sm" | "md" | "lg"
  color?: keyof typeof barColors
  /** Track for a white background (light) or a dark one (dark). */
  background?: "light" | "dark"
  label?: string
}

function LineLoaderShadcn({ size, color = "blue", background, label = "Loading", className, ...props }: LineLoaderShadcnProps) {
  return (
    <div data-slot="line-loader" role="progressbar" aria-label={label} className={cn(trackVariants({ size, background }), className)} {...props}>
      <div className={cn("absolute inset-y-0 left-0 w-2/5 rounded-full [animation:nc-line-slide_1.4s_ease-in-out_infinite] motion-reduce:[animation-duration:3s]", barColors[color])} />
    </div>
  )
}

type PercentPosition = "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | false

type LineProgressShadcnProps = Omit<React.ComponentProps<"div">, "color"> & {
  /** 0 to 100. */
  value: number
  size?: "sm" | "md" | "lg"
  color?: keyof typeof barColors
  background?: "light" | "dark"
  percent?: PercentPosition
  error?: boolean
  /** Shows the cancel button. */
  onCancel?: () => void
  label?: string
}

function LineProgressShadcn({
  value,
  size,
  color = "blue",
  background,
  percent = "right",
  error = false,
  onCancel,
  label = "Progress",
  className,
  ...props
}: LineProgressShadcnProps) {
  const v = Math.min(100, Math.max(0, value))
  const text = percent ? <span className="shrink-0 text-sm leading-5 text-foreground">{Math.round(v)}%</span> : null
  const bar = (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      className={cn(trackVariants({ size, background }), "min-w-0 flex-1")}
    >
      <div className={cn("h-full rounded-full transition-[width]", error ? barColors.red : barColors[color])} style={{ width: `${v}%` }} />
    </div>
  )
  const extras = (
    <>
      {error && <CircleAlert aria-label="Error" className="size-5 shrink-0 text-[#ff5260]" strokeWidth={1.75} />}
      {onCancel && (
        <button
          type="button"
          aria-label="Cancel"
          onClick={onCancel}
          className="flex size-6 shrink-0 items-center justify-center rounded-md text-secondary-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      )}
    </>
  )
  const stacked = percent && percent.includes("-")
  return (
    <div data-slot="line-progress" className={cn("w-full", className)} {...props}>
      {stacked ? (
        <div className="flex flex-col gap-1.5">
          {percent.startsWith("top") && <div className={cn("flex", percent.endsWith("right") && "justify-end")}>{text}</div>}
          <div className="flex items-center gap-1.5">
            {bar}
            {extras}
          </div>
          {percent.startsWith("bottom") && <div className={cn("flex", percent.endsWith("right") && "justify-end")}>{text}</div>}
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {percent === "left" && text}
          {bar}
          {percent === "right" && text}
          {extras}
        </div>
      )}
    </div>
  )
}

export { CircularLoaderShadcn, LineLoaderShadcn, LineProgressShadcn }
