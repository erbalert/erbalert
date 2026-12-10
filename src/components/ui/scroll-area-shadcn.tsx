import * as React from "react"
import { cn } from "cn"

/*
 * Netcracker X 2.0 Scrollbar (page 50. Scrollbar): the customised native scrollbar of the library, applied to a scrolling box. No JavaScript: it is the native scroll
 * with the styles of .nc-scrollbar in index.css (the same classes can be put on any element).
 * size "md" (6px thumb) is for pages; "sm" (4px thumb) for components, droplists and tight places. style "transparent" (thumb #2e3a52 at 10%) when the bar and the page share a colour.
 * The Figma note: it is recommended not to customise the scrollbar on macOS and Windows 11, so use it where the design asks for it.
 */
type ScrollAreaShadcnProps = React.ComponentProps<"div"> & {
  size?: "sm" | "md"
  scrollbarStyle?: "default" | "transparent"
  orientation?: "vertical" | "horizontal" | "both"
}

function ScrollAreaShadcn({
  size = "md",
  scrollbarStyle = "default",
  orientation = "vertical",
  className,
  ...props
}: ScrollAreaShadcnProps) {
  return (
    <div
      data-slot="scroll-area"
      tabIndex={0}
      className={cn(
        "nc-scrollbar outline-none focus-visible:outline-2 focus-visible:outline-ring",
        size === "md" && "nc-scrollbar-md",
        scrollbarStyle === "transparent" && "nc-scrollbar-transparent",
        orientation === "vertical" && "overflow-x-hidden overflow-y-auto",
        orientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
        orientation === "both" && "overflow-auto",
        className
      )}
      {...props}
    />
  )
}

export { ScrollAreaShadcn }
