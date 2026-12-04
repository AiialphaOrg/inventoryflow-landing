import { useEffect, useState } from 'react'
import { BrandMark } from './BrandMark'
import { Moon, Sun } from './Icons'

interface NavbarProps {
  currentPath: string
  onNavigate: (path: string) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero-section' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar({ currentPath, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [activeHash, setActiveHash] = useState<string>('#hero-section')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (currentPath !== '/') {
      setActiveHash('')
      return
    }

    const sectionIds = ['hero-section', 'benefits', 'how-it-works', 'faq']
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [currentPath])

  const handleLinkClick = (href: string) => {
    if (currentPath !== '/') {
      onNavigate('/')
      setTimeout(() => {
        if (href === '#hero-section') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
        }
      }, 60)
      return
    }
    setActiveHash(href)
  }

  const overHeroDark = currentPath === '/' && !scrolled

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--brand)] focus:px-3 focus:py-2 focus:text-[var(--brand-ink)] button-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
      >
        Skip to content
      </a>

      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto mx-auto max-w-7xl flex items-center justify-between gap-4 rounded-2xl p-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            overHeroDark
              ? 'bg-transparent'
              : 'bg-white/70 dark:bg-[#181818]/70 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
          }`}
        >
          {/* Left: Brand */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            aria-current={currentPath === '/' && activeHash === '#hero-section' ? 'page' : undefined}
            className={`flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 transition-opacity duration-300 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
              overHeroDark ? 'text-[#FFFFFF]' : 'text-[var(--text-primary)]'
            }`}
          >
            <BrandMark className="h-6 w-6 shrink-0" />
            <span className="title-4 whitespace-nowrap">InventFlow</span>
          </a>

          {/* Center: Glassmorphism Navigation Pill (desktop) */}
          <ul
            className={`hidden md:flex items-center gap-1 rounded-full p-1 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ${
              overHeroDark
                ? 'border border-white/20 bg-black/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]'
                : 'border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5'
            }`}
          >
            {NAV_LINKS.map((item) => {
              const isCurrent = currentPath === '/' && activeHash === item.href
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={`block rounded-full px-3.5 py-1.5 title-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                      overHeroDark
                        ? isCurrent
                          ? 'bg-white/20 text-[#FFFFFF]'
                          : 'text-[#E5E5E5] hover:text-[#FFFFFF] hover:bg-white/10'
                        : isCurrent
                          ? 'bg-[var(--brand-soft)] text-[var(--brand-text)]'
                          : 'text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right: Theme Toggle only */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-xl transition-colors duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                overHeroDark
                  ? 'border border-white/20 bg-black/30 text-[#FFFFFF] hover:bg-white/15'
                  : 'border border-black/10 dark:border-white/15 bg-white/50 dark:bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>
    </>
  )
}
