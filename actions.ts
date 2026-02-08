"use server"

import { createClient } from "@/lib/supabase/server"
import { z } from "zod"

const registrationSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  role: z.string().min(1, "Please select a role"),
  dietary: z.string().optional(),
})

export type RegistrationState = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export async function registerForEvent(
  _prevState: RegistrationState,
  formData: FormData
): Promise<RegistrationState> {
  const rawData = {
    full_name: formData.get("full_name") as string,
    email: formData.get("email") as string,
    company: formData.get("company") as string,
    role: formData.get("role") as string,
    dietary: formData.get("dietary") as string,
  }

  const parsed = registrationSchema.safeParse(rawData)

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    }
  }

  const supabase = await createClient()

  const { error } = await supabase.from("event_registrations").insert({
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    company: parsed.data.company || null,
    role: parsed.data.role,
    dietary: parsed.data.dietary || null,
  })

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        message: "This email is already registered for the event.",
      }
    }
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    }
  }

  return {
    success: true,
    message: "You're registered! Check your email for confirmation details.",
  }
}
