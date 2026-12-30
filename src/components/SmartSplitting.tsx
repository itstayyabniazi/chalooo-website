import { AnimatePresence, motion } from 'framer-motion'
import { Equal, Hash, Percent } from 'lucide-react'
import { useState } from 'react'
import { formatRs } from '../data/content'
import { EASE_CHALOOO } from '../lib/motion'
import { Reveal } from './Reveal'

type SplitMode = 'equal' | 'exact' | 'shares'

const SPLIT_CARDS: {
  id: SplitMode
  icon: typeof Equal
  title: string
  description: string
}[] = [
  {
    id: 'equal',
    icon: Equal,
    title: 'Split Equally',
    description: 'Select who joined in. Chalooo divides in integer paisa and distributes leftover paisa fairly in order.',
  },
  {
    id: 'exact',
    icon: Hash,
    title: 'Split by Exact Amount',
    description: 'Assign custom rupee amounts per person. The save button tells you if anything is left to assign.',
  },
  {
    id: 'shares',
    icon: Percent,
    title: 'Split by Shares',
    description: 'Give someone a weight of 2 when they cover a partner or extra seat. Proportions stay exact to the paisa.',
  },
]

const SPLIT_EXAMPLES = {
  equal: {
    label: 'Rs 1,000 split 3 ways',
    total: 1000,
    subtitle: 'Leftover 1 paisa goes to the first person in order so the sum never drifts.',
    equation: 'Rs 333.34 + Rs 333.33 + Rs 333.33 = Rs 1,000',
    rows: [
      { name: 'Tayyab', initials: 'TY', meta: '1 share · +1 paisa', amount: 333.34 },
      { name: 'Taha', initials: 'TH', meta: '1 share', amount: 333.33 },
      { name: 'Ahmed', initials: 'AH', meta: '1 share', amount: 333.33 },
    ],
  },
  exact: {
    label: 'Peaches · Rs 2,600 (exact)',
    total: 2600,
    subtitle: 'Actual Swat Trip entry: only Tayyab and Taha bought peaches.',
    equation: 'Rs 1,300 + Rs 1,300 = Rs 2,600',
    rows: [
      { name: 'Tayyab', initials: 'TY', meta: 'Exact amount', amount: 1300 },
      { name: 'Taha', initials: 'TH', meta: 'Exact amount', amount: 1300 },
      { name: 'Ahmed', initials: 'AH', meta: 'Not included', amount: 0 },
    ],
  },
  shares: {
    label: 'Rs 1,000 weighted 2 : 1 : 1',
    total: 1000,
    subtitle: 'Someone counting double pays twice the portion, still exact to the paisa.',
    equation: 'Rs 500 + Rs 250 + Rs 250 = Rs 1,000',
    rows: [
      { name: 'Tayyab', initials: 'TY', meta: '2 shares (50%)', amount: 500 },
      { name: 'Taha', initials: 'TH', meta: '1 share (25%)', amount: 250 },
      { name: 'Ahmed', initials: 'AH', meta: '1 share (25%)', amount: 250 },
    ],
  },
} as const

export function SmartSplitting() {
  const [active, setActive] = useState<SplitMode>('equal')
  const demo = SPLIT_EXAMPLES[active]

  return (
    <section className="py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left column: headline + 3 clickable cards */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
                Smart Expense Splitting
              </p>
              <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
                Every rupee accounted for. Every share fair.
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.6] text-ink-muted">
                Every amount in Chalooo is stored as whole integer paisa — never floating point — so
                splits never lose or invent a single paisa.
              </p>
            </Reveal>

            <div className="mt-9 space-y-3">
              {SPLIT_CARDS.map((card) => {
                const Icon = card.icon
                const isSelected = active === card.id
                return (
                  <button
                    key={card.id}
                    type="button"
                    id={`split-card-${card.id}`}
                    onClick={() => setActive(card.id)}
                    className={`pressable flex w-full items-start gap-4 rounded-2xl border p-5 text-left ${
                      isSelected
                        ? 'border-forest-700/40 bg-surface shadow-[0_14px_30px_-18px_rgba(15,61,46,0.22)]'
                        : 'border-border bg-surface/60 hover:border-border-strong hover:bg-surface'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-forest-800 text-white'
                          : 'bg-surface-muted text-forest-800'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-ink">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.55] text-ink-muted">
                        {card.description}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right column: Interactive paisa-precision demonstration */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="rounded-[26px] border border-border-strong/70 bg-surface p-6 shadow-[0_24px_60px_-28px_rgba(12,34,27,0.16)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-5">
                <div>
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                    Live rounding preview
                  </span>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                    {demo.label}
                  </h3>
                </div>
                <span className="rounded-full bg-mint-100 px-3 py-1 tabular text-[13px] font-semibold text-forest-800">
                  {formatRs(demo.total)}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: EASE_CHALOOO }}
                >
                  {/* Visual bar breakdown */}
                  <div className="mt-6 flex h-3 w-full gap-1 overflow-hidden rounded-full bg-surface-muted p-0.5">
                    {demo.rows.map((row, idx) => {
                      const pct = demo.total > 0 ? (row.amount / demo.total) * 100 : 0
                      if (pct === 0) return null
                      const shades = ['bg-forest-800', 'bg-forest-600', 'bg-mint-400']
                      return (
                        <motion.div
                          key={row.name}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_CHALOOO }}
                          className={`h-full rounded-full ${shades[idx]}`}
                        />
                      )
                    })}
                  </div>

                  {/* Per-person rows */}
                  <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-canvas/70">
                    {demo.rows.map((row, idx) => {
                      const shades = [
                        'bg-forest-800 text-white',
                        'bg-forest-600 text-white',
                        'bg-mint-200 text-forest-900',
                      ]
                      return (
                        <div
                          key={row.name}
                          className="flex items-center justify-between gap-3 px-4 py-3.5"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-full text-[11.5px] font-semibold ${shades[idx]}`}
                            >
                              {row.initials}
                            </span>
                            <div>
                              <p className="text-[14.5px] font-medium text-ink">{row.name}</p>
                              <p className="text-[12px] text-ink-subtle">{row.meta}</p>
                            </div>
                          </div>
                          <span
                            className={`tabular text-[15.5px] font-semibold ${
                              row.amount === 0 ? 'text-ink-subtle' : 'text-ink'
                            }`}
                          >
                            {formatRs(row.amount)}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  {/* Exact paisa equation pill */}
                  <div className="mt-5 rounded-xl border border-mint-200 bg-mint-50 px-4 py-3 text-center">
                    <p className="tabular text-[13.5px] font-semibold text-forest-800">
                      {demo.equation}
                    </p>
                  </div>
                  <p className="mt-3 text-center text-[13px] leading-[1.55] text-ink-muted">
                    {demo.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
