import { motion } from 'framer-motion'
import { ArrowRight, CheckCheck, CircleOff, Layers } from 'lucide-react'
import { useState } from 'react'
import { formatRs, SETTLEMENT_PLAN, SWAT_PARTICIPANTS } from '../data/content'
import { EASE_CHALOOO } from '../lib/motion'
import { Reveal } from './Reveal'

const INITIALS_BY_NAME = Object.fromEntries(
  SWAT_PARTICIPANTS.map((p) => [p.name, p.initials]),
) as Record<string, string>

export function SettlementFlow() {
  const [showPool, setShowPool] = useState(false)

  return (
    <section className="border-y border-border bg-surface/65 py-24 sm:py-32">
      <div className="section-shell">
        <div className="mx-auto max-w-[680px] text-center">
          <Reveal>
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
              Intelligent Settlement
            </p>
            <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
              Know exactly who pays whom.
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-ink-muted">
              Everyone pays back whoever covered them — with mutual pairs netted down to the
              difference, leftover pool cash returned, and circular chains cancelled automatically.
            </p>
          </Reveal>
        </div>

        {/* Visual connected transfer graph */}
        <Reveal delay={0.1} className="mt-14">
          <div className="rounded-[28px] border border-border bg-surface p-6 shadow-[0_20px_50px_-24px_rgba(12,34,27,0.14)] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-ink">
                  Swat Trip settlement plan
                </h3>
                <p className="text-[13px] text-ink-subtle">
                  Verified from the repository sample trip · balances sum to Rs 0
                </p>
              </div>
              <div className="inline-flex rounded-full border border-border bg-surface-muted p-1">
                <button
                  type="button"
                  id="settle-toggle-direct"
                  onClick={() => setShowPool(false)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    !showPool
                      ? 'bg-surface text-ink shadow-[0_1px_2px_rgba(12,34,27,0.08)]'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Friend paybacks (5)
                </button>
                <button
                  type="button"
                  id="settle-toggle-pool"
                  onClick={() => setShowPool(true)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    showPool
                      ? 'bg-surface text-ink shadow-[0_1px_2px_rgba(12,34,27,0.08)]'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Pool cash returns (4)
                </button>
              </div>
            </div>

            {!showPool ? (
              <div className="mt-8 space-y-3.5">
                {SETTLEMENT_PLAN.direct.map((tx, idx) => (
                  <motion.div
                    key={`${tx.from}-${tx.to}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_CHALOOO }}
                    className="grid items-center gap-4 rounded-2xl border border-border bg-canvas/75 px-4 py-4 sm:grid-cols-[1fr_auto_1fr] sm:px-6"
                  >
                    {/* Sender node */}
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warn-bg text-[12px] font-semibold text-warn-ink border border-warn-border/60">
                        {INITIALS_BY_NAME[tx.from] ?? tx.from.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-ink">{tx.from}</p>
                        <p className="text-[12px] text-ink-subtle">sends payment</p>
                      </div>
                    </div>

                    {/* Animated transfer arrow */}
                    <div className="flex flex-col items-center gap-1 sm:min-w-[200px]">
                      <span className="tabular text-[15px] font-semibold text-forest-800">
                        {formatRs(tx.amount)}
                      </span>
                      <div className="relative flex w-full max-w-[180px] items-center">
                        <div className="h-[2px] w-full overflow-hidden rounded-full bg-mint-200">
                          <motion.div
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: idx * 0.25,
                            }}
                            className="h-full w-1/2 bg-forest-700"
                          />
                        </div>
                        <ArrowRight className="-ml-1.5 h-3.5 w-3.5 shrink-0 text-forest-700" />
                      </div>
                      <p className="max-w-[210px] text-center text-[11px] text-ink-subtle">
                        {tx.reason}
                      </p>
                    </div>

                    {/* Receiver node */}
                    <div className="flex items-center gap-3 sm:justify-end sm:text-right">
                      <div className="order-2 sm:order-1">
                        <p className="text-[14.5px] font-semibold text-ink">{tx.to}</p>
                        <p className="text-[12px] text-ink-subtle">confirms received</p>
                      </div>
                      <span className="order-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint-100 text-[12px] font-semibold text-forest-800 sm:order-2">
                        {INITIALS_BY_NAME[tx.to] ?? tx.to.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {SETTLEMENT_PLAN.poolReturns.map((tx, idx) => (
                  <motion.div
                    key={tx.to}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_CHALOOO }}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-mint-200/80 bg-mint-50/70 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13.5px] font-medium text-forest-900">
                        Pool cash → <strong>{tx.to}</strong>
                      </span>
                      <span className="tabular text-[18px] font-semibold text-forest-800">
                        {formatRs(tx.amount)}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-ink-muted">{tx.reason}</p>
                    <p className="text-[11.5px] font-medium text-forest-700">
                      Handed over by Ahmed (current cash holder)
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Key properties footer */}
            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                <p className="text-[13px] leading-[1.5] text-ink-muted">
                  <strong className="font-semibold text-ink">Pairs netted automatically.</strong>{' '}
                  Waiz pays Tayyab Rs 3,517.50 (already subtracting Rs 300 Tayyab owed for snacks).
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CircleOff className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                <p className="text-[13px] leading-[1.5] text-ink-muted">
                  <strong className="font-semibold text-ink">No circular chains.</strong>{' '}
                  Loops like A → B → C → A are detected and removed without changing anyone’s total.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                <p className="text-[13px] leading-[1.5] text-ink-muted">
                  <strong className="font-semibold text-ink">Two-sided confirmation.</strong>{' '}
                  Balances only update once the receiver taps Mark as received.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
