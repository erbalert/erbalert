"use client"

import * as React from "react"
import { cn } from "cn"
import { Tabs as TabsPrimitive } from "radix-ui"

/*
 * Netcracker X 2.0 Tabs (page 28. Tabs, component set 94065:510236, item .in/.TabItem 94065:510561).
 * A row of text tabs, 28px apart, 32px high, with an optional 1px separator line (#D5DCE3) under the whole row.
 * Each tab: an optional 20px icon, a name (13px medium) and an optional counter (12px, grey chip), 6px apart.
 * States: idle (black text), hover (2px light blue underline #4FC0F8), active (blue text and a 2px blue underline).
 * Behaviour (Figma): press Tab to focus the tab, press Enter to open it. So activation is manual; arrows move the focus.
 * Naming (Guide): short names, no more than two or three words, never on two lines (they do not wrap here).
 */
function TabsShadcn({
  className,
  activationMode = "manual",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      activationMode={activationMode}
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  )
}

type TabsListShadcnProps = React.ComponentProps<typeof TabsPrimitive.List> & {
  /** The 1px line under the row. */
  separator?: boolean
}

function TabsListShadcn({ className, separator = true, ...props }: TabsListShadcnProps) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "relative inline-flex w-fit max-w-full items-start gap-7",
        separator && "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border",
        className
      )}
      {...props}
    />
  )
}

type TabsTriggerShadcnProps = React.ComponentProps<typeof TabsPrimitive.Trigger> & {
  /** A 20px icon before the name. */
  icon?: React.ReactNode
  /** A number in a grey chip after the name. */
  counter?: React.ReactNode
}

function TabsTriggerShadcn({ className, icon, counter, children, ...props }: TabsTriggerShadcnProps) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "group/tab relative z-10 flex flex-col items-center gap-0.5 rounded-[3px] text-sm font-medium whitespace-nowrap text-foreground outline-none data-active:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="flex h-7 items-center gap-1.5 overflow-clip rounded-[3px] pt-1 pb-3">
        {icon && <span className="flex size-5 shrink-0 items-center justify-center [&_svg]:size-5">{icon}</span>}
        {children != null && <span>{children}</span>}
        {counter != null && (
          <span className="flex min-w-2 items-center justify-center rounded-[3px] bg-overlay-hover px-1 text-xs leading-4 font-medium text-secondary-foreground">
            {counter}
          </span>
        )}
      </span>
      <span className="h-0.5 w-full bg-transparent group-hover/tab:bg-info group-data-active/tab:bg-primary!" />
    </TabsPrimitive.Trigger>
  )
}

function TabsContentShadcn({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 text-sm outline-none", className)} {...props} />
}

export { TabsShadcn, TabsListShadcn, TabsTriggerShadcn, TabsContentShadcn }
