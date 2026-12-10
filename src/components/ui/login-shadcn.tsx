import * as React from "react"
import { cn } from "cn"
import { CircleCheck, User } from "lucide-react"

import loginBg from "@/assets/figma/login-bg.svg"
import { ButtonShadcn } from "@/components/ui/button-shadcn"
import { InputShadcn } from "@/components/ui/input-shadcn"
import { AlertNotificationShadcn } from "@/components/ui/notification-shadcn"
import {
  SelectContentShadcn,
  SelectItemShadcn,
  SelectShadcn,
  SelectTriggerShadcn,
} from "@/components/ui/select-shadcn"

/*
 * Netcracker X 2.0 Login Page (page "~. Login Page"): the "Full Size" screens - the blue wave panel on the left (LoginBG, exported from Figma as login-bg.svg)
 * and a form column on the right: 120px from the edge, 680px at most, centred vertically. The layout reacts to its own width (container query):
 * below ~670px the wave panel is hidden and the form takes the whole width.
 * Forms: LoginFormShadcn (optional Domain step, "Invalid username or password" alert, Forgot Password?), MfaFormShadcn (account, Device, One-time Code),
 * ChangePasswordFormShadcn (live requirements list, New / Confirm Password, mismatch error), ResetPasswordFormShadcn (Email, Reset Password, Back to Login).
 * Validation follows the library rules: the submit button is always active, errors appear after the first submit.
 * Figma draws the fields 50px high with DEPRECATED Text Input / Button instances; here the current Input and Button (44px) are used.
 * Not built: Captcha, the authenticator set-up screen with the barcode, the "Embedded Form" frames (put a form in your own Dialog or panel instead).
 */
function LoginLayoutShadcn({
  children,
  className,
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="login-layout"
      className={cn(
        "@container/login flex min-h-[560px] w-full bg-background",
        className
      )}
    >
      <div
        aria-hidden
        className="hidden w-[36%] shrink-0 bg-cover bg-left @2xl/login:block"
        style={{ backgroundImage: `url(${loginBg})` }}
      />
      <div className="flex flex-1 items-center px-6 py-10 @2xl/login:px-[120px]">
        <div className="w-full max-w-[680px]">{children}</div>
      </div>
    </div>
  )
}

function FormTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="pb-4 text-[32px] leading-10 font-semibold tracking-[-0.01em] text-foreground">
      {children}
    </h1>
  )
}

function Actions({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
      {children}
    </div>
  )
}

const formClass = "flex w-full flex-col gap-3"

type LoginValues = { username: string; password: string }

type LoginFormShadcnProps = {
  title?: string
  /** Message of the red alert under the title (for example "Invalid username or password"). */
  error?: string
  /** Adds the first step: the domain. `validateDomain` returns false for an unknown one. */
  withDomain?: boolean
  validateDomain?: (domain: string) => boolean
  onSubmit?: (values: LoginValues & { domain?: string }) => void
  onForgotPassword?: () => void
}

function LoginFormShadcn({
  title = "Log in to Project Name",
  error,
  withDomain,
  validateDomain,
  onSubmit,
  onForgotPassword,
}: LoginFormShadcnProps) {
  const [domain, setDomain] = React.useState("")
  const [step, setStep] = React.useState<"domain" | "credentials">(
    withDomain ? "domain" : "credentials"
  )
  const [domainError, setDomainError] = React.useState(false)
  const [username, setUsername] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === "domain") {
      if (domain.trim() && (validateDomain?.(domain.trim()) ?? true)) {
        setDomainError(false)
        setStep("credentials")
      } else setDomainError(true)
      return
    }
    setSubmitted(true)
    if (username && password)
      onSubmit?.({
        username,
        password,
        domain: withDomain ? domain : undefined,
      })
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className={formClass}
      data-slot="login-form"
    >
      <FormTitle>{title}</FormTitle>
      {step === "domain" ? (
        <>
          {domainError && (
            <AlertNotificationShadcn
              type="error"
              title="Invalid domain address"
              className="w-fit max-w-full"
            />
          )}
          <InputShadcn
            label="Domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            error={domainError}
            autoFocus
          />
          <Actions>
            <ButtonShadcn type="submit" size="lg">
              Continue
            </ButtonShadcn>
          </Actions>
        </>
      ) : (
        <>
          {withDomain && (
            <div className="flex items-center gap-3">
              <span className="text-lg leading-7 text-foreground">
                {domain}
              </span>
              <ButtonShadcn
                type="button"
                variant="text"
                onClick={() => setStep("domain")}
              >
                Change Domain
              </ButtonShadcn>
            </div>
          )}
          {error && (
            <AlertNotificationShadcn
              type="error"
              title={error}
              className="w-fit max-w-full"
            />
          )}
          <InputShadcn
            label="Username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={submitted && !username}
            hint={submitted && !username ? "This field is required" : undefined}
          />
          <InputShadcn
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={submitted && !password}
            hint={submitted && !password ? "This field is required" : undefined}
          />
          <Actions>
            <ButtonShadcn type="submit" size="lg">
              Log In
            </ButtonShadcn>
            <ButtonShadcn
              type="button"
              variant="text"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </ButtonShadcn>
          </Actions>
        </>
      )}
    </form>
  )
}

type MfaFormShadcnProps = {
  title?: string
  account: string
  devices: { value: string; label: string }[]
  error?: string
  onSubmit?: (values: { device: string; code: string }) => void
  onChangeAccount?: () => void
}

function MfaFormShadcn({
  title = "Log in to Project Name",
  account,
  devices,
  error,
  onSubmit,
  onChangeAccount,
}: MfaFormShadcnProps) {
  const [device, setDevice] = React.useState("")
  const [code, setCode] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  return (
    <form
      noValidate
      className={formClass}
      data-slot="mfa-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
        if (device && code) onSubmit?.({ device, code })
      }}
    >
      <FormTitle>{title}</FormTitle>
      <div className="flex items-center gap-2 pb-2 text-lg leading-7 text-foreground">
        <User
          className="size-6 text-secondary-foreground"
          strokeWidth={1.5}
          aria-hidden
        />
        {account}
      </div>
      {error && (
        <AlertNotificationShadcn
          type="error"
          title={error}
          className="w-fit max-w-full"
        />
      )}
      <SelectShadcn value={device} onValueChange={setDevice}>
        <SelectTriggerShadcn
          label="Device"
          error={submitted && !device}
          hint={submitted && !device ? "This field is required" : undefined}
        />
        <SelectContentShadcn>
          {devices.map((d) => (
            <SelectItemShadcn key={d.value} value={d.value}>
              {d.label}
            </SelectItemShadcn>
          ))}
        </SelectContentShadcn>
      </SelectShadcn>
      <InputShadcn
        label="One-time Code"
        inputMode="numeric"
        autoComplete="one-time-code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        error={submitted && !code}
        hint={submitted && !code ? "This field is required" : undefined}
      />
      <Actions>
        <ButtonShadcn type="submit" size="lg">
          Log In
        </ButtonShadcn>
        <ButtonShadcn type="button" variant="text" onClick={onChangeAccount}>
          Change Account
        </ButtonShadcn>
      </Actions>
    </form>
  )
}

type PasswordRule = { label: string; test: (password: string) => boolean }
const defaultRules: PasswordRule[] = [
  { label: "At least 6 characters", test: (p) => p.length >= 6 },
  { label: "At least 1 number", test: (p) => /\d/.test(p) },
  {
    label: "Upper and lowercase letters",
    test: (p) => /[a-z]/.test(p) && /[A-Z]/.test(p),
  },
]

type ChangePasswordFormShadcnProps = {
  title?: string
  rules?: PasswordRule[]
  onSubmit?: (password: string) => void
}

function ChangePasswordFormShadcn({
  title = "Change Password",
  rules = defaultRules,
  onSubmit,
}: ChangePasswordFormShadcnProps) {
  const [password, setPassword] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const met = rules.map((r) => r.test(password))
  const valid = met.every(Boolean)
  const mismatch = confirm !== password
  return (
    <form
      noValidate
      className={formClass}
      data-slot="change-password-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
        if (valid && !mismatch && password) onSubmit?.(password)
      }}
    >
      <FormTitle>{title}</FormTitle>
      <ul
        className="flex flex-col gap-2 pb-4"
        aria-label="Password requirements"
      >
        {rules.map((r, i) => (
          <li
            key={r.label}
            className="flex items-center gap-2 text-sm leading-5 text-foreground"
          >
            <CircleCheck
              aria-hidden
              className={cn(
                "size-5 shrink-0",
                met[i] ? "fill-[#00bb5b] stroke-white" : "text-[#8f9eb4]"
              )}
              strokeWidth={met[i] ? 2 : 1.5}
            />
            {r.label}
            <span className="sr-only">{met[i] ? "met" : "not met"}</span>
          </li>
        ))}
      </ul>
      <InputShadcn
        label="New Password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={submitted && !valid}
        hint={
          submitted && !valid
            ? "Password does not meet requirements"
            : undefined
        }
      />
      <InputShadcn
        label="Confirm Password"
        type="password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        error={submitted && valid && mismatch}
        hint={
          submitted && valid && mismatch ? "Passwords do not match" : undefined
        }
      />
      <Actions>
        <ButtonShadcn type="submit" size="lg">
          Change
        </ButtonShadcn>
      </Actions>
    </form>
  )
}

type ResetPasswordFormShadcnProps = {
  title?: string
  description?: string
  onSubmit?: (email: string) => void
  onBack?: () => void
}

function ResetPasswordFormShadcn({
  title = "Forgot your password?",
  description = "Enter the email associated with your account and we will send you instructions to reset your password",
  onSubmit,
  onBack,
}: ResetPasswordFormShadcnProps) {
  const [email, setEmail] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const bad = submitted && !/^\S+@\S+\.\S+$/.test(email)
  return (
    <form
      noValidate
      className={formClass}
      data-slot="reset-password-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
        if (/^\S+@\S+\.\S+$/.test(email)) onSubmit?.(email)
      }}
    >
      <FormTitle>{title}</FormTitle>
      <p className="max-w-[520px] pb-2 text-sm leading-5 text-foreground">
        {description}
      </p>
      <InputShadcn
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={bad}
        hint={bad ? "Enter a valid email address" : undefined}
      />
      <Actions>
        <ButtonShadcn type="submit" size="lg">
          Reset Password
        </ButtonShadcn>
        <ButtonShadcn type="button" variant="text" onClick={onBack}>
          Back to Login
        </ButtonShadcn>
      </Actions>
    </form>
  )
}

export {
  LoginLayoutShadcn,
  LoginFormShadcn,
  MfaFormShadcn,
  ChangePasswordFormShadcn,
  ResetPasswordFormShadcn,
}
