import type { Metadata } from 'next'
import { Suspense } from 'react'
import { DonateCheckout } from '@/components/donate-checkout'

export const metadata: Metadata = {
  title: 'Donate Now | Esther Nyawira Hands of Compassion Foundation',
  description:
    'Make a secure one-time or monthly gift via M-Pesa or card. Choose where your impact goes.',
}

export default function DonatePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground">
          Loading secure portal…
        </div>
      }
    >
      <DonateCheckout />
    </Suspense>
  )
}
