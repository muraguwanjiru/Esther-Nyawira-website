import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Package, ArrowRight, BarChart3 } from 'lucide-react'
import { schools } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Live Impact Tracker | Esther Nyawira Hands of Compassion Foundation',
  description:
    'Real-time community impact: see exactly where your donations go across the schools and communities we serve.',
}

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-3xl text-center">
       
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-primary text-balance sm:text-4xl">
          Real-Time Community Impact: See Where Your Donations Go
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Total transparency. Every delivery, every meal, every girl kept in
          school tracked and shared with the donors who made it possible.
        </p>
      </header>

      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {schools.map((school) => (
          <article
            key={school.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={school.image}
                alt={`Students at ${school.name}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-foreground">
                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {school.location}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
              <h2 className="font-heading text-lg font-bold text-primary">
                {school.name}
              </h2>

              <div className="flex items-start gap-2.5 rounded-xl bg-secondary p-3">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Delivered
                  </div>
                  <div className="text-sm font-medium text-primary">
                    {school.delivered}
                  </div>
                </div>
              </div>

              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {school.story}
              </p>

              <Link
                href={`/donate?school=${school.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
              >
                Give to this school
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
