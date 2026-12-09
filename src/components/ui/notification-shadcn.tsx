import * as React from "react"
import { cn } from "cn"

/*
 * Netcracker X 2.0 Notification (page 37. Notifications, nodes 95133:511240 / 511307 / 511374).
 * Toast 300px wide, radius 6, padding 12 / 8. A 20px type icon, a title (13px semibold, optional), the text (13px),
 * up to two text buttons 20px apart and a close cross. Styles: light (white, card shadow), dark (black 86%, card shadow)
 * and colored (tinted background, no shadow). Types: info, success, warning, error, loading (not in colored), custom.
 * Behaviour (page "Behaviour"): the stack opens in the top right corner (or bottom right), new messages appear at the top
 * of the stack and push the older ones down, at most 3 are shown, the fourth removes the oldest.
 * Long text scrolls inside the toast: max height 166px with a title and 140px without.
 * Figma gives no auto-close time: a toast stays 6s by default, hover pauses it, loading stays until you close it (duration 0 = stay).
 * AlertNotificationShadcn (Alert Notifications): the same tinted message built into a screen (a form, a popup): full width, no cross and no
 * shadow, the user cannot close it, it just goes away when it is no longer needed. One text button can stand in the same row (`actionsInline`).
 * NotificationTrayShadcn (Notification Center, page 37, ".4. Notification Tray" 142051:820580): a 340px card (radius 10, popover shadow) with the header
 * "Notifications" and a "Clear All" text button, then the list of notifications the user closed or ignored. Each row: type icon, bold title, text, time (12/16 grey),
 * a cross on the right that removes this one; rows are separated by a 1px line. The list scrolls (max 430px). With no items it says "No notifications yet".
 */
type NotificationType =
  "info" | "success" | "warning" | "error" | "loading" | "custom"
type NotificationVariant = "light" | "dark" | "colored"

const COLORS = {
  info: "#0068FF",
  success: "#00BB5B",
  warning: "#FFB02E",
  error: "#FF5260",
}
const DARK_INFO = "#4FC0F8"
const TINT: Record<NotificationType, string> = {
  info: "bg-[#e1f0fe]",
  success: "bg-[#d0fad4]",
  warning: "bg-[#fff4cc]",
  error: "bg-[#ffeae9]",
  loading: "bg-[#e1f0fe]",
  custom: "bg-[#e1f0fe]",
}

const PATHS = {
  info: "M10 18.5C14.6944 18.5 18.5 14.6944 18.5 10C18.5 5.3056 14.6944 1.5 10 1.5C5.3056 1.5 1.5 5.3056 1.5 10C1.5 14.6944 5.3056 18.5 10 18.5ZM10.75 13.4001C10.75 13.8143 10.4142 14.1501 10 14.1501C9.5858 14.1501 9.25 13.8143 9.25 13.4001V9.90005C9.25 9.48585 9.5858 9.15005 10 9.15005C10.4142 9.15005 10.75 9.48585 10.75 9.90005L10.75 13.4001ZM10.9 6.75005C10.9 7.24715 10.4971 7.65005 10 7.65005C9.50301 7.65005 9.10001 7.24715 9.10001 6.75005C9.10001 6.25295 9.50301 5.85005 10 5.85005C10.4971 5.85005 10.9 6.25295 10.9 6.75005Z",
  success:
    "M18.5 10C18.5 14.6944 14.6944 18.5 10 18.5C5.30558 18.5 1.5 14.6944 1.5 10C1.5 5.30558 5.30558 1.5 10 1.5C14.6944 1.5 18.5 5.30558 18.5 10ZM13.5326 8.83016C13.8255 8.53728 13.8255 8.0624 13.5326 7.7695C13.2398 7.47659 12.7649 7.47657 12.472 7.76945L9.00234 11.2388L7.52939 9.77102C7.23599 9.47865 6.76111 9.47948 6.46874 9.77289C6.17636 10.0663 6.1772 10.5412 6.47061 10.8336L8.47386 12.8298C8.76689 13.1218 9.24103 13.1213 9.53356 12.8288L13.5326 8.83016Z",
  warning:
    "M11.5359 3.24421C10.8721 2.03058 9.12903 2.03058 8.46522 3.24421L2.35776 14.4103C1.71989 15.5765 2.56385 17.0001 3.8931 17.0001H16.108C17.4373 17.0001 18.2812 15.5765 17.6434 14.4103L11.5359 3.24421ZM10.7539 7.49951V11.255C10.7539 11.6692 10.4181 12.005 10.0039 12.005C9.58969 12.005 9.25391 11.6692 9.25391 11.255V7.49951C9.25391 7.0853 9.58969 6.74951 10.0039 6.74951C10.4181 6.74951 10.7539 7.0853 10.7539 7.49951ZM9.99961 14.4627C9.50255 14.4627 9.09961 14.0598 9.09961 13.5627C9.09961 13.0657 9.50255 12.6627 9.99961 12.6627C10.4967 12.6627 10.8996 13.0657 10.8996 13.5627C10.8996 14.0598 10.4967 14.4627 9.99961 14.4627Z",
  error:
    "M10 1.5C5.30558 1.5 1.5 5.30558 1.5 10C1.5 14.6944 5.30558 18.5 10 18.5C14.6944 18.5 18.5 14.6944 18.5 10C18.5 5.30558 14.6944 1.5 10 1.5ZM9.25 6.25C9.25 5.83579 9.58579 5.5 10 5.5C10.4142 5.5 10.75 5.83579 10.75 6.25V10.75C10.75 11.1642 10.4142 11.5 10 11.5C9.58579 11.5 9.25 11.1642 9.25 10.75V6.25ZM9.09998 13.9C9.09998 13.4029 9.50292 13 9.99998 13C10.497 13 10.9 13.4029 10.9 13.9C10.9 14.3971 10.497 14.8 9.99998 14.8C9.50292 14.8 9.09998 14.3971 9.09998 13.9Z",
}
const SPINNER =
  "M11.1134 17.9221C9.44039 18.1573 7.73591 17.8567 6.24423 17.0636C4.75254 16.2704 3.55025 15.0254 2.80965 13.507C2.06905 11.9885 1.82817 10.2746 2.12154 8.61081C2.41491 6.94705 3.22746 5.41886 4.44273 4.24528C5.65801 3.0717 7.21362 2.31298 8.88662 2.07786C10.5596 1.84273 12.2641 2.14328 13.7558 2.93642C15.2475 3.72956 16.4498 4.97458 17.1904 6.49303C17.931 8.01148 18.1718 9.72542 17.8785 11.3892"
const CLOSE =
  "M15.5303 5.53033C15.8232 5.23744 15.8232 4.76256 15.5303 4.46967C15.2374 4.17678 14.7626 4.17678 14.4697 4.46967L10 8.93934L5.53033 4.46967C5.23744 4.17678 4.76256 4.17678 4.46967 4.46967C4.17678 4.76256 4.17678 5.23744 4.46967 5.53033L8.93934 10L4.46967 14.4697C4.17678 14.7626 4.17678 15.2374 4.46967 15.5303C4.76256 15.8232 5.23744 15.8232 5.53033 15.5303L10 11.0607L14.4697 15.5303C14.7626 15.8232 15.2374 15.8232 15.5303 15.5303C15.8232 15.2374 15.8232 14.7626 15.5303 14.4697L11.0607 10L15.5303 5.53033Z"

function TypeIcon({
  type,
  variant,
}: {
  type: NotificationType
  variant: NotificationVariant
}) {
  if (type === "custom") {
    return (
      <span
        className="size-5 rounded-[4px] border border-dashed border-current opacity-70"
        aria-hidden
      />
    )
  }
  const color =
    type === "info" || type === "loading"
      ? variant === "dark"
        ? DARK_INFO
        : COLORS.info
      : COLORS[type]
  if (type === "loading") {
    return (
      <svg
        viewBox="0 0 20 20"
        className="size-5 animate-spin"
        fill="none"
        aria-hidden
      >
        <path
          d={SPINNER}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 20 20" className="size-5" aria-hidden>
      <path d={PATHS[type]} fill={color} />
    </svg>
  )
}

type NotificationShadcnProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: NotificationVariant
  type?: NotificationType
  title?: React.ReactNode
  /** Up to two text buttons under the text. */
  actions?: React.ReactNode
  /** Replaces the type icon (use with type="custom"). */
  icon?: React.ReactNode
  /** Shows the close cross. */
  onClose?: () => void
  /** Puts the buttons in the same row as the text, on the right (Figma "Action Inline": one button only). */
  actionsInline?: boolean
}

function NotificationShadcn({
  variant = "light",
  type = "info",
  title,
  actions,
  icon,
  onClose,
  actionsInline = false,
  className,
  children,
  ...props
}: NotificationShadcnProps) {
  const dark = variant === "dark"
  return (
    <div
      data-slot="notification"
      data-variant={variant}
      data-type={type}
      role={type === "error" ? "alert" : "status"}
      className={cn(
        "flex w-[300px] items-start justify-end overflow-clip rounded-md px-3 py-2 text-sm",
        title ? "max-h-[166px]" : "max-h-[140px]",
        variant === "light" && "bg-card text-foreground shadow-raised",
        dark && "bg-black/86 text-white shadow-raised",
        variant === "colored" && cn(TINT[type], "text-foreground"),
        className
      )}
      {...props}
    >
      <div className="flex min-h-0 min-w-0 flex-1 items-start gap-1.5 self-stretch py-0.5">
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center",
            variant === "colored" &&
              type === "custom" &&
              "text-secondary-foreground"
          )}
        >
          {icon ?? <TypeIcon type={type} variant={variant} />}
        </span>
        <div
          className={cn(
            "nc-scrollbar flex min-w-0 flex-1 self-stretch overflow-y-auto",
            actionsInline
              ? "flex-row items-start justify-between gap-3"
              : "flex-col gap-1"
          )}
        >
          <div className="flex min-w-0 flex-col gap-1 break-words">
            {title && <div className="font-semibold">{title}</div>}
            <div>{children}</div>
          </div>
          {actions && (
            <div
              className={cn(
                "flex gap-5 [&_button]:rounded-md [&_button]:py-0.5 [&_button]:font-medium",
                dark ? "[&_button]:text-[#4fc0f8]" : "[&_button]:text-primary"
              )}
            >
              {actions}
            </div>
          )}
        </div>
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            dark
              ? "text-[#b4bfcf] hover:bg-white/15"
              : "text-secondary-foreground hover:bg-overlay-hover"
          )}
        >
          <svg viewBox="0 0 20 20" className="size-5" aria-hidden>
            <path d={CLOSE} fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  )
}

/* ---------- Stack of notifications: provider and hook ---------- */

type NotifyOptions = {
  variant?: NotificationVariant
  type?: NotificationType
  title?: React.ReactNode
  actions?: React.ReactNode
  icon?: React.ReactNode
  message: React.ReactNode
  /** Time in ms before it closes by itself. 0 keeps it. Default 6000 (loading: 0). */
  duration?: number
}
type Item = NotifyOptions & { id: number }

type Ctx = {
  notify: (options: NotifyOptions) => number
  dismiss: (id?: number) => void
}
const NotificationContext = React.createContext<Ctx | null>(null)

const MAX_VISIBLE = 3

function Toast({ item, onDismiss }: { item: Item; onDismiss: () => void }) {
  const { message, duration, ...rest } = item
  const [hover, setHover] = React.useState(false)
  const time = duration ?? (item.type === "loading" ? 0 : 6000)
  React.useEffect(() => {
    if (!time || hover) return
    const timer = window.setTimeout(onDismiss, time)
    return () => window.clearTimeout(timer)
  }, [time, hover, onDismiss])
  return (
    <NotificationShadcn
      variant={rest.variant}
      type={rest.type}
      title={rest.title}
      actions={rest.actions}
      icon={rest.icon}
      onClose={onDismiss}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="animate-in fade-in-0 slide-in-from-right-8"
    >
      {message}
    </NotificationShadcn>
  )
}

function NotificationProviderShadcn({
  children,
  position = "top-right",
}: {
  children: React.ReactNode
  position?: "top-right" | "bottom-right"
}) {
  const [items, setItems] = React.useState<Item[]>([])
  const counter = React.useRef(0)

  const dismiss = React.useCallback((id?: number) => {
    setItems((list) =>
      id === undefined ? [] : list.filter((item) => item.id !== id)
    )
  }, [])
  const notify = React.useCallback((options: NotifyOptions) => {
    const id = ++counter.current
    // New one goes to the end of the list; the oldest leaves when there are more than 3.
    setItems((list) => [...list, { ...options, id }].slice(-MAX_VISIBLE))
    return id
  }, [])
  const value = React.useMemo(() => ({ notify, dismiss }), [notify, dismiss])
  const top = position === "top-right"

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div
        data-slot="notification-stack"
        className={cn(
          "pointer-events-none fixed right-4 z-[100] flex w-[300px] gap-2",
          top ? "top-4 flex-col-reverse justify-end" : "bottom-4 flex-col"
        )}
      >
        {items.map((item) => (
          <div key={item.id} className="pointer-events-auto">
            <Toast item={item} onDismiss={() => dismiss(item.id)} />
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  )
}

function useNotificationShadcn() {
  const ctx = React.useContext(NotificationContext)
  if (!ctx)
    throw new Error(
      "useNotificationShadcn must be used inside NotificationProviderShadcn"
    )
  return ctx
}

type AlertNotificationShadcnProps = Omit<
  NotificationShadcnProps,
  "variant" | "onClose"
>

/** Alert Notification: a tinted message inside a screen; it has no cross and cannot be closed by the user. */
function AlertNotificationShadcn({
  className,
  ...props
}: AlertNotificationShadcnProps) {
  return (
    <NotificationShadcn
      variant="colored"
      data-slot="alert-notification"
      className={cn("max-h-none w-full", className)}
      {...props}
    />
  )
}

type TrayItem = {
  id: string
  type?: Exclude<NotificationType, "loading">
  title: React.ReactNode
  description?: React.ReactNode
  time?: React.ReactNode
}

type NotificationTrayShadcnProps = Omit<
  React.ComponentProps<"div">,
  "title"
> & {
  items: TrayItem[]
  onRemove?: (id: string) => void
  onClearAll?: () => void
  title?: React.ReactNode
}

function NotificationTrayShadcn({
  items,
  onRemove,
  onClearAll,
  title = "Notifications",
  className,
  ...props
}: NotificationTrayShadcnProps) {
  return (
    <div
      data-slot="notification-tray"
      className={cn(
        "flex w-[340px] flex-col gap-3 rounded-[10px] bg-card px-4 pt-3 pb-4 text-sm text-card-foreground shadow-popover",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold">{title}</h2>
        {items.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="rounded-md px-1 py-0.5 text-sm font-medium text-secondary-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
          >
            Clear All
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className="flex h-[200px] items-center justify-center border-t border-border text-base text-[#b4bfcf]">
          No notifications yet
        </div>
      ) : (
        <ul className="nc-scrollbar -mx-4 max-h-[430px] overflow-y-auto border-t border-border">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-1.5 border-b border-border px-4 py-2 last:border-b-0"
            >
              <span className="flex size-5 shrink-0 items-center justify-center">
                <TypeIcon type={item.type ?? "info"} variant="light" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1 break-words">
                <div className="font-semibold">{item.title}</div>
                {item.description && <div>{item.description}</div>}
                {item.time && (
                  <div className="text-xs leading-4 text-muted-foreground">
                    {item.time}
                  </div>
                )}
              </div>
              <button
                type="button"
                aria-label="Remove notification"
                onClick={() => onRemove?.(item.id)}
                className="flex size-6 shrink-0 items-center justify-center rounded-md text-secondary-foreground outline-none hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring"
              >
                <svg viewBox="0 0 20 20" className="size-5" aria-hidden>
                  <path d={CLOSE} fill="currentColor" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export {
  NotificationShadcn,
  NotificationTrayShadcn,
  AlertNotificationShadcn,
  NotificationProviderShadcn,
  useNotificationShadcn,
}
export type { TrayItem, NotificationType, NotificationVariant, NotifyOptions }
