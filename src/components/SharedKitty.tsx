import { motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, HandCoins, ShieldCheck, Wallet } from 'lucide-react'
import { formatRs, KITTY_FLOW_ENTRIES, POOL_SUMMARY } from '../data/content'
import { AnimatedNumber } from './AnimatedNumber'
import { EASE_CHALOOO } from '../lib/motion'
import { Reveal } from './Reveal'

export function SharedKitty() {
  const spentPct = (POOL_SUMMARY.spent / POOL_SUMMARY.deposited) * 100
  const deposits = KITTY_FLOW_ENTRIES.filter((e) => e.direction === 'in')
  const spends = KITTY_FLOW_ENTRIES.filter((e) => e.direction === 'out')

  return (
    <section
      id="features"
      className="dark-section dark-atmosphere relative overflow-x-clip py-24 text-white sm:py-32"
    >
      <div className="section-shell">
        <div className="grid items-end justify-between gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-mint-accent">
              Signature Feature · Shared Kitty
            </p>
            <h2 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-white sm:text-[48px]">
              Your group kitty. Finally, under control.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[16.5px] leading-[1.6] text-mint-100/75">
              Collect money before the trip, spend from a shared pool, track who holds the cash,
              and automatically return whatever remains.
            </p>
          </Reveal>
        </div>

        {/* Large visual kitty dashboard card */}
        <Reveal delay={0.12} className="mt-14">
          <div className="rounded-[28px] border border-white/10 bg-charcoal-surface/90 p-5 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-8 lg:p-10">
            {/* Top summary metrics */}
            <div className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-mint-200/80">
                  <Wallet className="h-4 w-4 text-mint-accent" />
                  Remaining Kitty · Swat Trip
                </span>
                <p className="mt-2.5 text-[46px] leading-none font-light tracking-[-0.04em] text-white sm:text-[58px]">
                  <AnimatedNumber value={POOL_SUMMARY.remaining} prefix="Rs " />
                </p>
                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${spentPct}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.2, ease: EASE_CHALOOO }}
                    className="h-full rounded-full bg-gradient-to-r from-forest-500 to-mint-accent"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[12px] text-mint-100/60">
                  <span>{spentPct.toFixed(1)}% spent from pool</span>
                  <span>{(100 - spentPct).toFixed(1)}% left to return</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:p-5">
                  <span className="text-[12px] text-mint-100/60">Total Deposited</span>
                  <p className="mt-2 tabular text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[26px]">
                    <AnimatedNumber value={POOL_SUMMARY.deposited} prefix="Rs " />
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-mint-accent">
                    <ArrowDownLeft className="h-3 w-3" /> 4 deposits
                  </span>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:p-5">
                  <span className="text-[12px] text-mint-100/60">Total Spent</span>
                  <p className="mt-2 tabular text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[26px]">
                    <AnimatedNumber value={POOL_SUMMARY.spent} prefix="Rs " />
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-mint-100/65">
                    <ArrowUpRight className="h-3 w-3" /> 4 pool spends
                  </span>
                </div>

                <div className="col-span-2 rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:col-span-1 sm:p-5">
                  <span className="text-[12px] text-mint-100/60">Cash Holder</span>
                  <div className="mt-2 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint-accent/15 text-[11.5px] font-semibold text-mint-accent">
                      AH
                    </span>
                    <span className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                      {POOL_SUMMARY.holder}
                    </span>
                  </div>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-mint-100/60">
                    <HandCoins className="h-3 w-3" /> Since 25 Sep
                  </span>
                </div>
              </div>
            </div>

            {/* Animated Transaction Flow Diagram */}
            <div className="mt-8 grid items-center gap-6 lg:grid-cols-12">
              {/* Deposits In */}
              <div className="lg:col-span-4">
                <p className="mb-3 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-mint-accent">
                  <ArrowDownLeft className="h-3.5 w-3.5" />
                  Deposits flowing in
                </p>
                <div className="space-y-2.5">
                  {deposits.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: i * 0.1, ease: EASE_CHALOOO }}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3"
                    >
                      <div>
                        <p className="text-[13.5px] font-medium text-white">{item.title}</p>
                        <p className="text-[11.5px] text-mint-100/50">{item.date}</p>
                      </div>
                      <span className="tabular text-[13.5px] font-semibold text-mint-accent">
                        + {formatRs(item.amount)}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Animated Pool Core Conduit */}
              <div className="flex flex-col items-center justify-center py-4 lg:col-span-4">
                <div className="relative flex w-full items-center justify-center">
                  {/* Left animated rail */}
                  <div className="hidden h-px flex-1 overflow-hidden bg-white/10 lg:block">
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                      className="h-full w-1/2 bg-gradient-to-r from-transparent via-mint-accent to-transparent"
                    />
                  </div>

                  <motion.div
                    initial={{ scale: 0.92, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE_CHALOOO }}
                    className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-mint-accent/30 bg-forest-800/90 text-center shadow-[0_0_50px_-10px_rgba(74,222,128,0.28)]"
                  >
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-mint-200/80">
                      Pool Core
                    </span>
                    <span className="mt-1 tabular text-[16px] font-semibold text-white">
                      Rs 5,800
                    </span>
                    <span className="mt-0.5 text-[10px] text-mint-accent">auto-returns</span>
                  </motion.div>

                  {/* Right animated rail */}
                  <div className="hidden h-px flex-1 overflow-hidden bg-white/10 lg:block">
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: 1.2 }}
                      className="h-full w-1/2 bg-gradient-to-r from-transparent via-mint-300 to-transparent"
                    />
                  </div>
                </div>
                <p className="mt-5 max-w-[260px] text-center text-[13px] leading-[1.55] text-mint-100/70">
                  Handovers track who carries the envelope without altering anyone’s balance.
                </p>
              </div>

              {/* Spends Out */}
              <div className="lg:col-span-4">
                <p className="mb-3 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-mint-200/75">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  Expenses flowing out
                </p>
                <div className="space-y-2.5">
                  {spends.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_CHALOOO }}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2.5"
                    >
                      <div>
                        <p className="text-[13.5px] font-medium text-white">{item.title}</p>
                        <p className="text-[11.5px] text-mint-100/50">{item.date}</p>
                      </div>
                      <span className="tabular text-[13.5px] font-semibold text-white/90">
                        − {formatRs(item.amount)}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom invariant note */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-mint-accent/20 bg-mint-accent/[0.06] px-5 py-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint-accent" />
                <p className="text-[14px] leading-[1.55] text-mint-50">
                  <strong className="font-semibold text-white">Leftover money settles itself.</strong>{' '}
                  Each friend used Rs 9,550 of the kitty. Waiz put Rs 14,000 in, so Rs 4,450 comes
                  back to him automatically; Tayyab, Taha, and Ahmed each get Rs 450 back from Ahmed.
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-mint-100">
                Pool balance: always reconciled
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
