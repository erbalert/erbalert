import { TabsContentShadcn, TabsListShadcn, TabsShadcn, TabsTriggerShadcn } from "@/components/ui/tabs-shadcn"

export function TabsPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 p-8 text-sm">
      <h1 className="text-base font-semibold">Tabs</h1>
      <p className="text-xs text-muted-foreground">Пока стиль shadcn по умолчанию, под Netcracker X не доработан.</p>
      <TabsShadcn defaultValue="text">
        <TabsListShadcn>
          <TabsTriggerShadcn value="text">Text Chat</TabsTriggerShadcn>
          <TabsTriggerShadcn value="voice">Voice Call</TabsTriggerShadcn>
        </TabsListShadcn>
        <TabsContentShadcn value="text">Содержимое Text Chat</TabsContentShadcn>
        <TabsContentShadcn value="voice">Содержимое Voice Call</TabsContentShadcn>
      </TabsShadcn>
    </main>
  )
}
