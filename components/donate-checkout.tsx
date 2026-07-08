'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Lock,
  Smartphone,
  CreditCard,
  PartyPopper,
} from 'lucide-react'
import { allocationOptions } from '@/lib/data'
import { cn } from '@/lib/utils'

const amounts = [
  { value: 15, label: '$15', desc: 'Feeds a child for a month' },
  { value: 35, label: '$35', desc: 'Sanitary packs for a classroom' },
  { value: 100, label: '$100', desc: 'Empowers a widow with skills' },
]

export function DonateCheckout() {
  const params = useSearchParams()
  const preselected = params.get('school')

  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once')
  const [amount, setAmount] = useState<number | null>(35)
  const [custom, setCustom] = useState('')
  const [allocation, setAllocation] = useState(
    allocationOptions.some((o) => o.value === preselected)
      ? (preselected as string)
      : 'general',
  )
  const [method, setMethod] = useState<'mpesa' | 'card'>('mpesa')
  const [submitted, setSubmitted] = useState(false)

  const effectiveAmount = custom ? Number(custom) : amount

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (submitted) {
    const label =
      allocationOptions.find((o) => o.value === allocation)?.label ??
      'General Fund'
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <PartyPopper className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-primary">
          Thank you for your compassion!
        </h1>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Your {frequency === 'monthly' ? 'monthly' : 'one-time'} gift of{' '}
          <span className="font-semibold text-accent">
            ${effectiveAmount || 0}
          </span>{' '}
          toward <span className="font-semibold">{label}</span> is being
          processed.
          {method === 'mpesa'
            ? ' Check your phone for the M-Pesa STK PIN prompt.'
            : ' A receipt has been sent to your email.'}
        </p>
        <p className="mt-6 font-heading text-lg font-bold text-accent">
          Be the Hand. Be the Hope. Be the Change.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
          Secure Contribution Portal
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-primary text-balance sm:text-4xl">
          Complete your gift of compassion
        </h1>
        <p className="mt-3 text-muted-foreground">
          Choose your gift, designate your impact, and give securely 
          locally or globally.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]"
      >
        {/* LEFT: Gift selection */}
        <div className="flex flex-col gap-7 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div>
            <h2 className="font-heading text-lg font-bold text-primary">
              1. Choose your gift
            </h2>
            {/* Frequency toggle */}
            <div className="mt-4 inline-flex rounded-full bg-secondary p-1">
              {(
                [
                  { key: 'once', label: 'One-Time Gift' },
                  { key: 'monthly', label: 'Monthly Sponsorship' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFrequency(opt.key)}
                  className={cn(
                    'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                    frequency === opt.key
                      ? 'bg-accent text-accent-foreground shadow'
                      : 'text-muted-foreground hover:text-primary',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Amount grid */}
          <div className="grid gap-3 sm:grid-cols-3">
            {amounts.map((a) => {
              const active = amount === a.value && !custom
              return (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => {
                    setAmount(a.value)
                    setCustom('')
                  }}
                  className={cn(
                    'flex flex-col gap-1 rounded-2xl border-2 p-4 text-left transition-all',
                    active
                      ? 'border-accent bg-accent/5 shadow-md'
                      : 'border-border bg-card hover:border-accent/50',
                  )}
                >
                  <span className="font-heading text-2xl font-extrabold text-primary">
                    {a.label}
                  </span>
                  <span className="text-xs leading-snug text-muted-foreground">
                    {a.desc}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Custom amount */}
          <div>
            <label
              htmlFor="custom-amount"
              className="text-sm font-medium text-primary"
            >
              Or enter a custom amount
            </label>
            <div className="relative mt-2">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-muted-foreground">
                $
              </span>
              <input
                id="custom-amount"
                type="number"
                min={1}
                inputMode="numeric"
                value={custom}
                onChange={(e) => {
                  setCustom(e.target.value)
                  setAmount(null)
                }}
                placeholder="Enter amount"
                className="w-full rounded-xl border border-input bg-background py-3 pl-8 pr-4 text-primary outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </div>
          </div>

          {/* Allocation */}
          <div>
            <label
              htmlFor="allocation"
              className="text-sm font-medium text-primary"
            >
              Direct my impact to:
            </label>
            <select
              id="allocation"
              value={allocation}
              onChange={(e) => setAllocation(e.target.value)}
              className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-primary outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30"
            >
              {allocationOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* RIGHT: Payment */}
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-lg font-bold text-primary">
            2. Secure payment
          </h2>

          {/* Method tabs */}
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-secondary p-1">
            <button
              type="button"
              onClick={() => setMethod('mpesa')}
              className={cn(
                'flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors',
                method === 'mpesa'
                  ? 'bg-card text-primary shadow'
                  : 'text-muted-foreground hover:text-primary',
              )}
            >
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              M-Pesa
            </button>
            <button
              type="button"
              onClick={() => setMethod('card')}
              className={cn(
                'flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors',
                method === 'card'
                  ? 'bg-card text-primary shadow'
                  : 'text-muted-foreground hover:text-primary',
              )}
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              Card
            </button>
          </div>

          {method === 'mpesa' ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 rounded-xl border border-[#37b34a]/40 bg-[#37b34a]/10 px-4 py-3 text-sm font-semibold text-[#1f7a2e]">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-[#37b34a] text-xs font-bold text-white">
                  M
                </span>
                M-Pesa Mobile Money
              </div>
              <Field id="mpesa-name" label="Full Name" placeholder="Jane Wanjiru" />
              <Field
                id="mpesa-phone"
                label="M-Pesa Mobile Number"
                placeholder="+254 7XX XXX XXX"
                type="tel"
              />
              <p className="rounded-xl bg-secondary p-3 text-xs leading-relaxed text-muted-foreground">
                An STK PIN-prompt push request will be sent directly to your
                handset instantly upon checkout confirmation.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <Field
                id="card-number"
                label="Card Number"
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
              />
              <div className="grid grid-cols-2 gap-4">
                <Field id="card-exp" label="Expiration" placeholder="MM / YY" />
                <Field id="card-cvv" label="CVV" placeholder="123" inputMode="numeric" />
              </div>
              <Field id="card-name" label="Name on Card" placeholder="Jane Wanjiru" />
            </div>
          )}

          <button
            type="submit"
            className="mt-1 w-full rounded-2xl bg-accent px-6 py-4 font-heading text-base font-bold text-accent-foreground shadow-lg transition-transform hover:scale-[1.02]"
          >
            Complete My Secure Gift
            {effectiveAmount ? ` · $${effectiveAmount}` : ''}
          </button>
        
        </div>
      </form>
    </div>
  )
}

function Field({
  id,
  label,
  placeholder,
  type = 'text',
  inputMode,
}: {
  id: string
  label: string
  placeholder: string
  type?: string
  inputMode?: 'numeric' | 'tel'
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-primary">
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-primary outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </div>
  )
}
