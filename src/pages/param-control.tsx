import * as React from "react"
import { Phone } from "lucide-react"

import { ChipShadcn } from "@/components/ui/chip-shadcn"
import { ParamControlShadcn } from "@/components/ui/param-control-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

export function ParamControlPage() {
  const [name, setName] = React.useState("Konstantin Konstantinopolski")
  const [note, setNote] = React.useState("")
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Parameter Control</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Горизонтальный</h2>
        <div className="flex w-[380px] flex-col">
          <ParamControlShadcn label="Parameter Name" value="Parameter Value" />
          <ParamControlShadcn label="Status" value="Active" status />
          <ParamControlShadcn
            label="Phone"
            value="901 203-11-11"
            iconLeft={<Phone className="size-5" strokeWidth={1.5} />}
          />
          <ParamControlShadcn label="Interests">
            <span className="flex flex-wrap gap-1">
              <ChipShadcn>Health</ChipShadcn>
              <ChipShadcn>Music</ChipShadcn>
              <ChipShadcn>Home</ChipShadcn>
            </span>
          </ParamControlShadcn>
          <ParamControlShadcn label="Empty" />
          <ParamControlShadcn label="Compact" value="Compact value" compact />
        </div>
      </section>

      <section>
        <h2 className={heading}>Вертикальный</h2>
        <div className="flex w-[300px] flex-col gap-3">
          <ParamControlShadcn
            orientation="vertical"
            label="Label"
            value="Parameter Value"
          />
          <ParamControlShadcn
            orientation="vertical"
            label="Status"
            value="Active"
            status
          />
          <ParamControlShadcn
            orientation="vertical"
            label="Order System Service ID"
            value="INC-20200410-RKTN-0001"
          />
        </div>
      </section>

      <section>
        <h2 className={heading}>С правкой на месте (Inline)</h2>
        <div className="flex w-[380px] flex-col">
          <ParamControlShadcn
            label="Customer"
            value={name}
            inline={{ onValueChange: setName }}
          />
          <ParamControlShadcn
            label="Note"
            value={note}
            inline={{
              type: "textarea",
              buttons: "bottom",
              onValueChange: setNote,
            }}
          />
        </div>
        <p className={`${caption} mt-2`}>
          Наведите на значение: появится карандаш. Enter начинает правку и
          сохраняет, Esc отменяет.
        </p>
      </section>
    </main>
  )
}
