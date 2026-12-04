import {
  Barcode,
  CloudCheck,
  SlidersHorizontal,
} from './Icons'
import { Reveal } from './Reveal'

const STEPS = [
  {
    number: '01',
    icon: SlidersHorizontal,
    title: 'Set up your business and branches',
    description:
      'Pick retail, pharmacy, supermarket, or wholesale, create your branches, and initialize your local device database in a few guided steps.',
  },
  {
    number: '02',
    icon: Barcode,
    title: 'Load stock and connect your printer',
    description:
      'Add products with retail and wholesale price tiers, scan barcodes with your device camera, and pair your 58mm or 80mm Bluetooth printer.',
  },
  {
    number: '03',
    icon: CloudCheck,
    title: 'Sell offline and sync anywhere',
    description:
      'Record sales, customer credit payments, and expenses from any device. Background sync resolves edits and keeps every branch aligned.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 text-[var(--brand-text)] mb-3">How it works</p>
            <h2 id="how-it-works-heading" className="heading-4 sm:heading-3 text-[var(--text-primary)]">
              From first product scan to synced branches in minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="caption-3 font-mono text-[var(--brand-text)]">
                      Step {step.number}
                    </span>
                    <Icon
                      size={20}
                      weight="regular"
                      className="text-[var(--text-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="title-2 text-[var(--text-primary)] mb-2">{step.title}</h3>
                  <p className="body-6 text-[var(--text-secondary)]">{step.description}</p>
                </article>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
