import { useEffect, useRef, useState } from 'react'

const LINES = [
  ['Your', 'counter', 'never', 'waits'],
  ['for', 'a', 'signal', 'bar', 'again.'],
]

export function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [activeCount, setActiveCount] = useState(0)

  const totalWords = LINES.reduce((sum, line) => sum + line.length, 0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setActiveCount(totalWords)
      return
    }

    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const triggerY = window.innerHeight * 0.72
      let nextActive = 0

      for (let i = 0; i < wordRefs.current.length; i += 1) {
        const el = wordRefs.current[i]
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          nextActive = i + 1
        }
      }

      setActiveCount((prev) => (nextActive > prev ? nextActive : prev))
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [totalWords])

  let wordIndex = 0

  return (
    <section
      aria-label="Core promise"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-[#000000]"
    >
      <img
        src="/images/tagline-offline.jpg"
        alt="Minimal dark retail counter with emerald lit POS terminal"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#000000]/55"
      />

      <div ref={containerRef} className="relative z-10 mx-auto max-w-[680px]">
        <p className="heading-3 sm:heading-2 text-left">
          {LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.map((word) => {
                const currentIdx = wordIndex
                wordIndex += 1
                const isActive = currentIdx < activeCount
                return (
                  <span
                    key={`${lineIdx}-${currentIdx}`}
                    ref={(el) => {
                      wordRefs.current[currentIdx] = el
                    }}
                    style={{
                      color: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.3)',
                    }}
                    className="inline-block mr-[0.28em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    {word}{' '}
                  </span>
                )
              })}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
