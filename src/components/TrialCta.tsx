import { SIGN_IN_URL, START_TRIAL_URL } from '../config'
import { Check } from './Icons'
import { Reveal } from './Reveal'

const LAUNCH_STEPS = [
  {
    step: '01',
    title: 'Create your business profile',
    detail: 'Pick retail, pharmacy, supermarket, or wholesale.',
  },
  {
    step: '02',
    title: 'Add your branch and products',
    detail: 'Import items or scan barcodes with your camera.',
  },
  {
    step: '03',
    title: 'Start selling offline',
    detail: 'Checkout works immediately and syncs automatically.',
  },
]

export function TrialCta() {
  return (
    <section
      id="trial"
      aria-labelledby="trial-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="rounded-3xl border border-[var(--brand-border)] bg-[var(--bg-surface)] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Main Headline & Direct App CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <p className="caption-3 text-[var(--brand-text)] mb-3">
                Free trial · No credit card required
              </p>
              <h2 id="trial-heading" className="heading-3 sm:heading-2 text-[var(--text-primary)] mb-4 max-w-[560px]">
                Start selling offline in the main app
              </h2>
              <p className="body-3 sm:title-2 text-[var(--text-secondary)] mb-8 max-w-[540px]">
                Open InventFlow to set up your business profile, connect your first branch, and ring up sales with a 14 day grace period.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={START_TRIAL_URL}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-5 py-2.5 text-[var(--brand-ink)] button-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)]"
                >
                  Start free trial
                </a>

                <a
                  href={SIGN_IN_URL}
                  className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-[var(--text-primary)] button-md transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                >
                  Sign in to workspace
                </a>
              </div>

              <p className="caption-4 text-[var(--text-muted)]">
                Cancel anytime · Zero data loss after expiry
              </p>
            </div>

            {/* Right: 3-Step Onboarding Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="title-4 text-[var(--text-primary)]">Ready in minutes</span>
                  <span className="rounded-md bg-[var(--brand-soft)] px-2 py-0.5 caption-5 font-mono text-[var(--brand-text)]">
                    Guided setup
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  {LAUNCH_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand-text)]">
                        <Check size={12} weight="bold" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="title-4 text-[var(--text-primary)] mb-0.5">{item.title}</p>
                        <p className="caption-2 text-[var(--text-secondary)]">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
