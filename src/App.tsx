import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProofSection } from './components/ProofSection'
import { ProblemSection } from './components/ProblemSection'
import { Benefits } from './components/Benefits'
import { TaglineReveal } from './components/TaglineReveal'
import { HowItWorks } from './components/HowItWorks'
import { FaqSection } from './components/FaqSection'
import { TrialCta } from './components/TrialCta'
import { Footer } from './components/Footer'
import { PrintersPage } from './components/PrintersPage'
// import { WhatsAppFloat } from './components/WhatsAppFloat'
import { NotFoundPage, PrivacyPage, TermsPage } from './components/SecondaryPages'

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname || '/')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    return window.localStorage.getItem('inventflow-theme') === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('inventflow-theme', theme)
  }, [theme])

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname || '/')
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (nextPath: string) => {
    if (nextPath !== path) {
      window.history.pushState({}, '', nextPath)
      setPath(nextPath)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex flex-col">
      <Navbar
        currentPath={path}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content" className="flex-1">
        {path === '/' && (
          <>
            <Hero />
            <ProofSection />
            <ProblemSection />
            <Benefits onNavigate={navigate} />
            <TaglineReveal />
            <HowItWorks />
            <FaqSection />
            <TrialCta />
          </>
        )}
        {path === '/printers' && <PrintersPage onBackHome={() => navigate('/')} />}
        {path === '/privacy' && <PrivacyPage onBackHome={() => navigate('/')} />}
        {path === '/terms' && <TermsPage onBackHome={() => navigate('/')} />}
        {path !== '/' && path !== '/printers' && path !== '/privacy' && path !== '/terms' && (
          <NotFoundPage onBackHome={() => navigate('/')} />
        )}
      </main>

      <Footer onNavigate={navigate} />
      {/* <WhatsAppFloat /> */}
    </div>
  )
}
