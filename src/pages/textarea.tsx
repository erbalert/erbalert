import { TextareaShadcn } from "@/components/ui/textarea-shadcn"

const heading = "mb-3 text-base font-semibold"
const states = [
  { name: "Idle", props: {} },
  { name: "Disabled", props: { disabled: true } },
  { name: "Read only", props: { readOnly: true } },
  { name: "Error", props: { error: true, hint: "Error text" } },
]

export function TextareaPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Text Area</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      {(["filled", "outline"] as const).map((variant) => (
        <section key={variant}>
          <h2 className={heading}>variant: {variant}</h2>
          <div className="grid grid-cols-[90px_repeat(2,240px)] items-start gap-x-5 gap-y-4">
            {states.map((row) => (
              <div key={row.name} className="contents">
                <span className="pt-3">{row.name}</span>
                <TextareaShadcn variant={variant} label="Label" required {...row.props} />
                <TextareaShadcn variant={variant} label="Label" defaultValue="Text" required {...row.props} />
              </div>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className={heading}>Hug content (растёт с текстом)</h2>
        <div className="grid grid-cols-[repeat(2,240px)] items-start gap-6">
          <TextareaShadcn hugContent label="Description" />
          <TextareaShadcn
            hugContent
            label="Description"
            defaultValue="Marketing and Commerce Cloud attracts and drives customer loyalty by leveraging artificial intelligence"
          />
          <TextareaShadcn hugContent variant="outline" label="Description" required error hint="This field is required" />
          <TextareaShadcn hugContent readOnly label="Description" defaultValue="Read only" />
        </div>
      </section>
    </main>
  )
}
