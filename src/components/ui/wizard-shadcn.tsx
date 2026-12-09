import * as React from "react"
import { cn } from "cn"
import { Check, CircleAlert } from "lucide-react"

/*
 * Netcracker X 2.0 Wizard (page 30. Wizard, steps ".in/.step hrz|vrt number|icon|dot"; the wizard walks through a defined step-by-step process).
 * Orientation: horizontal (across the top, steps share the width, a line runs between circles) or vertical (use it on the left when there are many steps;
 * if there is no room on the left, put it on top). Type: number (20px circle with the step number), icon (your 20px icon) or dot (11px, 7px for the others).
 * States: current = filled blue circle with a white number; passed = blue ring with a check mark and a blue line; coming = grey ring at 50%;
 * loading = a spinner instead of the circle; error = red.
 * Names are 13px black, description (optional) is 12px grey.
 * By default a next step cannot be chosen before the current one is filled in: only the passed steps and the current one respond to a click.
 * `available` makes every step clickable (Figma "Available").
 * Keyboard: Tab goes through the available steps, Enter or Space opens one.
 */
type WizardStep = {
  value: string
  label: string
  description?: string
  /** Icon of the "icon" type, 20px. */
  icon?: React.ReactNode
  status?: "loading" | "error"
}

type WizardShadcnProps = Omit<React.ComponentProps<"nav">, "onChange"> & {
  steps: WizardStep[]
  /** Value of the current step. */
  value: string
  onValueChange?: (value: string) => void
  orientation?: "horizontal" | "vertical"
  type?: "number" | "icon" | "dot"
  /** Every step can be opened, not only the passed ones. */
  available?: boolean
}

const blue = "bg-primary"

function Marker({ step, index, mode, type }: { step: WizardStep; index: number; mode: "passed" | "current" | "coming"; type: "number" | "icon" | "dot" }) {
  const error = step.status === "error"
  if (step.status === "loading")
    return <span aria-hidden className="size-5 shrink-0 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
  if (type === "dot") {
    const big = mode === "current"
    return (
      <span aria-hidden className="flex h-5 w-[11px] shrink-0 items-center justify-center">
        <span className={cn("rounded-full", big ? "size-[11px]" : "size-[7px]", error ? "bg-destructive" : mode === "coming" ? "bg-[#8f9eb4]" : blue)} />
      </span>
    )
  }
  if (type === "icon") {
    return (
      <span aria-hidden className={cn("flex size-5 shrink-0 items-center justify-center [&_svg]:size-4", error ? "text-destructive" : mode === "coming" ? "text-secondary-foreground" : "text-primary")}>
        {step.icon}
      </span>
    )
  }
  if (error)
    return (
      <span aria-hidden className="flex size-5 shrink-0 items-center justify-center text-destructive [&_svg]:size-5">
        <CircleAlert />
      </span>
    )
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full text-sm leading-5",
        mode === "current" && "bg-primary text-primary-foreground",
        mode === "passed" && "border border-primary text-primary",
        mode === "coming" && "border border-secondary-foreground/80 text-muted-foreground"
      )}
    >
      {mode === "passed" ? <Check className="size-3" strokeWidth={2.5} /> : index + 1}
    </span>
  )
}

function WizardShadcn({
  steps,
  value,
  onValueChange,
  orientation = "horizontal",
  type = "number",
  available = false,
  className,
  ...props
}: WizardShadcnProps) {
  const current = Math.max(
    0,
    steps.findIndex((s) => s.value === value)
  )
  const vertical = orientation === "vertical"

  return (
    <nav data-slot="wizard" data-orientation={orientation} aria-label="Wizard" className={cn(vertical ? "w-fit" : "w-full", className)} {...props}>
      <ol className={cn("flex", vertical ? "flex-col" : "w-full")}>
        {steps.map((step, i) => {
          const mode = i < current ? "passed" : i === current ? "current" : "coming"
          const clickable = available || i <= current
          const error = step.status === "error"
          const lineIn = i <= current // the segment before the step is blue up to the current step
          const lineOut = i < current
          const markerBlock = <Marker step={step} index={i} mode={mode} type={type} />

          const text = (
            <span className={cn("flex flex-col gap-1", vertical ? "pb-4 text-left whitespace-nowrap" : "items-center text-center")}>
              <span className={cn("text-sm leading-5", error ? "text-destructive" : "text-foreground")}>{step.label}</span>
              {step.description && <span className="text-xs leading-4 text-secondary-foreground">{step.description}</span>}
            </span>
          )

          const body = vertical ? (
            <>
              <span className="flex flex-col items-center gap-2 pr-2">
                {markerBlock}
                {i < steps.length - 1 && <span aria-hidden className={cn("min-h-7 w-px flex-1", lineOut ? blue : "bg-[#b4bfcf]/50")} />}
              </span>
              {text}
            </>
          ) : (
            <>
              <span className="flex w-full items-center gap-2">
                <span aria-hidden className={cn("h-px flex-1", i === 0 ? "bg-transparent" : lineIn ? blue : "bg-[#b4bfcf]/50")} />
                {markerBlock}
                <span aria-hidden className={cn("h-px flex-1", i === steps.length - 1 ? "bg-transparent" : lineOut ? blue : "bg-[#b4bfcf]/50")} />
              </span>
              {text}
            </>
          )

          return (
            <li key={step.value} className={cn(!vertical && "flex min-w-0 flex-1", mode === "coming" && !error && "opacity-50")}>
              <button
                type="button"
                disabled={!clickable}
                aria-current={mode === "current" ? "step" : undefined}
                onClick={() => onValueChange?.(step.value)}
                className={cn(
                  "flex rounded-md text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default",
                  vertical ? "gap-0" : "w-full flex-col gap-1",
                  !clickable && "pointer-events-none"
                )}
              >
                {body}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { WizardShadcn }
export type { WizardStep }
