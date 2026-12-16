"use client"

import { useState } from "react"
import { toast } from "sonner"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

/**
 * Phase 2 hook: replace with the form-backend call and delete the "isn't connected" note below.
 * Phase 1 sends and stores nothing (PRD §7.5), so this throws and the form says so instead of faking success.
 */
export async function submitContact(_data: FormData) {
  throw new Error("contact form not connected")
}

const field = "w-full rounded-2xl border border-transparent bg-card px-4 text-sm outline-none placeholder:text-muted-foreground focus:border-ring aria-invalid:border-destructive"
const subjects = ["Product question", "Order & shipping", "Press & partnerships", "Something else"]

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [subject, setSubject] = useState(subjects[0])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const next: Record<string, string> = {}
    for (const name of ["name", "email", "message"]) {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
      if (!el.checkValidity()) next[name] = name === "email" && el.value ? "Please enter a valid email address." : "This field is required."
    }
    setErrors(next)
    if (Object.keys(next).length) return (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement).focus()
    setBusy(true)
    try {
      await submitContact(new FormData(form))
      form.reset()
      toast.success("Message sent", { description: "We'll reply within 2 days." })
    } catch {
      // Keep what they typed so they can copy it into an email.
      toast.error("Message not sent", { description: `This form isn't connected yet. Please email ${site.email}.` })
    } finally {
      setBusy(false)
    }
  }

  const err = (n: string) =>
    errors[n] && (
      <p id={`${n}-err`} className="mt-1.5 pl-2 text-xs text-destructive">
        {errors[n]}
      </p>
    )
  const a11y = (n: string) => ({ "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `${n}-err` : undefined })

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-2">
        This form isn&apos;t connected yet, so it can&apos;t send messages. Please email{" "}
        <a href={`mailto:${site.email}`} className="font-medium text-foreground underline underline-offset-4">
          {site.email}
        </a>{" "}
        instead.
      </p>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" required autoComplete="name" className={cn(field, "h-12")} {...a11y("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={cn(field, "h-12")} {...a11y("email")} />
        {err("email")}
      </div>
      <div className="sm:col-span-2">
        <label id="subject-label" className="mb-2 block text-sm font-medium">
          Subject
        </label>
        <Select name="subject" value={subject} onValueChange={setSubject}>
          <SelectTrigger aria-labelledby="subject-label" className="h-12! w-full rounded-2xl border-transparent bg-card px-4">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className={cn(field, "resize-y py-3")} {...a11y("message")} />
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="pill" className="h-12 px-8" disabled={busy}>
          {busy ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  )
}
