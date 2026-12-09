import { useState } from "react"
import { File, Folder } from "lucide-react"

import { TreeShadcn, type TreeNode } from "@/components/ui/tree-shadcn"

const heading = "mb-3 text-base font-semibold"
const box = "rounded-lg bg-secondary/60 p-6"

const plain: TreeNode[] = [
  {
    id: "customer",
    label: "Customer Parameters",
    children: [
      { id: "cid", label: "Customer Id" },
      { id: "name", label: "Name", children: [{ id: "first", label: "First Name" }, { id: "sur", label: "Surname" }, { id: "suf", label: "Suffix" }] },
      { id: "num", label: "Contact Number" },
      { id: "addr", label: "Address" },
    ],
  },
  { id: "billing", label: "Billing Account Parameters", children: [{ id: "b1", label: "Billing Id" }] },
  { id: "order", label: "Order Parameters", children: [{ id: "o1", label: "Order Id" }] },
]

function withIcons(list: TreeNode[]): TreeNode[] {
  return list.map((n) => ({ ...n, icon: n.children ? <Folder /> : <File />, children: n.children ? withIcons(n.children) : undefined }))
}

function Demo(props: Partial<React.ComponentProps<typeof TreeShadcn>>) {
  const [value, setValue] = useState("first")
  return (
    <div className="w-[300px] rounded-md bg-card py-2">
      <TreeShadcn nodes={plain} value={value} onValueChange={setValue} defaultExpanded={["customer", "name"]} {...props} />
    </div>
  )
}

export function TreePage() {
  const [checked, setChecked] = useState<string[]>(["sur", "suf"])
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Tree</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Medium и small, с чекбоксами</h2>
        <div className={`${box} flex flex-wrap gap-8`}>
          <Demo checkable checked={checked} onCheckedChange={setChecked} />
          <Demo size="sm" checkable checked={checked} onCheckedChange={setChecked} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Tab заходит в дерево. Стрелки вниз и вверх ходят по узлам, вправо открывает, влево закрывает, Enter выбирает, Space ставит галочку.
        </p>
      </section>

      <section>
        <h2 className={heading}>Иконки и подпись, без чекбоксов</h2>
        <div className={`${box} flex flex-wrap gap-8`}>
          <Demo nodes={withIcons(plain)} />
          <Demo
            nodes={[
              { id: "a", label: "Administration", caption: "admin@mail.com", icon: <Folder />, children: [{ id: "a1", label: "Rights", caption: "Read only", icon: <File /> }] },
              { id: "h", label: "Human Resources", caption: "hr@mail.com", icon: <Folder /> },
            ]}
            defaultExpanded={["a"]}
            value="a1"
          />
        </div>
      </section>

      <section>
        <h2 className={heading}>Disabled с подсказкой</h2>
        <div className={box}>
          <Demo
            checkable
            nodes={[
              { id: "x", label: "Customer Parameters", children: [{ id: "x1", label: "Forms" }, { id: "x2", label: "Order Parameters", disabled: true, disabledReason: "This object belongs to a different plan." }] },
            ]}
            defaultExpanded={["x"]}
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Недоступный узел нельзя отметить, но его можно выбрать и посмотреть информацию.</p>
      </section>
    </main>
  )
}
