import * as React from "react"

import {
  CascaderShadcn,
  type CascaderOption,
} from "@/components/ui/cascader-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const tree: CascaderOption[] = [
  {
    value: "info",
    label: "Informació",
    caption: "Customer information",
    children: [
      {
        value: "advice",
        label: "Assessorament",
        children: [
          { value: "catalog", label: "Info Catàleg/Campanya" },
          { value: "other", label: "Other" },
        ],
      },
      { value: "claims", label: "Reclamacions" },
    ],
  },
  {
    value: "trade",
    label: "Transacció comercial",
    caption: "Orders and changes",
    children: [
      {
        value: "add",
        label: "Alta",
        children: [
          { value: "prepaid", label: "Mobil Prepagament" },
          { value: "postpaid", label: "Mobil Postpagament" },
        ],
      },
      {
        value: "up",
        label: "Upgrade",
        children: [{ value: "prepaid", label: "Mobil Prepagament" }],
      },
      {
        value: "down",
        label: "Downgrade",
        children: [{ value: "prepaid", label: "Mobil Prepagament" }],
      },
      { value: "off", label: "Baixa", disabled: true },
    ],
  },
  {
    value: "incident",
    label: "Incidència/Reclamació",
    caption: "Incidents",
    children: [
      {
        value: "mass",
        label: "Massiva",
        children: [{ value: "prepaid", label: "Mobil Prepagament" }],
      },
    ],
  },
  { value: "empty", label: "Conectivitat Empreses", caption: "No children" },
]

const long: CascaderOption[] = Array.from({ length: 20 }, (_, i) => ({
  value: String(i),
  label: `Element ${i + 1}`,
  children: [
    { value: "a", label: "Child A" },
    { value: "b", label: "Child B" },
  ],
}))

function LazyDemo() {
  const roots: CascaderOption[] = [
    { value: "europe", label: "Europe", lazy: true },
    { value: "asia", label: "Asia", lazy: true },
  ]
  return (
    <CascaderShadcn
      label="Region (lazy)"
      options={roots}
      loadChildren={(o) =>
        new Promise((r) =>
          setTimeout(
            () =>
              r([
                { value: `${o.value}-1`, label: `${o.label} North` },
                { value: `${o.value}-2`, label: `${o.label} South` },
              ]),
            1200
          )
        )
      }
    />
  )
}

export function CascaderPage() {
  const [path, setPath] = React.useState<string[]>([])
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Cascader</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Выбор только конечного элемента</h2>
        <div className="max-w-[320px]">
          <CascaderShadcn
            label="Category"
            required
            options={tree}
            value={path}
            onValueChange={setPath}
            hint="Hint text"
          />
        </div>
        <p className={`${caption} mt-2`}>
          Путь: <b>{path.join(" › ") || "—"}</b>. Клавиши: ↓ открывает, ↑↓ по
          списку, → в следующий список, ← назад, Enter выбирает, Esc закрывает.
        </p>
      </section>

      <section>
        <h2 className={heading}>
          Любой элемент (подтверждение кликом вне списка)
        </h2>
        <div className="max-w-[320px]">
          <CascaderShadcn label="Any element" selection="any" options={tree} />
        </div>
      </section>

      <section>
        <h2 className={heading}>Прокрутка, загрузка, размер sm, disabled</h2>
        <div className="grid grid-cols-2 gap-6">
          <CascaderShadcn label="Long list" options={long} />
          <LazyDemo />
          <CascaderShadcn
            label="Small"
            size="sm"
            variant="outline"
            options={tree}
          />
          <CascaderShadcn
            label="Disabled"
            disabled
            options={tree}
            defaultValue={["trade", "add", "prepaid"]}
          />
        </div>
      </section>
    </main>
  )
}
