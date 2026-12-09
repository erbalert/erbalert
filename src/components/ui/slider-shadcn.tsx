import * as React from "react"
import { cn } from "cn"
import { Slider as SliderPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Slider (page 07. Slider, node 56847:543641).
 * One value or a range (pass two values). marks: values with a label and a dot under the track.
 * Hover, drag and keyboard focus show a tooltip with the value above the thumb.
 * The optional side icons of the Figma set are not built.
 */
type SliderShadcnProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Values that get a dot and a label under the track. */
  marks?: number[]
  /** Show the value tooltip above the thumb on hover/drag/focus. Default true. */
  tooltip?: boolean
}

function SliderShadcn({
  className,
  marks,
  tooltip = true,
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

  return (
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
        "group/slider relative flex h-8 w-60 touch-none items-center select-none data-disabled:cursor-not-allowed",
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
            "group/thumb relative block size-4 rounded-full bg-background shadow-raised outline-none",
            "hover:not-data-disabled:bg-control-hover focus-visible:ring-2 focus-visible:ring-primary",
            "data-disabled:opacity-60"
          )}
        >
          {tooltip && (
            <span
              className={cn(
                "pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-md bg-popover px-3 py-2 text-sm leading-5 whitespace-nowrap text-popover-foreground opacity-0 shadow-popover transition-opacity",
                "group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100 group-active/thumb:opacity-100",
                "after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-[7px] after:border-t-[8px] after:border-x-transparent after:border-t-popover"
              )}
            >
              {current[i]}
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
}

export { SliderShadcn }
