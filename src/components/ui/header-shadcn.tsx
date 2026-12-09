import * as React from "react"
import { cn } from "cn"
import { Check, CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import bellIcon from "@/assets/figma/header-bell.svg"
import cancelActiveIcon from "@/assets/figma/header-cancel-active.svg"
import cancelIcon from "@/assets/figma/header-cancel.svg"
import homeIcon from "@/assets/figma/header-home.svg"
import logoIcon from "@/assets/figma/header-logo.svg"
import moreIcon from "@/assets/figma/header-more.svg"
import plusIcon from "@/assets/figma/header-plus.svg"
import { TooltipContentShadcn, TooltipShadcn, TooltipTriggerShadcn } from "@/components/ui/tooltip-shadcn"

/*
 * Netcracker X 2.0 Header (page 24. Header, component set 116946:183709; tabs inside: page 25. Header Tabs).
 * A blue bar (40px) fixed at the top of every page: logo, then one of three types, then a toolbar (bell with an optional badge, user pic).
 *   With tabs: Home tab, tabs (216px, 6px apart), "+" new tab. The open tab is a white chip with black text, others are white text; hover is white 20%.
 *   Simple: the tool name (15px, white). Your content: any node in a dark blue (#004DE0) rounded box.
 * Icon buttons are 32x32: hover white 20%, pressed or active is a white square with a dark blue icon.
 * Lots of tabs: the tabs scroll and a "..." button appears on the right. Its list holds the tabs that are not fully visible; a hidden open tab has a check mark.
 * At least 32px between the tabs and the toolbar. A tab can have a close button and extra actions (a menu); do not duplicate browser actions such as refresh.
 * If the name is cut off, or there is a shortcut to show, a tooltip appears on hover (the "tooltip" field).
 * Keyboard: Tab goes to a tab, then through its inner controls (close) before the next tab. Enter, Space or Arrow Down open the tab actions if there are any (else Enter opens the tab).
 * HeaderBannerShadcn is the notification strip above the header (info, error, success, warning, or your own content), 40px high, text centered.
 */
type HeaderTab = {
  value: string
  label: string
  icon?: React.ReactNode
  /** Tooltip text (a shortcut, a full name). A cut-off name is shown in a tooltip anyway. */
  tooltip?: string
  closable?: boolean
  /** Extra actions in a menu (Enter, Space or Arrow Down on the tab). */
  actions?: { label: string; onSelect: () => void }[]
}

type HeaderUser = { initials: string; color?: string; onClick?: () => void; label?: string }

type HeaderShadcnProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** Type "with tabs". */
  tabs?: HeaderTab[]
  value?: string
  onValueChange?: (value: string) => void
  onTabClose?: (value: string) => void
  onNewTab?: () => void
  /** The Home tab; active when `homeActive`. */
  onHome?: () => void
  homeActive?: boolean
  /** Type "simple". */
  title?: string
  /** Type "your content" (when there are no tabs and no title). */
  children?: React.ReactNode
  /** Red/blue dot on the bell. */
  notificationBadge?: boolean
  onNotifications?: () => void
  user?: HeaderUser
  /** Extra icon buttons before the bell. */
  toolbar?: React.ReactNode
}

const focusRing = "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"

function MaskIcon({ src, className }: { src: string; className?: string }) {
  const mask = `url("${src}") center / contain no-repeat`
  return <span aria-hidden className={cn("block size-5 shrink-0 bg-current", className)} style={{ mask, WebkitMask: mask }} />
}

/** 32x32 icon button of the header (Figma ".in/.Header Button"). */
function HeaderIconButton({
  active,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      data-active={active || undefined}
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-md text-white transition-colors hover:bg-white/20 active:bg-white active:text-(--nc-blue-denim)",
        "data-active:bg-white data-active:text-(--nc-blue-denim)",
        focusRing,
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

function HeaderTabItem({
  tab,
  active,
  separator,
  onSelect,
  onClose,
}: {
  tab: HeaderTab
  active: boolean
  separator: boolean
  onSelect: () => void
  onClose?: () => void
}) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [tipOpen, setTipOpen] = React.useState(false)
  const mainRef = React.useRef<HTMLButtonElement>(null)
  const labelRef = React.useRef<HTMLSpanElement>(null)
  const hasActions = Boolean(tab.actions?.length)

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (hasActions && (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")) {
      event.preventDefault()
      setTipOpen(false)
      setMenuOpen(true)
    }
  }

  return (
    <div
      data-slot="header-tab"
      data-value={tab.value}
      data-active={active || undefined}
      className={cn(
        "group/tab relative flex h-8 w-[216px] shrink-0 items-center gap-1.5 rounded-md pr-1 pl-3 transition-colors",
        active ? "bg-card text-foreground" : "text-white hover:bg-white/20"
      )}
    >
      <DropdownMenuPrimitive.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <DropdownMenuPrimitive.Trigger asChild>
          <span aria-hidden tabIndex={-1} className="pointer-events-none absolute inset-0" />
        </DropdownMenuPrimitive.Trigger>
        <TooltipShadcn
          open={tipOpen && !menuOpen}
          onOpenChange={(next) => {
            const cut = labelRef.current ? labelRef.current.scrollWidth > labelRef.current.clientWidth : false
            setTipOpen(next && (Boolean(tab.tooltip) || cut))
          }}
        >
          <TooltipTriggerShadcn asChild>
            <button
              ref={mainRef}
              type="button"
              role="tab"
              aria-selected={active}
              aria-haspopup={hasActions ? "menu" : undefined}
              onClick={onSelect}
              onKeyDown={onKeyDown}
              className={cn("flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-md text-left text-sm", focusRing)}
            >
              {tab.icon && <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-4">{tab.icon}</span>}
              <span ref={labelRef} className="truncate">
                {tab.label}
              </span>
            </button>
          </TooltipTriggerShadcn>
          <TooltipContentShadcn side="bottom">{tab.tooltip ?? tab.label}</TooltipContentShadcn>
        </TooltipShadcn>
        {hasActions && (
          <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.Content
              align="start"
              sideOffset={4}
              onCloseAutoFocus={(event) => {
                event.preventDefault()
                mainRef.current?.focus()
              }}
              className="z-50 min-w-[160px] rounded-md bg-card py-1 text-sm text-foreground shadow-popover outline-none"
            >
              {tab.actions!.map((action) => (
                <DropdownMenuPrimitive.Item
                  key={action.label}
                  onSelect={action.onSelect}
                  className="cursor-pointer px-3 py-[3px] whitespace-nowrap outline-none data-highlighted:bg-overlay-hover"
                >
                  {action.label}
                </DropdownMenuPrimitive.Item>
              ))}
            </DropdownMenuPrimitive.Content>
          </DropdownMenuPrimitive.Portal>
        )}
      </DropdownMenuPrimitive.Root>
      {tab.closable !== false && onClose && (
        <button
          type="button"
          aria-label={`Close ${tab.label}`}
          onClick={onClose}
          className={cn("flex size-6 shrink-0 items-center justify-center rounded-md", active ? "hover:bg-overlay-hover" : "hover:bg-white/20", focusRing)}
        >
          <img alt="" src={active ? cancelActiveIcon : cancelIcon} className="size-5" />
        </button>
      )}
      {separator && <span aria-hidden className="pointer-events-none absolute top-1/2 -right-[3px] h-5 w-px -translate-y-1/2 bg-white/20" />}
    </div>
  )
}

function HeaderTabs({
  tabs,
  value,
  onValueChange,
  onTabClose,
}: Pick<HeaderShadcnProps, "tabs" | "value" | "onValueChange" | "onTabClose">) {
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = React.useState<string[]>([])
  const list = tabs ?? []

  const measure = React.useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const box = scroller.getBoundingClientRect()
    const out = [...scroller.querySelectorAll<HTMLElement>("[data-slot=header-tab]")]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.left < box.left - 1 || r.right > box.right + 1
      })
      .map((el) => el.dataset.value!)
    setHidden((prev) => (prev.join() === out.join() ? prev : out))
  }, [])

  React.useLayoutEffect(() => {
    measure()
    const scroller = scrollerRef.current
    if (!scroller) return
    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    return () => observer.disconnect()
  }, [measure, list.length])

  React.useEffect(() => {
    scrollerRef.current?.querySelector(`[data-value="${value}"]`)?.scrollIntoView({ inline: "nearest", block: "nearest" })
  }, [value])

  const reveal = (v: string) => {
    onValueChange?.(v)
    scrollerRef.current?.querySelector(`[data-value="${v}"]`)?.scrollIntoView({ inline: "nearest", block: "nearest" })
  }

  return (
    <>
      <div
        ref={scrollerRef}
        role="tablist"
        aria-label="Header tabs"
        onScroll={measure}
        className="flex min-w-0 gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {list.map((tab, i) => (
          <HeaderTabItem
            key={tab.value}
            tab={tab}
            active={tab.value === value}
            separator={tab.value !== value && list[i + 1]?.value !== value && i < list.length - 1}
            onSelect={() => onValueChange?.(tab.value)}
            onClose={onTabClose ? () => onTabClose(tab.value) : undefined}
          />
        ))}
      </div>
      {hidden.length > 0 && (
        <DropdownMenuPrimitive.Root>
          <DropdownMenuPrimitive.Trigger asChild>
            <HeaderIconButton aria-label="More tabs">
              <MaskIcon src={moreIcon} />
            </HeaderIconButton>
          </DropdownMenuPrimitive.Trigger>
          <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.Content
              align="end"
              sideOffset={4}
              className="z-50 min-w-[200px] rounded-md bg-card py-1 text-sm text-foreground shadow-popover outline-none"
            >
              {list
                .filter((t) => hidden.includes(t.value))
                .map((tab) => (
                  <DropdownMenuPrimitive.Item
                    key={tab.value}
                    onSelect={() => reveal(tab.value)}
                    className="flex cursor-pointer items-center gap-2 px-3 py-[3px] whitespace-nowrap outline-none data-highlighted:bg-overlay-hover"
                  >
                    <span className="flex-1">{tab.label}</span>
                    {tab.value === value && <Check className="size-4 text-primary" />}
                  </DropdownMenuPrimitive.Item>
                ))}
            </DropdownMenuPrimitive.Content>
          </DropdownMenuPrimitive.Portal>
        </DropdownMenuPrimitive.Root>
      )}
    </>
  )
}

function HeaderShadcn({
  tabs,
  value,
  onValueChange,
  onTabClose,
  onNewTab,
  onHome,
  homeActive,
  title,
  children,
  notificationBadge,
  onNotifications,
  user,
  toolbar,
  className,
  ...props
}: HeaderShadcnProps) {
  return (
    <header
      data-slot="header"
      className={cn("flex h-10 w-full items-center gap-8 overflow-clip bg-primary pr-6 pl-4 text-white", className)}
      {...props}
    >
      <div className="flex size-8 shrink-0 items-center justify-center">
        <img alt="Netcracker" src={logoIcon} className="size-6" />
      </div>

      {tabs ? (
        <div className="flex min-w-0 flex-1 items-center gap-[5px]">
          {onHome && (
            <HeaderIconButton aria-label="Home" active={homeActive} onClick={onHome}>
              <MaskIcon src={homeIcon} />
            </HeaderIconButton>
          )}
          <HeaderTabs tabs={tabs} value={value} onValueChange={onValueChange} onTabClose={onTabClose} />
          {onNewTab && (
            <HeaderIconButton aria-label="New tab" onClick={onNewTab}>
              <MaskIcon src={plusIcon} />
            </HeaderIconButton>
          )}
        </div>
      ) : children ? (
        <div className="flex h-8 min-w-0 flex-1 items-center justify-center rounded-md bg-[#004de0] px-12 text-base">{children}</div>
      ) : (
        <div className="min-w-0 flex-1 truncate text-base">{title}</div>
      )}

      <div data-slot="header-toolbar" className="flex shrink-0 items-center gap-2">
        {toolbar}
        <HeaderIconButton aria-label={notificationBadge ? "Notifications (new)" : "Notifications"} onClick={onNotifications}>
          <MaskIcon src={bellIcon} />
          {notificationBadge && <span aria-hidden className="absolute top-[7px] right-[8px] size-1 rounded-full bg-current" />}
        </HeaderIconButton>
        {user && (
          <button
            type="button"
            aria-label={user.label ?? "User menu"}
            onClick={user.onClick}
            className={cn("relative flex size-8 shrink-0 items-center justify-center rounded-md", focusRing)}
          >
            <span className="flex size-[26px] items-center justify-center rounded-full text-2xs font-semibold text-white uppercase" style={{ background: user.color ?? "#ff70a3" }}>
              {user.initials}
            </span>
          </button>
        )}
      </div>
    </header>
  )
}

const bannerTypes = {
  info: { bg: "bg-[#e1f0fe]", icon: <Info className="text-[#0068ff]" /> },
  error: { bg: "bg-[#ffeae9]", icon: <CircleAlert className="text-[#ff5260]" /> },
  success: { bg: "bg-[#d0fad4]", icon: <CircleCheck className="text-[#00bb5b]" /> },
  warning: { bg: "bg-[#fff4cc]", icon: <TriangleAlert className="text-[#ffb02e]" /> },
}

type HeaderBannerShadcnProps = React.ComponentProps<"div"> & {
  type?: keyof typeof bannerTypes
  /** Replace the text row with your own content. */
  custom?: boolean
}

function HeaderBannerShadcn({ type = "info", custom, className, children, ...props }: HeaderBannerShadcnProps) {
  const t = bannerTypes[type]
  return (
    <div
      data-slot="header-banner"
      role={type === "error" ? "alert" : "status"}
      className={cn("flex min-h-10 w-full items-center justify-center gap-1.5 px-6 py-2.5 text-sm text-foreground", t.bg, className)}
      {...props}
    >
      {custom ? (
        children
      ) : (
        <>
          <span aria-hidden className="flex size-5 shrink-0 items-center justify-center [&_svg]:size-[17px]">
            {t.icon}
          </span>
          <span>{children}</span>
        </>
      )}
    </div>
  )
}

export { HeaderShadcn, HeaderBannerShadcn }
export type { HeaderTab, HeaderUser }
