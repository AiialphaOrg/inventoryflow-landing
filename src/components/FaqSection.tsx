import { useState } from 'react'
import { CaretDown } from './Icons'
import { Reveal } from './Reveal'

const FAQS = [
  {
    q: 'Does InventFlow really work without internet?',
    a: 'Yes. Every sale, stock adjustment, purchase, and expense is saved right on your device first. When your connection returns, everything syncs across your branches automatically.',
  },
  {
    q: 'What happens when my trial or subscription ends?',
    a: 'You keep full access during a 14 day grace period after any trial or paid plan expires. After day 14, the workspace switches to read only mode so your records stay safe and nothing is ever deleted.',
  },
  {
    q: 'Which Bluetooth printers are supported?',
    a: 'InventFlow supports both 58mm and 80mm Bluetooth thermal printers. You can configure your shop header, footer, and logo directly in receipt settings.',
  },
  {
    q: 'Can I manage multiple branches and staff permissions?',
    a: 'Yes. One business account supports multiple branches, each with its own stock, expenses, and staff roles: Admin, Manager, Cashier, Inventory Officer, and Read Only Auditor.',
  },
  {
    q: 'Does it handle credit sales and customer balances?',
    a: 'Yes. You can set a credit limit per customer, record partial or full repayments, track outstanding receivables, and update profit automatically as balances are cleared.',
  },
  {
    q: 'What devices can my team use?',
    a: 'InventFlow runs on Android, iOS, and modern desktop or mobile web browsers, with device camera barcode scanning built in.',
  },
  {
    q: 'How much do the Starter, Growth, and Pro plans cost?',
    a: 'Plan pricing is {{pricing_summary}}. Every new workspace starts with a free trial and no credit card is required.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 text-[var(--brand-text)] mb-3">Questions and answers</p>
            <h2 id="faq-heading" className="heading-4 sm:heading-3 text-[var(--text-primary)]">
              Common questions before you start
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 rounded-lg px-4 py-3 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                  >
                    <span className="title-3 text-[var(--text-primary)]">{item.q}</span>
                    <CaretDown
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className={`shrink-0 text-[var(--text-muted)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-4 pt-2 pb-3"
                    >
                      <p className="body-6 text-[var(--text-secondary)]">{item.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
