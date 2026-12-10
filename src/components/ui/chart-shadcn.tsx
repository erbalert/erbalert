import * as React from "react"
import { cn } from "cn"

/*
 * Netcracker X 2.0 Graphs (page "~. Graphs"): the Graph Colors palette (tokens/charts.css) and the chart cards of the Figma frame, drawn as plain SVG,
 * with no chart library: ChartCardShadcn (white card, radius 10, title 15px), ChartLegendShadcn, LineChartShadcn (straight or smooth lines),
 * BarChartShadcn (grouped or stacked columns), DonutChartShadcn, GaugeChartShadcn and StatCardShadcn (ring or icon tile).
 * Series take their colours from the palette in Figma order (red, orange, yellow, lime, green, teal, cyan, blue, indigo, violet, magenta, pink, stone, slate, brown).
 * The sizes and fonts follow the Figma samples (axis text 12px, grid lines light grey); the data and the tick count are yours.
 * Not built: the horizontal bar lists ("Object 1..5"), the range band on the stacked chart, tooltips and animation. For heavy use (zoom, brush, live data) take a real chart library
 * and feed it the same graph-* colour tokens.
 */
const graphHues = [
  "red",
  "orange",
  "yellow",
  "lime",
  "green",
  "teal",
  "cyan",
  "blue",
  "indigo",
  "violet",
  "magenta",
  "pink",
  "stone",
  "slate",
  "brown",
] as const
type GraphHue = (typeof graphHues)[number]
/** CSS colour of a palette hue: "primary", "dark" accent, or a light tint (50, 30, 20, 10 percent). */
const graphColor = (
  hue: GraphHue,
  tone: "" | "dark" | "50" | "30" | "20" | "10" = ""
) => `var(--graph-${hue}${tone ? `-${tone}` : ""})`
const seriesColor = (i: number) => graphColor(graphHues[i % graphHues.length])

type Series = { name: string; data: number[]; color?: string }

function niceMax(max: number, ticks = 5) {
  if (max <= 0) return { top: 1, step: 1 / ticks }
  const raw = max / ticks
  const pow = 10 ** Math.floor(Math.log10(raw))
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw
  return { top: step * ticks, step }
}

function ChartCardShadcn({
  title,
  children,
  className,
}: {
  title?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="chart-card"
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-[10px] bg-card p-4 shadow-card",
        className
      )}
    >
      {title && (
        <h3 className="text-[15px] leading-[22px] font-normal text-foreground">
          {title}
        </h3>
      )}
      {children}
    </div>
  )
}

function ChartLegendShadcn({
  items,
}: {
  items: { name: string; color: string }[]
}) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs leading-4 text-secondary-foreground">
      {items.map((it) => (
        <li key={it.name} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-2 rounded-full"
            style={{ background: it.color }}
          />
          {it.name}
        </li>
      ))}
    </ul>
  )
}

/** The chart is drawn in real pixels: the width of its box is measured, so the text keeps its size when the card is narrow. */
function useWidth(initial = 600) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [w, setW] = React.useState(initial)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) =>
      setW(Math.max(200, Math.round(e.contentRect.width)))
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [w, ref] as const
}
const PAD = { l: 30, r: 6, t: 8, b: 22 }

function Axes({
  W,
  top,
  step,
  labels,
  height,
  every = 1,
}: {
  W: number
  top: number
  step: number
  labels: string[]
  height: number
  every?: number
}) {
  const innerH = height - PAD.t - PAD.b
  const ticks = Math.round(top / step)
  // Thin the labels out when they would touch: about 7px per letter plus a gap.
  const slot = (W - PAD.l - PAD.r) / labels.length
  const need = Math.ceil(
    (Math.max(...labels.map((l) => l.length)) * 7 + 8) / slot || 1
  )
  const skip = Math.max(every, need)
  return (
    <g fontSize="12" className="fill-foreground">
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const y = PAD.t + innerH - (i / ticks) * innerH
        return (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="#e8ebef" />
            <text x={PAD.l - 6} y={y + 4} textAnchor="end">
              {Number((i * step).toFixed(2))}
            </text>
          </g>
        )
      })}
      {labels.map((l, i) =>
        i % skip === 0 ? (
          <text
            key={i}
            x={PAD.l + ((i + 0.5) / labels.length) * (W - PAD.l - PAD.r)}
            y={height - 5}
            textAnchor="middle"
          >
            {l}
          </text>
        ) : null
      )}
    </g>
  )
}

type LineChartProps = {
  series: Series[]
  labels: string[]
  smooth?: boolean
  height?: number
  labelEvery?: number
  className?: string
}

function smoothPath(pts: [number, number][]) {
  if (pts.length < 3)
    return pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ")
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] ?? p2
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d
}

function LineChartShadcn({
  series,
  labels,
  smooth,
  height = 200,
  labelEvery = 1,
  className,
}: LineChartProps) {
  const [W, ref] = useWidth()
  const { top, step } = niceMax(Math.max(...series.flatMap((s) => s.data)))
  const innerH = height - PAD.t - PAD.b
  const x = (i: number) =>
    PAD.l + ((i + 0.5) / labels.length) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + innerH - (v / top) * innerH
  return (
    <div
      ref={ref}
      className={cn("flex min-w-0 flex-col gap-3 overflow-hidden", className)}
    >
      <svg
        viewBox={`0 0 ${W} ${height}`}
        role="img"
        aria-label="Line chart"
        width={W}
        height={height}
        className="block"
      >
        <Axes
          W={W}
          top={top}
          step={step}
          labels={labels}
          height={height}
          every={labelEvery}
        />
        {series.map((s, si) => {
          const pts = s.data.map((v, i) => [x(i), y(v)] as [number, number])
          const color = s.color ?? seriesColor(si)
          return (
            <path
              key={s.name}
              d={
                smooth
                  ? smoothPath(pts)
                  : pts
                      .map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`)
                      .join(" ")
              }
              fill="none"
              strokeWidth="1.5"
              strokeLinejoin="round"
              style={{ stroke: color }}
            />
          )
        })}
      </svg>
      <ChartLegendShadcn
        items={series.map((s, i) => ({
          name: s.name,
          color: s.color ?? seriesColor(i),
        }))}
      />
    </div>
  )
}

type BarChartProps = {
  series: Series[]
  labels: string[]
  stacked?: boolean
  height?: number
  className?: string
}

function BarChartShadcn({
  series,
  labels,
  stacked,
  height = 200,
  className,
}: BarChartProps) {
  const [W, ref] = useWidth()
  const totals = labels.map((_, i) => series.reduce((a, s) => a + s.data[i], 0))
  const { top, step } = niceMax(
    stacked ? Math.max(...totals) : Math.max(...series.flatMap((s) => s.data))
  )
  const innerH = height - PAD.t - PAD.b
  const gw = (W - PAD.l - PAD.r) / labels.length
  const bw = stacked
    ? Math.min(14, gw * 0.5)
    : Math.min(14, (gw * 0.7) / series.length)
  const h = (v: number) => (v / top) * innerH
  return (
    <div
      ref={ref}
      className={cn("flex min-w-0 flex-col gap-3 overflow-hidden", className)}
    >
      <svg
        viewBox={`0 0 ${W} ${height}`}
        role="img"
        aria-label="Bar chart"
        width={W}
        height={height}
        className="block"
      >
        <Axes W={W} top={top} step={step} labels={labels} height={height} />
        {labels.map((_, li) => {
          const cx = PAD.l + (li + 0.5) * gw
          return series.map((s, si) => {
            const color = s.color ?? seriesColor(si)
            const v = s.data[li]
            const bx = stacked
              ? cx - bw / 2
              : cx - (bw * series.length) / 2 + si * bw
            const by = stacked
              ? PAD.t +
                innerH -
                h(series.slice(0, si + 1).reduce((a, x) => a + x.data[li], 0))
              : PAD.t + innerH - h(v)
            return (
              <rect
                key={`${li}-${s.name}`}
                x={bx}
                y={by}
                width={bw}
                height={h(v)}
                rx="1"
                style={{ fill: color }}
              />
            )
          })
        })}
      </svg>
      <ChartLegendShadcn
        items={series.map((s, i) => ({
          name: s.name,
          color: s.color ?? seriesColor(i),
        }))}
      />
    </div>
  )
}

type Slice = { name: string; value: number; color?: string }

function DonutChartShadcn({
  data,
  value,
  caption,
  size = 170,
  className,
}: {
  data: Slice[]
  value?: React.ReactNode
  caption?: string
  size?: number
  className?: string
}) {
  const total = data.reduce((a, d) => a + d.value, 0)
  const sw = size * 0.2
  const r = (size - sw) / 2
  const c = 2 * Math.PI * r
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label="Donut chart"
          className="-rotate-90"
        >
          {data.map((d, i) => {
            const len = (d.value / total) * c
            const before =
              (data.slice(0, i).reduce((a, x) => a + x.value, 0) / total) * c
            return (
              <circle
                key={d.name}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                strokeWidth={sw}
                strokeDasharray={`${Math.max(len - 1.5, 0)} ${c}`}
                strokeDashoffset={-before}
                style={{ stroke: d.color ?? seriesColor(i) }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl leading-6 text-foreground">
            {value ?? total}
          </span>
          {caption && (
            <span className="text-xs leading-4 text-secondary-foreground">
              {caption}
            </span>
          )}
        </div>
      </div>
      <ChartLegendShadcn
        items={data.map((d, i) => ({
          name: d.name,
          color: d.color ?? seriesColor(i),
        }))}
      />
    </div>
  )
}

function GaugeChartShadcn({
  data,
  value,
  caption,
  size = 200,
  className,
}: {
  data: Slice[]
  value?: React.ReactNode
  caption?: string
  size?: number
  className?: string
}) {
  const total = data.reduce((a, d) => a + d.value, 0)
  const sw = size * 0.14
  const r = (size - sw) / 2
  const cx = size / 2
  const cy = size / 2
  const pt = (t: number) => [
    cx + r * Math.cos(Math.PI * (1 + t)),
    cy + r * Math.sin(Math.PI * (1 + t)),
  ]
  const gap = 0.012
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        className="relative"
        style={{ width: size, height: size / 2 + sw / 2 }}
      >
        <svg
          viewBox={`0 0 ${size} ${size / 2 + sw / 2}`}
          role="img"
          aria-label="Gauge chart"
        >
          {data.map((d, i) => {
            const start = data.slice(0, i).reduce((x, y) => x + y.value, 0)
            const t0 = start / total + (i ? gap : 0)
            const t1 =
              (start + d.value) / total - (i < data.length - 1 ? gap : 0)
            const [x0, y0] = pt(t0)
            const [x1, y1] = pt(t1)
            return (
              <path
                key={d.name}
                d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`}
                fill="none"
                strokeWidth={sw}
                style={{ stroke: d.color ?? seriesColor(i) }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center">
          <span className="text-xl leading-6 text-foreground">
            {value ?? total}
          </span>
          {caption && (
            <span className="text-xs leading-4 text-secondary-foreground">
              {caption}
            </span>
          )}
        </div>
      </div>
      <ChartLegendShadcn
        items={data.map((d, i) => ({
          name: d.name,
          color: d.color ?? seriesColor(i),
        }))}
      />
    </div>
  )
}

type StatCardProps = {
  value: React.ReactNode
  caption: string
  percent?: number
  icon?: React.ReactNode
  color?: string
  className?: string
}

/** A small card: a progress ring with a percentage, or a coloured icon tile, then the number and a caption. */
function StatCardShadcn({
  value,
  caption,
  percent,
  icon,
  color = seriesColor(7),
  className,
}: StatCardProps) {
  const r = 12
  const c = 2 * Math.PI * r
  return (
    <div
      data-slot="stat-card"
      className={cn(
        "flex items-center gap-3 rounded-[6px] bg-card p-3 shadow-card",
        className
      )}
    >
      {percent !== undefined ? (
        <div className="relative size-8 shrink-0">
          <svg viewBox="0 0 32 32" className="-rotate-90" aria-hidden>
            <circle
              cx="16"
              cy="16"
              r={r}
              fill="none"
              stroke="#e8ebef"
              strokeWidth="2"
            />
            <circle
              cx="16"
              cy="16"
              r={r}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${(percent / 100) * c} ${c}`}
              style={{ stroke: color }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-medium text-foreground">
            {percent}%
          </span>
        </div>
      ) : (
        icon && (
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-md text-white [&_svg]:size-4"
            style={{ background: color }}
          >
            {icon}
          </span>
        )
      )}
      <div className="min-w-0">
        <div className="text-[15px] leading-5 text-foreground">{value}</div>
        <div className="truncate text-xs leading-4 text-secondary-foreground">
          {caption}
        </div>
      </div>
    </div>
  )
}

export {
  ChartCardShadcn,
  ChartLegendShadcn,
  LineChartShadcn,
  BarChartShadcn,
  DonutChartShadcn,
  GaugeChartShadcn,
  StatCardShadcn,
  graphHues,
  graphColor,
}
export type { GraphHue, Series, Slice }
