import * as React from "react"

import { AttachmentShadcn, UploadShadcn } from "@/components/ui/upload-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

type Item = {
  id: number
  name: string
  size: number
  progress: number
  state: "default" | "uploading" | "error"
}

/** Fake uploads: each file climbs to 100%; files named "bad*" fail at 60%. */
function LiveDemo() {
  const [items, setItems] = React.useState<Item[]>([])
  const next = React.useRef(1)
  React.useEffect(() => {
    const t = window.setInterval(() => {
      setItems((list) =>
        list.map((i) => {
          if (i.state !== "uploading") return i
          const progress = Math.min(100, i.progress + 8)
          if (i.name.startsWith("bad") && progress >= 60)
            return { ...i, progress: 60, state: "error" }
          return {
            ...i,
            progress,
            state: progress === 100 ? "default" : "uploading",
          }
        })
      )
    }, 300)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="flex max-w-[370px] flex-col gap-3">
      <UploadShadcn
        onFiles={(files) =>
          setItems((l) => [
            ...l,
            ...files.map((f) => ({
              id: next.current++,
              name: f.name,
              size: f.size,
              progress: 0,
              state: "uploading" as const,
            })),
          ])
        }
      />
      {items.map((i) => (
        <AttachmentShadcn
          key={i.id}
          name={i.name}
          size={i.size}
          state={i.state}
          progress={i.progress}
          onRemove={() => setItems((l) => l.filter((x) => x.id !== i.id))}
          onCancel={() => setItems((l) => l.filter((x) => x.id !== i.id))}
        />
      ))}
      <p className={caption}>
        Перетащите файлы на область или нажмите Browse. Имя, начинающееся с
        «bad», загрузится с ошибкой.
      </p>
    </div>
  )
}

export function UploadPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Upload &amp; Attachments</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Upload</h2>
        <div className="grid grid-cols-[repeat(auto-fill,370px)] gap-x-8 gap-y-6">
          <UploadShadcn />
          <UploadShadcn error="Please upload a file" />
          <UploadShadcn type="compact" />
          <UploadShadcn type="compact" error="Please upload a file" />
          <UploadShadcn type="compact-no-bg" />
          <UploadShadcn type="compact-no-bg" error="Please upload a file" />
          <UploadShadcn disabled />
        </div>
      </section>

      <section>
        <h2 className={heading}>Attachment</h2>
        <div className="flex max-w-[343px] flex-col gap-4 rounded-[10px] border border-dashed border-[#b4bfcf] p-4">
          <AttachmentShadcn
            name="File 123.png"
            size={2.6 * 1024 * 1024}
            onRemove={() => {}}
          />
          <AttachmentShadcn
            name="File 123.png"
            state="uploading"
            progress={32}
            onCancel={() => {}}
          />
          <AttachmentShadcn
            name="File 123.png"
            state="error"
            progress={32}
            onCancel={() => {}}
          />
          <AttachmentShadcn
            name="Driving Licence Arthur Objartel 1234567890.jpg"
            size={840 * 1024}
            onRemove={() => {}}
          />
        </div>
      </section>

      <section>
        <h2 className={heading}>Живой пример</h2>
        <LiveDemo />
      </section>
    </main>
  )
}
