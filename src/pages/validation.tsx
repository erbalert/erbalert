import * as React from "react"

import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { InputShadcn } from "@/components/ui/input-shadcn"
import {
  SegmentedShadcn,
  SegmentedItemShadcn,
} from "@/components/ui/segmented-shadcn"

/*
 * Validation (Figma page "~. Validation") is a set of rules for forms, not a component. This page is a working form that follows them:
 *  - the Submit button is always available, even when required fields are empty;
 *  - no validation while typing before the first submit; empty required fields turn red only after submit;
 *  - after submit the form is re-checked as the user types: the red goes away as soon as the problem is solved
 *    (a required field as soon as it is no longer empty);
 *  - the message sits below the field ("Error message below input") or, in the tooltip mode, shows on hover / focus ("Error message in tooltip").
 */
const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

type Values = { first: string; last: string; email: string }

function check(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {}
  if (v.first && /[^\p{L}\s'-]/u.test(v.first)) e.first = "Use only letters"
  if (!v.last) e.last = "This field is required"
  else if (/[^\p{L}\s'-]/u.test(v.last)) e.last = "Use only letters"
  if (!v.email) e.email = "This field is required"
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.email))
    e.email = "Enter an email like name@mail.com"
  return e
}

export function ValidationPage() {
  const [values, setValues] = React.useState<Values>({
    first: "",
    last: "",
    email: "",
  })
  const [submitted, setSubmitted] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const [mode, setMode] = React.useState<"below" | "tooltip">("below")
  const errors = submitted ? check(values) : {}

  const field = (key: keyof Values, label: string, required = false) => (
    <InputShadcn
      label={label}
      required={required}
      value={values[key]}
      onChange={(e) => {
        setDone(false)
        setValues((s) => ({ ...s, [key]: e.target.value }))
      }}
      error={Boolean(errors[key])}
      hint={mode === "below" ? errors[key] : undefined}
      errorTooltip={mode === "tooltip" ? errors[key] : undefined}
    />
  )

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Validation</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Event Registration</h2>
        <div className="mb-4">
          <SegmentedShadcn
            value={mode}
            onValueChange={(v) => setMode(v as "below" | "tooltip")}
          >
            <SegmentedItemShadcn value="below">
              Message below
            </SegmentedItemShadcn>
            <SegmentedItemShadcn value="tooltip">
              Message in tooltip
            </SegmentedItemShadcn>
          </SegmentedShadcn>
        </div>
        <form
          noValidate
          className="flex w-[280px] flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
            setDone(Object.keys(check(values)).length === 0)
          }}
        >
          {field("first", "First name")}
          {field("last", "Last name", true)}
          {field("email", "Email", true)}
          <ButtonShadcn type="submit" className="self-start">
            Submit
          </ButtonShadcn>
          {done && <p className="text-[#00bb5b]">Registered. Thank you!</p>}
        </form>
        <ul className={`${caption} mt-4 list-disc pl-4`}>
          <li>
            Нажмите Submit с пустой формой: кнопка работает, обязательные поля
            подсветятся.
          </li>
          <li>
            До первой отправки ошибок при вводе нет. После неё красное уходит,
            как только проблема решена.
          </li>
          <li>
            В режиме tooltip сообщение показывается при наведении и фокусе на
            поле.
          </li>
        </ul>
      </section>
    </main>
  )
}
