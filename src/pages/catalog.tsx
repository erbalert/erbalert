import type { ComponentType } from "react"

import { ButtonPage } from "@/pages/button"
import { CheckboxPage } from "@/pages/checkbox"
import { CounterPage } from "@/pages/counter"
import { CollapsiblePage } from "@/pages/collapsible"
import { AccordionPage } from "@/pages/accordion"
import { BadgePage } from "@/pages/badge"
import { ChipPage } from "@/pages/chip"
import { BreadcrumbsPage } from "@/pages/breadcrumbs"
import { HeaderPage } from "@/pages/header"
import { HintPage } from "@/pages/hint"
import { InputPage } from "@/pages/input"
import { DialogPage } from "@/pages/dialog"
import { LoaderPage } from "@/pages/loader"
import { PanelPage } from "@/pages/panel"
import { CalendarPage } from "@/pages/calendar"
import { DatePickerPage } from "@/pages/date-picker"
import { TimePickerPage } from "@/pages/time-picker"
import { DateTimePickerPage } from "@/pages/date-time-picker"
import { ChartsPage } from "@/pages/charts"
import { LoginPage } from "@/pages/login"
import { CodeEditorPage } from "@/pages/code-editor"
import { ScrollbarPage } from "@/pages/scrollbar"
import { CursorsPage } from "@/pages/cursors"
import { ParamControlPage } from "@/pages/param-control"
import { ValidationPage } from "@/pages/validation"
import { CascaderPage } from "@/pages/cascader"
import { RichTextEditorPage } from "@/pages/rich-text-editor"
import { InlineEditPage } from "@/pages/inline-edit"
import { HyperlinkPage } from "@/pages/hyperlink"
import { SearchPage } from "@/pages/search"
import { UploadPage } from "@/pages/upload"
import { MenuPage } from "@/pages/menu"
import { NotificationPage } from "@/pages/notification"
import { PopupPage } from "@/pages/popup"
import { PaginationPage } from "@/pages/pagination"
import { PopoverPage } from "@/pages/popover"
import { RadioGroupPage } from "@/pages/radio-group"
import { SegmentedPage } from "@/pages/segmented"
import { StatusPage } from "@/pages/status"
import { SelectPage } from "@/pages/select"
import { SwitchPage } from "@/pages/switch"
import { SliderPage } from "@/pages/slider"
import { WizardPage } from "@/pages/wizard"
import { TreePage } from "@/pages/tree"
import { TabsPage } from "@/pages/tabs"
import { TextareaPage } from "@/pages/textarea"
import { TooltipPage } from "@/pages/tooltip"
import { TokensPage } from "@/pages/tokens"

/*
 * Catalog of everything in src/components/ui. The list is built from the files, so a new
 * component shows up here by itself. Add its page to `pages` to get a showcase.
 */
const pages: Record<string, ComponentType> = {
  button: ButtonPage,
  input: InputPage,
  select: SelectPage,
  switch: SwitchPage,
  tabs: TabsPage,
  collapsible: CollapsiblePage,
  checkbox: CheckboxPage,
  slider: SliderPage,
  counter: CounterPage,
  "radio-group": RadioGroupPage,
  textarea: TextareaPage,
  segmented: SegmentedPage,
  tooltip: TooltipPage,
  popover: PopoverPage,
  dialog: DialogPage,
  popup: PopupPage,
  notification: NotificationPage,
  hint: HintPage,
  breadcrumbs: BreadcrumbsPage,
  pagination: PaginationPage,
  menu: MenuPage,
  header: HeaderPage,
  wizard: WizardPage,
  badge: BadgePage,
  chip: ChipPage,
  status: StatusPage,
  accordion: AccordionPage,
  tree: TreePage,
  loader: LoaderPage,
  panel: PanelPage,
  calendar: CalendarPage,
  "date-picker": DatePickerPage,
  "time-picker": TimePickerPage,
  "date-time-picker": DateTimePickerPage,
  upload: UploadPage,
  search: SearchPage,
  hyperlink: HyperlinkPage,
  "inline-edit": InlineEditPage,
  "rich-text-editor": RichTextEditorPage,
  cascader: CascaderPage,
  validation: ValidationPage,
  "param-control": ParamControlPage,
  scrollbar: ScrollbarPage,
  "scroll-area": ScrollbarPage,
  "select-search": SelectPage,
  cursors: CursorsPage,
  "code-editor": CodeEditorPage,
  login: LoginPage,
  charts: ChartsPage,
  chart: ChartsPage,
  graphs: ChartsPage,
}

const sources = import.meta.glob<string>("/src/components/ui/*-shadcn.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
})

const components = Object.entries(sources)
  .map(([path, source]) => ({
    id: path.split("/").pop()!.replace("-shadcn.tsx", ""),
    path: path.slice(1),
    // Components tuned to the Figma file carry a "Netcracker X" note in their header.
    tuned: source.includes("Netcracker X"),
  }))
  .sort((a, b) => a.id.localeCompare(b.id))

const title = (id: string) => id.charAt(0).toUpperCase() + id.slice(1)

function Missing({ path }: { path: string }) {
  return (
    <main className="mx-auto max-w-4xl p-8 text-sm">
      <p className="text-muted-foreground">
        Витрины пока нет. Файл <code>{path}</code> уже в каталоге; добавьте страницу и подключите её в{" "}
        <code>src/pages/catalog.tsx</code>.
      </p>
    </main>
  )
}

export function CatalogPage({ id }: { id: string }) {
  const current = components.find((item) => item.id === id)
  const Page = id === "tokens" ? TokensPage : pages[id]

  const link = (key: string, label: string, hint?: string) => (
    <a
      key={key}
      href={`#components/${key}`}
      aria-current={key === id ? "page" : undefined}
      className="flex items-center justify-between gap-2 rounded-sm px-2 py-1.5 hover:bg-overlay-hover aria-[current]:bg-overlay-hover aria-[current]:font-medium"
    >
      <span>{label}</span>
      {hint && <span className="text-2xs text-muted-foreground">{hint}</span>}
    </a>
  )

  const group = (heading: string, items: typeof components) =>
    items.length > 0 && (
      <div className="flex flex-col gap-0.5">
        <span className="px-2 pb-1 text-2xs text-muted-foreground">{heading}</span>
        {items.map((item) => link(item.id, title(item.id), pages[item.id] ? undefined : "нет витрины"))}
      </div>
    )

  return (
    <div className="flex min-h-screen text-sm">
      <nav className="sticky top-0 flex h-screen w-60 shrink-0 flex-col gap-5 overflow-y-auto border-r border-border bg-canvas p-4">
        <div>
          <p className="px-2 text-base font-semibold">Каталог</p>
          <a href="#" className="px-2 text-xs text-primary">
            ← К экрану Playground
          </a>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="px-2 pb-1 text-2xs text-muted-foreground">Основа</span>
          {link("tokens", "Токены")}
        </div>
        {group("Под Netcracker X", components.filter((item) => item.tuned))}
        {group("shadcn по умолчанию", components.filter((item) => !item.tuned))}
      </nav>
      <div className="min-w-0 flex-1 overflow-x-auto">
        {Page ? (
          <Page />
        ) : current ? (
          <Missing path={current.path} />
        ) : (
          <p className="p-8 text-muted-foreground">Выберите компонент слева.</p>
        )}
      </div>
    </div>
  )
}
