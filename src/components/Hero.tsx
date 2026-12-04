import { START_TRIAL_URL } from '../config'

export function Hero() {
  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative min-h-[92svh] md:min-h-[100svh] flex flex-col justify-start md:justify-end pt-0 pb-10 md:pt-28 md:pb-16 px-4 sm:px-6 overflow-hidden bg-[#000000]"
    >
      {/* Mobile: uncropped top visual extending behind navbar; Desktop: full-bleed with table & devices shifted up */}
      <div className="relative -mx-4 sm:-mx-6 md:mx-0 md:static mb-8 md:mb-0">
        <img
          src="/images/hero-full.jpg"
          alt="InventFlow POS tablet terminal, smartphone, and thermal printer on a modern retail counter"
          className="w-full h-[44svh] object-cover object-[80%_62%] md:absolute md:inset-0 md:h-full md:w-full md:object-[center_68%]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-[#000000]/40"
        />
      </div>

      {/* Editorial Copy & Primary Pill CTA positioned higher for immediate visibility */}
      <div className="relative z-10 mx-auto max-w-7xl w-full">
        <div className="max-w-[640px] flex flex-col items-start text-left">
          <h1
            id="hero-heading"
            className="hero-enter-delay-1 heading-3 sm:heading-1 text-[#FFFFFF] mb-4"
          >
            Sell at every counter
            <br />
            with stock and books
            <br />
            always in sync
          </h1>

          <p className="hero-enter-delay-2 body-3 sm:title-2 text-[#E5E5E5] mb-6 max-w-[520px]">
            Fast counter checkout, multi branch stock control, Bluetooth
            receipts, and automatic accounting in one simple app.
          </p>

          <a
            href={START_TRIAL_URL}
            className="hero-enter-delay-2 inline-flex items-center justify-center rounded-full bg-[#10B981] px-5 py-2.5 text-[#022C22] button-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#34D399] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
          >
            Start free trial
          </a>
        </div>
      </div>
    </section>
  )
}
