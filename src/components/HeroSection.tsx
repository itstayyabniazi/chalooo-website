import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Fuel,
  Receipt,
  Utensils,
  Wallet,
} from 'lucide-react'
import { useState } from 'react'
import {
  formatRs,
  LINKS,
  POOL_SUMMARY,
  RECENT_TRANSACTIONS,
  SETTLEMENT_PLAN,
  SWAT_PARTICIPANTS,
} from '../data/content'
import { AnimatedNumber } from './AnimatedNumber'
import { EASE_CHALOOO } from '../lib/motion'

type MockTab = 'overview' | 'activity' | 'settle'

const txIcons = {
  snacks: Utensils,
  meals: Utensils,
  peaches: Receipt,
  jeep: Fuel,
} as const

export function HeroSection() {
  const [tab, setTab] = useState<MockTab>('overview')

  return (
    <section
      id="top"
      className="hero-atmosphere relative overflow-x-clip pt-[116px] pb-20 sm:pt-[142px] sm:pb-28"
    >
      <div className="section-shell">
        <div className="mx-auto max-w-[780px] text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_CHALOOO }}
            className="text-[40px] leading-[1.06] font-semibold tracking-[-0.04em] text-ink sm:text-[58px] lg:text-[68px]"
          >
            Great Trips. Better Memories.{' '}
            <span className="font-display-serif italic font-normal tracking-[-0.01em] text-forest-700">
              No Money Confusion.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_CHALOOO }}
            className="mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.6] text-ink-muted sm:text-[19px]"
          >
            Track shared expenses, manage your group kitty, and settle up effortlessly. Everything
            your travel crew needs to keep the trip running smoothly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_CHALOOO }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href={LINKS.app}
              target="_blank"
              rel="noreferrer"
              id="hero-cta-primary"
              className="pressable inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-7 text-[15px] font-medium text-white shadow-[0_12px_28px_-12px_rgba(15,61,46,0.65)] hover:bg-forest-700 sm:w-auto"
            >
              Start Your Trip
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="#features"
              id="hero-cta-secondary"
              className="pressable inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface/90 px-6 text-[15px] font-medium text-ink hover:bg-white sm:w-auto"
            >
              Explore Features
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 text-[13px] font-medium tracking-[0.01em] text-ink-subtle"
          >
            Made for friends who travel together.
          </motion.p>
        </div>

        {/* Realistic Interactive Swat Adventure Product Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE_CHALOOO }}
          className="relative mx-auto mt-14 max-w-[1040px] sm:mt-16"
        >
          {/* Outer subtle double-bezel app window */}
          <div className="rounded-[26px] border border-border-strong/80 bg-white/65 p-2 shadow-[0_32px_70px_-30px_rgba(9,23,18,0.24)] backdrop-blur-sm sm:rounded-[30px] sm:p-2.5">
            <div className="overflow-hidden rounded-[20px] border border-border bg-surface sm:rounded-[22px]">
              {/* Top App Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-white">
                    <Wallet className="h-4.5 w-4.5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">
                        Swat Adventure
                      </h2>
                      <span className="rounded-full bg-mint-100 px-2 py-0.5 text-[11px] font-medium text-forest-800">
                        Pool active
                      </span>
                    </div>
                    <p className="text-[12.5px] text-ink-subtle">
                      Sample ledger · 4 friends · 14 entries
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Participant avatar stack */}
                  <div className="hidden -space-x-2 sm:flex">
                    {SWAT_PARTICIPANTS.map((p) => (
                      <div
                        key={p.id}
                        title={p.name}
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold ring-2 ring-surface ${p.avatarTone}`}
                      >
                        {p.initials}
                      </div>
                    ))}
                  </div>

                  {/* Interactive view switcher */}
                  <div
                    role="tablist"
                    aria-label="Preview dashboard views"
                    className="inline-flex rounded-full border border-border bg-surface-muted p-1"
                  >
                    {(
                      [
                        ['overview', 'Overview'],
                        ['activity', 'Transactions'],
                        ['settle', 'Settle'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`hero-tab-${id}`}
                        aria-selected={tab === id}
                        onClick={() => setTab(id)}
                        className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                          tab === id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {tab === id && (
                          <motion.span
                            layoutId="hero-tab-pill"
                            transition={{ duration: 0.25, ease: EASE_CHALOOO }}
                            className="absolute inset-0 rounded-full bg-surface shadow-[0_1px_3px_rgba(12,34,27,0.08)]"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="p-5 sm:p-7">
                {/* Summary KPI row */}
                <div className="grid gap-4 md:grid-cols-12">
                  {/* Signature Shared Kitty card */}
                  <div className="relative overflow-hidden rounded-2xl bg-forest-800 p-5 text-white md:col-span-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-mint-400/20 blur-2xl"
                    />
                    <div className="relative flex items-center justify-between text-[12.5px] text-mint-100/85">
                      <span>Shared kitty balance</span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-mint-100">
                        Holder: {POOL_SUMMARY.holder}
                      </span>
                    </div>
                    <p className="relative mt-2 text-[34px] font-light tracking-[-0.03em] text-white sm:text-[38px]">
                      <AnimatedNumber value={POOL_SUMMARY.remaining} prefix="Rs " />
                    </p>
                    <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(POOL_SUMMARY.spent / POOL_SUMMARY.deposited) * 100}%` }}
                        transition={{ duration: 1.1, delay: 0.35, ease: EASE_CHALOOO }}
                        className="h-full rounded-full bg-mint-accent"
                      />
                    </div>
                    <div className="relative mt-4 grid grid-cols-2 gap-3 text-[12.5px]">
                      <div>
                        <span className="block text-mint-100/70">Deposited</span>
                        <span className="mt-0.5 block tabular font-semibold text-white">
                          {formatRs(POOL_SUMMARY.deposited)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-mint-100/70">Spent from pool</span>
                        <span className="mt-0.5 block tabular font-semibold text-white">
                          {formatRs(POOL_SUMMARY.spent)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Trip totals & mini stats */}
                  <div className="grid grid-cols-2 gap-4 md:col-span-7">
                    <div className="rounded-2xl border border-border bg-canvas/80 p-5">
                      <span className="text-[12.5px] font-medium text-ink-subtle">
                        Total trip expenses
                      </span>
                      <p className="mt-2 text-[28px] font-light tracking-[-0.03em] text-ink sm:text-[32px]">
                        <AnimatedNumber value={POOL_SUMMARY.tripTotal} prefix="Rs " />
                      </p>
                      <p className="mt-2 text-[12px] text-ink-muted">
                        Pool spends + personal expenses combined
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-canvas/80 p-5">
                      <span className="text-[12.5px] font-medium text-ink-subtle">
                        Settlement preview
                      </span>
                      <p className="mt-2 text-[28px] font-light tracking-[-0.03em] text-forest-700 sm:text-[32px]">
                        9 <span className="text-[16px] font-normal text-ink-muted">payments</span>
                      </p>
                      <p className="mt-2 text-[12px] text-ink-muted">
                        5 friend-to-friend · 4 pool returns
                      </p>
                    </div>
                    <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-mint-50/70 px-4 py-3 text-[13px]">
                      <div className="flex items-center gap-2 text-forest-800">
                        <span className="h-2 w-2 rounded-full bg-forest-600" />
                        <span className="font-medium">Live ledger sync ready</span>
                      </div>
                      <span className="tabular text-[12.5px] text-forest-800/80">
                        Top payback: Taha → Tayyab · Rs 6,767.50
                      </span>
                    </div>
                  </div>
                </div>

                {/* Animated tab content */}
                <div className="mt-6">
                  <AnimatePresence mode="wait">
                    {tab === 'overview' && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: EASE_CHALOOO }}
                        className="grid gap-5 lg:grid-cols-12"
                      >
                        {/* Individual balances */}
                        <div className="lg:col-span-7">
                          <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
                              Individual balances
                            </h3>
                            <span className="text-[12px] text-ink-subtle">Including pool share</span>
                          </div>
                          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                            {SWAT_PARTICIPANTS.map((p) => {
                              const positive = p.balance >= 0
                              return (
                                <div
                                  key={p.id}
                                  className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-canvas/70"
                                >
                                  <div className="flex items-center gap-3">
                                    <span
                                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11.5px] font-semibold ${p.avatarTone}`}
                                    >
                                      {p.initials}
                                    </span>
                                    <div>
                                      <p className="text-[14px] font-medium text-ink">
                                        {p.name}
                                        {p.id === 'tayyab' && (
                                          <span className="ml-1.5 text-[12px] font-normal text-ink-subtle">
                                            (you)
                                          </span>
                                        )}
                                      </p>
                                      <p className="tabular text-[12px] text-ink-subtle">
                                        Paid {(p.deposited + p.paidPersonal).toLocaleString('en-US')} · share{' '}
                                        {p.share.toLocaleString('en-US', {
                                          minimumFractionDigits: p.share % 1 !== 0 ? 2 : 0,
                                        })}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p
                                      className={`tabular text-[14px] font-semibold ${
                                        positive ? 'text-forest-700' : 'text-warn-ink'
                                      }`}
                                    >
                                      {positive ? '+ ' : ''}
                                      {formatRs(p.balance)}
                                    </p>
                                    <p className="text-[11.5px] text-ink-subtle">
                                      {positive ? 'gets back' : 'owes'}
                                    </p>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        {/* Recent transactions compact */}
                        <div className="lg:col-span-5">
                          <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
                              Recent transactions
                            </h3>
                            <button
                              type="button"
                              onClick={() => setTab('activity')}
                              className="inline-flex items-center gap-1 text-[12px] font-medium text-forest-700 hover:underline"
                            >
                              See all <ArrowUpRight className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                            {RECENT_TRANSACTIONS.map((tx) => {
                              const Icon = txIcons[tx.id as keyof typeof txIcons]
                              return (
                                <div
                                  key={tx.id}
                                  className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-canvas/70"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span
                                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                        tx.type === 'pool_spend'
                                          ? 'bg-forest-800 text-mint-200'
                                          : 'bg-surface-muted text-ink-muted'
                                      }`}
                                    >
                                      <Icon className="h-4 w-4" strokeWidth={1.7} />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="truncate text-[13.5px] font-medium text-ink">
                                        {tx.title}
                                      </p>
                                      <p className="truncate text-[12px] text-ink-subtle">
                                        {tx.subtitle}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="shrink-0 text-right">
                                    <p className="tabular text-[13.5px] font-semibold text-ink">
                                      {formatRs(tx.amount)}
                                    </p>
                                    <p className="text-[11px] text-ink-subtle">{tx.meta}</p>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {tab === 'activity' && (
                      <motion.div
                        key="activity"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: EASE_CHALOOO }}
                        className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface"
                      >
                        {RECENT_TRANSACTIONS.map((tx) => {
                          const Icon = txIcons[tx.id as keyof typeof txIcons]
                          return (
                            <div
                              key={tx.id}
                              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                            >
                              <div className="flex items-center gap-3.5">
                                <span
                                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                    tx.type === 'pool_spend'
                                      ? 'bg-forest-800 text-mint-200'
                                      : 'bg-surface-muted text-ink-muted'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                                </span>
                                <div>
                                  <p className="text-[14px] font-medium text-ink">{tx.title}</p>
                                  <p className="text-[12.5px] text-ink-subtle">{tx.subtitle}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ${
                                    tx.type === 'pool_spend'
                                      ? 'bg-mint-100 text-forest-800'
                                      : 'bg-surface-muted text-ink-muted'
                                  }`}
                                >
                                  {tx.meta}
                                </span>
                                <span className="tabular w-24 text-right text-[14px] font-semibold text-ink">
                                  {formatRs(tx.amount)}
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </motion.div>
                    )}

                    {tab === 'settle' && (
                      <motion.div
                        key="settle"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: EASE_CHALOOO }}
                        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                      >
                        {SETTLEMENT_PLAN.direct.slice(0, 3).map((s) => (
                          <div
                            key={`${s.from}-${s.to}`}
                            className="rounded-2xl border border-border bg-canvas/80 p-4"
                          >
                            <div className="flex items-center justify-between text-[13px] font-medium text-ink">
                              <span>
                                {s.from} → {s.to}
                              </span>
                              <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] text-ink-subtle border border-border">
                                Pending
                              </span>
                            </div>
                            <p className="mt-2 tabular text-[20px] font-semibold text-forest-800">
                              {formatRs(s.amount)}
                            </p>
                            <p className="mt-1 text-[12px] text-ink-subtle">{s.reason}</p>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Non-overlapping supporting callouts below the dashboard frame */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/90 px-4 py-3 shadow-[0_8px_24px_-16px_rgba(9,23,18,0.12)] backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-100 text-[11px] font-semibold text-forest-800">
                  AH
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-ink">Ahmed holds the cash</p>
                  <p className="tabular text-[12px] text-ink-muted">Rs 5,800 remaining in the shared kitty</p>
                </div>
              </div>
              <span className="hidden rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-ink-subtle sm:inline-block">
                Cash Holder
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/90 px-4 py-3 shadow-[0_8px_24px_-16px_rgba(9,23,18,0.12)] backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-100 text-forest-700">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-ink">Balanced to the paisa</p>
                  <p className="text-[12px] text-ink-muted">
                    Sum of every balance, including the pool:{' '}
                    <span className="tabular font-semibold text-ink">Rs 0.00</span>
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full bg-mint-50 px-2.5 py-1 text-[11px] font-medium text-forest-800 sm:inline-block">
                Verified
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
