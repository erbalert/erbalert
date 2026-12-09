import { useRef, useState } from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  NotificationProviderShadcn,
  AlertNotificationShadcn,
  NotificationShadcn,
  NotificationTrayShadcn,
  type TrayItem,
  useNotificationShadcn,
  type NotificationType,
  type NotificationVariant,
} from "@/components/ui/notification-shadcn"

const heading = "mb-3 text-base font-semibold"
const types: NotificationType[] = [
  "info",
  "success",
  "warning",
  "error",
  "loading",
  "custom",
]
const variants: NotificationVariant[] = ["light", "dark", "colored"]

const link =
  "cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-ring"

function Demo() {
  const { notify, dismiss } = useNotificationShadcn()
  const count = useRef(0)
  const next = () => ++count.current
  return (
    <section>
      <h2 className={heading}>Стек: максимум 3, новые сверху</h2>
      <div className="flex flex-wrap gap-3">
        <ButtonShadcn
          variant="secondary"
          onClick={() =>
            notify({
              type: "error",
              title: `Notification ${next()}`,
              message:
                "Unable to assign licence Office 365 Business to Erick Smith",
              actions: <button className={link}>Try Again</button>,
            })
          }
        >
          Показать ошибку
        </ButtonShadcn>
        <ButtonShadcn
          variant="secondary"
          onClick={() =>
            notify({
              variant: "dark",
              type: "success",
              message: `Saved (${next()})`,
            })
          }
        >
          Тёмный
        </ButtonShadcn>
        <ButtonShadcn
          variant="secondary"
          onClick={() =>
            notify({
              type: "loading",
              title: "Uploading",
              message: "Stays until you close it",
            })
          }
        >
          Loading
        </ButtonShadcn>
        <ButtonShadcn
          variant="secondary"
          onClick={() =>
            notify({
              type: "warning",
              title: "Long text",
              message:
                "Unable to assign licence Office 365 Business to Erick Smith. ".repeat(
                  8
                ),
            })
          }
        >
          Длинный текст
        </ButtonShadcn>
        <ButtonShadcn variant="secondary" onClick={() => dismiss()}>
          Закрыть все
        </ButtonShadcn>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Закрывается сам через 6 секунд, пока курсор над уведомлением — не
        закрывается. Четвёртое вытесняет самое старое.
      </p>
    </section>
  )
}

const trayStart: TrayItem[] = [
  "info",
  "success",
  "warning",
  "error",
  "info",
].map((type, i) => ({
  id: String(i),
  type: type as TrayItem["type"],
  title: "Notification Title",
  description: "Notification Description",
  time: `${i + 3} minutes ago`,
}))

function TrayDemo() {
  const [items, setItems] = useState(trayStart)
  return (
    <div className="flex flex-wrap items-start gap-6">
      <NotificationTrayShadcn
        items={items}
        onRemove={(id) => setItems((l) => l.filter((x) => x.id !== id))}
        onClearAll={() => setItems([])}
      />
      <NotificationTrayShadcn items={[]} />
    </div>
  )
}

export function NotificationPage() {
  const [position, setPosition] = useState<"top-right" | "bottom-right">(
    "top-right"
  )
  return (
    <NotificationProviderShadcn position={position}>
      <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
        <header>
          <h1 className="text-base font-semibold">Notification</h1>
          <a href="#components" className="text-primary">
            ← В каталог
          </a>
        </header>

        <section>
          <h2 className={heading}>Стили и типы</h2>
          <div className="grid grid-cols-[repeat(auto-fit,300px)] gap-x-6 gap-y-4 rounded-lg bg-secondary/60 p-6">
            {variants.map((variant) => (
              <div key={variant} className="flex flex-col gap-4">
                <div className="text-xs text-muted-foreground">{variant}</div>
                {types
                  .filter(
                    (type) => !(variant === "colored" && type === "loading")
                  )
                  .map((type) => (
                    <NotificationShadcn
                      key={type}
                      variant={variant}
                      type={type}
                      title="Notification Message"
                      onClose={() => {}}
                    >
                      Description
                    </NotificationShadcn>
                  ))}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}>Заголовок и кнопки</h2>
          <div className="flex flex-wrap items-start gap-4">
            <NotificationShadcn onClose={() => {}}>
              Description
            </NotificationShadcn>
            <NotificationShadcn
              title="Notification Message"
              onClose={() => {}}
              actions={<button className={link}>Button</button>}
            >
              Description
            </NotificationShadcn>
            <NotificationShadcn
              title="Notification Message"
              onClose={() => {}}
              actions={
                <>
                  <button className={link}>Button</button>
                  <button className={link}>Button</button>
                </>
              }
            >
              Description
            </NotificationShadcn>
            <NotificationShadcn variant="colored" type="success">
              Colored without close
            </NotificationShadcn>
          </div>
        </section>

        <section>
          <h2 className={heading}>
            Alert Notifications (внутри экрана, без крестика)
          </h2>
          <div className="flex max-w-[360px] flex-col gap-3">
            <AlertNotificationShadcn type="info">
              Description
            </AlertNotificationShadcn>
            <AlertNotificationShadcn type="error">
              Wrong username or password
            </AlertNotificationShadcn>
            <AlertNotificationShadcn type="warning">
              Description
            </AlertNotificationShadcn>
            <AlertNotificationShadcn type="success">
              Description
            </AlertNotificationShadcn>
            <AlertNotificationShadcn type="info" title="Notification Message">
              Description
            </AlertNotificationShadcn>
            <AlertNotificationShadcn
              type="info"
              actions={<button type="button">Button</button>}
            >
              Description
            </AlertNotificationShadcn>
            <AlertNotificationShadcn
              type="info"
              title="Notification Message"
              actions={
                <>
                  <button type="button">Button</button>
                  <button type="button">Button</button>
                </>
              }
            >
              Description
            </AlertNotificationShadcn>
            <AlertNotificationShadcn
              type="info"
              actionsInline
              actions={<button type="button">Button</button>}
            >
              Notification Message
            </AlertNotificationShadcn>
          </div>
        </section>

        <section>
          <h2 className={heading}>Notification Center (Tray)</h2>
          <TrayDemo />
        </section>

        <section>
          <h2 className={heading}>Позиция</h2>
          <div className="flex gap-3">
            {(["top-right", "bottom-right"] as const).map((p) => (
              <ButtonShadcn
                key={p}
                variant={position === p ? "primary" : "secondary"}
                onClick={() => setPosition(p)}
              >
                {p}
              </ButtonShadcn>
            ))}
          </div>
        </section>

        <Demo />
      </main>
    </NotificationProviderShadcn>
  )
}
