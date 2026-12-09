import * as React from "react"
import { cn } from "cn"
import { Slider as SliderPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Slider (page 07. Slider, node 56847:543641).
 * One value or a range (pass two values). marks: values with a label and a dot under the track.
 * Hover, drag and keyboard focus show a tooltip with the value above the thumb.
 * startIcon/endIcon: optional icon slots on the sides (Figma uses volume icons in its example).
 * Keyboard (Radix): arrows step the value, Home/End jump to the ends, PageUp/PageDown step by 10x.
 */
type SliderShadcnProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Values that get a dot and a label under the track. */
  marks?: number[]
  /** Show the value tooltip above the thumb on hover/drag/focus. Default true. */
  tooltip?: boolean
  /** Format the value shown in the tooltip, for example (v) => `${v}%`. */
  formatValue?: (value: number) => React.ReactNode
  /** Icon slots on the left and right of the track. */
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}

function SliderShadcn({
  className,
  marks,
  tooltip = true,
  formatValue,
  startIcon,
  endIcon,
  min = 0,
  max = 100,
  defaultValue,
  value,
  ...props
}: SliderShadcnProps) {
  const [inner, setInner] = React.useState<number[]>(defaultValue ?? [min])
  const current = value ?? inner
  const lo = current.length > 1 ? Math.min(...current) : min
  const hi = Math.max(...current)

  const root = (
    <SliderPrimitive.Root
      data-slot="slider"
      min={min}
      max={max}
      value={value}
      defaultValue={defaultValue ?? [min]}
      onValueChange={(v) => {
        setInner(v)
        props.onValueChange?.(v)
      }}
      className={cn(
        "group/slider relative flex h-8 min-w-0 flex-1 touch-none items-center select-none data-disabled:cursor-not-allowed",
        !startIcon && !endIcon && "w-60 flex-none",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1 grow rounded-full bg-slider-track group-hover/slider:not-data-disabled:bg-slider-track-hover">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary group-data-disabled/slider:bg-slider-range-disabled" />
      </SliderPrimitive.Track>
      {current.map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          className={cn(
            "group/thumb relative block size-4 cursor-pointer rounded-full bg-background shadow-slider-thumb outline-none",
            "hover:not-data-disabled:bg-slider-track focus-visible:border-2 focus-visible:border-slider-mark-active",
            "data-disabled:cursor-not-allowed data-disabled:shadow-slider-thumb-disabled"
          )}
        >
          {tooltip && (
            <span
              className={cn(
                "pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-md bg-popover px-3 py-2 text-sm leading-5 whitespace-nowrap text-popover-foreground opacity-0 shadow-popover transition-opacity",
                "group-hover/thumb:opacity-100 group-data-disabled/slider:hidden group-focus-visible/thumb:opacity-100 group-active/thumb:opacity-100",
                "after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-[7px] after:border-t-[8px] after:border-x-transparent after:border-t-popover"
              )}
            >
              {formatValue ? formatValue(current[i]) : current[i]}
            </span>
          )}
        </SliderPrimitive.Thumb>
      ))}
      {marks && (
        <div className="pointer-events-none absolute inset-x-2 top-4 h-0">
          {marks.map((m) => {
            const active = m >= lo && m <= hi
            return (
              <span
                key={m}
                className="absolute top-0 -translate-x-1/2"
                style={{ left: `${((m - min) / (max - min)) * 100}%` }}
              >
                <span
                  className={cn(
                    "absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full border-2 bg-background",
                    active
                      ? "border-slider-mark-active group-data-disabled/slider:border-slider-range-disabled"
                      : "border-slider-track"
                  )}
                />
                <span
                  className={cn(
                    "block pt-3 text-sm leading-5",
                    active ? "text-foreground" : "text-slider-mark-label-off"
                  )}
                >
                  {m}
                </span>
              </span>
            )
          })}
        </div>
      )}
    </SliderPrimitive.Root>
  )

  if (!startIcon && !endIcon) return root
  return (
    <div className="flex w-60 items-center gap-2 text-muted-foreground has-data-disabled:opacity-50 [&_svg]:size-4">
      {startIcon}
      {root}
      {endIcon}
    </div>
  )
}

export { SliderShadcn }
