import { SUPPORT_EMAIL } from '../config'
import { ArrowLeft } from './Icons'

interface SecondaryPageProps {
  onBackHome: () => void
}

export function PrivacyPage({ onBackHome }: SecondaryPageProps) {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-8 inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-[var(--text-primary)] button-sm transition-colors duration-300 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to home</span>
        </button>

        <h1 className="heading-3 text-[var(--text-primary)] mb-6">Privacy policy</h1>
        <div className="flex flex-col gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div>
            <h2 className="title-2 text-[var(--text-primary)] mb-2">Local device storage</h2>
            <p className="body-6 text-[var(--text-secondary)]">
              InventFlow stores your sales, product catalog, and branch records locally on your device using encrypted storage so your counter keeps running without internet access.
            </p>
          </div>
          <div>
            <h2 className="title-2 text-[var(--text-primary)] mb-2">Cloud synchronization</h2>
            <p className="body-6 text-[var(--text-secondary)]">
              When you enable cloud sync, branch records are transmitted over encrypted connections to keep your authorized devices aligned. We never sell business or customer data to third parties.
            </p>
          </div>
          <div>
            <h2 className="title-2 text-[var(--text-primary)] mb-2">Contact</h2>
            <p className="body-6 text-[var(--text-secondary)]">
              For data export or deletion inquiries, contact{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-[var(--brand-text)] hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TermsPage({ onBackHome }: SecondaryPageProps) {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-8 inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-[var(--text-primary)] button-sm transition-colors duration-300 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to home</span>
        </button>

        <h1 className="heading-3 text-[var(--text-primary)] mb-6">Terms of service</h1>
        <div className="flex flex-col gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div>
            <h2 className="title-2 text-[var(--text-primary)] mb-2">Workspace access and grace period</h2>
            <p className="body-6 text-[var(--text-secondary)]">
              Every expired trial or paid subscription enters a 14 day grace period with full functionality before transitioning to read only mode. Your data remains intact and accessible for export.
            </p>
          </div>
          <div>
            <h2 className="title-2 text-[var(--text-primary)] mb-2">Acceptable use</h2>
            <p className="body-6 text-[var(--text-secondary)]">
              Business owners are responsible for managing staff roles and device permissions across their branches.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function NotFoundPage({ onBackHome }: SecondaryPageProps) {
  return (
    <section className="pt-32 pb-24 px-4 sm:px-6">
      <div className="mx-auto max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
        <p className="caption-3 font-mono text-[var(--brand-text)] mb-3">404</p>
        <h1 className="heading-4 text-[var(--text-primary)] mb-3">Page not found</h1>
        <p className="body-6 text-[var(--text-secondary)] mb-6">
          The page you requested is not available. Return to the main InventFlow overview to start your free trial.
        </p>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-3 py-2 text-[var(--brand-ink)] button-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to home</span>
        </button>
      </div>
    </section>
  )
}
