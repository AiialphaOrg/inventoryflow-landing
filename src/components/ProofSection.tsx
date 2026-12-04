import { Books, Buildings, CheckCircle, DeviceMobile, HardDrives, Storefront } from './Icons'
import { Reveal } from './Reveal'

const CAPABILITIES = [
  { icon: HardDrives, label: 'Works without internet' },
  { icon: DeviceMobile, label: 'Android, iOS, and Web' },
  { icon: Buildings, label: 'Multi branch sync' },
  { icon: Books, label: 'Automatic accounting' },
]

export function ProofSection() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 text-[var(--brand-text)] mb-3">Built for reliability</p>
            <h2 id="proof-heading" className="heading-4 sm:heading-3 text-[var(--text-primary)] mb-4">
              Engineered for shops that cannot pause for connectivity
            </h2>
            <p className="body-3 text-[var(--text-secondary)]">
              Independent shops, pharmacies, and multi branch wholesalers rely on fast counter checkout and accurate stock every day.
            </p>
          </div>

          {/* 6-Column Asymmetric Bento Grid with Images & Light/Dark Adaptive Visuals */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {/* Large Left Bento Tile: Main Counter Image + Core Capabilities */}
            <article className="md:col-span-4 md:row-span-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between">
              <div className="overflow-hidden rounded-lg bg-[var(--bg-elevated)]">
                <img
                  src="/images/social-stores.jpg"
                  alt="Modern retail checkout counter with tablet POS and organized shelves"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CAPABILITIES.map((cap) => {
                  const Icon = cap.icon
                  return (
                    <div
                      key={cap.label}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                    >
                      <Icon
                        size={18}
                        weight="regular"
                        className="shrink-0 text-[var(--brand-text)]"
                        aria-hidden="true"
                      />
                      <span className="body-5 text-[var(--text-primary)]">{cap.label}</span>
                    </div>
                  )
                })}
              </div>
            </article>

            {/* Top-Right Bento Tile: Retail and supermarkets */}
            <article className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between">
              <div className="overflow-hidden rounded-lg bg-[var(--bg-elevated)]">
                <img
                  src="/images/proof-retail.jpg"
                  alt="Boutique supermarket checkout lane with tablet POS"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Storefront size={16} className="text-[var(--brand-text)]" aria-hidden="true" />
                    <h3 className="title-3 text-[var(--text-primary)]">
                      Retail and supermarkets
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[var(--brand-soft)] px-2 py-0.5 caption-5 font-mono text-[var(--brand-text)]">
                    <CheckCircle size={12} aria-hidden="true" />
                    <span>Synced</span>
                  </span>
                </div>
                <p className="body-6 text-[var(--text-secondary)]">
                  Fast counter checkout, barcode scanning, and accurate stock levels even during peak hours.
                </p>
              </div>
            </article>

            {/* Mid-Right Bento Tile: Pharmacies and health stores */}
            <article className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between">
              <div className="overflow-hidden rounded-lg bg-[var(--bg-elevated)]">
                <img
                  src="/images/proof-pharmacy.jpg"
                  alt="Organized modern pharmacy shelves and counter inventory tablet"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Buildings size={16} className="text-[var(--brand-text)]" aria-hidden="true" />
                    <h3 className="title-3 text-[var(--text-primary)]">
                      Pharmacies and health
                    </h3>
                  </div>
                  <span className="rounded-md bg-[#FEF3C7] dark:bg-[#F59E0B]/15 px-2 py-0.5 caption-5 font-mono text-[#B45309] dark:text-[#F59E0B]">
                    Batch alerts
                  </span>
                </div>
                <p className="body-6 text-[var(--text-secondary)]">
                  Track batch numbers, low stock alerts, supplier purchases, and credit balances per branch.
                </p>
              </div>
            </article>

            {/* Bottom Wide Bento Tile: Wholesale and distributors */}
            <article className="md:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-4 overflow-hidden rounded-lg bg-[var(--bg-elevated)]">
                <img
                  src="/images/proof-wholesale.jpg"
                  alt="Wholesale distribution stockroom with parcel desk and barcode scanner"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="lg:col-span-8 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-[520px]">
                  <h3 className="title-2 text-[var(--text-primary)] mb-2">
                    Wholesale and distributors
                  </h3>
                  <p className="body-6 text-[var(--text-secondary)]">
                    Switch between retail and wholesale price tiers, move seamlessly from quote to invoice to sale, and reconcile supplier payables.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 font-mono shrink-0">
                  <div className="rounded-lg bg-[var(--bg-surface)] px-3 py-2 text-center">
                    <p className="caption-5 text-[var(--text-muted)]">Step 1</p>
                    <p className="caption-3 text-[var(--text-primary)]">Quote</p>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface)] px-3 py-2 text-center">
                    <p className="caption-5 text-[var(--text-muted)]">Step 2</p>
                    <p className="caption-3 text-[var(--text-primary)]">Invoice</p>
                  </div>
                  <div className="rounded-lg bg-[var(--brand-soft)] px-3 py-2 text-center">
                    <p className="caption-5 text-[var(--brand-text)]">Step 3</p>
                    <p className="caption-3 text-[var(--brand-text)]">Paid</p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
