import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Info } from "lucide-react"

import { TooltipContentShadcn, TooltipShadcn, TooltipTriggerShadcn } from "@/components/ui/tooltip-shadcn"

/*
 * Netcracker X 2.0 Status (page 45. Status, sets "1. Status Medium", "2. Status Small", "3. Status Large"): a colored label for the state of an item.
 * Sizes: small 16px (12/16 text, icon 12), medium 20px (13/20), large 24px (13/20, py 2). Radius 6, px 8, 4px between text and the info icon.
 * Info: a small "i" at the end (85% opacity) with an explanation in a tooltip; it can be reached with the keyboard.
 * How to choose the color:
 *   blue   - the initial statuses, such as Open;
 *   violet - the system statuses when the user cannot affect the process; they change to the next status by themselves;
 *   green  - the statuses of the basic positive life cycle of the item;
 *   yellow - an interruption: the process waits for the user, or the user at least can affect it;
 *   red    - an irreversible error or an interruption of the life cycle;
 *   grey   - a neutral inactive state that does not need to grab attention (or a rare, almost inactive one where the user can still act).
 */
const statusVariants = cva("inline-flex shrink-0 items-center gap-1 rounded-md px-2 whitespace-nowrap [&_svg]:shrink-0", {
  variants: {
    color: {
      blue: "bg-[#c7dbff] text-[#0f2571]",
      green: "bg-[#c3f29e] text-[#073800]",
      yellow: "bg-[#fee077] text-[#472c00]",
      red: "bg-[#ffb9ab] text-[#520100]",
      violet: "bg-[#dec7ff] text-[#38016b]",
      grey: "bg-[#e3e6ec] text-[#30303e]",
    },
    size: {
      sm: "h-4 text-xs leading-4 [&_svg]:size-3",
      md: "h-5 text-sm leading-5 [&_svg]:size-4",
      lg: "h-6 py-0.5 text-sm leading-5 [&_svg]:size-4",
    },
  },
  defaultVariants: { color: "blue", size: "md" },
})

type StatusShadcnProps = Omit<React.ComponentProps<"span">, "color"> &
  VariantProps<typeof statusVariants> & {
    /** Explanation shown in a tooltip next to an "i" icon. */
    info?: React.ReactNode
  }

function StatusShadcn({ color, size, info, className, children, ...props }: StatusShadcnProps) {
  return (
    <span data-slot="status" className={cn(statusVariants({ color, size }), className)} {...props}>
      <span className="truncate">{children}</span>
      {info && (
        <TooltipShadcn>
          <TooltipTriggerShadcn asChild>
            <button
              type="button"
              aria-label="More information"
              className="flex items-center rounded-sm opacity-85 outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
            >
              <Info />
            </button>
          </TooltipTriggerShadcn>
          <TooltipContentShadcn>{info}</TooltipContentShadcn>
        </TooltipShadcn>
      )}
    </span>
  )
}

export { StatusShadcn, statusVariants }
