import { ArrowLeftRight, RefreshCw, Wallet, WifiOff } from 'lucide-react'
import { Reveal } from './Reveal'

const HIGHLIGHTS = [
  {
    icon: Wallet,
    title: 'Shared Trip Kitty',
    description: 'Deposits, spends, cash holder tracking, and automatic leftover returns.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Smart Settlements',
    description: 'Netted friend-to-friend paybacks with zero circular transactions.',
  },
  {
    icon: WifiOff,
    title: 'Offline Ready',
    description: 'Log entries without signal. Changes queue safely and sync automatically.',
  },
  {
    icon: RefreshCw,
    title: 'Real-Time Updates',
    description: 'Every new expense appears across your crew’s phones within a second.',
  },
]

export function HighlightsStrip() {
  return (
    <section
      aria-label="Key product highlights"
      className="border-y border-border bg-surface/75 py-10"
    >
      <div className="section-shell">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={idx * 0.06} y={14}>
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-100/90 text-forest-800">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h2 className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] leading-[1.5] text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
