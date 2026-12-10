import * as React from "react"
import { CodeEditorShadcn } from "@/components/ui/code-editor-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const sample = `// Imports
import mongoose, { Schema } from 'mongoose'

// Collection name
export const collection = 'Product'

// Schema
const schema = new Schema({
  name: {
    type: String,
    required: true
  },

  description: {
    type: String
  }
}, {timestamps: true})

// Model
export const model = mongoose.model(collection, schema)`

export function CodeEditorPage() {
  const [code, setCode] = React.useState(sample)
  const [lines, setLines] = React.useState<number[]>([5, 6])
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Code Editor</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Editable и Read Only</h2>
        <div className="grid grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <CodeEditorShadcn
              label="Header"
              value={code}
              onValueChange={setCode}
              rows={20}
            />
            <p className={caption}>
              Editable, style default. Печатайте прямо в поле; фокус даёт синюю
              рамку 2px.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <CodeEditorShadcn
              label="Header"
              surface="white"
              readOnly
              value={code}
              selectedLines={lines}
              onSelectedLinesChange={setLines}
              rows={20}
            />
            <p className={caption}>
              Read Only, style white. Клик по номеру или Cmd/Ctrl + клик по
              строке выделяет её.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className={heading}>Размеры, высота, без шапки и номеров</h2>
        <div className="grid grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <CodeEditorShadcn
              label="Large"
              size="large"
              defaultValue={sample}
              rows={10}
            />
            <p className={caption}>
              size large: строка 22px; rows=10 ограничивает высоту, остальное
              прокручивается.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <CodeEditorShadcn
              surface="white"
              readOnly
              lineNumbers={false}
              defaultValue={"const answer = 42\nconsole.log('ok')"}
              rows={10}
            />
            <p className={caption}>
              Без шапки и без номеров; кнопка копирования в углу.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
