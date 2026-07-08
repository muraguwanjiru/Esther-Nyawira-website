'use client'

import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
        <h2 className="font-heading text-xl font-bold text-primary">
          Message sent!
        </h2>
        <p className="text-sm text-muted-foreground">
          Thank you for reaching out. Our team will get back to you soon.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-8 shadow-sm"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full Name" placeholder="Jane Wanjiru" />
        <Field id="email" label="Email" type="email" placeholder="you@email.com" />
      </div>
      <Field id="subject" label="Subject" placeholder="How can we help?" />
      <div>
        <label htmlFor="message" className="text-sm font-medium text-primary">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          required
          placeholder="Write your message…"
          className="mt-2 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-primary outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-accent-foreground shadow-md transition-transform hover:scale-[1.02]"
      >
        Send Message
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  )
}

function Field({
  id,
  label,
  placeholder,
  type = 'text',
}: {
  id: string
  label: string
  placeholder: string
  type?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-primary">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-primary outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </div>
  )
}
