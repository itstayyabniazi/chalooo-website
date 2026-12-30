import { motion } from 'framer-motion'
import { Check, CloudOff, Database, RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { EASE_CHALOOO } from '../lib/motion'
import { Reveal } from './Reveal'

export function OfflineFirst() {
  const [simulatedOnline, setSimulatedOnline] = useState(false)

  return (
    <section className="py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
              Offline-First Architecture
            </p>
            <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
              Even when the mountains have no signal.
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-ink-muted">
              Record expenses, update entries, and manage payments offline. Chalooo queues your
              changes on your phone and synchronizes them automatically when your connection returns.
            </p>

            {/* Interactive status switch */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-surface p-1.5 shadow-[0_6px_18px_-12px_rgba(12,34,27,0.16)]">
              <button
                type="button"
                id="offline-sim-btn"
                onClick={() => setSimulatedOnline(false)}
                className={`pressable inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium ${
                  !simulatedOnline
                    ? 'bg-warn-bg text-warn-ink border border-warn-border/70'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <WifiOff className="h-3.5 w-3.5" />
                No signal
              </button>
              <button
                type="button"
                id="online-sim-btn"
                onClick={() => setSimulatedOnline(true)}
                className={`pressable inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium ${
                  simulatedOnline
                    ? 'bg-forest-800 text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Wifi className="h-3.5 w-3.5" />
                Signal restored
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-[13px] text-ink-subtle">
              <Database className="h-4 w-4 text-forest-700" />
              Powered by IndexedDB (Dexie) outbox + Workbox service worker
            </div>
          </Reveal>

          {/* Visual Offline vs Online comparison cards */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Offline Card */}
              <div
                className={`rounded-3xl border p-6 transition-all duration-300 ${
                  !simulatedOnline
                    ? 'border-warn-border bg-surface shadow-[0_20px_44px_-22px_rgba(181,71,8,0.22)]'
                    : 'border-border bg-surface/65 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-warn-bg px-3 py-1 text-[12px] font-semibold text-warn-ink">
                    <CloudOff className="h-3.5 w-3.5" />
                    Offline
                  </span>
                  <span className="text-[11.5px] font-medium text-ink-subtle">In the valley</span>
                </div>

                <ul className="mt-6 space-y-4">
                  {[
                    { title: 'Expense added', sub: 'Chai at Madyan · Rs 480' },
                    { title: 'Saved locally', sub: 'Stored in IndexedDB with client UUID' },
                    { title: 'Waiting to sync', sub: 'Balances update immediately on phone' },
                  ].map((item, i) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-warn-bg text-[11px] font-bold text-warn-ink">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-ink">{item.title}</p>
                        <p className="text-[12.5px] text-ink-muted">{item.sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-warn-border/70 bg-warn-bg/60 px-3.5 py-2.5 text-[12px] font-medium text-warn-ink">
                  Includes 1 unsynced entry · saved on your phone
                </div>
              </div>

              {/* Online Card */}
              <div
                className={`rounded-3xl border p-6 transition-all duration-300 ${
                  simulatedOnline
                    ? 'border-forest-700/40 bg-forest-900 text-white shadow-[0_24px_48px_-22px_rgba(12,34,27,0.45)]'
                    : 'border-border bg-surface/85'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${
                      simulatedOnline
                        ? 'bg-mint-accent/15 text-mint-accent'
                        : 'bg-mint-100 text-forest-800'
                    }`}
                  >
                    <motion.span
                      animate={simulatedOnline ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.7, ease: EASE_CHALOOO }}
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </motion.span>
                    Online
                  </span>
                  <span
                    className={`text-[11.5px] font-medium ${
                      simulatedOnline ? 'text-mint-100/70' : 'text-ink-subtle'
                    }`}
                  >
                    Back on 4G
                  </span>
                </div>

                <ul className="mt-6 space-y-4">
                  {[
                    { title: 'Connection restored', sub: 'Outbox flushes automatically in order' },
                    { title: 'Changes synchronized', sub: 'Timestamps preserved, zero duplicates' },
                    { title: 'Everyone updated', sub: 'Live across the crew within ~1 second' },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          simulatedOnline
                            ? 'bg-mint-accent/20 text-mint-accent'
                            : 'bg-mint-100 text-forest-800'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.6} />
                      </span>
                      <div>
                        <p
                          className={`text-[14.5px] font-semibold ${
                            simulatedOnline ? 'text-white' : 'text-ink'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p
                          className={`text-[12.5px] ${
                            simulatedOnline ? 'text-mint-100/70' : 'text-ink-muted'
                          }`}
                        >
                          {item.sub}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-6 rounded-xl px-3.5 py-2.5 text-[12px] font-medium ${
                    simulatedOnline
                      ? 'bg-white/10 text-mint-accent'
                      : 'bg-mint-50 text-forest-800'
                  }`}
                >
                  All entries synced · everyone sees the same ledger
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
