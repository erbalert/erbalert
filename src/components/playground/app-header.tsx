import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { Icon } from "./icon"

const onBlue = "text-primary-foreground not-disabled:hover:bg-primary-foreground/15 not-disabled:active:bg-primary-foreground/25"

export function AppHeader() {
  return (
    <header className="flex h-10 shrink-0 items-center gap-8 bg-primary pr-6 pl-4 text-sm text-primary-foreground">
      <div className="flex items-center gap-1">
        <span className="flex size-8 items-center justify-center">
          <Icon name="logo" size={24} />
        </span>
        <span className="text-base font-medium">
          Netcracker Agentic AI Platform
        </span>
      </div>

      <div className="flex flex-1 items-center gap-2">
        <ButtonShadcn variant="ghost" className={`h-7 gap-1 px-0 text-sm font-normal ${onBlue}`}>
          <span>
            Project: <b className="font-semibold">Telco-GenAI-Prod</b> v1.0.1
          </span>
          <Icon name="header-chevron-down" />
        </ButtonShadcn>
        <span className="rounded-sm border border-primary-border-subtle px-2 font-medium">
          MR-142 ↗
        </span>
      </div>

      <div className="flex items-center">
        <ButtonShadcn variant="ghost" className={`gap-1 px-2 text-sm ${onBlue}`}>
          <Icon name="flash" />
          Publish to Run Time
        </ButtonShadcn>
        <ButtonShadcn variant="ghost" size="icon-xs" aria-label="Publish options" className={onBlue}>
          <Icon name="header-actions" />
        </ButtonShadcn>
      </div>

      <div className="flex items-center gap-2">
        <ButtonShadcn variant="ghost" size="icon" aria-label="Settings" className={onBlue}>
          <Icon name="settings" />
        </ButtonShadcn>
        <ButtonShadcn variant="ghost" size="icon" aria-label="Notifications" className={onBlue}>
          <Icon name="notification" />
        </ButtonShadcn>
        <ButtonShadcn variant="ghost" size="icon" aria-label="Account" className={onBlue}>
          <Icon name="user-circle" size={32} />
        </ButtonShadcn>
      </div>
    </header>
  )
}
