import type { Metadata } from 'next'
import Link from 'next/link'
import {
  
  
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { pillars } from '@/lib/data'

export const metadata: Metadata = {
  title: 'What We Do | Esther Nyawira Hands of Compassion Foundation',
  description:
    'Our five structural pillars: Support & Empowerment, Sanitary Care, Feeding Program, Education & Mentorship, and Inspirational Teachings.',
}

const icons: Record<string, LucideIcon> = {
 
}

export default function WhatWeDoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-3xl text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
          What We Do
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-primary text-balance sm:text-4xl">
          Five pillars, one mission of compassion
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Each initiative meets a real, urgent need  working together to
          transform lives from survival to flourishing.
        </p>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar, i) => {
          
          return (
            <article
              key={pillar.title}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                
                <span className="font-heading text-3xl font-extrabold text-gold/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h2 className="font-heading text-xl font-bold text-primary">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </article>
          )
        })}

        {/* CTA card */}
        <article className="flex flex-col justify-center gap-4 rounded-3xl bg-primary p-7 text-primary-foreground shadow-lg">
          <h2 className="font-heading text-xl font-bold text-gold">
            Join the mission
          </h2>
          <p className="text-sm leading-relaxed text-primary-foreground/80">
            Your support powers all five pillars. Give today and become part of
            the change.
          </p>
          <Link
            href="/donate"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            Donate Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      </div>
    </div>
  )
}

