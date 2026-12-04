import {
  Books,
  Buildings,
  Printer,
  ShieldCheck,
  WifiSlash,
} from './Icons'
import { Reveal } from './Reveal'

interface BenefitsProps {
  onNavigate: (path: string) => void
}

const BRANCH_HIGHLIGHTS = ['Offline checkout', 'Branch sync', 'Low stock alerts', 'Staff access']
const LEDGERS = ['Sales', 'Purchases', 'Cash & Bank', 'Receivables', 'Payables']

export function Benefits({ onNavigate }: BenefitsProps) {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 text-[var(--brand-text)] mb-3">The solution</p>
            <h2 id="benefits-heading" className="heading-4 sm:heading-3 text-[var(--text-primary)] mb-4">
              Five core tools built to run your entire operation
            </h2>
            <p className="body-3 text-[var(--text-secondary)]">
              Replace separate POS apps, e invoicing tools, stock sheets, and ledger notebooks with one local first platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {/* Feature 1 (4 cols): Offline First + Multi Branch */}
            <article className="md:col-span-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-border)]">
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-text)]">
                    <WifiSlash size={20} weight="regular" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5">
                    <Buildings size={14} className="text-[var(--brand-text)]" aria-hidden="true" />
                    <span className="caption-4 text-[var(--text-secondary)]">Multi branch sync</span>
                  </div>
                </div>

                <h3 className="title-1 text-[var(--text-primary)] mb-2">
                  Zero downtime at the counter
                </h3>
                <p className="body-6 text-[var(--text-secondary)] max-w-[540px]">
                  Ring up cash, transfer, card, and credit sales without internet. Each branch runs smoothly offline and syncs automatically to the cloud when signal returns.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 font-mono">
                  <div className="rounded-lg bg-[var(--bg-surface)] p-3">
                    <p className="caption-5 text-[var(--text-muted)] mb-1">1. Counter sale</p>
                    <p className="caption-3 text-[var(--text-primary)]">Saved instantly</p>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface)] p-3">
                    <p className="caption-5 text-[var(--text-muted)] mb-1">2. Offline queue</p>
                    <p className="caption-3 text-[#D97706] dark:text-[#F59E0B]">3 pending edits</p>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface)] p-3">
                    <p className="caption-5 text-[var(--text-muted)] mb-1">3. Cloud sync</p>
                    <p className="caption-3 text-[var(--brand-text)]">Conflict resolved</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {BRANCH_HIGHLIGHTS.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 caption-4 text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Feature 2 (2 cols): Bluetooth Thermal Printer Paid Add-on */}
            <article className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)]">
              <div className="overflow-hidden rounded-lg bg-[#181818]">
                <img
                  src="/images/bento-printer.jpg"
                  alt="Compact matte black Bluetooth thermal receipt printer printing a crisp paper receipt"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Printer size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                    <h3 className="title-2 text-[var(--text-primary)]">
                      Bluetooth receipts
                    </h3>
                  </div>
                  <span className="rounded-md border border-[var(--brand-border)] bg-[var(--brand-soft)] px-2 py-0.5 caption-5 font-mono text-[var(--brand-text)]">
                    Paid add on
                  </span>
                </div>
                <p className="body-6 text-[var(--text-secondary)]">
                  Optional add on for pairing 58mm or 80mm thermal printers with your shop header, footer, and logo.
                </p>
                <div className="pt-1">
                  <a
                    href="/printers"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('/printers')
                    }}
                    className="inline-flex items-center caption-3 text-[var(--brand-text)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded"
                  >
                    View supported printers
                  </a>
                </div>
              </div>
            </article>

            {/* Feature 3 (2 cols): NRS Compliant E-Invoice */}
            <article className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--brand-border)]">
              <div className="overflow-hidden rounded-lg bg-[#181818]">
                <img
                  src="/images/bento-einvoice.jpg"
                  alt="NRS compliant electronic invoice card with QR code and verified badge"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                  <h3 className="title-2 text-[var(--text-primary)]">
                    NRS compliant e invoice
                  </h3>
                </div>
                <p className="body-6 text-[var(--text-secondary)]">
                  Generate verified electronic invoices with QR validation automatically at checkout so every sale stays tax ready.
                </p>
              </div>
            </article>

            {/* Feature 4 (2 cols): Camera Barcode Scanning */}
            <article className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)]">
              <div className="overflow-hidden rounded-lg bg-[#181818]">
                <img
                  src="/images/bento-barcode.jpg"
                  alt="Smartphone scanning a product barcode on a retail pharmacy shelf with emerald scan beam"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="title-2 text-[var(--text-primary)] mb-2">
                  Barcode scanning and stock alerts
                </h3>
                <p className="body-6 text-[var(--text-secondary)]">
                  Scan SKUs with your device camera, track batch numbers, and switch between retail and wholesale price tiers in one tap.
                </p>
              </div>
            </article>

            {/* Feature 5 (2 cols): Double Entry Accounting */}
            <article className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)]">
              <div className="overflow-hidden rounded-lg bg-[#181818]">
                <img
                  src="/images/bento-ledger.jpg"
                  alt="Layered financial accounting ledger cards and emerald growth chart"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Books size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                  <h3 className="title-2 text-[var(--text-primary)]">
                    Double entry accounting
                  </h3>
                </div>
                <p className="body-6 text-[var(--text-secondary)]">
                  Every sale, supplier purchase, and expense updates your financial ledgers automatically.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {LEDGERS.map((ledger) => (
                    <span
                      key={ledger}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 caption-5 font-mono text-[var(--brand-text)]"
                    >
                      {ledger}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
