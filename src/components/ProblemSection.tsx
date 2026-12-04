import { X } from './Icons'
import { Reveal } from './Reveal'

const PROBLEMS = [
  {
    title: 'Checkout stops when Wi-Fi drops',
    description:
      'Cloud only registers freeze mid transaction during power cuts or weak mobile signal, leaving customers waiting at the counter.',
  },
  {
    title: 'Blind spots across branches',
    description:
      'Without branch level stock tracking and staff permissions, owners discover missing inventory or price errors days too late.',
  },
  {
    title: 'Hours lost reconciling books',
    description:
      'Copying cash, card, transfer, and credit sales into spreadsheets by hand leads to mismatched ledgers and unpaid balances.',
  },
]

export function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[var(--bg-band)]"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2">
                <img
                  src="/images/problem-counter.jpg"
                  alt="Cluttered retail desk with paper ledgers, receipts, and a disconnected tablet"
                  className="w-full aspect-[4/3] rounded-lg object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="mb-8">
                <p className="caption-3 text-[var(--brand-text)] mb-3">The problem</p>
                <h2 id="problem-heading" className="heading-4 sm:heading-3 text-[var(--text-primary)] mb-4">
                  Most POS tools break the moment your shop gets busy
                </h2>
                <p className="body-3 text-[var(--text-secondary)]">
                  Relying on constant internet and disconnected notebooks slows down every sale and hides your true profit.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {PROBLEMS.map((problem) => (
                  <article
                    key={problem.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 flex items-start gap-4"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                      <X size={14} weight="bold" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="title-3 text-[var(--text-primary)] mb-1">{problem.title}</h3>
                      <p className="body-6 text-[var(--text-secondary)]">{problem.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
