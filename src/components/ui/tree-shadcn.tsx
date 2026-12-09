import * as React from "react"
import { cn } from "cn"
import { ChevronDown, ChevronRight } from "lucide-react"

import { CheckboxShadcn } from "@/components/ui/checkbox-shadcn"
import { CircularLoaderShadcn } from "@/components/ui/loader-shadcn"
import {
  TooltipContentShadcn,
  TooltipShadcn,
  TooltipTriggerShadcn,
} from "@/components/ui/tooltip-shadcn"

/*
 * Netcracker X 2.0 Tree (page 41. Tree, "Node Medium" 116993:31611, "Node Small" 117030:22015, ".Level Lines"): a hierarchical list with
 * expanding and collapsing nodes. It can be used for navigation.
 * A row is: optional checkbox (32px column), level lines (16px per level, a 1px #D5DCE3 line), then the node: chevron (16px, kept as a gap for leaves),
 * optional 20px icon, the name (13/20) with an optional caption (12/16 grey), optional actions on the right.
 * Sizes: md rows are 32px (48 with a caption, name 13/20), sm rows are 24px (40 with a caption, name 12/16).
 * Hover is grey 9%. The selected node is blue with white text (caption 80%). Disabled is 50%: the checkbox cannot be changed (a tooltip says why,
 * `disabledReason`), but the node can still be selected and opened to see the information.
 * Parents show a partial checkbox when only part of their children is checked; a click on a parent checks or clears all its children.
 * Keyboard (as in Figma): Tab enters the tree, Arrow Down / Arrow Up move to the next / previous node without opening or closing, Arrow Right opens
 * a closed node, Arrow Left closes an opened node, Home and End jump to the first and last. Enter selects, Space toggles the checkbox (or selects without one).
 * Loading: a node with `loading` shows a 16px circular loader in place of its chevron. A node with `lazy` shows a chevron although its children
 * are not here yet: listen to onExpandedChange, load them, then set `loading` off and give `children`.
 * Fetch More: a node with `hasMore` ends its children with a small outlined "Fetch More" button (at the level of the children);
 * `onFetchMore(id)` loads the next part. While `loading` is set on that node the button shows the loader and is off.
 * Not built yet: the dropdown variant and node status marks.
 */
type TreeNode = {
  id: string
  label: string
  caption?: string
  icon?: React.ReactNode
  children?: TreeNode[]
  /** Chevron without loaded children (they load on opening). */
  lazy?: boolean
  /** Loader in place of the chevron (while children load). */
  loading?: boolean
  /** Ends the list of children with a "Fetch More" button. */
  hasMore?: boolean
  disabled?: boolean
  /** Shown in a tooltip when the checkbox of a disabled node is hovered. */
  disabledReason?: string
  /** Buttons at the right end, shown on hover, focus and for the selected node. */
  actions?: React.ReactNode
}

type TreeShadcnProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  nodes: TreeNode[]
  size?: "sm" | "md"
  /** Selected node id. */
  value?: string
  onValueChange?: (id: string) => void
  /** Ids of the open nodes. */
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Adds the checkboxes. `checked` holds the ids of the checked leaves. */
  checkable?: boolean
  checked?: string[]
  onCheckedChange?: (ids: string[]) => void
  /** The "Fetch More" button of a node was pressed. */
  onFetchMore?: (id: string) => void
  fetchMoreLabel?: string
}

type Flat = { node: TreeNode; level: number; more?: boolean }

function leavesOf(node: TreeNode): TreeNode[] {
  return node.children?.length ? node.children.flatMap(leavesOf) : [node]
}

function TreeShadcn({
  nodes,
  size = "md",
  value,
  onValueChange,
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  checkable = false,
  checked: checkedProp,
  onCheckedChange,
  onFetchMore,
  fetchMoreLabel = "Fetch More",
  className,
  ...props
}: TreeShadcnProps) {
  const [expandedInner, setExpandedInner] = React.useState(defaultExpanded)
  const [checkedInner, setCheckedInner] = React.useState<string[]>([])
  const [selectedInner, setSelectedInner] = React.useState<string | undefined>(
    undefined
  )
  const expanded = expandedProp ?? expandedInner
  const checked = checkedProp ?? checkedInner
  const selected = value ?? selectedInner
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [focusId, setFocusId] = React.useState<string | undefined>(undefined)

  const flat = React.useMemo(() => {
    const out: Flat[] = []
    const walk = (list: TreeNode[], level: number) =>
      list.forEach((node) => {
        out.push({ node, level })
        if (
          (node.children?.length || node.lazy) &&
          expanded.includes(node.id)
        ) {
          if (node.children?.length) walk(node.children, level + 1)
          if (node.hasMore) out.push({ node, level: level + 1, more: true })
        }
      })
    walk(nodes, 1)
    return out
  }, [nodes, expanded])

  const setExpanded = (ids: string[]) => {
    setExpandedInner(ids)
    onExpandedChange?.(ids)
  }
  const toggleOpen = (id: string, open: boolean) =>
    setExpanded(
      open ? [...new Set([...expanded, id])] : expanded.filter((x) => x !== id)
    )
  const select = (id: string) => {
    setSelectedInner(id)
    onValueChange?.(id)
  }
  const toggleCheck = (node: TreeNode) => {
    const leaves = leavesOf(node).filter((l) => !l.disabled)
    if (!leaves.length) return
    const all = leaves.every((l) => checked.includes(l.id))
    const ids = all
      ? checked.filter((id) => !leaves.some((l) => l.id === id))
      : [...new Set([...checked, ...leaves.map((l) => l.id)])]
    setCheckedInner(ids)
    onCheckedChange?.(ids)
  }
  const checkState = (node: TreeNode): boolean | "indeterminate" => {
    const leaves = leavesOf(node)
    const n = leaves.filter((l) => checked.includes(l.id)).length
    return n === 0 ? false : n === leaves.length ? true : "indeterminate"
  }

  const items = flat.filter((f) => !f.more)
  const activeId = items.some((f) => f.node.id === focusId)
    ? focusId
    : (items.find((f) => f.node.id === selected) ?? items[0])?.node.id
  const focusNode = (id: string | undefined) => {
    if (!id) return
    setFocusId(id)
    rootRef.current
      ?.querySelector<HTMLElement>(`[data-node-id="${CSS.escape(id)}"]`)
      ?.focus()
  }

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const { node } = items[index]
    const hasChildren = Boolean(node.children?.length) || Boolean(node.lazy)
    const open = expanded.includes(node.id)
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()
        focusNode(items[Math.min(index + 1, items.length - 1)].node.id)
        break
      case "ArrowUp":
        event.preventDefault()
        focusNode(items[Math.max(index - 1, 0)].node.id)
        break
      case "Home":
        event.preventDefault()
        focusNode(items[0].node.id)
        break
      case "End":
        event.preventDefault()
        focusNode(items[items.length - 1].node.id)
        break
      case "ArrowRight":
        if (hasChildren && !open) {
          event.preventDefault()
          toggleOpen(node.id, true)
        }
        break
      case "ArrowLeft":
        if (hasChildren && open) {
          event.preventDefault()
          toggleOpen(node.id, false)
        }
        break
      case "Enter":
        event.preventDefault()
        select(node.id)
        break
      case " ":
        event.preventDefault()
        if (checkable && !node.disabled) toggleCheck(node)
        else select(node.id)
        break
    }
  }

  const md = size === "md"

  return (
    <div
      ref={rootRef}
      role="tree"
      data-slot="tree"
      aria-multiselectable={false}
      className={cn("flex w-full flex-col", className)}
      {...props}
    >
      {flat.map(({ node, level, more }) => {
        if (more) {
          return (
            <div
              key={`${node.id}-more`}
              role="none"
              className="flex items-center py-0.5"
            >
              {checkable && <div className="w-8 shrink-0" />}
              {Array.from({ length: level - 1 }, (_, i) => (
                <span key={i} className="relative h-7 w-4 shrink-0">
                  <span className="absolute inset-y-0 left-2 w-px bg-[#d5dce3]" />
                </span>
              ))}
              <button
                type="button"
                disabled={node.loading}
                onClick={() => onFetchMore?.(node.id)}
                className={cn(
                  "ml-5 flex h-6 items-center gap-1 rounded-md border border-border bg-card px-3 text-xs leading-4 text-foreground transition-colors outline-none",
                  "not-disabled:hover:bg-overlay-hover focus-visible:outline-2 focus-visible:outline-ring not-disabled:active:bg-overlay-active disabled:cursor-not-allowed disabled:opacity-50"
                )}
              >
                {node.loading && (
                  <CircularLoaderShadcn size={16} color="blue" />
                )}
                {fetchMoreLabel}
              </button>
            </div>
          )
        }
        const index = items.findIndex((f) => f.node.id === node.id)
        const hasChildren = Boolean(node.children?.length) || Boolean(node.lazy)
        const open = expanded.includes(node.id)
        const isSelected = node.id === selected
        const box = (
          <CheckboxShadcn
            size={md ? "md" : "sm"}
            tabIndex={-1}
            aria-label={`Select ${node.label}`}
            disabled={node.disabled}
            checked={checkState(node)}
            onCheckedChange={() => toggleCheck(node)}
          />
        )
        return (
          <div
            key={node.id}
            role="treeitem"
            data-slot="tree-item"
            data-node-id={node.id}
            aria-level={level}
            aria-expanded={hasChildren ? open : undefined}
            aria-busy={node.loading || undefined}
            aria-selected={isSelected}
            aria-disabled={node.disabled || undefined}
            tabIndex={node.id === activeId ? 0 : -1}
            onFocus={() => setFocusId(node.id)}
            onKeyDown={(event) =>
              event.target === event.currentTarget && onKeyDown(event, index)
            }
            className="group/row flex items-stretch rounded-md outline-none"
          >
            {checkable && (
              <div className="flex w-8 shrink-0 items-center pr-3 pl-1">
                {node.disabled && node.disabledReason ? (
                  <TooltipShadcn>
                    <TooltipTriggerShadcn asChild>
                      <span className="flex">{box}</span>
                    </TooltipTriggerShadcn>
                    <TooltipContentShadcn side="right">
                      {node.disabledReason}
                    </TooltipContentShadcn>
                  </TooltipShadcn>
                ) : (
                  box
                )}
              </div>
            )}
            {level > 1 && (
              <div aria-hidden className="flex shrink-0">
                {Array.from({ length: level - 1 }, (_, i) => (
                  <span key={i} className="relative w-4">
                    <span className="absolute inset-y-0 left-2 w-px bg-[#d5dce3]" />
                  </span>
                ))}
              </div>
            )}
            <div
              onClick={() => select(node.id)}
              className={cn(
                "group/node flex min-w-0 flex-1 cursor-pointer items-center gap-1 rounded-md pr-3 pl-1 transition-colors group-focus-visible/row:outline-2 group-focus-visible/row:outline-offset-0 group-focus-visible/row:outline-ring",
                md ? "min-h-8 py-1.5" : "min-h-6 py-1",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-overlay-hover"
              )}
            >
              <span className="flex size-4 shrink-0 items-center justify-center">
                {hasChildren &&
                  (node.loading && !node.children?.length ? (
                    <CircularLoaderShadcn
                      size={16}
                      color={isSelected ? "white" : "blue"}
                      label="Loading"
                    />
                  ) : (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={open ? "Collapse" : "Expand"}
                      onClick={(event) => {
                        event.stopPropagation()
                        toggleOpen(node.id, !open)
                      }}
                      className={cn(
                        "flex size-4 items-center justify-center rounded-sm",
                        isSelected
                          ? "text-primary-foreground"
                          : "text-secondary-foreground"
                      )}
                    >
                      {open ? (
                        <ChevronDown className="size-4" strokeWidth={1.5} />
                      ) : (
                        <ChevronRight className="size-4" strokeWidth={1.5} />
                      )}
                    </button>
                  ))}
              </span>
              {node.icon && (
                <span
                  className={cn(
                    "ml-1 flex size-5 shrink-0 items-center justify-center [&_svg]:size-5",
                    node.disabled && "opacity-50"
                  )}
                >
                  {node.icon}
                </span>
              )}
              <span
                className={cn(
                  "ml-1 flex min-w-0 flex-1 flex-col",
                  node.disabled && "opacity-50"
                )}
              >
                <span
                  className={cn(
                    "truncate",
                    md ? "text-sm leading-5" : "text-xs leading-4"
                  )}
                >
                  {node.label}
                </span>
                {node.caption && (
                  <span
                    className={cn(
                      "truncate text-xs leading-4",
                      isSelected
                        ? "text-primary-foreground/80"
                        : "text-secondary-foreground"
                    )}
                  >
                    {node.caption}
                  </span>
                )}
              </span>
              {node.actions && (
                <span
                  onClick={(event) => event.stopPropagation()}
                  className={cn(
                    "flex shrink-0 items-center gap-1",
                    !isSelected &&
                      "opacity-0 group-focus-within/row:opacity-100 group-hover/node:opacity-100"
                  )}
                >
                  {node.actions}
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export { TreeShadcn }
export type { TreeNode }
