import * as React from "react"

import { RichTextEditorShadcn } from "@/components/ui/rich-text-editor-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const sample =
  "Earth is the third planet from the Sun and the only astronomical object known to harbor life. According to radiometric dating estimation and other evidence, Earth formed over 4.5 billion years ago."

export function RichTextEditorPage() {
  const [html, setHtml] = React.useState(sample)
  const [files, setFiles] = React.useState<string[]>([])
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Rich Text Editor</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Редактор</h2>
        <div className="max-w-[551px]">
          <RichTextEditorShadcn
            label="Label"
            required
            value={html}
            onValueChange={setHtml}
            onAttach={(f) => setFiles(f.map((x) => x.name))}
            hint="Hint text"
          />
        </div>
        <p className={`${caption} mt-2`}>
          Выделите текст и нажмите B, U, I, цвет, размер, выравнивание, список
          или ссылку. Ctrl / Cmd + B, I, U работают с клавиатуры.
          {files.length > 0 && <> Прикреплено: {files.join(", ")}.</>}
        </p>
      </section>

      <section>
        <h2 className={heading}>Пустой, ошибка, disabled</h2>
        <div className="grid max-w-[551px] gap-6">
          <RichTextEditorShadcn label="Empty" />
          <RichTextEditorShadcn
            label="Error"
            required
            error
            hint="This field is required"
          />
          <RichTextEditorShadcn
            label="Disabled"
            disabled
            defaultValue="Disabled text"
          />
        </div>
      </section>

      <section>
        <h2 className={heading}>Значение (HTML)</h2>
        <pre className="max-w-[551px] overflow-x-auto rounded-md bg-field-filled p-3 text-xs whitespace-pre-wrap">
          {html}
        </pre>
      </section>
    </main>
  )
}
