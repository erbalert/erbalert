import { useState } from "react"
import { cn } from "cn"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  CollapsibleShadcn,
  CollapsibleContentShadcn,
  CollapsibleTriggerShadcn,
} from "@/components/ui/collapsible-shadcn"
import { finalAnswer, steps, type Step } from "./conversation-data"
import { Icon, iconUrl } from "./icon"

const TIME = "22:18:09"
const timeClass = "text-2xs font-medium text-muted-foreground"

function Avatar({ icon }: { icon: string }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-canvas">
      <Icon name={icon} />
    </span>
  )
}

function IconAction({ name, label, size = 12 }: { name: string; label: string; size?: number }) {
  return (
    <ButtonShadcn variant="ghost" aria-label={label} title={label} className="size-auto rounded-sm border-0 p-0">
      <Icon name={name} size={size} />
    </ButtonShadcn>
  )
}

function Tip({ side, name = "tip" }: { side: "left" | "right"; name?: string }) {
  return (
    <img
      alt=""
      src={iconUrl(name)}
      className={cn(
        "absolute top-[13px] h-2 w-[18px] max-w-none",
        side === "left" ? "-left-[13px] -rotate-90" : "-right-[13px] rotate-90"
      )}
    />
  )
}

function Body({ step }: { step: Step }) {
  if (step.kind === "code") {
    return (
      <>
        <Avatar icon="code" />
        <p className="rounded-lg bg-secondary px-3 py-2">
          Code Block {step.phase}:{" "}
          <ButtonShadcn variant="text" className="h-5 border-0 p-0 align-top text-sm font-normal">
            {step.fn}
          </ButtonShadcn>
        </p>
        <span className="flex-1" />
        <time className={timeClass}>{TIME}</time>
      </>
    )
  }

  if (step.kind === "group") {
    return (
      <>
        <Avatar icon={step.icon} />
        <span className="flex items-center gap-1">
          <b className={cn("font-semibold", step.link && "text-primary")}>{step.title}</b>
          {step.menu && <Icon name="chevron-down" />}
        </span>
        <span className="flex-1" />
        <time className={timeClass}>{TIME}</time>
      </>
    )
  }

  return (
    <>
      <Avatar icon={step.icon} />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1 pt-[5px]">
        <p className={cn("relative rounded-lg px-3 py-2", step.answer ? "bg-bubble-answer" : "bg-bubble-agent")}>
          {step.text}
          {step.tip && <Tip side="left" />}
        </p>
        <div className={cn("flex items-center gap-2", !step.inlineTime && "self-stretch")}>
          <IconAction name="repeat" label="Retry" size={14} />
          <IconAction name="info-12" label="Details" />
          <IconAction name="braces" label="Raw JSON" />
          <time className={cn(timeClass, !step.inlineTime && "ml-auto")}>{TIME}</time>
        </div>
      </div>
    </>
  )
}

function StepNode({ step }: { step: Step }) {
  const [open, setOpen] = useState(true)

  return (
    <CollapsibleShadcn open={open} onOpenChange={setOpen}>
      <div className={cn("relative flex pr-[100px]", step.pad)}>
        <div className="shrink-0" style={{ width: step.x - 32 }} />
        <div className="w-8 shrink-0 pt-3">
          {step.chevron && (
            <CollapsibleTriggerShadcn asChild>
              <ButtonShadcn variant="ghost" size="icon-xs" aria-label={open ? "Collapse step" : "Expand step"}>
                <Icon name={open ? step.chevron : "chevron-expand"} className={cn(!open && "opacity-50")} />
              </ButtonShadcn>
            </CollapsibleTriggerShadcn>
          )}
        </div>
        <div className={cn("flex min-w-0 flex-1 gap-4", step.kind !== "message" && "items-center")}>
          <Body step={step} />
        </div>
      </div>
      {step.children && (
        <CollapsibleContentShadcn className="relative">
          <span
            className="absolute top-0 bottom-1.5 w-px bg-border"
            style={{ left: step.x + 21 }}
          />
          {step.children.map((child) => (
            <StepNode key={child.id} step={child} />
          ))}
        </CollapsibleContentShadcn>
      )}
    </CollapsibleShadcn>
  )
}

function UserMessage({ text }: { text: string }) {
  return (
    <div className="flex items-start justify-end gap-2">
      <div className="flex gap-4">
        <div className="flex flex-col items-end gap-1 pt-[5px]">
          <p className="relative rounded-lg bg-bubble-user px-3 py-2">
            {text}
            <Tip side="right" name="tip-user" />
          </p>
          <div className="flex items-center gap-2 self-stretch">
            <IconAction name="info-12" label="Details" />
            <IconAction name="code-12" label="Source" />
            <time className={cn(timeClass, "ml-auto")}>{TIME}</time>
          </div>
        </div>
        <Avatar icon="user-message" />
      </div>
      <ButtonShadcn variant="ghost" size="icon-xs" aria-label="Message options" className="mt-2">
        <Icon name="user-collapse-down" />
      </ButtonShadcn>
    </div>
  )
}

export function Conversation({ hideSteps, sent }: { hideSteps: boolean; sent: string[] }) {
  return (
    <div className="flex flex-col px-7 pt-[59px] pb-4 text-sm">
      <p className={cn(timeClass, "text-center font-normal")}>1 jan 2026</p>
      <div className="mt-6 flex flex-col gap-6">
        <UserMessage text="Show me weather forecast for all european capitals for tomorrow" />
        {!hideSteps &&
          steps.map((group) => (
            <div key={group[0].id}>
              {group.map((step) => (
                <StepNode key={step.id} step={step} />
              ))}
            </div>
          ))}
        <StepNode step={finalAnswer} />
        {sent.map((text, index) => (
          <UserMessage key={index} text={text} />
        ))}
      </div>
    </div>
  )
}
