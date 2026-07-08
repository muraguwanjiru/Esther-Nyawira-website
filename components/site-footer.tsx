import Link from 'next/link'
import { HandHeart, Mail, Phone, MapPin } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-gold bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
           
              
           
            <span className="font-heading text-base font-extrabold">
              <span className="text-accent">Esther Nyawira</span> Foundation
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            A community non-profit extending hands of compassion to widows,
            children, and vulnerable families across Kenya.
          </p>
          <p className="font-heading text-lg font-bold text-accent text-balance">
            Be the Hand. Be the Hope. Be the Change.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
            Explore
          </h3>
          <nav className="flex flex-col gap-2 text-sm">
            <Link href="/about" className="text-primary-foreground/80 transition-colors hover:text-accent">About Us</Link>
            <Link href="/what-we-do" className="text-primary-foreground/80 transition-colors hover:text-accent">What We Do</Link>
            <Link href="/impact" className="text-primary-foreground/80 transition-colors hover:text-accent">Live Impact Tracker</Link>
            <Link href="/donate" className="text-primary-foreground/80 transition-colors hover:text-accent">Donate Now</Link>
            <Link href="/contact" className="text-primary-foreground/80 transition-colors hover:text-accent">Contact</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
            Get in Touch
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              Nakuru, Kenya
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              +254 700 000 000
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              esther@esthernyawira.org
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-primary-foreground/60 sm:px-6 lg:px-8">
          &copy; 2026 Esther Nyawira Hands of Compassion
          Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
