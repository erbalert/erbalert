import * as React from "react"
import {
  ChangePasswordFormShadcn,
  LoginFormShadcn,
  LoginLayoutShadcn,
  MfaFormShadcn,
  ResetPasswordFormShadcn,
} from "@/components/ui/login-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "mt-2 text-xs text-muted-foreground"

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md border border-border">
      {children}
    </div>
  )
}

export function LoginPage() {
  const [screen, setScreen] = React.useState<"login" | "reset">("login")
  const [wrong, setWrong] = React.useState(false)
  const [done, setDone] = React.useState("")
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Login Page</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Вход</h2>
        <Frame>
          <LoginLayoutShadcn>
            {screen === "login" ? (
              <LoginFormShadcn
                error={wrong ? "Invalid username or password" : undefined}
                onSubmit={(v) => setWrong(v.password !== "secret")}
                onForgotPassword={() => setScreen("reset")}
              />
            ) : (
              <ResetPasswordFormShadcn
                onSubmit={(email) => {
                  setDone(email)
                  setScreen("login")
                }}
                onBack={() => setScreen("login")}
              />
            )}
          </LoginLayoutShadcn>
        </Frame>
        <p className={caption}>
          Рабочая форма: пароль «secret» проходит, любой другой даёт красное
          сообщение. Пустые поля проверяются после первой отправки. «Forgot
          Password?» открывает сброс пароля.
          {done && ` Инструкции отправлены на ${done}.`}
        </p>
      </section>

      <section>
        <h2 className={heading}>Вход с доменом</h2>
        <Frame>
          <LoginLayoutShadcn>
            <LoginFormShadcn
              withDomain
              validateDomain={(d) => d.toLowerCase() === "netcracker"}
            />
          </LoginLayoutShadcn>
        </Frame>
        <p className={caption}>
          Первый шаг: домен. Подходит «Netcracker», другое значение даёт
          «Invalid domain address». Дальше «Change Domain» возвращает назад.
        </p>
      </section>

      <section>
        <h2 className={heading}>Многофакторная аутентификация</h2>
        <Frame>
          <LoginLayoutShadcn>
            <MfaFormShadcn
              account="administrator@netcracker.com"
              devices={[
                { value: "phone", label: "Phone" },
                { value: "key", label: "Security key" },
              ]}
            />
          </LoginLayoutShadcn>
        </Frame>
      </section>

      <section>
        <h2 className={heading}>Смена пароля</h2>
        <Frame>
          <LoginLayoutShadcn>
            <ChangePasswordFormShadcn />
          </LoginLayoutShadcn>
        </Frame>
        <p className={caption}>
          Список требований обновляется по мере ввода: выполненные пункты
          зелёные. Ошибки показываются после нажатия «Change».
        </p>
      </section>
    </main>
  )
}
