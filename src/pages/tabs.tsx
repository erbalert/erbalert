import { Box } from "lucide-react"

import { TabsContentShadcn, TabsListShadcn, TabsShadcn, TabsTriggerShadcn } from "@/components/ui/tabs-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "rounded-lg bg-secondary/60 p-6"

export function TabsPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Tabs</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Тип: текст, текст и иконка, иконка</h2>
        <div className={`${box} flex flex-col gap-8`}>
          <TabsShadcn defaultValue="a">
            <TabsListShadcn>
              {["a", "b", "c"].map((v) => (
                <TabsTriggerShadcn key={v} value={v}>
                  Tab Name
                </TabsTriggerShadcn>
              ))}
            </TabsListShadcn>
          </TabsShadcn>
          <TabsShadcn defaultValue="a">
            <TabsListShadcn>
              {["a", "b", "c"].map((v) => (
                <TabsTriggerShadcn key={v} value={v} icon={<Box />}>
                  Tab Name
                </TabsTriggerShadcn>
              ))}
            </TabsListShadcn>
          </TabsShadcn>
          <TabsShadcn defaultValue="a">
            <TabsListShadcn>
              {["a", "b", "c"].map((v) => (
                <TabsTriggerShadcn key={v} value={v} icon={<Box />} aria-label="Tab" />
              ))}
            </TabsListShadcn>
          </TabsShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Счётчик, без разделителя, активная вторая</h2>
        <div className={`${box} flex flex-col gap-8`}>
          <TabsShadcn defaultValue="a">
            <TabsListShadcn>
              {["a", "b", "c"].map((v) => (
                <TabsTriggerShadcn key={v} value={v} counter={1}>
                  Tab Name
                </TabsTriggerShadcn>
              ))}
            </TabsListShadcn>
          </TabsShadcn>
          <TabsShadcn defaultValue="b">
            <TabsListShadcn separator={false}>
              {["a", "b", "c"].map((v) => (
                <TabsTriggerShadcn key={v} value={v}>
                  Tab Name
                </TabsTriggerShadcn>
              ))}
            </TabsListShadcn>
          </TabsShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>С содержимым</h2>
        <TabsShadcn defaultValue="all">
          <TabsListShadcn>
            <TabsTriggerShadcn value="all" counter={12}>
              All Tickets
            </TabsTriggerShadcn>
            <TabsTriggerShadcn value="mine">My Open Issues</TabsTriggerShadcn>
            <TabsTriggerShadcn value="reported">Reported By Me</TabsTriggerShadcn>
            <TabsTriggerShadcn value="off" disabled>
              Disabled
            </TabsTriggerShadcn>
          </TabsListShadcn>
          <TabsContentShadcn value="all">Содержимое All Tickets</TabsContentShadcn>
          <TabsContentShadcn value="mine">Содержимое My Open Issues</TabsContentShadcn>
          <TabsContentShadcn value="reported">Содержимое Reported By Me</TabsContentShadcn>
        </TabsShadcn>
        <p className="mt-3 text-xs text-muted-foreground">
          Tab фокусирует вкладку, Enter открывает её (как в Figma). Стрелки двигают фокус. Hover рисует голубую линию.
        </p>
      </section>
    </main>
  )
}
