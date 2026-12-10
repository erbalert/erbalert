import {
  SelectContentShadcn,
  SelectItemShadcn,
  SelectShadcn,
  SelectTriggerShadcn,
} from "@/components/ui/select-shadcn"

import * as React from "react"
import { MultiSelectShadcn } from "@/components/ui/multi-select-shadcn"
import {
  SelectSearchShadcn,
  type SelectOption,
} from "@/components/ui/select-search-shadcn"

const countries: SelectOption[] = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Argentina",
  "Armenia",
  "Australia",
  "North Korea",
  "South Korea",
  "Electronic",
  "Electrocars",
].map((c) => ({ value: c.toLowerCase(), label: c }))

const people: SelectOption[] = [
  "vanessa.mariam@mail.com",
  "william.martinos@mail.com",
  "chevonne.margot@mail.com",
  "mathis.florine@mail.com",
  "philbert.samuel@mail.com",
].map((c) => ({ value: c, label: c }))

function MultiDemos() {
  const [created, setCreated] = React.useState<SelectOption[]>([])
  const [vals, setVals] = React.useState<string[]>(["vanessa.mariam@mail.com"])
  const [many, setMany] = React.useState<string[]>(people.map((p) => p.value))
  return (
    <section>
      <h2 className={heading}>Multiple Select</h2>
      {(["filled", "outline"] as const).map((variant) => (
        <div key={variant} className="mb-5">
          <p className={`${caption} mb-2`}>variant: {variant}</p>
          <div className="grid grid-cols-4 gap-5">
            <MultiSelectShadcn
              variant={variant}
              required
              label="Label"
              options={people}
            />
            <MultiSelectShadcn
              variant={variant}
              required
              label="Label"
              options={people}
              defaultValue={[people[0].value]}
            />
            <MultiSelectShadcn
              variant={variant}
              required
              error
              hint="This field is required"
              label="Label"
              options={people}
            />
            <MultiSelectShadcn
              variant={variant}
              required
              error
              hint="Error text"
              label="Label"
              options={people}
              defaultValue={[people[0].value]}
            />
            <MultiSelectShadcn
              variant={variant}
              disabled
              label="Label"
              options={people}
            />
            <MultiSelectShadcn
              variant={variant}
              disabled
              label="Label"
              options={people}
              defaultValue={[people[0].value]}
            />
            <MultiSelectShadcn
              variant={variant}
              readOnly
              label="Label"
              options={people}
            />
            <MultiSelectShadcn
              variant={variant}
              readOnly
              label="Label"
              options={people}
              defaultValue={[people[0].value]}
            />
          </div>
        </div>
      ))}
      <div className="grid grid-cols-3 gap-5">
        <div className="flex flex-col gap-2">
          <MultiSelectShadcn
            label="Recipients"
            options={[...people, ...created]}
            value={vals}
            onValueChange={setVals}
            onCreate={(t) => {
              setCreated((c) => [...c, { value: t, label: t }])
              setVals((v) => [...v, t])
            }}
            hint="Hint text"
          />
          <p className={caption}>
            Tab, печатайте для поиска; Enter, пробел или ↓ открывают список, ↑↓
            выбирают, Enter отмечает, список остаётся открытым. Esc закрывает.
            Новый адрес: Enter на «Press Enter to create». Backspace убирает
            последнее.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <MultiSelectShadcn
            label="Limited height"
            options={people}
            value={many}
            onValueChange={setMany}
            maxFieldHeight={84}
          />
          <p className={caption}>
            Много значений: поле ограничено по высоте и прокручивается.
          </p>
        </div>
      </div>
    </section>
  )
}

function SearchDemos() {
  const [created, setCreated] = React.useState<SelectOption[]>([])
  const [val, setVal] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [remote, setRemote] = React.useState<SelectOption[]>([])
  const timer = React.useRef<number | undefined>(undefined)
  return (
    <section>
      <h2 className={heading}>Select with search</h2>
      <div className="grid grid-cols-3 gap-5">
        <div className="flex flex-col gap-2">
          <SelectSearchShadcn label="Country" options={countries} />
          <p className={caption}>
            Печатайте, чтобы искать; Enter / ↓ открывают список.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <SelectSearchShadcn
            label="Category"
            options={[...countries, ...created]}
            value={val}
            onValueChange={setVal}
            onCreate={(t) => {
              const o = { value: t.toLowerCase(), label: t }
              setCreated((c) => [...c, o])
              setVal(o.value)
            }}
          />
          <p className={caption}>
            Create New: введите «Electro» и нажмите Enter.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <SelectSearchShadcn
            label="From server"
            options={remote}
            filter={false}
            loading={loading}
            onSearchChange={(t) => {
              window.clearTimeout(timer.current)
              setLoading(true)
              timer.current = window.setTimeout(() => {
                setRemote(
                  countries.filter((c) =>
                    c.label.toLowerCase().includes(t.toLowerCase())
                  )
                )
                setLoading(false)
              }, 800)
            }}
          />
          <p className={caption}>Loading: список подгружается 0,8 с.</p>
        </div>
        <SelectSearchShadcn
          label="Small"
          size="sm"
          variant="outline"
          options={countries}
          defaultValue="armenia"
        />
        <SelectSearchShadcn
          label="Error"
          required
          error
          hint="This field is required"
          options={countries}
        />
        <SelectSearchShadcn
          label="Disabled"
          disabled
          options={countries}
          defaultValue="albania"
        />
      </div>
    </section>
  )
}

const states = [
  { name: "Idle", props: {} },
  { name: "Disabled", props: { disabled: true } },
  { name: "Error", props: { error: true } },
] as const

const columns = [
  { size: "md", value: undefined },
  { size: "md", value: "jane" },
  { size: "sm", value: undefined },
  { size: "sm", value: "jane" },
] as const

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

function Items() {
  return (
    <SelectContentShadcn>
      <SelectItemShadcn value="lucy">Lucy</SelectItemShadcn>
      <SelectItemShadcn value="jane">Jane</SelectItemShadcn>
      <SelectItemShadcn value="bob">Bob</SelectItemShadcn>
    </SelectContentShadcn>
  )
}

export function SelectPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Select</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      {(["filled", "outline"] as const).map((variant) => (
        <section key={variant}>
          <h2 className={heading}>variant: {variant}</h2>
          <div className="grid grid-cols-[90px_repeat(4,200px)] items-center gap-x-5 gap-y-4">
            <span />
            {columns.map(({ size, value }) => (
              <span key={size + value} className={caption}>
                {size} · {value ? "со значением" : "пусто"}
              </span>
            ))}
            {states.map(({ name, props }) => (
              <div key={name} className="contents">
                <span>{name}</span>
                {columns.map(({ size, value }) => (
                  <SelectShadcn key={size + value} defaultValue={value}>
                    <SelectTriggerShadcn
                      variant={variant}
                      size={size}
                      label="Label"
                      required
                      {...props}
                    />
                    <Items />
                  </SelectShadcn>
                ))}
              </div>
            ))}
          </div>
          <p className={`${caption} mt-3`}>
            Hover, Focus и список: наведите, кликните по полю.
          </p>
        </section>
      ))}

      <section>
        <h2 className={heading}>Подсказка</h2>
        <div className="grid grid-cols-2 gap-5">
          <SelectShadcn>
            <SelectTriggerShadcn label="Assignee" hint="Hint text" />
            <Items />
          </SelectShadcn>
          <SelectShadcn defaultValue="bob">
            <SelectTriggerShadcn label="Assignee" error hint="Error text" />
            <Items />
          </SelectShadcn>
        </div>
      </section>

      <SearchDemos />
      <MultiDemos />
    </main>
  )
}
