import { useState } from "react"
import { cn } from "cn"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  CollapsibleShadcn,
  CollapsibleContentShadcn,
  CollapsibleTriggerShadcn,
} from "@/components/ui/collapsible-shadcn"
import { Icon, iconUrl } from "./icon"

type Item = { label: string; icon: string; children?: Item[] }

const sections: { title: string; items: Item[] }[] = [
  { title: "Simulate", items: [{ label: "Playground", icon: "nav-playground" }] },
  {
    title: "Configure",
    items: [
      { label: "Assistants", icon: "nav-assistants" },
      { label: "Agents", icon: "nav-agents" },
      {
        label: "Tools",
        icon: "nav-wrench",
        children: [
          { label: "MCP Servers", icon: "nav-mcp" },
          { label: "Remote Agents", icon: "nav-remote-agents" },
          { label: "Functions", icon: "nav-functions" },
          { label: "UI Events", icon: "nav-ui-events" },
        ],
      },
      { label: "Agentic Flows", icon: "nav-flows" },
      { label: "Knowledge Base", icon: "nav-knowledge" },
      {
        label: "Safety Center",
        icon: "nav-shield",
        children: [{ label: "Anonymization", icon: "nav-anonymization" }],
      },
      { label: "Data File", icon: "nav-data-file" },
    ],
  },
  {
    title: "Analyze",
    items: [
      { label: "Conversation History", icon: "nav-history" },
      { label: "Reporting", icon: "nav-reporting" },
    ],
  },
]

const row =
  "h-8 w-full justify-start gap-2 rounded-none border-0 border-l-[3px] border-transparent pr-1 pl-[13px] text-sm font-medium text-foreground"

export function SideNav() {
  const [active, setActive] = useState("Playground")
  const [collapsed, setCollapsed] = useState(false)

  const link = (item: Item, nested = false) => (
    <ButtonShadcn
      key={item.label}
      variant="ghost"
      title={item.label}
      aria-current={active === item.label ? "page" : undefined}
      onClick={() => setActive(item.label)}
      className={cn(
        row,
        nested && !collapsed && "pl-[41px]",
        active === item.label && "border-l-primary text-primary"
      )}
    >
      <Icon name={item.icon} />
      {!collapsed && item.label}
    </ButtonShadcn>
  )

  return (
    <nav
      className={cn(
        "flex shrink-0 flex-col justify-between bg-canvas",
        collapsed ? "w-[52px]" : "w-[180px]"
      )}
    >
      <div className="flex min-h-0 flex-col gap-3 overflow-y-auto">
        {sections.map((section, index) => (
          <div key={section.title} className="flex flex-col gap-3">
            <p
              className={cn(
                "pl-4 text-xs leading-4 text-muted-foreground",
                index === 0 ? "pt-6" : "pt-2",
                collapsed && "invisible"
              )}
            >
              {section.title}
            </p>
            {section.items.map((item) =>
              item.children ? (
                <CollapsibleShadcn key={item.label} defaultOpen className="flex flex-col gap-3">
                  <CollapsibleTriggerShadcn asChild>
                    <ButtonShadcn variant="ghost" title={item.label} className={cn(row, "group")}>
                      <Icon name={item.icon} />
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          <Icon
                            name="nav-chevron-up"
                            className="group-data-[state=closed]:rotate-180"
                          />
                        </>
                      )}
                    </ButtonShadcn>
                  </CollapsibleTriggerShadcn>
                  <CollapsibleContentShadcn className="flex flex-col gap-3">
                    {item.children.map((child) => link(child, true))}
                  </CollapsibleContentShadcn>
                </CollapsibleShadcn>
              ) : (
                link(item)
              )
            )}
          </div>
        ))}
        <img alt="" src={iconUrl("nav-divider")} className="h-px w-full shrink-0" />
        <ButtonShadcn variant="ghost" title="User Guide" className={row}>
          <Icon name="nav-document" />
          {!collapsed && "User Guide ↗"}
        </ButtonShadcn>
      </div>

      <div className="border-t py-2 pl-4">
        <ButtonShadcn
          variant="ghost"
          aria-label={collapsed ? "Expand" : "Collapse"}
          onClick={() => setCollapsed(!collapsed)}
          className="gap-1 px-0 text-primary"
        >
          <Icon name="nav-collapse" className={cn(collapsed && "rotate-180")} />
          {!collapsed && "Collapse"}
        </ButtonShadcn>
      </div>
    </nav>
  )
}
