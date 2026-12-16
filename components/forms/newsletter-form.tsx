"use client"

import { useId, useState } from "react"
import { Mail } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * Phase 2 hook: replace with the email-service call and delete the "isn't open yet" note in sections/newsletter.tsx.
 * Phase 1 stores nothing (PRD §7.5), so this throws and the form says so instead of faking success.
 */
export async function submitNewsletter(_email: string) {
  throw new Error("newsletter not connected")
}

export function NewsletterForm({ className }: { className?: string }) {
  const id = useId()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const input = form.elements.namedItem("email") as HTMLInputElement
    if (!input.checkValidity()) return setError(input.value ? "Please enter a valid email address." : "Please enter your email.")
    setError("")
    setBusy(true)
    try {
      await submitNewsletter(input.value)
      form.reset()
      toast.success("You're on the list", { description: "Watch your inbox for launches and scent stories." })
    } catch {
      toast.info("Sign-up isn't open yet", { description: "We haven't saved your email. Please check back at launch." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <div className="flex-1 sm:max-w-[300px]">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <div className={cn("flex h-12 items-center gap-2.5 rounded-full border border-transparent bg-card px-4 focus-within:border-ring", error && "border-destructive")}>
          <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <input
            id={id}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email"
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : undefined}
            onChange={() => error && setError("")}
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        {error && (
          <p id={`${id}-err`} className="mt-2 pl-4 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
      <Button type="submit" size="pill" className="h-12" disabled={busy}>
        {busy ? "Subscribing…" : "Subscribe"}
      </Button>
    </form>
  )
}
