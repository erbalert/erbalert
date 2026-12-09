import { useState } from "react"

import { AppHeader } from "@/components/playground/app-header"
import { Composer } from "@/components/playground/composer"
import { Conversation } from "@/components/playground/conversation"
import { SideNav } from "@/components/playground/side-nav"
import { Toolbar } from "@/components/playground/toolbar"

export function PlaygroundPage() {
  const [debug, setDebug] = useState(false)
  const [hideSteps, setHideSteps] = useState(false)
  const [sent, setSent] = useState<string[]>([])

  return (
    <div className="flex h-svh min-w-[1200px] flex-col bg-canvas">
      <AppHeader />
      <div className="flex min-h-0 flex-1">
        <SideNav />
        <main className="flex min-w-0 flex-1 flex-col gap-2 pt-4 pr-8 pl-4">
          <Toolbar
            debug={debug}
            onDebugChange={setDebug}
            hideSteps={hideSteps}
            onHideStepsChange={setHideSteps}
          />
          <section className="min-h-0 flex-1 overflow-y-auto rounded-xl bg-card shadow-card">
            <Conversation hideSteps={hideSteps} sent={sent} />
          </section>
          <Composer onSend={(text) => setSent((list) => [...list, text])} />
        </main>
      </div>
    </div>
  )
}

