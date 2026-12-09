import * as React from "react"
import { cn } from "cn"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import moreIcon from "@/assets/figma/more-horizontal.svg"
import pinIcon from "@/assets/figma/pin.svg"
import separatorIcon from "@/assets/figma/breadcrumb-separator.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"

/*
 * Netcracker X 2.0 Breadcrumbs (page 26. Breadcrumbs, component set 53471:331033).
 * One row, 24px high: parent pages are links (13px, #0054E5 Denim) with a 16px "/" between them, the last item is the current page
 * (13px, #353C4E, not a link). Optional pin button (24px, 8px after the row).
 * Behaviour: with more than 6 levels the middle is hidden behind a "..." button: first item, "...", then the last 4 (as in Figma,
 * variant "More"). The button opens a menu with the hidden pages. A breadcrumb never wraps onto a second line.
 * Keyboard: Tab goes through the links and the "..." button (blue focus ring), Enter opens the link or the menu.
 * Rule from Figma: 24px between the breadcrumbs and the page header.
 */
type BreadcrumbItem = {
  label: string
  /** Link address. Not for the last item. */
  href?: string
  onClick?: (event: React.MouseEvent) => void
}

const MAX_LEVELS = 6
const TAIL = 4

type BreadcrumbsShadcnProps = Omit<React.ComponentProps<"nav">, "children"> & {
  items: BreadcrumbItem[]
  /** Shows the pin button. */
  pinnable?: boolean
  pinned?: boolean
  onPinnedChange?: (pinned: boolean) => void
}

function Separator() {
  return <img alt="" src={separatorIcon} className="size-4 shrink-0" aria-hidden />
}

const linkClass =
  "rounded-[3px] text-sm text-(--nc-blue-denim) outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--nc-blue-denim)"

function Crumb({ item }: { item: BreadcrumbItem }) {
  return (
    <a href={item.href ?? "#"} onClick={item.onClick} className={cn(linkClass, "whitespace-nowrap")}>
      {item.label}
    </a>
  )
}

function BreadcrumbsShadcn({ items, pinnable, pinned = false, onPinnedChange, className, ...props }: BreadcrumbsShadcnProps) {
  const current = items[items.length - 1]
  const parents = items.slice(0, -1)
  const collapse = items.length > MAX_LEVELS
  const head = collapse ? parents.slice(0, 1) : parents
  const hidden = collapse ? parents.slice(1, parents.length - (TAIL - 1)) : []
  const tail = collapse ? parents.slice(parents.length - (TAIL - 1)) : []

  return (
    <nav data-slot="breadcrumbs" aria-label="Breadcrumb" className={cn("flex h-6 w-fit items-center gap-2", className)} {...props}>
      <ol className="flex min-w-0 items-center whitespace-nowrap">
        {head.map((item) => (
          <li key={item.label} className="flex items-center">
            <Crumb item={item} />
            <Separator />
          </li>
        ))}
        {collapse && (
          <li className="flex items-center">
            <DropdownMenuPrimitive.Root>
              <DropdownMenuPrimitive.Trigger asChild>
                <ButtonShadcn variant="light" size="icon-xs" aria-label="Show hidden levels">
                  <img alt="" src={moreIcon} className="size-5" />
                </ButtonShadcn>
              </DropdownMenuPrimitive.Trigger>
              <DropdownMenuPrimitive.Portal>
                <DropdownMenuPrimitive.Content
                  align="start"
                  sideOffset={4}
                  className="z-50 min-w-[160px] rounded-md bg-card py-1 text-sm shadow-popover outline-none"
                >
                  {hidden.map((item) => (
                    <DropdownMenuPrimitive.Item key={item.label} asChild>
                      <a
                        href={item.href ?? "#"}
                        onClick={item.onClick}
                        className="block cursor-pointer px-3 py-[3px] whitespace-nowrap text-foreground outline-none data-highlighted:bg-overlay-hover"
                      >
                        {item.label}
                      </a>
                    </DropdownMenuPrimitive.Item>
                  ))}
                </DropdownMenuPrimitive.Content>
              </DropdownMenuPrimitive.Portal>
            </DropdownMenuPrimitive.Root>
            <Separator />
          </li>
        )}
        {tail.map((item) => (
          <li key={item.label} className="flex items-center">
            <Crumb item={item} />
            <Separator />
          </li>
        ))}
        <li aria-current="page" className="text-sm whitespace-nowrap text-secondary-foreground">
          {current?.label}
        </li>
      </ol>
      {pinnable && (
        <ButtonShadcn
          variant="light"
          size="icon-xs"
          aria-label={pinned ? "Unpin page" : "Pin page"}
          aria-pressed={pinned}
          onClick={() => onPinnedChange?.(!pinned)}
        >
          <img alt="" src={pinIcon} className="size-5" />
        </ButtonShadcn>
      )}
    </nav>
  )
}

export { BreadcrumbsShadcn }
export type { BreadcrumbItem }
