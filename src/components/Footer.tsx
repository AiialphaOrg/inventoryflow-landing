import { SIGN_IN_URL, START_TRIAL_URL, SUPPORT_EMAIL } from '../config'
import { BrandMark } from './BrandMark'

interface FooterProps {
  onNavigate: (path: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToSection = (hash: string) => {
    onNavigate('/')
    window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 bg-[var(--bg-band)]">
      <div className="mx-auto max-w-7xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded-lg"
            >
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="title-2 text-[var(--text-primary)]">InventFlow</span>
            </a>

            <p className="body-6 text-[var(--text-secondary)] max-w-[340px]">
              Offline first POS, multi branch stock control, NRS compliant e invoicing, and double entry accounting built for everyday commerce.
            </p>

            <a
              href={START_TRIAL_URL}
              className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-4 py-2 text-[var(--brand-ink)] button-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--brand-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              Start free trial
            </a>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <p className="caption-3 text-[var(--text-primary)]">Product</p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="#benefits"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('#benefits')
                  }}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  Solution
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('#how-it-works')
                  }}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('#faq')
                  }}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/printers"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/printers')
                  }}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  Printers add on
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <p className="caption-3 text-[var(--text-primary)]">Workspace</p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href={START_TRIAL_URL}
                  className="caption-2 text-[var(--brand-text)] hover:opacity-80 transition-opacity duration-300"
                >
                  Start free trial
                </a>
              </li>
              <li>
                <a
                  href={SIGN_IN_URL}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  Sign in
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <p className="caption-3 text-[var(--text-primary)]">Legal</p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/privacy')
                  }}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  Privacy policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/terms')
                  }}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  Terms of service
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="caption-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 rounded-xl bg-[var(--bg-surface)] px-4 py-3">
          <p className="caption-4 text-[var(--text-muted)]">
            © 2026 InventFlow. Built for retail, pharmacy, and wholesale.
          </p>
          <p className="caption-4 font-mono text-[var(--text-secondary)]">
            Android · iOS · Web
          </p>
        </div>
      </div>
    </footer>
  )
}
