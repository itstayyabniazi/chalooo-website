import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { FAQ_ITEMS } from '../data/content'
import { EASE_CHALOOO } from '../lib/motion'
import { Reveal } from './Reveal'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-t border-border bg-surface/65 py-24 sm:py-32"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
              FAQ
            </p>
            <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[42px]">
              Clear answers before you hit the road.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-ink-muted">
              Everything about how Chalooo handles pools, splits, offline sync, and joining with
              friends.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-border overflow-hidden rounded-[24px] border border-border bg-surface">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx
                const panelId = `faq-panel-${idx}`
                const buttonId = `faq-button-${idx}`
                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-canvas/70"
                      >
                        <span className="text-[16px] font-semibold tracking-[-0.015em] text-ink">
                          {item.question}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.22, ease: EASE_CHALOOO }}
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen
                              ? 'bg-forest-800 text-white'
                              : 'bg-surface-muted text-ink-muted'
                          }`}
                        >
                          <Plus className="h-4 w-4" strokeWidth={2} />
                        </motion.span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE_CHALOOO }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 pr-14 text-[15px] leading-[1.65] text-ink-muted">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
