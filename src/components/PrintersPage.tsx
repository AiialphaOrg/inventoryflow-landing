import { START_TRIAL_URL } from '../config'
import { ArrowLeft, Check, Printer } from './Icons'

interface PrintersPageProps {
  onBackHome: () => void
}

const PRINTER_MODELS = [
  {
    size: '58mm mobile Bluetooth',
    useCase: 'Pocket size wireless printers for field sales, delivery vans, and compact counters.',
    features: ['Compact thermal roll', 'Custom shop header and footer', 'Instant Bluetooth pairing'],
  },
  {
    size: '80mm counter Bluetooth',
    useCase: 'Full width counter receipt printers for busy retail shops, pharmacies, and supermarkets.',
    features: ['Wide itemized receipt layout', 'Shop logo printing', 'Fast batch checkout'],
  },
]

export function PrintersPage({ onBackHome }: PrintersPageProps) {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-8 inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-[var(--text-primary)] button-sm transition-colors duration-300 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-6">
            <p className="caption-3 text-[var(--brand-text)] mb-3">
              Optional paid add on · {'{{printer_addon_price}}'}
            </p>
            <h1 className="heading-3 sm:heading-2 text-[var(--text-primary)] mb-4">
              Bluetooth thermal printers for your counter
            </h1>
            <p className="body-3 text-[var(--text-secondary)] mb-6">
              Upgrade your workspace with Bluetooth receipt printing for 58mm and 80mm thermal printers. Customize your shop logo, header, and footer right inside InventFlow.
            </p>
            <a
              href={START_TRIAL_URL}
              className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-5 py-2.5 text-[var(--brand-ink)] button-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              Start free trial
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2">
              <img
                src="/images/bento-printer.jpg"
                alt="Bluetooth thermal receipt printer printing a paper receipt"
                className="w-full aspect-[4/3] rounded-lg object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINTER_MODELS.map((model) => (
            <article
              key={model.size}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Printer size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                  <h2 className="title-2 text-[var(--text-primary)]">{model.size}</h2>
                </div>
                <p className="body-6 text-[var(--text-secondary)] mb-4">{model.useCase}</p>
              </div>
              <ul className="flex flex-col gap-2">
                {model.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <Check size={14} className="text-[var(--brand-text)] shrink-0" aria-hidden="true" />
                    <span className="body-6 text-[var(--text-primary)]">{feat}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
