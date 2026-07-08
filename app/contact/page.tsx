import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact | Esther Nyawira Hands of Compassion Foundation',
  description:
    'Get in touch with the Esther Nyawira Hands of Compassion Foundation.',
}

const details = [
  { icon: MapPin, label: 'Office', value: 'Nakuru, Kenya' },
  { icon: Phone, label: 'Phone', value: '+254 700 000 000' },
  { icon: Mail, label: 'Email', value: 'esther@esthernyawira.org' },
  { icon: Clock, label: 'Hours', value: 'Mon – Fri, 8:00am – 5:00pm EAT' },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
          Contact
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-primary text-balance sm:text-4xl">
          We would love to hear from you
        </h1>
        <p className="mt-3 text-muted-foreground">
          Partner with us, volunteer, or simply say hello  reach out and
          our team will respond shortly.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <ContactForm />

        <div className="flex flex-col gap-4 rounded-3xl bg-primary p-8 text-primary-foreground shadow-lg">
          <h2 className="font-heading text-xl font-bold text-gold">
            Office Details
          </h2>
          <ul className="flex flex-col gap-5">
            {details.map((d) => (
              <li key={d.label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <d.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/60">
                    {d.label}
                  </div>
                  <div className="font-medium">{d.value}</div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl border border-gold/30 bg-primary-foreground/5 p-4 font-heading text-lg font-bold text-accent text-balance">
            Be the Hand. Be the Hope. Be the Change.
          </p>
        </div>
      </div>
    </div>
  )
}
