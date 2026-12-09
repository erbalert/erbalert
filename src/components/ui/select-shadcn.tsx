import * as React from "react"
import { cn } from "cn"
import { Select as SelectPrimitive } from "radix-ui"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import type { VariantProps } from "class-variance-authority"

import chevronIcon from "@/assets/figma/select-chevron-down.svg"
import errorIcon from "@/assets/figma/input-error.svg"
import { inputShadcnVariants, RequiredMark } from "@/components/ui/input-shadcn"

/*
 * Netcracker X 2.0 Select (node 116941:79458 filled, 116941:80387 outlined) and its droplist
 * (Input Droplist). The trigger is the same field as the Text Input: same variants,
 * sizes and states, with a chevron. Search-in-field is not built.
 */

function SelectShadcn({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroupShadcn({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValueShadcn({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

type SelectTriggerShadcnProps = React.ComponentProps<typeof SelectPrimitive.Trigger> &
  VariantProps<typeof inputShadcnVariants> & {
    label?: string
    required?: boolean
    error?: boolean
    hint?: React.ReactNode
    /** Class for the outer element; className goes to the trigger button. */
    containerClassName?: string
  }

function SelectTriggerShadcn({
  className,
  containerClassName,
  variant,
  size = "md",
  label,
  required,
  error = false,
  hint,
  disabled,
  ...props
}: SelectTriggerShadcnProps) {
  const floats = size === "md" && Boolean(label)
  return (
    <div data-slot="select-field" className={cn("flex w-full flex-col gap-1", containerClassName)}>
      <SelectPrimitive.Trigger
        data-slot="select-trigger"
        data-error={error || undefined}
        disabled={disabled}
        aria-invalid={error || undefined}
        className={cn(
          inputShadcnVariants({ variant, size }),
          "cursor-pointer text-left text-sm whitespace-nowrap outline-none select-none disabled:cursor-not-allowed",
          "data-[state=open]:border-primary! data-[state=open]:ring-1 data-[state=open]:ring-primary data-[state=open]:ring-inset",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "relative flex h-full min-w-0 flex-1 text-left",
            floats ? "items-end pb-1" : "items-center"
          )}
        >
          {label && (
            <span
              className={cn(
                "pointer-events-none absolute left-0 truncate text-muted-foreground transition-[top,font-size,line-height] duration-100",
                "group-data-error/field:text-destructive",
                floats
                  ? "top-1 text-2xs leading-[14px] tracking-[0.03em] [--star:currentColor] group-data-[state=open]/field:text-primary group-data-error/field:group-data-[state=open]/field:text-destructive group-data-placeholder/field:group-not-data-[state=open]/field:top-[11px] group-data-placeholder/field:group-not-data-[state=open]/field:text-sm group-data-placeholder/field:group-not-data-[state=open]/field:leading-5 group-data-placeholder/field:group-not-data-[state=open]/field:tracking-[-0.0025em] group-data-placeholder/field:group-not-data-[state=open]/field:[--star:var(--destructive)]"
                  : "top-1/2 -translate-y-1/2 text-sm leading-5 [--star:var(--destructive)] group-not-data-placeholder/field:hidden"
              )}
            >
              {label}
              {required && <RequiredMark />}
            </span>
          )}
          <span
            className={cn(
              "block w-full truncate text-sm leading-5 text-foreground",
              "*:data-[slot=select-value]:block"
            )}
          >
            <SelectPrimitive.Value data-slot="select-value" />
          </span>
        </span>
        <SelectPrimitive.Icon asChild>
          <img alt="" src={chevronIcon} className="pointer-events-none size-5 shrink-0" />
        </SelectPrimitive.Icon>
        {error && <img alt="" src={errorIcon} className="size-5 shrink-0" />}
      </SelectPrimitive.Trigger>
      {hint && (
        <p className={cn("px-3 text-2xs leading-[14px] tracking-[0.03em] text-muted-foreground", error && "text-destructive")}>
          {hint}
        </p>
      )}
    </div>
  )
}

function SelectContentShadcn({
  className,
  children,
  position = "popper",
  sideOffset = 4,
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground shadow-popover duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        position={position}
        sideOffset={sideOffset}
        align={align}
        {...props}
      >
        <SelectScrollUpButtonShadcn />
        <SelectPrimitive.Viewport data-position={position}>{children}</SelectPrimitive.Viewport>
        <SelectScrollDownButtonShadcn />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabelShadcn({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItemShadcn({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-8 w-full cursor-pointer items-center rounded-sm px-2 py-[5px] text-sm leading-5 outline-hidden select-none focus:bg-overlay-hover data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:focus:bg-primary data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparatorShadcn({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButtonShadcn({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
      />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButtonShadcn({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
      />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  SelectShadcn,
  SelectContentShadcn,
  SelectGroupShadcn,
  SelectItemShadcn,
  SelectLabelShadcn,
  SelectScrollDownButtonShadcn,
  SelectScrollUpButtonShadcn,
  SelectSeparatorShadcn,
  SelectTriggerShadcn,
  SelectValueShadcn,
}
