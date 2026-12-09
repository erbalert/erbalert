import * as React from "react"
import { cn } from "cn"

import arrowLeft from "@/assets/figma/arrow-left.svg"
import collapseIcon from "@/assets/figma/menu-collapse.svg"
import { TooltipContentShadcn, TooltipShadcn, TooltipTriggerShadcn } from "@/components/ui/tooltip-shadcn"

/*
 * Netcracker X 2.0 Menu (page 27. Menu, node 95184:512487, items .in/.Menu Item 95184:512469): the navigation menu on the left.
 * 180px wide when expanded (do not change the width), 36px (icons only) when collapsed. 24px above, 16px below.
 * Items are 32px high with 16px between them: a 20px icon and a name (13px medium, 8px apart). The active item has a 3px blue bar
 * on the left and blue text; hover shows a light blue bar (#4FC0F8); idle is black. The first item starts 16px from the left.
 * Optional Back button on top (blue, 80%). The Collapse / Expand button is fixed at the bottom, 24px below the last item
 * when there are many items and the list scrolls. When collapsed, hovering or focusing an item shows its name in a tooltip.
 * Small screens (overlay): the menu is collapsed, opens only by a click on Expand and lies over the page; it collapses after a
 * click on an item, on Collapse, outside of the menu, or on Esc.
 * Keyboard: Tab focuses an item, Arrow Down / Arrow Up move the focus, Enter or Space opens it.
 * Names: short, one line, never two rows; do not change the menu width.
 */
type MenuItem = {
  value: string
  label: string
  icon: React.ReactNode
  href?: string
  disabled?: boolean
}

type MenuShadcnProps = Omit<React.ComponentProps<"nav">, "onSelect"> & {
  items: MenuItem[]
  /** Value of the active item. */
  value?: string
  onValueChange?: (value: string) => void
  /** Collapsed state (controlled). */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** Shows the Back button on top. */
  onBack?: () => void
  backLabel?: string
  /** Small screen mode: expanded menu lies over the page and closes by itself. */
  overlay?: boolean
}

const focusRing = "outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring"

function MenuShadcn({
  items,
  value,
  onValueChange,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  onBack,
  backLabel = "Back",
  overlay = false,
  className,
  ...props
}: MenuShadcnProps) {
  const [inner, setInner] = React.useState(overlay ? true : defaultCollapsed)
  const collapsed = collapsedProp ?? inner
  const rootRef = React.useRef<HTMLElement>(null)
  const setCollapsed = React.useCallback(
    (next: boolean) => {
      setInner(next)
      onCollapsedChange?.(next)
    },
    [onCollapsedChange]
  )

  React.useEffect(() => {
    if (!overlay || collapsed) return
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setCollapsed(true)
    }
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setCollapsed(true)
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [overlay, collapsed, setCollapsed])

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    const nodes = [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-menu-focusable]:not(:disabled)") ?? [])]
    const index = nodes.indexOf(document.activeElement as HTMLElement)
    if (index === -1) return
    event.preventDefault()
    nodes[(index + (event.key === "ArrowDown" ? 1 : -1) + nodes.length) % nodes.length]?.focus()
  }

  const select = (item: MenuItem) => {
    onValueChange?.(item.value)
    if (overlay) setCollapsed(true)
  }

  const withTip = (label: string, node: React.ReactElement) =>
    collapsed ? (
      <TooltipShadcn>
        <TooltipTriggerShadcn asChild>{node}</TooltipTriggerShadcn>
        <TooltipContentShadcn side="right" sideOffset={12}>
          {label}
        </TooltipContentShadcn>
      </TooltipShadcn>
    ) : (
      node
    )

  const panel = (
    <nav
      ref={rootRef}
      data-slot="menu"
      data-collapsed={collapsed || undefined}
      aria-label="Main menu"
      onKeyDown={onKeyDown}
      className={cn(
        "flex h-full flex-col overflow-hidden pt-6 pb-4 text-sm font-medium",
        collapsed ? "w-9" : "w-[180px]",
        overlay && !collapsed && "absolute top-0 left-0 z-40 bg-card shadow-popover",
        className
      )}
      {...props}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
        {onBack &&
          withTip(
            backLabel,
            <div className="pb-2 pl-4 opacity-80">
              <button
                type="button"
                data-menu-focusable
                aria-label={backLabel}
                onClick={onBack}
                className={cn("flex items-center gap-1 rounded-md py-1.5 whitespace-nowrap text-primary", focusRing)}
              >
                <img alt="" src={arrowLeft} className="size-5" />
                {!collapsed && backLabel}
              </button>
            </div>
          )}
        {items.map((item) => {
          const active = item.value === value
          const Tag = item.href ? "a" : "button"
          const node = (
            <Tag
              key={item.value}
              data-menu-focusable
              data-menu-item
              data-active={active || undefined}
              aria-current={active ? "page" : undefined}
              aria-label={collapsed ? item.label : undefined}
              {...(item.href ? { href: item.href } : { type: "button", disabled: item.disabled })}
              onClick={() => select(item)}
              className={cn(
                "group/item relative flex w-full shrink-0 items-center overflow-clip rounded-[3px] text-left whitespace-nowrap",
                active ? "text-primary" : "text-foreground",
                focusRing
              )}
            >
              <span
                className={cn(
                  "absolute inset-y-0 left-0 w-[3px]",
                  active ? "bg-primary" : "bg-transparent group-hover/item:bg-info"
                )}
              />
              <span className={cn("flex items-center gap-2 py-1.5", "pl-4")}>
                <span className={cn("flex size-5 shrink-0 items-center justify-center [&_svg]:size-5", !active && "text-secondary-foreground")}>
                  {item.icon}
                </span>
                {!collapsed && <span>{item.label}</span>}
              </span>
            </Tag>
          )
          return <React.Fragment key={item.value}>{withTip(item.label, node)}</React.Fragment>
        })}
      </div>
      {withTip(
        collapsed ? "Expand" : "Collapse",
        <div className="pt-6 pl-4">
          <button
            type="button"
            data-menu-focusable
            aria-label={collapsed ? "Expand menu" : "Collapse menu"}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className={cn("flex items-center gap-1 rounded-md py-1.5 whitespace-nowrap text-primary", focusRing)}
          >
            <img alt="" src={collapseIcon} className={cn("size-5", collapsed && "rotate-180")} />
            {!collapsed && "Collapse"}
          </button>
        </div>
      )}
    </nav>
  )

  // In the overlay mode the collapsed menu keeps its place (36px) and the expanded one floats above the page.
  return overlay ? <div className="relative h-full w-9 shrink-0">{panel}</div> : panel
}

export { MenuShadcn }
export type { MenuItem }
