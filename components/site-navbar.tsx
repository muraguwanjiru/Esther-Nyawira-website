'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/impact', label: 'Live Impact Tracker' },
  { href: '/contact', label: 'Contact' },
]

export function SiteNavbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg shadow-primary/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
         
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-sm font-extrabold sm:text-base">
              <span className="text-accent">Esther Nyawira</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-primary-foreground/70 sm:text-xs">
              Hands of Compassion
            </span>
          </span>
        </Link>

       
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-accent',
                  active ? 'text-accent' : 'text-primary-foreground/90',
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            href="/donate"
            className="ml-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-md transition-transform hover:scale-105 hover:bg-accent/90"
          >
            Donate Now
          </Link>
        </nav>

       
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/donate"
            className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-md"
            onClick={() => setOpen(false)}
          >
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
           
          </button>
        </div>
      </div>

     
      {open && (
        <nav className="border-t border-primary-foreground/10 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-accent/15 text-accent'
                      : 'text-primary-foreground/90 hover:bg-primary-foreground/10',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
