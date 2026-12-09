import { useState } from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { Icon } from "./icon"

export function Composer({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState("")

  return (
    <form
      className="shrink-0 rounded-t-xl bg-card p-6 shadow-card"
      onSubmit={(event) => {
        event.preventDefault()
        if (!text.trim()) return
        onSend(text.trim())
        setText("")
      }}
    >
      <div className="flex h-11 items-center gap-6 rounded-md bg-secondary px-3 focus-within:ring-2 focus-within:ring-ring/40">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Ask Your Question"
          aria-label="Ask Your Question"
          className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <ButtonShadcn type="button" variant="ghost" size="icon-xs" aria-label="Voice input">
          <Icon name="microphone" />
        </ButtonShadcn>
        <ButtonShadcn type="submit" variant="ghost" size="icon-xs" aria-label="Send">
          <Icon name="send" />
        </ButtonShadcn>
      </div>
    </form>
  )
}
