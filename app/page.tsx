import Link from 'next/link'
import Image from 'next/image'


const stats = [
  { value: '12,000+', label: 'Meals served' },
  { value: '420', label: 'Girls kept in school'  },
  { value: '180', label: 'Widows empowered' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #32034e 0%, ',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-6">
            
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Extending Hands. Restoring Dignity. Transforming Lives.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              We walk alongside widows, children, and vulnerable families across
              Kenya providing meals, sanitary care, education, and hope
              that lasts.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-105"
              >
                Donate Now
                
              </Link>
              <Link
                href="/what-we-do"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/70 px-7 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Get Involved
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gold/30 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl border-4 border-gold shadow-2xl">
              <Image
                src="/hero-community.png"
                alt="Volunteers and families of the foundation smiling together"
                width={640}
                height={520}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

     
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
             
              <div>
                <div className="font-heading text-3xl font-extrabold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
          <h2 className="font-heading text-2xl font-bold text-balance sm:text-3xl">
            Every gift becomes a meal, a school day, a restored dignity.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-primary-foreground/75">
            Follow exactly where your donation goes through our Live Impact
            Tracker full transparency, real stories, real schools.
          </p>
          <Link
            href="/impact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-base font-semibold text-gold-foreground transition-transform hover:scale-105"
          >
            See the Live Impact
           
          </Link>
        </div>
      </section>
    </>
  )
}
