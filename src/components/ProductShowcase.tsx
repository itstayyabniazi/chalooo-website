import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SHOWCASE_SCREENS } from '../data/content'
import { EASE_CHALOOO } from '../lib/motion'
import { Reveal } from './Reveal'

export function ProductShowcase() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % SHOWCASE_SCREENS.length))
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) =>
          i === null ? null : (i - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length,
        )
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedIndex])

  const activeScreen = selectedIndex !== null ? SHOWCASE_SCREENS[selectedIndex] : null

  return (
    <section
      id="showcase"
      className="border-t border-border bg-surface/65 py-24 sm:py-32"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-[640px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
              Product Showcase
            </p>
            <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
              Everything your trip needs. In one place.
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-ink-muted">
              Real screenshots captured directly from the Chalooo web app running the Swat Trip
              sample data. Click any screen to inspect it up close.
            </p>
          </Reveal>
        </div>

        {/* 6 real mobile screenshots in clean crafted phone frames */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_SCREENS.map((screen, idx) => (
            <Reveal key={screen.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col rounded-[26px] border border-border bg-canvas p-5 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_24px_48px_-24px_rgba(12,34,27,0.18)]">
                <button
                  type="button"
                  id={`showcase-open-${screen.id}`}
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Inspect ${screen.title} screenshot`}
                  className="relative mx-auto w-full max-w-[248px] cursor-zoom-in overflow-hidden rounded-[34px] border-[6px] border-[#18221E] bg-[#18221E] shadow-[0_22px_40px_-20px_rgba(9,23,18,0.42)]"
                >
                  {/* Subtle phone speaker notch */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-2 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-black/25"
                  />
                  <img
                    src={screen.image}
                    alt={screen.alt}
                    loading="lazy"
                    className="block aspect-[9/19] w-full rounded-[28px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="mt-5 text-center">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-forest-700">
                    {screen.label}
                  </span>
                  <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.015em] text-ink">
                    {screen.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ink-muted">
                    {screen.caption}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox modal for full-size inspection */}
      <AnimatePresence>
        {activeScreen && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeScreen.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_CHALOOO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-[780px] flex-col items-center gap-4 rounded-3xl border border-white/10 bg-charcoal-surface p-5 text-white shadow-2xl sm:p-7"
            >
              <div className="flex w-full items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-mint-accent">
                    {selectedIndex + 1} / {SHOWCASE_SCREENS.length} · {activeScreen.label}
                  </p>
                  <h3 className="mt-0.5 text-[18px] font-semibold">{activeScreen.title}</h3>
                </div>
                <button
                  type="button"
                  id="lightbox-close"
                  aria-label="Close preview"
                  onClick={() => setSelectedIndex(null)}
                  className="pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex w-full items-center justify-center gap-3 py-2 sm:gap-6">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length,
                    )
                  }
                  className="pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex min-h-[260px] items-center justify-center overflow-hidden rounded-[28px] border-[5px] border-black/70 bg-white shadow-2xl">
                  <img
                    src={activeScreen.image}
                    alt={activeScreen.alt}
                    className="block max-h-[60vh] w-auto object-contain"
                  />
                </div>

                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % SHOWCASE_SCREENS.length)}
                  className="pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <p className="max-w-[460px] text-center text-[13.5px] text-mint-100/75">
                {activeScreen.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
