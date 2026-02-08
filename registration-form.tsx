"use client"

import { useActionState } from "react"
import { registerForEvent, type RegistrationState } from "@/app/actions"
import { CalendarCheck, Loader2 } from "lucide-react"

const initialState: RegistrationState = {
  success: false,
  message: "",
}

const roles = [
  { value: "developer", label: "Developer / Engineer" },
  { value: "designer", label: "Designer" },
  { value: "product", label: "Product Manager" },
  { value: "founder", label: "Founder / Executive" },
  { value: "student", label: "Student" },
  { value: "other", label: "Other" },
]

export function RegistrationForm() {
  const [state, formAction, isPending] = useActionState(registerForEvent, initialState)

  if (state.success) {
    return (
      <div className="rounded-xl bg-card border border-border p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <CalendarCheck className="h-7 w-7 text-primary" />
        </div>
        <h3 className="text-xl font-display font-bold text-foreground mb-2">
          Registration Confirmed
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {state.message}
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.message && !state.success && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {state.message}
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="full_name" className="block text-sm font-medium text-foreground">
          Full Name <span className="text-destructive">*</span>
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          required
          placeholder="Jane Smith"
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-shadow"
        />
        {state.errors?.full_name && (
          <p className="text-xs text-destructive">{state.errors.full_name[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-medium text-foreground">
          Email Address <span className="text-destructive">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="jane@company.com"
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-shadow"
        />
        {state.errors?.email && (
          <p className="text-xs text-destructive">{state.errors.email[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="company" className="block text-sm font-medium text-foreground">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="Acme Inc."
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-shadow"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="role" className="block text-sm font-medium text-foreground">
          Your Role <span className="text-destructive">*</span>
        </label>
        <select
          id="role"
          name="role"
          required
          defaultValue=""
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-shadow"
        >
          <option value="" disabled>
            Select your role
          </option>
          {roles.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
        </select>
        {state.errors?.role && (
          <p className="text-xs text-destructive">{state.errors.role[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="dietary" className="block text-sm font-medium text-foreground">
          Dietary Requirements
        </label>
        <input
          id="dietary"
          name="dietary"
          type="text"
          placeholder="e.g. Vegetarian, Gluten-free"
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-shadow"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Registering...
          </>
        ) : (
          "Secure Your Spot"
        )}
      </button>

      <p className="text-xs text-center text-muted-foreground">
        Free admission. Limited to 500 attendees.
      </p>
    </form>
  )
}
