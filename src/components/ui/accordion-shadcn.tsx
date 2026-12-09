import * as React from "react"
import { cn } from "cn"
import { ChevronDown, ChevronRight } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Accordion (page 48. Accordion, "Accordion Item" 56298:544016, "Accordion" 56366:546935): a vertical list of headers that
 * show or hide their sections, to put a lot of content in a small space.
 * Size small: header 32px, 13/20 title, 16px chevron, content indent 20. Medium: 40px, 15/22, 20px, indent 24. Large: 52px, 18/28, 24px, indent 28.
 * Chevron left: it points right when closed and down when open, the content is indented under the title (4px gap to the title).
 * Chevron right: it points down when closed and up when open, it sits right after the title (8px gap), the content takes the full width.
 * Separated: a 1px line (#D5DCE3) under every item, 4px above and below it. Content text is 13/20 (large 15/22), 16px below it (large 20).
 * Your own content (a form, a table) goes straight into AccordionContentShadcn.
 * type "single" opens one item at a time (default, collapsible); type "multiple" lets several be open.
 * Keyboard: Tab goes to a header, Enter or Space opens and closes it, Arrow Up and Arrow Down move between headers, Home and End jump to the first and last.
 */
type AccordionContext = { size: "sm" | "md" | "lg"; chevron: "left" | "right"; separated: boolean }
const Ctx = React.createContext<AccordionContext>({ size: "md", chevron: "right", separated: false })

type AccordionShadcnProps = (
  | Omit<React.ComponentProps<typeof AccordionPrimitive.Root> & { type: "single" }, "dir">
  | Omit<React.ComponentProps<typeof AccordionPrimitive.Root> & { type: "multiple" }, "dir">
) &
  Partial<AccordionContext>

function AccordionShadcn({ size = "md", chevron = "right", separated = false, className, ...props }: AccordionShadcnProps) {
  const value = React.useMemo(() => ({ size, chevron, separated }), [size, chevron, separated])
  const rootProps = props.type === "single" ? { collapsible: true, ...props } : props
  return (
    <Ctx.Provider value={value}>
      <AccordionPrimitive.Root data-slot="accordion" className={cn("w-full", className)} {...(rootProps as React.ComponentProps<typeof AccordionPrimitive.Root>)} />
    </Ctx.Provider>
  )
}

function AccordionItemShadcn({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  const { separated } = React.useContext(Ctx)
  return (
    <AccordionPrimitive.Item data-slot="accordion-item" className={className} {...props}>
      {children}
      {separated && <div aria-hidden className="py-1"><div className="h-px bg-[#d5dce3]" /></div>}
    </AccordionPrimitive.Item>
  )
}

const triggerSize = {
  sm: "min-h-8 py-1.5 text-sm leading-5 [&_svg]:size-4",
  md: "min-h-10 py-[9px] text-base leading-[22px] [&_svg]:size-5",
  lg: "min-h-[52px] py-3 text-lg leading-7 [&_svg]:size-6",
}

function AccordionTriggerShadcn({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  const { size, chevron } = React.useContext(Ctx)
  const left = chevron === "left"
  const icon = (
    <span aria-hidden className="flex shrink-0 items-center text-secondary-foreground transition-transform">
      {left ? (
        <ChevronRight strokeWidth={1.5} className="transition-transform group-data-[state=open]/trigger:rotate-90" />
      ) : (
        <ChevronDown strokeWidth={1.5} className="transition-transform group-data-[state=open]/trigger:rotate-180" />
      )}
    </span>
  )
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/trigger flex flex-1 cursor-pointer items-start rounded-sm text-left text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
          left ? "gap-1" : "gap-2",
          left ? "[&>span:first-child]:self-center" : "[&>span:last-child]:self-center",
          triggerSize[size],
          className
        )}
        {...props}
      >
        {left && icon}
        <span className={cn("min-w-0", left && "flex-1")}>{children}</span>
        {!left && icon}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

const contentIndent = { sm: "pl-5", md: "pl-6", lg: "pl-7" }

function AccordionContentShadcn({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  const { size, chevron } = React.useContext(Ctx)
  return (
    <AccordionPrimitive.Content data-slot="accordion-content" className="overflow-hidden" {...props}>
      <div className={cn(chevron === "left" && contentIndent[size], size === "lg" ? "pb-5 text-base leading-[22px]" : "pb-4 text-sm leading-5", "text-foreground", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { AccordionShadcn, AccordionItemShadcn, AccordionTriggerShadcn, AccordionContentShadcn }
