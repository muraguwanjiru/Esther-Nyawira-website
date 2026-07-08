import type { Metadata } from 'next'
import { Eye, Target } from 'lucide-react'
import { coreValues } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About Us | Esther Nyawira Hands of Compassion Foundation',
  description:
    'Our vision, mission, and the core values that guide the Esther Nyawira Hands of Compassion Foundation.',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-3xl text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
          About Us
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-primary text-balance sm:text-4xl">
          Compassion in action, dignity restored
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The Esther Nyawira Hands of Compassion Foundation was born from a
          simple belief: that every widow, child, and family deserves to live
          with dignity, hope, and opportunity.
        </p>
      </header>

      {/* Vision & Mission */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-4 rounded-3xl bg-accent p-8 text-accent-foreground shadow-lg">
          
          <h2 className="font-heading text-2xl font-bold text-accent-foreground">
            Our Vision
          </h2>
          <p className="leading-relaxed text-accent-foreground/90">
            A community where no child goes hungry, no girl misses school, and
            no widow is left behind a society transformed by compassion
            and lasting empowerment.
          </p>
        </article>

        <article className="flex flex-col gap-4 rounded-3xl bg-accent p-8 text-accent-foreground shadow-lg">
          
          <h2 className="font-heading text-2xl font-bold text-accent-foreground">
            Our Mission
          </h2>
          <p className="leading-relaxed text-accent-foreground/90">
            To extend practical hands of compassion through feeding programs,
            sanitary care, education, mentorship, and empowerment &
            restoring dignity and unlocking potential in every life we touch.
          </p>
        </article>
      </div>

      {/* Core Values */}
      <section className="mt-16">
        <h2 className="text-center font-heading text-2xl font-bold text-primary">
          Our Core Values
        </h2>
        <div className="mt-2 mx-auto h-1 w-20 rounded-full bg-gold" aria-hidden="true" />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {coreValues.map((value) => (
            <div
              key={value}
              className="flex aspect-[5/3] items-center justify-center rounded-2xl bg-primary px-6 text-center shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
            >
              <span className="font-heading text-base font-bold text-primary-foreground sm:text-lg">
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
