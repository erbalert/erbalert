import * as React from "react"
import { cn } from "cn"

/*
 * Netcracker X 2.0 Hyperlink (page "~. Hyperlink"): a navigational element that stands alone, inside a sentence or right after the content.
 * Figma gives only the look: the text in the same size as the text around it (13px) in blue #0054e5 (--nc-blue-denim), no underline.
 * Guide rules built in: the link is never broken over two lines (whitespace-nowrap); use a meaningful label, not "click here" or the address itself.
 * Not in Figma, added by me: underline on hover, the 2px blue focus outline of Breadcrumbs, and `disabled` (grey, not clickable).
 * Punctuation that touches the text goes inside the link (write it inside the children); a space before it keeps it outside.
 */
type HyperlinkShadcnProps = React.ComponentProps<"a"> & {
  disabled?: boolean
}

function HyperlinkShadcn({
  className,
  disabled,
  href,
  target,
  rel,
  ...props
}: HyperlinkShadcnProps) {
  return (
    <a
      data-slot="hyperlink"
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      target={target}
      rel={target === "_blank" ? (rel ?? "noreferrer noopener") : rel}
      className={cn(
        "cursor-pointer rounded-[3px] whitespace-nowrap text-(--nc-blue-denim) outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--nc-blue-denim)",
        disabled &&
          "pointer-events-none cursor-not-allowed text-muted-foreground opacity-60",
        className
      )}
      {...props}
    />
  )
}

export { HyperlinkShadcn }
